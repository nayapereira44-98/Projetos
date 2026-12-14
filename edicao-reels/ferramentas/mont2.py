"""Montagem vertical: a fala do Fernando e a espinha do audio; a imagem alterna a fala sincronizada e planos de apoio.

uso:  python mont2.py cfg.json --roteiro
      python mont2.py cfg.json saida.mp4
cfg: {"look": "pb"|"cine", "hook": "...", "voice": [[src,a,b],...],
      "shots": [[t, "A"], [t, ["A", {fr}]], [t, [src, inicio, velocidade, {fr}]]],
      "keys": ["palavra"], "fix": {"palavra": "certa", "12.34:palavra": "certa"}, "tail": 1.2}
fr: {"cx":.5, "cy":.35, "z":1.0, "fpos":.3, "win":1 (janela 4:5 sobre fundo desfocado)}
"""
import json, os, subprocess, sys

S = os.environ.get("RASCUNHO", os.path.expanduser("~/rascunho"))
B = f"{S}/b"
SRC = {
    "aula": dict(d="6b9e3ee6", fr={"cx": .40, "cy": .35}),
    "esc":  dict(d="1cc388a6", fr={"cx": .48, "cy": .48, "z": 1.0}),
    "corr": dict(d="1a1252a6", fr={"cx": .71, "cy": .40, "win": 1}),
    "evt":  dict(d="7f4a61e1", fr={"cx": .66, "cy": .30, "z": 1.3}),
    "st":   dict(d="78d56554", fr={"z": 1.5, "cx": .5, "cy": .25, "fpos": .33}),
    "liv":  dict(d="467595b3", fr={"cx": .3, "cy": .3}),
}
for k, s in SRC.items():
    s["v"] = f"{B}/{s['d']}/original.mp4"
    s["w"] = next((p for p in (f"{B}/{s['d']}/words_m.json", f"{B}/{s['d']}/words.json") if os.path.exists(p)), None)

cfg = json.load(open(sys.argv[1])); ROTEIRO = sys.argv[2] == "--roteiro"
FIX = cfg.get("fix", {}); KEYS = {k.lower() for k in cfg.get("keys", [])}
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
        _wd[src] = sorted([w for s in json.load(open(SRC[src]["w"])) for w in s["words"]], key=lambda w: w["s"])
    return _wd[src]

# ---------- linha do tempo da voz ----------
VO, t = [], 0.0
for src, a, b in cfg["voice"]:
    VO.append((t, t + b - a, src, a, b)); t += b - a
VEND = t; TAIL = cfg.get("tail", 1.2); TOTAL = VEND + TAIL

tl = []
for k, (o0, o1, src, a, b) in enumerate(VO):
    for w in words(src):
        mid = (w["s"] + w["e"]) / 2
        if a <= mid < b:
            raw = w["w"].strip()
            txt = FIX.get(f'{w["s"]:.2f}:{raw}', FIX.get(raw, raw))
            if txt: tl.append((o0 + max(w["s"], a) - a, o0 + min(w["e"], b) - a, txt, k))
phr, cur = [], []
for j, w in enumerate(tl):
    cur.append(w); nxt = tl[j + 1] if j + 1 < len(tl) else None
    if len(cur) >= cfg.get("maxw", 6) or w[2].endswith((".", "?", "!", ":")) or (w[2].endswith(",") and len(cur) >= 3) \
            or nxt is None or nxt[0] - w[1] > 0.45 or nxt[3] != w[3]:
        phr.append(cur); cur = []
if ROTEIRO:
    for p in phr: print(f"{p[0][0]:6.2f}-{p[-1][1]:6.2f}  {' '.join(w[2] for w in p)}")
    print(f"total voz {VEND:.2f}s"); sys.exit()

