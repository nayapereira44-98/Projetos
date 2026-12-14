"""Corte viral vertical (1080x1920), a partir do que funcionou nos Reels virais analisados.
A fala é a espinha do áudio; a imagem alterna a fala sincronizada e planos de apoio.

uso:  python -I corte.py cfg.json --roteiro      (mostra as legendas com os tempos)
      python -I corte.py cfg.json saida.mp4

Fontes: cada vídeo fica em $RASCUNHO/b/<nome>/original.mp4 e a transcrição em
$RASCUNHO/b/<nome>/words_m.json. Também dá para declarar fontes no cfg:
  "src": {"nome": {"v": "caminho.mp4", "w": "caminho.json", "fr": {...}}}

cfg (tudo opcional, menos voice):
  "formato": "vertical" | "moldura"   moldura = fundo claro, título fixo em cima, vídeo quadrado no meio
  "titulo": "texto\\Nsegunda linha"    (moldura) título fixo; palavras de "keys" saem em dourado
  "fundo": "F3EFE8"                    (moldura) cor do fundo, RRGGBB
  "hook": "...", "hookdur": 3.0        (vertical) texto de abertura no topo, só nos primeiros segundos
  "voice": [[fonte, inicio, fim], ...]  trechos da fala, em ordem
  "shots": [[t, "A"], [t, ["A", {fr}]], [t, [fonte, inicio, velocidade, {fr}]], [t, ["img", "fotos/x.jpg", {fr}]]]
                                       (padrão: [[0, "A"]]; "img" = foto com zoom lento, caminho relativo a $RASCUNHO/b)
  "legenda": "curta" | "frase"        curta = 1 a 3 palavras no meio da tela (padrão); frase = até 6, mais embaixo
  "capy": .62                          altura da legenda (fração da tela); dá para mudar por plano com fr.capy
  "keys": ["palavra"]                  palavras destacadas (dourado + itálico)
  "fix": {"errada": "certa", "12.34:errada": "certa"}   correções da transcrição
  "cards": [[t0, t1, "TEXTO"]]         cartão de ênfase: imagem desfocada + frase grande no centro
  "musica": "pad" | "arquivo.wav", "mvol": 0.13       trilha baixa por baixo da voz ("pad" = trilha original gerada)
  "eq": true                           equalização de estúdio na voz (para voz abafada)
  "loop": true                         termina seco na última palavra para emendar no começo (padrão)
  "tail": 0.3                          segundos depois da última palavra
  "look": "cor" | "pb" | "cine"
fr: {"cx": .5, "cy": .35, "z": 1.0, "fpos": .3, "push": .05, "capy": .62,
     "win": 1.0 (janela: recorte com essa proporção largura/altura sobre o próprio vídeo desfocado; ex. 1.0 quadrado, 0.8 = 4:5;
             útil para vídeo horizontal ou com legenda antiga gravada embaixo), "wy": 380 (altura da janela na tela)}
"""
import json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
S = os.environ.get("RASCUNHO", os.path.expanduser("~/rascunho"))
B = f"{S}/b"
# enquadramento padrão do banco do Fernando (cx, cy = centro do rosto; z = zoom; fpos = altura do rosto no quadro)
BANCO = {
    "aula": dict(d="6b9e3ee6", fr={"cx": .40, "cy": .35}),
    "esc":  dict(d="1cc388a6", fr={"cx": .48, "cy": .48, "z": 1.0}),
    "corr": dict(d="1a1252a6", fr={"cx": .71, "cy": .40}),
    "evt":  dict(d="7f4a61e1", fr={"cx": .66, "cy": .30, "z": 1.3}),
    "st":   dict(d="78d56554", fr={"z": 1.5, "cx": .5, "cy": .25, "fpos": .33}),
    "liv":  dict(d="467595b3", fr={"cx": .3, "cy": .3}),
    # material enviado em dez/2026 (detalhes em $RASCUNHO/b/catalogo.md)
    "ginga":    dict(fr={"cx": .5, "cy": .22, "fpos": .25}),   # estande Ginga, fala completa sobre network
    "ginga2":   dict(fr={"cx": .5, "cy": .25}),                # estande Ginga, SEM SOM: só apoio
    "plateia":  dict(fr={"cx": .5, "cy": .4}),                 # palestra vista do fundo, público de costas: só imagem
    "estudio":  dict(fr={"cx": .5, "cy": .3}),                 # entrevista na sala, camisa rosada
    "bastidor": dict(fr={"cx": .6, "cy": .45}),                # bastidor da gravação, sem fala
}

