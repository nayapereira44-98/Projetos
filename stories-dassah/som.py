# python som.py  | trilha leve e efeitos dos vídeos, tudo gerado aqui
import numpy as np,wave
R=48000;rg=np.random.default_rng(3)
tt=lambda d:np.arange(int(R*d))/R
def mar(f,d=.8): t=tt(d);return (np.sin(6.283*f*t)+.3*np.sin(6.283*3.93*f*t)*np.exp(-t*28))*np.exp(-t*8)*np.minimum(1,t*350)
def pop(f=420): t=tt(.13);return np.sin(6.283*(f*t+f*2.6*t*t))*np.exp(-t*30)
def tec(): t=tt(.03);x=rg.standard_normal(len(t));return np.diff(x,prepend=0)*np.exp(-t*190)*.5
V={'28-12_2':(9.5,[(a,'pop') for a in(1,3.5,6)]+[(a+.25+k*.09,'tec') for a,n in((1,8),(3.5,18),(6,12)) for k in range(n)]),
'30-12_2':(10.5,[(.6,'pop'),(.9,'pop'),(1.9,'pop'),(4.6,'cai'),(6.6,'ding')]),
'02-01_2':(11.5,[(.7,'pop'),(2,'pop'),(2.9,'cai'),(4.5,'pop'),(7,'pop'),(8.2,'ding')]),
'03-01_2':(11,[(1.2,'pop'),(1.7,'tec'),(3.8,'pop'),(4.6,'ding'),(7,'pop'),(9,'ding')])}
AC=[(262,330,392,523),(220,262,330,440),(262,349,440,523),(247,294,392,494)]
for k,(T,ev) in V.items():
    N=int(R*T);m=np.zeros(N)
    def bota(s,t,g):
        i=int(t*R)
        if 0<=i<N: s=s[:N-i];m[i:i+len(s)]+=s*g
    t=0;j=0
    while t<T-.9:
        n=AC[(j//8)%4];pt=(0,2,1,3,2,None,1,2)[j%8]
        if pt is not None: bota(mar(n[pt]),t,.16)
        if j%4==0: bota(mar(n[0]/2,1.2),t,.24)
        t+=.32;j+=1
    for a,e in ev:
        if e=='pop': bota(pop(),a,.4)
        elif e=='tec': bota(tec(),a+rg.uniform(0,.02),.3)
        elif e=='ding': [bota(mar(f,1),a+i*.08,.24) for i,f in enumerate((523,659,784))]
        else: [bota(mar(f,.5),a+i*.14,.24) for i,f in enumerate((392,349,294))]
    m*=np.interp(np.arange(N)/R,[0,.02,T-.6,T],[0,1,1,0]);m=m/abs(m).max()*.7
    w=wave.open(k+'.wav','wb');w.setparams((1,2,R,N,'NONE',''));w.writeframes((m*32767).astype('<i2').tobytes());w.close()