OUT = os.path.abspath(sys.argv[2]); TMP = OUT + ".parts"; os.makedirs(TMP, exist_ok=True)
GRADE = {
    "pb": "hue=s=0,eq=contrast=1.18:brightness=-0.02,curves=all='0/0.03 0.25/0.19 0.75/0.83 1/0.96',vignette=PI/4.2,noise=alls=6:allf=t",
    "cor": "eq=contrast=1.07:saturation=1.08:gamma=0.98,colorbalance=rh=0.03:bh=-0.03:rs=-0.02:bs=0.02,unsharp=5:5:0.4,vignette=PI/6,noise=alls=3:allf=t",
    "cine": "colorbalance=rs=-0.08:gs=0.01:bs=0.09:rm=-0.02:bm=0.02:rh=0.07:gh=0.02:bh=-0.05,eq=saturation=0.8:contrast=1.1:gamma=0.96,"
            "vignette=PI/4.5,noise=alls=5:allf=t",
}[cfg.get("look", "pb")]

def vo_at(t):
    for o0, o1, src, a, b in VO:
        if o0 - 1e-6 <= t < o1 - 1e-6: return o0, o1, src, a
    o0, o1, src, a, b = VO[-1]; return o0, TOTAL, src, a

def clip(i, src, t0, d, speed=1.0, fr=None, push=0.06, zin=True, fade_out=0.0):
    fr = {**SRC[src]["fr"], **(fr or {})}
    v = SRC[src]["v"]; W, H = dims(v); need = d * speed + 0.15
    z = fr.get("z", 1.0); fx, fy = fr.get("cx", .5), fr.get("cy", .35)
    if fr.get("win"):   # janela 4:5 sobre o proprio video desfocado
        ch = H / z; cw = ch * 4 / 5
        if cw > W: cw = W; ch = cw * 5 / 4
        x = min(max(fx * W - cw / 2, 0), W - cw); y = min(max(fy * H - fr.get("fpos", .3) * ch, 0), H - ch)
        vf = (f"split[a][b];[a]scale=-2:1920,crop=1080:1920,boxblur=30:2,eq=brightness=-0.22[bg];"
              f"[b]crop={cw:.0f}:{ch:.0f}:{x:.0f}:{y:.0f},scale=1080:1350:flags=lanczos[fg];[bg][fg]overlay=0:(H-h)/2-70,setsar=1")
    else:
        ch = H / z; cw = ch * 9 / 16
        if cw > W: cw = W; ch = cw * 16 / 9
        x = min(max(fx * W - cw / 2, 0), W - cw); y = min(max(fy * H - fr.get("fpos", 0.30) * ch, 0), H - ch)
        vf = f"crop={cw:.0f}:{ch:.0f}:{x:.0f}:{y:.0f},scale=1080:1920:flags=lanczos,setsar=1"
    vf += f",setpts=PTS/{speed},minterpolate=fps=30:mi_mode=blend" if speed != 1.0 else ",fps=30"
    n = max(int(d * 30), 1); zz = f"1+{push}*on/{n}" if zin else f"{1 + push}-{push}*on/{n}"
    vf += f",zoompan=z='{zz}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,{GRADE}"
    if fade_out: vf += f",fade=t=out:st={d - fade_out:.3f}:d={fade_out}"
    out = f"{TMP}/{i:03d}.mp4"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{t0:.3f}", "-t", f"{need:.3f}", "-i", v, "-vf", vf, "-an",
                    "-c:v", "libx264", "-crf", "16", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", "30", "-t", f"{d:.3f}", out], check=True)
    return out