cfg = json.load(open(sys.argv[1])); ROTEIRO = sys.argv[2] == "--roteiro"
FMT = cfg.get("formato", "vertical"); MOLD = FMT == "moldura"
OW, OH = (1080, 1080) if MOLD else (1080, 1920)          # tamanho da imagem do vídeo
MY = 560                                                  # (moldura) onde o vídeo começa na tela
WINY = 380                                                # (janela) onde a janela começa na tela

SRC = {}
def fonte(nome):
    if nome in SRC: return SRC[nome]
    if nome in cfg.get("src", {}):
        s = dict(cfg["src"][nome]); s.setdefault("fr", {})
    else:
        base = BANCO.get(nome, {})
        pasta = next((p for p in (f"{B}/{nome}", f"{B}/{base.get('d', '-')}") if os.path.exists(f"{p}/original.mp4")), f"{B}/{nome}")
        s = dict(v=f"{pasta}/original.mp4", fr=dict(base.get("fr", {})),
                 w=next((p for p in (f"{pasta}/words_m.json", f"{pasta}/words.json") if os.path.exists(p)), None))
    SRC[nome] = s; return s

FIX = cfg.get("fix", {}); KEYS = {k.lower().strip(".,?!:;\"“”") for k in cfg.get("keys", [])}
_wd, _dm = {}, {}

def dims(v):
    if v not in _dm:
        r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                            "stream=width,height:stream_side_data=rotation", "-of", "json", v], capture_output=True, text=True).stdout
        st = json.loads(r)["streams"][0]; w, h = st["width"], st["height"]
        rot = abs(int(next((d.get("rotation", 0) for d in st.get("side_data_list", []) if "rotation" in d), 0)))
        _dm[v] = (h, w) if rot in (90, 270) else (w, h)
    return _dm[v]

def words(src):
    if src not in _wd:
        _wd[src] = sorted([w for s in json.load(open(fonte(src)["w"])) for w in s["words"]], key=lambda w: w["s"])
    return _wd[src]

# ---------- linha do tempo da voz ----------
VO, t = [], 0.0
for src, a, b in cfg["voice"]:
    VO.append((t, t + b - a, src, a, b)); t += b - a
VEND = t; LOOP = cfg.get("loop", True); TAIL = cfg.get("tail", 0.3 if LOOP else 1.2); TOTAL = VEND + TAIL

tl = []
for k, (o0, o1, src, a, b) in enumerate(VO):
    for w in words(src):
        mid = (w["s"] + w["e"]) / 2
        if a <= mid < b:
            raw = w["w"].strip()
            txt = FIX.get(f'{w["s"]:.2f}:{raw}', FIX.get(raw, raw))
            if txt: tl.append((o0 + max(w["s"], a) - a, o0 + min(w["e"], b) - a, txt, k))
CURTA = cfg.get("legenda", "curta") == "curta"
MAXW = cfg.get("maxw", 3 if CURTA else 6)
phr, cur = [], []
for j, w in enumerate(tl):
    cur.append(w); nxt = tl[j + 1] if j + 1 < len(tl) else None
    if len(cur) >= MAXW or w[2].endswith((".", "?", "!", ":")) or (w[2].endswith(",") and len(cur) >= (1 if CURTA else 3)) \
            or nxt is None or nxt[0] - w[1] > 0.45 or nxt[3] != w[3]:
        phr.append(cur); cur = []
CARDS = cfg.get("cards", [])
if ROTEIRO:
    for p in phr: print(f"{p[0][0]:6.2f}-{p[-1][1]:6.2f}  {' '.join(w[2] for w in p)}")
    for c in CARDS: print(f"cartão {c[0]:.2f}-{c[1]:.2f}: {c[2]}")
    print(f"total voz {VEND:.2f}s · vídeo {TOTAL:.2f}s · formato {FMT}"); sys.exit()

