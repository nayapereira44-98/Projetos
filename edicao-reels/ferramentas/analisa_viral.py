"""Engenharia reversa de um Reel: mede o que dá para medir e imprime uma ficha.
uso:  python -I analisa_viral.py PASTA [PASTA ...]
Cada PASTA precisa ter video.mp4 (baixado com yt-dlp --write-info-json, que gera video.info.json).
Se não houver transcrição (w.json), rode antes: transc_m.py PASTA/audio.wav PASTA/w.json
A ficha mostra números; o julgamento (por que a frase é compartilhável) fica com quem analisa.
Gera também PASTA/folha.jpg (1 quadro por segundo) para olhar enquadramento, legenda e cortes.
"""
import json, os, re, subprocess, sys, wave
import numpy as np

CTA = r"(envi[ae]|mand[ae]|marqu[ae]|compartilh|salv[ae]|coment[ae]|segu[ei]|curt[ae]|link na bio|me sig)"

def sh(*a): return subprocess.run(a, capture_output=True, text=True).stderr

def ficha(d):
    v = f"{d}/video.mp4"; info = json.load(open(f"{d}/video.info.json")) if os.path.exists(f"{d}/video.info.json") else {}
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", v],
                               capture_output=True, text=True).stdout)
    cortes = [float(x) for x in re.findall(r"pts_time:([0-9.]+)", sh("ffmpeg", "-i", v, "-vf", "select='gt(scene,0.3)',showinfo", "-an", "-f", "null", "-"))]
    lufs = re.findall(r"I:\s+(-?[0-9.]+) LUFS", sh("ffmpeg", "-i", v, "-af", "ebur128", "-f", "null", "-"))
    if not os.path.exists(f"{d}/audio.wav"):
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", v, "-vn", "-ac", "1", "-ar", "16000", f"{d}/audio.wav"], check=True)
    if not os.path.exists(f"{d}/folha.jpg"):
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", v, "-vf", "fps=1,scale=180:-2,tile=8x8", "-frames:v", "1", f"{d}/folha.jpg"])
    print(f"\n===== {d}")
    print(f"perfil: @{info.get('channel') or info.get('uploader')} · curtidas {info.get('like_count')} · comentários {info.get('comment_count')}"
          f" · {info.get('width')}x{info.get('height')}")
    print(f"duração {dur:.1f}s · cortes de cena {len(cortes)} {[round(c, 1) for c in cortes]} · volume {lufs[-1] if lufs else '?'} LUFS")
    if os.path.exists(f"{d}/w.json"):
        segs = json.load(open(f"{d}/w.json")); ws = sorted([x for s in segs for x in s["words"]], key=lambda x: x["s"])
        w_ = wave.open(f"{d}/audio.wav"); a = np.frombuffer(w_.readframes(w_.getnframes()), np.int16).astype(float) / 32768; sr = 16000
        db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9) if len(x) else -99
        gaps = [(p["e"] + .08, n["s"] - .08) for p, n in zip(ws, ws[1:]) if n["s"] - p["e"] > .35]
        fala = db(a[int(ws[0]["s"] * sr):int(ws[-1]["e"] * sr)])
        paus = db(np.concatenate([a[int(s * sr):int(e * sr)] for s, e in gaps])) if gaps else None
        print(f"1ª palavra em {ws[0]['s']:.2f}s · última termina {ws[-1]['e']:.1f}s de {dur:.1f}s (sobra {dur - ws[-1]['e']:.1f}s)")
        print(f"ritmo {len(ws) / (ws[-1]['e'] - ws[0]['s']):.1f} palavras/s · {len(gaps)} pausas")
        if paus is not None:
            dif = fala - paus
            print(f"música por baixo: {'SIM' if dif < 12 else 'não'} (pausas {dif:.0f} dB abaixo da fala)")
        print("GANCHO (primeiros 3 s):", " ".join(x["w"].strip() for x in ws if x["s"] < 3.0))
        print("FALA:"); [print(f"  {s['s']:5.1f}  {s['t'].strip()}") for s in segs]
    leg = (info.get("description") or "").strip()
    print("LEGENDA DO POST:", leg[:300].replace("\n", " / ") or "(vazia)")
    acoes = sorted({m.group(0).lower() for m in re.finditer(CTA, leg, re.I)})
    print("pedidos de ação na legenda:", acoes or "nenhum")

for d in sys.argv[1:]: ficha(d.rstrip("/"))