shots = cfg["shots"]; files = []; k = 0
for i, (s0, spec) in enumerate(shots):
    s1 = shots[i + 1][0] if i + 1 < len(shots) else TOTAL
    fo = 0.9 if i + 1 == len(shots) else 0.0
    if spec == "A" or (isinstance(spec, list) and spec[0] == "A"):
        fr = spec[1] if isinstance(spec, list) and len(spec) > 1 else {}
        t = s0
        while t < s1 - 0.02:
            o0, o1, src, a = vo_at(t); e = min(s1, o1)
            files.append(clip(k, src, a + t - o0, e - t, 1.0, fr, push=fr.get("push", 0.05), zin=(i % 2 == 0),
                              fade_out=(fo if e >= s1 - 0.02 else 0))); k += 1; t = e
    else:
        src, t0, sp = spec[0], spec[1], spec[2]; fr = spec[3] if len(spec) > 3 else {}
        files.append(clip(k, src, t0, s1 - s0, sp, fr, push=fr.get("push", 0.10 if s0 < 3 else 0.06), zin=(i % 2 == 0),
                          fade_out=fo)); k += 1
open(f"{TMP}/list.txt", "w").write("".join(f"file '{f}'\n" for f in files))
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{TMP}/list.txt", "-c", "copy",
                f"{TMP}/img.mp4"], check=True)

# ---------- voz ----------
vparts = []
for j, (o0, o1, src, a, b) in enumerate(VO):
    p = f"{TMP}/v{j:02d}.wav"; d = b - a
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{a:.3f}", "-t", f"{d:.3f}", "-i", SRC[src]["v"], "-vn",
                    "-af", f"highpass=f=80,afftdn=nf=-25,afade=t=in:d=0.025,afade=t=out:st={d - 0.04:.3f}:d=0.04",
                    "-ar", "48000", "-ac", "2", p], check=True)
    vparts.append(p)
open(f"{TMP}/vlist.txt", "w").write("".join(f"file '{p}'\n" for p in vparts))
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{TMP}/vlist.txt",
                "-af", f"loudnorm=I=-14:TP=-1.5:LRA=11,apad=whole_dur={TOTAL:.3f}", "-ar", "48000", f"{TMP}/voz.wav"], check=True)

# ---------- legendas ----------
def ts(x): return f"{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}"
ass = ["[Script Info]", "ScriptType: v4.00+", "PlayResX: 1080", "PlayResY: 1920", "WrapStyle: 0", "", "[V4+ Styles]",
       "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
       "Style: Leg,Caladea,58,&H00F2F2F2,&H00F2F2F2,&H00101010,&H90000000,0,0,0,0,100,100,0,0,1,2.2,1.5,2,110,110,500,1",
       "Style: Hook,Caladea,68,&H00FFFFFF,&H00FFFFFF,&H00101010,&H90000000,0,0,0,0,100,100,0,0,1,2.6,2,8,90,90,210,1",
       "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
if cfg.get("hook"):
    ass.append(f"Dialogue: 1,{ts(0.05)},{ts(cfg.get('hookdur', 3.0))},Hook,,0,0,0,,{{\\fad(150,350)}}{cfg['hook']}")
for n, p in enumerate(phr):
    s0 = p[0][0]; e0 = min(p[-1][1] + 0.35, phr[n + 1][0][0] - 0.02) if n + 1 < len(phr) else p[-1][1] + 0.6
    txt = " ".join(("{\\i1}" + w[2] + "{\\i0}") if w[2].lower().strip(".,?!:;") in KEYS else w[2] for w in p)
    if len(p) > 3:   # quebra em duas linhas equilibradas
        ws = txt.split(" "); h = (len(ws) + 1) // 2; txt = " ".join(ws[:h]) + "\\N" + " ".join(ws[h:])
    ass.append(f"Dialogue: 0,{ts(s0)},{ts(e0)},Leg,,0,0,0,,{{\\fad(90,120)}}{txt}")
open(f"{TMP}/leg.ass", "w").write("\n".join(ass) + "\n")

subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{TMP}/img.mp4", "-i", f"{TMP}/voz.wav",
                "-vf", f"ass={TMP}/leg.ass", "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p",
                "-c:a", "aac", "-b:a", "192k", "-t", f"{TOTAL:.3f}", "-movflags", "+faststart", OUT], check=True)
print(f"ok {OUT} {TOTAL:.1f}s · {len(files)} planos · {len(phr)} legendas")
