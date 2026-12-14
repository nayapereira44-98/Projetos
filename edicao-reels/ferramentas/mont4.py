"""Montagem vertical para cortes de culto. Audio = fala do pregador; imagem alterna a fala e apoio (louvor, maos, palco).
Enquadramento padrao corta acima da faixa das legendas antigas gravadas no video (bot=.69).
uso: python mont3.py cfg.json --roteiro | saida.mp4
fr: {"cx":.5, "z":1.45, "bot":.69}  (bot = borda de baixo do recorte, fracao da altura original)
"""
import json, os, subprocess, sys
S = os.environ.get("RASCUNHO", os.path.expanduser("~/rascunho"))
SRC = {f"c{i}": dict(v=f"{S}/culto/dl/c{i}.mp4", w=f"{S}/culto/dl/w{i}.json", fr={}) for i in range(1, 6)}
SRC.update({f"b{i}": dict(v=f"{S}/culto/broll/b{i}.mp4", w=f"{S}/culto/broll/w{i}.json", fr={}) for i in range(1, 19)})
cfg = json.load(open(sys.argv[1])); ROTEIRO = sys.argv[2] == "--roteiro"
for k, f in cfg.get("frames", {}).items(): SRC[k]["fr"] = f
FIX = cfg.get("fix", {}); KEYS = {k.lower() for k in cfg.get("keys", [])}
_wd = {}
def words(src):
    if src not in _wd:
        _wd[src] = sorted([w for s in json.load(open(SRC[src]["w"])) for w in s["words"]], key=lambda w: w["s"])
    return _wd[src]

G = cfg.get("tight", 0.8); VSEG = []
for src, a, b in cfg["voice"]:
    ws = [w for w in words(src) if a <= (w["s"] + w["e"]) / 2 < b]; s0 = a
    for w, n in zip(ws, ws[1:]):
        if n["s"] - w["e"] > G:
            VSEG.append((src, s0, w["e"] + 0.22)); s0 = n["s"] - 0.15
    VSEG.append((src, s0, b))
VO, t = [], 0.0
for src, a, b in VSEG:
    VO.append((t, t + b - a, src, a, b)); t += b - a
VEND = t; TAIL = cfg.get("tail", 2.0); TOTAL = VEND + TAIL
tl = []
for k, (o0, o1, src, a, b) in enumerate(VO):
    for w in words(src):
        mid = (w["s"] + w["e"]) / 2
        if a <= mid < b:
            raw = w["w"].strip()
            txt = FIX.get(f'{w["s"]:.1f}:{raw}', FIX.get(raw, raw))
            if txt: tl.append((o0 + max(w["s"], a) - a, o0 + min(w["e"], b) - a, txt, k))
phr, cur = [], []
for j, w in enumerate(tl):
    cur.append(w); nxt = tl[j + 1] if j + 1 < len(tl) else None
    if len(cur) >= cfg.get("maxw", 5) or w[2].endswith((".", "?", "!", ":")) or (w[2].endswith(",") and len(cur) >= 2) \
            or nxt is None or nxt[0] - w[1] > 0.6 or nxt[3] != w[3]:
        phr.append(cur); cur = []
if ROTEIRO:
    for p in phr: print(f"{p[0][0]:6.2f}-{p[-1][1]:6.2f}  {' '.join(w[2] for w in p)}")
    print(f"total voz {VEND:.2f}s"); sys.exit()

OUT = os.path.abspath(sys.argv[2]); TMP = OUT + ".parts"; os.makedirs(TMP, exist_ok=True)
GRADE = "eq=contrast=1.07:saturation=1.1:gamma=0.98,colorbalance=rh=0.03:bh=-0.03:rs=-0.02:bs=0.02,unsharp=5:5:0.6,vignette=PI/6,noise=alls=3:allf=t"
W, H = 720, 1280
def vo_at(t):
    for o0, o1, src, a, b in VO:
        if o0 - 1e-6 <= t < o1 - 1e-6: return o0, o1, src, a
    o0, o1, src, a, b = VO[-1]; return o0, TOTAL, src, a

