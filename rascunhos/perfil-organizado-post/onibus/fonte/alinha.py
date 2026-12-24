# junta o texto certo com o tempo de cada palavra ouvida
import json,re,difflib,unicodedata
d=json.load(open('tempos.json'));W=json.load(open('palavras.json'))
n=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
for L in d['T']:
    ws=L['leg'].split();tot=sum(len(w)+(4 if w[-1] in '.,:?' else 1.5) for w in ws);t=L['a'];P=[]
    for w in ws: P.append([w,round(t,2)]);t+=(L['b']-L['a'])*(len(w)+(4 if w[-1] in '.,:?' else 1.5))/tot
    C=[x for x in W if L['a']-.25<x[0]<L['b']]
    for m in difflib.SequenceMatcher(None,[n(w) for w in ws],[n(x[2]) for x in C],autojunk=False).get_matching_blocks():
        for k in range(m.size):
            c=C[m.b+k][0]
            if abs(c-P[m.a+k][1])<.6: P[m.a+k][1]=c
    P[0][1]=L['a']
    for i in range(1,len(P)): P[i][1]=round(max(P[i][1],P[i-1][1]+.05),2)
    # blocos de ate 3 palavras
    B=[];b=[]
    for w,s in P:
        b.append([w,s])
        if w[-1] in '.,:?' or (len(b)>=3) or sum(len(x[0]) for x in b)>=15: B.append(b);b=[]
    if b:
        if B and len(b)==1 and len(B[-1])<4 and B[-1][-1][0][-1] not in '.,:?': B[-1]+=b
        else: B.append(b)
    L['B']=B
open('dados.js','w').write('const DADOS='+json.dumps(d,ensure_ascii=False))
