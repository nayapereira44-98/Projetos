# trilha original, feita por código: nada de música de terceiros
import numpy as np,wave,sys
R=44100;T=28;N=R*T;m=np.zeros(N);rg=np.random.default_rng(4)
def bota(s,t,g=1):
    i=int(t*R)
    if i<N: s=s[:N-i]; m[i:i+len(s)]+=s*g
tt=lambda d:np.arange(int(R*d))/R
def filtro(x,f): # passa-baixa por FFT
    F=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(F/(1+(q/f)**4),len(x))
def plim(f,d=.5): t=tt(d);return (np.sin(6.283*f*t)+.35*np.sin(6.283*f*4*t)*np.exp(-t*30))*np.exp(-t*8)*np.minimum(1,t*400)
def bumbo(): t=tt(.3);return np.sin(6.283*(48*t+9*(1-np.exp(-t*32))/3.2))*np.exp(-t*11)
def baixo(f,d=.42): t=tt(d);return np.tanh(1.6*np.sin(6.283*f*t))*np.exp(-t*4.5)*np.minimum(1,t*200)*np.minimum(1,(d-t)*60)
def chi(): t=tt(.05);x=rg.standard_normal(len(t));return (x-filtro(x,7000))*np.exp(-t*90)
def palma(): t=tt(.18);x=rg.standard_normal(len(t));return (filtro(x,4200)-filtro(x,900))*np.exp(-t*24)
def pop(f=420): t=tt(.13);return np.sin(6.283*(f*t+f*2.6*t*t))*np.exp(-t*30)
def tec(): t=tt(.03);x=rg.standard_normal(len(t));return (x-filtro(x,1800))*np.exp(-t*190)
def onda(d,a=300,b=2600): # água/vento
    t=tt(d);x=rg.standard_normal(len(t));e=np.sin(np.pi*t/d)**1.6;k=t/d;return (filtro(x,a)*3*(1-k)+filtro(x,b)*k)*e
def splash(): t=tt(1.1);x=rg.standard_normal(len(t));return (filtro(x,3600)*np.exp(-t*5.5)+filtro(x,700)*np.exp(-t*3))*np.minimum(1,t*150)
def bolha(): f=rg.uniform(500,1100);t=tt(.09);return np.sin(6.283*(f*t+f*3*t*t))*np.exp(-t*42)
# 1. tique-taque e mensagens
for i in range(8): bota(tec(),i*.2,.5 if i%2 else .8)
bota(plim(220,1.4),0,.25)
for i,a in enumerate([1.65,2.35,2.75,3.05,3.3,3.52,3.72]): bota(plim(880*2**([0,3,-2,5,3,7,8][i]/12),.35),a,.3);bota(pop(),a,.35)
t=tt(2.6);bota(np.sin(6.283*55*t)*(t/2.6)**2*np.minimum(1,(2.6-t)*8),1.8,.4)
# 2. afunda
bota(onda(1.8,260,2200),4.1,.75);t=tt(3);bota(np.sin(6.283*np.cumsum(110-22*t)/R)*np.exp(-t*.6)*np.minimum(1,t*3)*np.minimum(1,(3-t)*2),5.2,.3)
for i in range(22): bota(bolha(),6.6+rg.random()*1.8,.13)
# 3. volta à tona: 120 bpm
bota(onda(.6,900,6000),8.1,.5);bota(splash(),8.65,.65)
AC=[(110,(220,262,330,392)),(87.3,(175,220,262,330)),(130.8,(196,262,330,392)),(98,(196,247,294,392))]
for k in range(18): # compassos de 1 s, a partir de 9 s
    a=9+k;f,ns=AC[(k//2)%4]
    if a>=25.0: bota(plim(ns[k%4]*2,1),a,.16);continue
    bota(bumbo(),a,.8);bota(bumbo(),a+.5,.62);bota(baixo(f),a+.25,.34);bota(baixo(f),a+.75,.3)
    if k>1: bota(palma(),a+.5,.34)
    for j in range(4): bota(chi(),a+j*.25+(0 if j%2 else .0),.09 if j%2 else .05)
    for j,n in enumerate((0,2,1,3) if k%2 else (3,1,2,0)): bota(plim(ns[n]*2,.35),a+j*.25,.15)
# efeitos da imagem
for i in range(31): bota(tec(),10.75+i*1.05/31,.4)
bota(pop(300),11.86,.6)
for i in range(7): bota(plim(1046+i*90,.12),12.25+i*.07,.12)
bota(plim(1568,.9),12.85,.28)
for i in range(13): bota(tec(),14.1+i*.45/13,.4)
bota(onda(.22,1500,6000),14.7,.5);bota(pop(520),15.15,.6)
bota(pop(200),17.62,.7);bota(onda(.35,800,5000),18.42,.45);bota(plim(1318,.7),18.8,.25)
for i in range(5): bota(pop(260+70*i),20+i*.4,.55);bota(bumbo(),20+i*.4,.35)
for a in(10.35,13.85,16.95): bota(onda(.45,500,5000),a,.4)
bota(splash(),21.95,.75)
bota(plim(523,1.6),23.35,.3);bota(plim(659,1.6),23.42,.24);bota(plim(784,1.6),23.49,.22)
bota(onda(.6,500,4000),24.65,.35);bota(pop(400),25.05,.45)
for i,f in enumerate((523,659,784,1046)): bota(plim(f,1.8),26+i*.09,.2)
w=rg.standard_normal(N);am=filtro(w,520)*3*np.interp(np.arange(N)/R,[0,4,5.5,8.3,8.8,21.8,22.4,27.2,28],[0,0,.05,.05,0,0,.035,.035,0]);m+=am
# embaixo d'água, tudo abafado
i0,i1=int(5.2*R),int(8.2*R);m[i0:i1]=filtro(m,900)[i0:i1]
m*=np.interp(np.arange(N)/R,[0,.01,27.4,28],[0,1,1,0]);m=np.tanh(m/np.max(np.abs(m))*2.2);m=m/np.max(np.abs(m))*.82
d=int(.011*R);e=np.concatenate([np.zeros(d),m[:-d]]);L=.88*m+.12*e;Rr=.88*m-.12*e
with wave.open(sys.argv[1],'w') as o: o.setnchannels(2);o.setsampwidth(2);o.setframerate(R);o.writeframes((np.stack([L,Rr],1).clip(-1,1)*32000).astype('<i2').tobytes())