def clip(i, src, t0, d, speed=1.0, fr=None, push=0.05, zin=True, fade_out=0.0, fade_in=0.0):
    fr = {**SRC[src]["fr"], **(fr or {})}
    z = fr.get("z", 1.45); ch = H / z; cw = ch * 9 / 16
    x = min(max(fr.get("cx", .5) * W - cw / 2, 0), W - cw); y = min(max(fr.get("bot", .69) * H - ch, 0), H - ch)
    vf = f"crop={cw:.0f}:{ch:.0f}:{x:.0f}:{y:.0f},scale=1080:1920:flags=lanczos,setsar=1"
    vf += f",setpts=PTS/{speed},minterpolate=fps=30:mi_mode=blend" if speed != 1.0 else ",fps=30"
    n = max(int(d * 30), 1); zz = f"1+{push}*on/{n}" if zin else f"{1 + push}-{push}*on/{n}"
    vf += f",zoompan=z='{zz}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1080x1920:fps=30,{GRADE}"
    if fade_in: vf += f",fade=t=in:st=0:d={fade_in}"
    if fade_out: vf += f",fade=t=out:st={d - fade_out:.3f}:d={fade_out}"
    out = f"{TMP}/{i:03d}.mp4"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{t0:.3f}", "-t", f"{d * speed + 0.15:.3f}", "-i", SRC[src]["v"],
                    "-vf", vf, "-an", "-c:v", "libx264", "-crf", "16", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", "30",
                    "-t", f"{d:.3f}", out], check=True)
    return out

def imgclip(i, path, d, fr, push=0.07, zin=True):
    cx, cy = fr.get("cx", .5), fr.get("cy", .5); n = max(int(d * 30), 1)
    zz = f"1+{push}*on/{n}" if zin else f"{1 + push}-{push}*on/{n}"
    vf = (f"scale=2160:3840:force_original_aspect_ratio=increase:flags=lanczos,"
          f"crop=2160:3840:(iw-2160)*{cx}:(ih-3840)*{cy},setsar=1,"
          f"zoompan=z='{zz}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s=1080x1920:fps=30,"
          f"eq=brightness={fr.get('br', -0.03)}:saturation=1.03,vignette=PI/5,noise=alls=4:allf=t")
    out = f"{TMP}/{i:03d}.mp4"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-loop", "1", "-framerate", "30", "-t", f"{d:.3f}", "-i", path, "-vf", vf,
                    "-frames:v", str(n), "-c:v", "libx264", "-crf", "16", "-preset", "veryfast", "-pix_fmt", "yuv420p", "-r", "30", out], check=True)
    return out

shots = cfg["shots"]; files = []; k = 0
for i, (s0, spec) in enumerate(shots):
    s1 = shots[i + 1][0] if i + 1 < len(shots) else TOTAL
    fo = 1.0 if (i + 1 == len(shots) and not cfg.get("nofade")) else 0.0
    if spec == "A" or (isinstance(spec, list) and spec[0] == "A"):
        fr = spec[1] if isinstance(spec, list) and len(spec) > 1 else {}
        t = s0
        while t < s1 - 0.02:
            o0, o1, src, a = vo_at(t); e = min(s1, o1)
            files.append(clip(k, src, a + t - o0, e - t, 1.0, fr, push=fr.get("push", 0.05), zin=(i % 2 == 0),
                              fade_out=(fo if e >= s1 - 0.02 else 0))); k += 1; t = e
    else:
        if spec[0] == "img":
            files.append(imgclip(k, spec[1], s1 - s0, spec[2] if len(spec) > 2 else {}, zin=(i % 2 == 0))); k += 1
            continue
        src, t0, sp = spec[0], spec[1], spec[2]; fr = spec[3] if len(spec) > 3 else {}
        files.append(clip(k, src, t0, s1 - s0, sp, fr, push=fr.get("push", 0.08), zin=(i % 2 == 0), fade_out=fo)); k += 1
open(f"{TMP}/list.txt", "w").write("".join(f"file '{f}'\n" for f in files))
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{TMP}/list.txt", "-c", "copy", f"{TMP}/img.mp4"], check=True)

vparts = []
for j, (o0, o1, src, a, b) in enumerate(VO):
    p = f"{TMP}/v{j:02d}.wav"; d = b - a
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{a:.3f}", "-t", f"{d:.3f}", "-i", SRC[src]["v"], "-vn",
                    "-af", "highpass=f=100,equalizer=f=220:t=q:w=1:g=-4,equalizer=f=450:t=q:w=1.2:g=-2,equalizer=f=2800:t=q:w=1:g=5,equalizer=f=5000:t=q:w=1.4:g=3,deesser=i=0.35,acompressor=threshold=-22dB:ratio=3.5:attack=6:release=100:makeup=3," + f"afade=t=in:d=0.03,afade=t=out:st={d - 0.06:.3f}:d=0.06",
                    "-ar", "48000", "-ac", "2", p], check=True)
    vparts.append(p)
open(f"{TMP}/vlist.txt", "w").write("".join(f"file '{p}'\n" for p in vparts))
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{TMP}/vlist.txt",
                "-af", f"loudnorm=I=-14:TP=-1.5:LRA=11,apad=whole_dur={TOTAL:.3f}", "-ar", "48000", f"{TMP}/voz0.wav"], check=True)
