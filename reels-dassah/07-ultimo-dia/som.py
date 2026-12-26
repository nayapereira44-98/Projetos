# python som.py voz tomada   | mistura narração, trilha e efeitos
import numpy as np,wave,sys,subprocess,json
P=json.load(open(f'tk/{sys.argv[1]}-{sys.argv[2]}.json'));w=lambda i,j:P[i]['p'][j][1]+.25;F=P[7]['b']+.25;T=F+2.3
R=48000;N=int(R*T);m=np.zeros(N);fx=np.zeros(N);rg=np.random.default_rng(7)
def bota(b,s,t,g=1):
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
fone,prod,quer,noite,manha,susto,ai,calma,fi=w(1,0)-.22,w(2,0)-.12,w(3,0)-.12,P[3]['b']+.3,w(4,4)-.05,w(4,9)-.08,w(5,0)-.18,w(6,0)-.12,w(6,13)-.12
b=.3;k=0;t=0
while t<T-1.4:
    f,n=AC[(k//16)%4]
    pausa=w(0,13)-.1<t<fone or w(1,7)-.2<t<prod or w(4,8)-.05<t<calma
    calmo=noite-.1<t<manha
    if calmo:
        if k%2==0: bota(m,mar(n[(k//2)%4],.8),t,.16)
    elif not pausa:
        if k%4==0: bota(m,bx(f*(1 if k%8==0 else 1.5)),t,.55)
        pt=(0,None,2,1,None,3,2,None)[k%8] if t<calma else (0,2,1,3,2,1,3,2)[k%8]
        if pt is not None: bota(m,mar(n[pt]*2),t,.2)
        if (prod<t<noite or t>calma) and k%2: bota(m,chi(),t,.05)
    t+=b;k+=1
def desce(t0,g=.13): t=tt(1);bota(fx,np.sin(6.283*(330*t-70*t*t))*np.exp(-t*3)*np.minimum(1,t*30)*np.minimum(1,(1-t)*9),t0,g)
def arp(t0,g=.24):
    for i in range(4): bota(fx,mar((523,659,784,1046)[i],1.2),t0+i*.07,g)
for a in(fone,prod,quer,noite,manha,calma,fi): bota(fx,vento(.42),a,.2)
bota(fx,vento(.35,900,5000),w(0,6)-.05,.22);bota(fx,pop(170),w(0,6)+.35,.4)
bota(fx,pop(200),w(0,13)-.05,.5)
for i in range(3): bota(fx,mar(392-40*i,.3),w(0,13)+.05+i*.12,.2)
for i in range(9): bota(fx,tec(),w(1,0)+i*.08+rg.uniform(0,.03),.4)
for i in range(8): bota(fx,tec(),w(1,1)+i*.06,.3)
for i in range(10): bota(fx,tec(),w(1,2)+i*.095+rg.uniform(0,.03),.4)
bota(fx,pop(420),w(1,6)-.05,.45);desce(w(1,8)+.35,.1);bota(fx,pop(620),w(1,8)+.2,.3)
for i in range(8): bota(fx,pop(360+i*45),w(2,7)-.1+i*.09,.2);bota(fx,pop(700+i*30),w(2,12)-.1+i*.07,.1)
bota(fx,pop(260),w(2,14)-.08,.5);bota(fx,mar(988,.6),w(2,14)-.02,.25);bota(fx,mar(1318,.8),w(2,14)+.08,.22)
arp(quer+.05,.2);bota(fx,pop(480),w(3,1)-.05,.3);bota(fx,pop(330),w(3,7)-.05,.35);bota(fx,vento(.8,300,1500),w(3,6)-.05,.15)
bota(fx,vento(.4,900,6000),w(4,0)+.05,.3)
for i in(0,1,3): # passarinho da manhã
    t_=tt(.09);bota(fx,np.sin(6.283*(2300*t_+5200*t_*t_))*np.sin(np.pi*t_/.09),w(4,1)+.1+i*.12,.06)
bota(fx,pop(480),w(4,6)-.05,.3)
t_=tt(w(4,9)-w(4,8)-.15);bota(fx,np.sin(6.283*(180*t_+90*t_*t_))*np.linspace(0,1,len(t_))**2*np.minimum(1,(t_[-1]-t_)*40),w(4,8)+.05,.08)
t_=tt(1.1);bota(fx,np.sin(6.283*(95*t_-22*t_*t_))*np.exp(-t_*4),susto+.05,.75);bota(fx,spl(9),susto+.05,.3)
for f_ in(233,277,330): bota(fx,mar(f_,1),susto+.05,.18)
for i,f_ in enumerate((311,294,277)): bota(fx,mar(f_,.5),w(5,0)+i*.26,.2)
bota(fx,pop(420),w(6,7)-.1,.35)
t_=tt(.5);bota(fx,np.sin(6.283*(260*t_+620*t_*t_))*np.sin(np.pi*t_/.5)**.7,w(6,8)-.1,.14);bota(fx,vento(.45,900,6000),w(6,8)-.1,.25);bota(fx,pop(420),w(6,8)+.35,.35)
bota(fx,pop(260),w(6,16)-.1,.5);arp(w(6,16)-.05,.28);bota(fx,pop(520),w(7,1)-.05,.35);arp(F+.5,.24)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'tk/{sys.argv[1]}-{sys.argv[2]}.wav','-af','highpass=f=85,equalizer=f=3200:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=6:release=120,loudnorm=I=-16:TP=-2:LRA=7','-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32)
V=np.zeros(N);i=int(.25*R);v=v[:N-i];V[i:i+len(v)]=v
env=lp(np.abs(V),4);duck=1-.5*np.clip(env/ .06,0,1);fim=np.interp(np.arange(N)/R,[0,.02,T-.7,T],[0,1,1,0])
def grava(n,x):
    x=np.tanh(x*1.05)*fim;x=x/max(1,np.max(np.abs(x))/.9)
    with wave.open(n,'w') as o:o.setnchannels(2);o.setsampwidth(2);o.setframerate(R);o.writeframes((np.repeat(x[:,None],2,1)*32000).astype('<i2').tobytes())
grava(f'mix-{sys.argv[1]}.wav',V+(m*.3+fx*.42)*duck)
