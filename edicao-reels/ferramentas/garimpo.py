"""Garimpo de frases: lista os trechos de uma transcrição com mais cara de Reel viral.
uso:  python -I garimpo.py words_m.json [--min 8] [--max 25] [--top 15]
Ele só faz a pré-seleção com regras simples. Quem decide é quem lê: a frase tem de se sustentar sozinha,
fazer sentido sem contexto e dizer algo que a pessoa queira mandar para alguém.
Cada linha sai pronta para virar um trecho de "voice": [fonte, inicio, fim].
"""
import json, re, sys

arg = sys.argv[1:]; f = arg[0]
opt = lambda k, d: float(arg[arg.index(k) + 1]) if k in arg else d
MIN, MAX, TOP = opt("--min", 8), opt("--max", 25), int(opt("--top", 15))

ws = sorted([w for s in json.load(open(f)) for w in s["words"]], key=lambda w: w["s"])
# frases: quebra em pontuação final ou pausa longa
fr, cur = [], []
for j, w in enumerate(ws):
    cur.append(w); nx = ws[j + 1] if j + 1 < len(ws) else None
    if w["w"].strip().endswith((".", "?", "!")) or nx is None or nx["s"] - w["e"] > 0.7:
        fr.append(cur); cur = []

VOCE = r"\b(você|vc|te|tua|teu|seu|sua|tu)\b"
ABS = r"\b(nunca|sempre|ninguém|todo mundo|ninguem|jamais|nada|tudo|todos|só|único|verdade)\b"
CONTRASTE = r"\b(mas|porém|só que|não é|é que|ao invés|em vez)\b"
ORDEM = r"^(não|para|pare|seja|faça|escolha|cuide|trabalh|lembr|observ|comece|aprenda|entenda|olha)"
MULETA = r"\b(né|tipo|aí|então|é\.\.\.|hum|ééé|ahn)\b"

def nota(txt, dur, nfr):
    t = txt.lower(); n = 0.0; por = []
    if re.search(VOCE, t): n += 2; por.append("fala com você")
    if "?" in txt[:80]: n += 1.5; por.append("pergunta")
    if re.search(ORDEM, t): n += 1.5; por.append("começa com ordem")
    if re.search(ABS, t): n += 1; por.append("frase absoluta")
    if re.search(CONTRASTE, t): n += 1; por.append("contraste")
    if re.search(r"\d", t): n += .5; por.append("número")
    m = len(re.findall(MULETA, t)); n -= m * .7
    if m: por.append(f"{m} muleta(s)")
    pal = len(txt.split()); n += max(0, 2 - abs(pal / max(nfr, 1) - 9) / 6); n -= 0.3 * max(0, nfr - 3)
    if 12 <= dur <= 20: n += 1
    return n, por

cand = []
for i in range(len(fr)):
    for j in range(i, min(i + 5, len(fr))):
        a, b = fr[i][0]["s"], fr[j][-1]["e"]; d = b - a
        if d < MIN: continue
        if d > MAX: break
        txt = " ".join(w["w"].strip() for k in range(i, j + 1) for w in fr[k])
        n, por = nota(txt, d, j - i + 1)
        cand.append((n, a, b, txt, por))
cand.sort(key=lambda c: -c[0]); usados = []
for n, a, b, txt, por in cand:
    if any(a < ub and b > ua for ua, ub in usados): continue
    usados.append((a, b))
    print(f"[{n:4.1f}] {a:7.2f}-{b:7.2f} ({b - a:4.1f}s)  {txt}\n        → {', '.join(por) or '-'}")
    if len(usados) >= TOP: break
