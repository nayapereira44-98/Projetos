# python som.py voz.wav completo.wav sem-voz.wav   | trilha e efeitos originais, feitos por código
import numpy as np,wave,sys,subprocess
import json,os
Z=json.loads(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'tempo.js')).read().split('=',1)[1]);T=Z['fim'];w=lambda i,j:Z['p'][i][j][1];PF=[a for a,_ in Z['ponte']];PC=[b for _,b in Z['ponte']]
R=44100;N=int(R*T);m=np.zeros(N);fx=np.zeros(N);rg=np.random.default_rng(7)
def bota(b,s,t,g=1):
    if b is fx: t=np.interp(t,PC,PF) # efeitos seguem os desenhos
    i=int(t*R)
    if 0<=i<N: s=s[:N-i];b[i:i+len(s)]+=s*g
tt=lambda d:np.arange(int(R*d))/R
def lp(x,f): F=np.fft.rfft(x);q=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(F/(1+(q/f)**4),len(x))
def mar(f,d=.5): t=tt(d);return (np.sin(6.283*f*t)+.3*np.sin(6.283*3.93*f*t)*np.exp(-t*28))*np.exp(-t*9)*np.minimum(1,t*350)
def bx(f,d=.38): t=tt(d);return np.sin(6.283*f*t)*np.exp(-t*7)*np.minimum(1,t*150)*np.minimum(1,(d-t)*50)
def chi(): t=tt(.05);x=rg.standard_normal(len(t));return (x-lp(x,6500))*np.exp(-t*95)
def pop(f=420): t=tt(.13);return np.sin(6.283*(f*t+f*2.6*t*t))*np.exp(-t*30)
def tec(): t=tt(.03);x=rg.standard_normal(len(t));return (x-lp(x,1800))*np.exp(-t*190)
def vento(d,a=400,b=4000): t=tt(d);x=rg.standard_normal(len(t));k=t/d;return (lp(x,a)*3*(1-k)+lp(x,b)*k)*np.sin(np.pi*k)**1.6
def spl(g=5.5): t=tt(.9);x=rg.standard_normal(len(t));return (lp(x,3200)*np.exp(-t*g)+lp(x,700)*np.exp(-t*3.5))*np.minimum(1,t*150)
AC=[(65.4,(262,330,392,523)),(55,(220,262,330,440)),(87.3,(262,349,440,523)),(98,(247,294,392,494))]
b=.3;k=0;t=0
while t<T-1.6:
    c=np.interp(t,PF,PC);f,n=AC[(k//16)%4];tenso=5.9<c<9;pausa=13.3<c<15.2 or 45.2<c<45.7 or 49.4<c<51.3
    if not pausa:
        if k%4==0: bota(m,bx(f*(1 if k%8==0 else 1.5)),t,.55)
        pt=(0,None,2,1,None,3,2,None)[k%8] if c<35 else (0,2,1,3,2,1,3,2)[k%8]
        if pt is not None and not tenso: bota(m,mar(n[pt]*2),t,.2)
        if c>21.9 and k%2: bota(m,chi(),t,.05)
    elif c>49: bota(m,tec(),t,.35)
    t+=b/1;k+=1
bota(fx,vento(.3,900,5000),1.0,.3);bota(fx,pop(260),2.1,.4);bota(fx,spl(9),2.2,.3)
for i in(1,3,5,7): bota(fx,vento(.45,900,5000),w(1,i)-.1,.12);bota(fx,spl(),w(1,i)+.38,.32)
bota(fx,vento(1.6,250,1600),6.2,.3)
for i in range(2): t=tt(.16);bota(fx,np.tanh(3*np.sin(6.283*(900*t-900*t*t)))*np.exp(-t*14)*np.minimum(1,t*90),7.7+i*.22,.12) # patinho
for a in(9.05,12.05,15.15,21.85,28.25,31.95,34.95,43.4,49.4,51.32): bota(fx,vento(.42),a,.2)
for a in(9.86,10.3,29.7,30.55,31.05,31.62,33.55): bota(fx,pop(480),a,.35)
for i in range(4): bota(fx,mar((523,659,784,1046)[i],.7),13.45+i*.08,.22)
t=tt(1);bota(fx,np.sin(6.283*(330*t-70*t*t))*np.exp(-t*3)*np.minimum(1,t*30)*np.minimum(1,(1-t)*9),14.5,.13) # decepção
for i in range(3): bota(fx,pop(560),18.8+i*.35,.25);bota(fx,mar(392-40*i,.3),20.1+i*.25,.2)
bota(fx,vento(.35,900,6000),22.65,.3);bota(fx,pop(170),23.05,.5)
for a in(25.35,26.2): bota(fx,mar(988,.35),a,.25)
bota(fx,bx(147,.3),27.2,.5);bota(fx,vento(.5,900,6000),34.2,.3)
for i in range(30): bota(fx,pop(330+i*14),36.05+i*.035,.12)
for a in(38.84,39.48,40.08,w(11,7)-.1,w(11,8)-.1,w(11,12)-.1): bota(fx,pop(420),a,.35)
for i in range(4): bota(fx,mar((523,659,784,1046)[i],1.2),45.42+i*.07,.28)
bota(fx,spl(),45.7,.4);bota(fx,pop(520),46.8,.35);bota(fx,spl(),51.35,.5)
for i in range(4): bota(fx,mar((523,659,784,1046)[i],1.6),52.5+i*.1,.24)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-af','highpass=f=85,equalizer=f=3200:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=6:release=120,loudnorm=I=-16:TP=-2:LRA=7','-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32)
V=np.zeros(N);V[:min(N,len(v))]=v[:N]
env=lp(np.abs(V),4);duck=1-.5*np.clip(env/ .06,0,1);fim=np.interp(np.arange(N)/R,[0,.02,T-.7,T],[0,1,1,0])
def grava(n,x):
    x=np.tanh(x*1.05)*fim;x=x/max(1,np.max(np.abs(x))/.9)
    with wave.open(n,'w') as o:o.setnchannels(2);o.setsampwidth(2);o.setframerate(R);o.writeframes((np.repeat(x[:,None],2,1)*32000).astype('<i2').tobytes())
grava(sys.argv[2],V+(m*.3+fx*.42)*duck);grava(sys.argv[3],m*.42+fx*.55)
