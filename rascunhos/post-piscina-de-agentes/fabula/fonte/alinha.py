# python alinha.py tomada.ts.json   guarda em tempo.js a hora de cada palavra da nova fala e a ponte até o relógio dos desenhos
import json,sys,re
Z=json.loads(open('tempo.js').read().split('=',1)[1]);C=Z['p'];D=json.load(open(sys.argv[1]))
q=[];W=D['pal'];i=0
while i<len(W):
    if W[i][0]=='I' and W[i+1][0].startswith('A'): q.append(['IA,',W[i][1],W[i+1][2]]);i+=2
    else: q.append(W[i]);i+=1
n=lambda s:re.sub(r'\W','',s.lower());assert len(q)==sum(map(len,C)),(len(q),sum(map(len,C)))
F=[];M=[];k=0;A=[[0,0]]
for l,(a,b) in zip(C,Z['m']):
    g=q[k:k+len(l)];k+=len(l)
    for x,y in zip(l,g): assert n(x[0])==n(y[0]) or x[0]=='30',(x,y)
    F.append([[x[0],round(max(0,y[1]),2)] for x,y in zip(l,g)]);M.append([round(max(0,g[0][1]),2),round(g[-1][2],2)])
    for j,(x,y) in enumerate(zip(l,g)):
        if (j==0 or l[j-1][0][-1] in '.,:?') and x[1]-A[-1][1]>.3 and y[1]-A[-1][0]>.3: A.append([round(y[1],2),x[1]])
    if g[-1][2]-A[-1][0]>.3 and b-A[-1][1]>.3: A.append([round(g[-1][2],2),b])
fim=round(M[-1][1]+1.6,2);A.append([fim,54.6])
# curva suave (cúbica monótona) entre as âncoras, para o desenho não dar trancos
import numpy as np
X,Y=map(np.array,zip(*A));h=np.diff(X);d=np.diff(Y)/h;g=np.r_[d[0],[2*a*b/(a+b) for a,b in zip(d,d[1:])],d[-1]]
def curva(t): i=min(np.searchsorted(X,t,'right')-1,len(h)-1);u=(t-X[i])/h[i];return Y[i]*(1+2*u)*(1-u)**2+h[i]*g[i]*u*(1-u)**2+Y[i+1]*u*u*(3-2*u)+h[i]*g[i+1]*u*u*(u-1)
A=[[round(t,3),round(float(curva(t)),3)] for t in sorted(set(np.arange(0,fim,.1).round(3))|set(X))]
assert all(b[1]>a[1] for a,b in zip(A,A[1:]))
Z=dict(m=Z['m'],p=C,fala=dict(m=M,p=F),ponte=A,fim=fim);open('tempo.js','w').write('window.TEMPO='+json.dumps(Z,ensure_ascii=False))
print(fim,len(A)) #'ritmo dos desenhos:',[round((b[1]-a[1])/(b[0]-a[0]),2) for a,b in zip(A,A[1:])])