OUT = os.path.abspath(sys.argv[2]); TMP = OUT + ".parts"; os.makedirs(TMP, exist_ok=True)
GRADE = {
    "pb": "hue=s=0,eq=contrast=1.18:brightness=-0.02,curves=all='0/0.03 0.25/0.19 0.75/0.83 1/0.96',vignette=PI/4.2,noise=alls=6:allf=t",
    "cor": "eq=contrast=1.07:saturation=1.08:gamma=0.98,colorbalance=rh=0.03:bh=-0.03:rs=-0.02:bs=0.02,unsharp=5:5:0.4,vignette=PI/6,noise=alls=3:allf=t",
    "cine": "colorbalance=rs=-0.08:gs=0.01:bs=0.09:rm=-0.02:bm=0.02:rh=0.07:gh=0.02:bh=-0.05,eq=saturation=0.8:contrast=1.1:gamma=0.96,"
            "vignette=PI/4.5,noise=alls=5:allf=t",
}[cfg.get("look", "cor")]

def vo_at(t):
    for o0, o1, src, a, b in VO:
        if o0 - 1e-6 <= t < o1 - 1e-6: return o0, o1, src, a
    o0, o1, src, a, b = VO[-1]; return o0, TOTAL, src, a

def clip(i, src, t0, d, speed=1.0, fr=None, push=0.05, zin=True, fade_out=0.0):
    s = fonte(src); fr = {**s["fr"], **(fr or {})}
    v = s["v"]; W, H = dims(v); need = d * speed + 0.15
    z = fr.get("z", 1.0); fx, fy = fr.get("cx", .5), fr.get("cy", .35)
    ar = fr["win"] if fr.get("win") and not MOLD else OW / OH        # janela: largura/altura do recorte
    if fr.get("win") is True: ar = 0.8
    ch = H / z; cw = ch * ar
    if cw > W: cw = W; ch = cw / ar
    x = min(max(fx * W - cw / 2, 0), W - cw); y = min(max(fy * H - fr.get("fpos", 0.30) * ch, 0), H - ch)
    if fr.get("win") and not MOLD:
        wh = int(round(1080 / ar / 2) * 2); wy = fr.get("wy", WINY)
        vf = (f"crop={cw:.0f}:{ch:.0f}:{x:.0f}:{y:.0f},split[a][b];"
              f"[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:2,eq=brightness=-0.25[bg];"
              f"[b]scale=1080:{wh}:flags=lanczos[fg];[bg][fg]overlay=0:{wy},setsar=1")
    else:
        vf = f"crop={cw:.0f}:{ch:.0f}:{x:.0f}:{y:.0f},scale={OW}:{OH}:flags=lanczos,setsar=1"
    vf += f",setpts=PTS/{speed},minterpolate=fps=30:mi_mode=blend" if speed != 1.0 else ",fps=30"
    n = max(int(d * 30), 1); zz = f"1+{push}*on/{n}" if zin else f"{1 + push}-{push}*on/{n}"
    vf += f",zoompan=z='{zz}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s={OW}x{OH}:fps=30,{GRADE}"
    if fade_out: vf += f",fade=t=out:st={d - fade_out:.3f}:d={fade_out}"
    out = f"{TMP}/{i:03d}.mp4"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{t0:.3f}", "-t", f"{need:.3f}", "-i", v, "-vf", vf, "-an",
                    "-c:v", "libx264", "-crf", "16", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", "30", "-t", f"{d:.3f}", out], check=True)
    return out

def imgclip(i, path, d, fr, push=0.07, zin=True, fade_out=0.0):
    path = path if os.path.isabs(path) else f"{B}/{path}"
    cx, cy = fr.get("cx", .5), fr.get("cy", .4); n = max(int(d * 30), 1)
    zz = f"1+{push}*on/{n}" if zin else f"{1 + push}-{push}*on/{n}"
    vf = (f"scale={OW * 2}:{OH * 2}:force_original_aspect_ratio=increase:flags=lanczos,"
          f"crop={OW * 2}:{OH * 2}:(iw-{OW * 2})*{cx}:(ih-{OH * 2})*{cy},setsar=1,"
          f"zoompan=z='{zz}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s={OW}x{OH}:fps=30,{GRADE}")
    if fade_out: vf += f",fade=t=out:st={d - fade_out:.3f}:d={fade_out}"
    out = f"{TMP}/{i:03d}.mp4"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-loop", "1", "-framerate", "30", "-t", f"{d:.3f}", "-i", path, "-vf", vf,
                    "-frames:v", str(n), "-c:v", "libx264", "-crf", "16", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", "30", out], check=True)
    return out