if cfg.get("music"):
    mv = cfg.get("mvol", 0.32)
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{TMP}/voz0.wav", "-ss", str(cfg.get("mstart", 0)), "-i", cfg["music"],
                    "-filter_complex", f"[1:a]highpass=f=150,equalizer=f=2500:t=q:w=2:g=-8,volume={mv},afade=t=in:d=0.4,afade=t=out:st={TOTAL - 0.6:.3f}:d=0.6[m];[0:a][m]amix=inputs=2:duration=first:normalize=0,"
                    f"loudnorm=I=-14:TP=-1.5:LRA=11", "-t", f"{TOTAL:.3f}", "-ar", "48000", f"{TMP}/voz.wav"], check=True)
else:
    os.replace(f"{TMP}/voz0.wav", f"{TMP}/voz.wav")

def ts(x): return f"{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}"
CY = int(cfg.get("capy", .74) * 1920)
ass = ["[Script Info]", "ScriptType: v4.00+", "PlayResX: 1080", "PlayResY: 1920", "WrapStyle: 0", "", "[V4+ Styles]",
       "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding",
       cfg.get("legstyle", "Style: Leg,Inter ExtraBold,64,&H00FFFFFF,&H00FFFFFF,&H00141414,&H96000000,-1,0,0,0,100,100,0,0,1,3.4,2.5,5,90,90,0,1"),
       "Style: Box,Inter SemiBold,46,&H00151515,&H00151515,&H00FFFFFF,&H00FFFFFF,0,0,0,0,100,100,0,0,3,16,0,8,110,110,300,1",
       "Style: Hook,Inter Black,72,&H00FFFFFF,&H00FFFFFF,&H00141414,&H96000000,-1,0,0,0,100,100,0,0,1,3.6,3,8,80,80,190,1",
       "Style: Fim,Inter ExtraBold,60,&H00FFFFFF,&H00FFFFFF,&H00141414,&H96000000,-1,0,0,0,100,100,0,0,1,3.2,2.5,5,90,90,0,1",
       "", "[Events]", "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text"]
GOLD = "{\\c&H4FC8F2&}"
if cfg.get("keystyle") == "i": GOLD = "{\\i1}"
def hl(txt):
    return " ".join((GOLD + w + ("{\\i0}" if cfg.get("keystyle") == "i" else "{\\c&HFFFFFF&}")) if w.lower().strip(".,?!:;") in KEYS else w for w in txt.split(" "))
if cfg.get("hook"):
    ass.append(f"Dialogue: 1,{ts(0.0)},{ts(cfg.get('hookdur', 3.0))},Hook,,0,0,0,,{{\\fad(0,400)\\fscx92\\fscy92\\t(0,250,\\fscx100\\fscy100)}}{hl(cfg['hook'])}")
for n, p in enumerate(phr):
    s0 = p[0][0]; nx = phr[n + 1][0][0] if n + 1 < len(phr) else TOTAL
    e0 = nx - 0.03 if nx - p[-1][1] < 1.2 else p[-1][1] + 0.5
    if n + 1 == len(phr): e0 = min(p[-1][1] + 0.6, VEND + 0.1)
    txt = hl(" ".join(w[2] for w in p))
    if len(p) > 3:
        ws = txt.split(" "); h = (len(ws) + 1) // 2; txt = " ".join(ws[:h]) + "\\N" + " ".join(ws[h:])
    cy = CY
    for t_, sp_ in shots:
        if t_ <= s0 + 0.05:
            f_ = sp_[-1] if isinstance(sp_, list) and isinstance(sp_[-1], dict) else {}
            cy = int(f_.get("capy", cfg.get("capy", .74)) * 1920)
    ass.append(f"Dialogue: 0,{ts(s0)},{ts(e0)},Leg,,0,0,0,,{{\\pos(540,{cy})\\fad(70,90)\\fscx94\\fscy94\\t(0,140,\\fscx100\\fscy100)}}{txt}")
if cfg.get("box"):
    ass.append(f"Dialogue: 2,{ts(0.0)},{ts(TOTAL)},Box,,0,0,0,,{cfg['box']}")
if cfg.get("fim"):
    ass.append(f"Dialogue: 1,{ts(VEND + 0.15)},{ts(TOTAL)},Fim,,0,0,0,,{{\\pos(540,{int(cfg.get('fimy', .5) * 1920)})\\fad(300,0)}}{hl(cfg['fim'])}")
open(f"{TMP}/leg.ass", "w").write("\n".join(ass) + "\n")
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{TMP}/img.mp4", "-i", f"{TMP}/voz.wav",
                "-vf", f"ass={TMP}/leg.ass", "-c:v", "libx264", "-crf", "18", "-preset", "medium", "-pix_fmt", "yuv420p",
                "-c:a", "aac", "-b:a", "192k", "-t", f"{TOTAL:.3f}", "-movflags", "+faststart", OUT], check=True)
print(f"ok {OUT} {TOTAL:.1f}s · {len(files)} planos · {len(phr)} legendas")