shots = cfg.get("shots", [[0, "A"]]); files = []; k = 0
for i, (s0, spec) in enumerate(shots):
    s1 = shots[i + 1][0] if i + 1 < len(shots) else TOTAL
    fo = 0.9 if (i + 1 == len(shots) and not LOOP) else 0.0
    if spec == "A" or (isinstance(spec, list) and spec[0] == "A"):
        fr = spec[1] if isinstance(spec, list) and len(spec) > 1 else {}
        t = s0
        while t < s1 - 0.02:
            o0, o1, src, a = vo_at(t); e = min(s1, o1)
            files.append(clip(k, src, a + t - o0, e - t, 1.0, fr, push=fr.get("push", 0.05), zin=(i % 2 == 0),
                              fade_out=(fo if e >= s1 - 0.02 else 0))); k += 1; t = e
    elif spec[0] == "img":
        fr = spec[2] if len(spec) > 2 else {}
        files.append(imgclip(k, spec[1], s1 - s0, fr, push=fr.get("push", 0.07), zin=(i % 2 == 0), fade_out=fo)); k += 1
    else:
        src, t0, sp = spec[0], spec[1], spec[2]; fr = spec[3] if len(spec) > 3 else {}
        files.append(clip(k, src, t0, s1 - s0, sp, fr, push=fr.get("push", 0.10 if s0 < 3 else 0.06), zin=(i % 2 == 0),
                          fade_out=fo)); k += 1
open(f"{TMP}/list.txt", "w").write("".join(f"file '{f}'\n" for f in files))
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{TMP}/list.txt", "-c", "copy",
                f"{TMP}/img.mp4"], check=True)

# ---------- voz + trilha ----------
EQ = ("highpass=f=100,equalizer=f=220:t=q:w=1:g=-4,equalizer=f=450:t=q:w=1.2:g=-2,equalizer=f=2800:t=q:w=1:g=5,"
      "equalizer=f=5000:t=q:w=1.4:g=3,deesser=i=0.35,acompressor=threshold=-22dB:ratio=3.5:attack=6:release=100:makeup=3,")
vparts = []
for j, (o0, o1, src, a, b) in enumerate(VO):
    p = f"{TMP}/v{j:02d}.wav"; d = b - a
    af = (EQ if cfg.get("eq") else "highpass=f=80,afftdn=nf=-25,") + f"afade=t=in:d=0.025,afade=t=out:st={d - 0.04:.3f}:d=0.04"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{a:.3f}", "-t", f"{d:.3f}", "-i", fonte(src)["v"], "-vn",
                    "-af", af, "-ar", "48000", "-ac", "2", p], check=True)
    vparts.append(p)
open(f"{TMP}/vlist.txt", "w").write("".join(f"file '{p}'\n" for p in vparts))
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{TMP}/vlist.txt",
                "-af", f"loudnorm=I=-14:TP=-1.5:LRA=11,apad=whole_dur={TOTAL:.3f}", "-ar", "48000", f"{TMP}/voz0.wav"], check=True)
mus = cfg.get("musica")
if mus == "pad":
    subprocess.run([sys.executable, "-I", f"{HERE}/pad.py", f"{TMP}/pad_raw.wav"], check=True)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{TMP}/pad_raw.wav", "-af",
                    "lowpass=f=3200,aecho=0.8:0.7:120|260|430:0.35|0.25|0.18,highpass=f=60,loudnorm=I=-20:TP=-2",
                    "-ac", "2", "-ar", "48000", f"{TMP}/pad.wav"], check=True)
    mus = f"{TMP}/pad.wav"
if mus:
    mv = cfg.get("mvol", 0.13)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{TMP}/voz0.wav", "-stream_loop", "-1", "-i", mus, "-filter_complex",
                    f"[1:a]highpass=f=150,equalizer=f=2500:t=q:w=2:g=-8,volume={mv},afade=t=in:d=0.3,afade=t=out:st={TOTAL - 0.3:.3f}:d=0.3[m];"
                    f"[0:a][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11",
                    "-t", f"{TOTAL:.3f}", "-ar", "48000", f"{TMP}/voz.wav"], check=True)
else:
    os.replace(f"{TMP}/voz0.wav", f"{TMP}/voz.wav")

# ---------- legendas ----------
def ts(x): return f"{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}"
OURO = "&H2F9AC9&" if MOLD else "&H4FC8F2&"   # dourado (mais escuro no fundo claro)
def hl(txt, base="&HFFFFFF&"):
    return " ".join(("{\\i1\\c" + OURO + "}" + w + "{\\i0\\c" + base + "}") if w.lower().strip(".,?!:;\"“”") in KEYS else w
                    for w in txt.split(" "))
TCOR = "&H00201A17" if MOLD else "&H00FFFFFF"
ass = ["[Script Info]", "ScriptType: v4.00+", "PlayResX: 1080", "PlayResY: 1920", "WrapStyle: 0", "", "[V4+ Styles]",
       "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
       f"Style: Leg,Caladea,{66 if CURTA else 58},&H00FFFFFF,&H00FFFFFF,&H00101010,&H90000000,-1,0,0,0,100,100,0,0,1,2.6,2,5,90,90,0,1",
       "Style: Hook,Caladea,68,&H00FFFFFF,&H00FFFFFF,&H00101010,&H90000000,-1,0,0,0,100,100,0,0,1,2.6,2,8,90,90,210,1",
       f"Style: Tit,Caladea,70,{TCOR},{TCOR},&H00FFFFFF,&H00000000,-1,0,0,0,100,100,0,0,1,0,0,2,80,80,{1920 - MY + 50},1",
       "Style: Card,Caladea,84,&H00FFFFFF,&H00FFFFFF,&H00101010,&H90000000,-1,0,0,0,100,100,0,0,1,2,2,5,110,110,0,1",
       "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
if MOLD and cfg.get("titulo"):
    ass.append(f"Dialogue: 1,{ts(0)},{ts(TOTAL)},Tit,,0,0,0,,{hl(cfg['titulo'], '&H' + TCOR[4:] + '&')}")
if cfg.get("hook") and not MOLD:
    ass.append(f"Dialogue: 1,{ts(0.0)},{ts(cfg.get('hookdur', 3.0))},Hook,,0,0,0,,{{\\fad(0,350)}}{hl(cfg['hook'])}")
def capy_at(t):
    cy = cfg.get("capy", .62)
    for t_, sp_ in shots:
        if t_ <= t + 0.05:
            f_ = sp_[-1] if isinstance(sp_, list) and isinstance(sp_[-1], dict) else {}
            cy = f_.get("capy", cfg.get("capy", .62))
    return int(MY + OH - 150) if MOLD else int(cy * 1920)
in_card = lambda t: any(c[0] - 0.05 <= t < c[1] for c in CARDS)
for n, p in enumerate(phr):
    s0 = p[0][0]
    if in_card(s0): continue
    e0 = min(p[-1][1] + 0.35, phr[n + 1][0][0] - 0.02) if n + 1 < len(phr) else p[-1][1] + 0.4
    for c in CARDS:
        if s0 < c[0] < e0: e0 = c[0] - 0.02
    txt = hl(" ".join(w[2] for w in p))
    if len(p) > 3:
        ws = txt.split(" "); h = (len(ws) + 1) // 2; txt = " ".join(ws[:h]) + "\\N" + " ".join(ws[h:])
    ass.append(f"Dialogue: 0,{ts(s0)},{ts(e0)},Leg,,0,0,0,,{{\\pos(540,{capy_at(s0)})\\fad(60,80)\\fscx94\\fscy94\\t(0,120,\\fscx100\\fscy100)}}{txt}")
for c0, c1, ct in CARDS:
    ass.append(f"Dialogue: 2,{ts(c0)},{ts(c1)},Card,,0,0,0,,{{\\pos(540,900)\\fad(180,150)}}{hl(ct)}")
open(f"{TMP}/leg.ass", "w").write("\n".join(ass) + "\n")

fc = "[0:v]"
if MOLD:
    fc += f"pad=1080:1920:0:{MY}:color=0x{cfg.get('fundo', 'F3EFE8')},"
fc += "setsar=1[base];"
if CARDS:
    en = "+".join(f"between(t,{c[0]:.3f},{c[1]:.3f})" for c in CARDS)
    fc += f"[base]split[a][b];[b]boxblur=28:2,eq=brightness=-0.28[bb];[a][bb]overlay=enable='{en}'[base2];[base2]"
else:
    fc += "[base]"
fc += f"ass={TMP}/leg.ass[v]"
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{TMP}/img.mp4", "-i", f"{TMP}/voz.wav",
                "-filter_complex", fc, "-map", "[v]", "-map", "1:a", "-c:v", "libx264", "-crf", "18", "-preset", "medium",
                "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-t", f"{TOTAL:.3f}", "-movflags", "+faststart", OUT], check=True)
print(f"ok {OUT} {TOTAL:.1f}s · {FMT} · {len(files)} planos · {len(phr)} legendas · {len(CARDS)} cartões")
