import sys,numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
sr=48000;
E,D,F={'gemma':((3.94,6.82,9.11,12.72,14.65,16.81,20.3),24.5,'gemma1'),'larissa':((4.44,7.94,10.38,14.51,16.66,19.12,23.42),28,'larissa1')}[sys.argv[1]];et,ob,pa,ai,ca,fim,q0=E
n=int(sr*D);L=np.zeros((n,2));r=np.random.default_rng(3)
def put(x,t,g,p=0):
    i=int(t*sr);x=x[:n-i]*g;L[i:i+len(x),0]+=x*(1-p*.5);L[i:i+len(x),1]+=x*(1+p*.5)
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
def note(m,d=2.6):
    f=440*2**((m-69)/12);t=np.arange(int(d*sr))/sr
    y=sum(a*np.sin(2*np.pi*f*h*t*(1+.0003*h*h))*np.exp(-t*(1.6+1.3*h)) for h,a in[(1,1),(2,.4),(3,.14),(4,.05)])
    return y*np.minimum(1,t/.012)*np.minimum(1,(d-t)/.1)
# piano suave, 108 bpm
b=60/108;ch=[(43,55,59,62,67),(40,55,59,64,67),(48,55,60,64,67),(38,57,62,66,69)]
i=0;t=0
while t<D-1.5:
    c=ch[(i//8)%4];s=i%8
    if s==0:put(note(c[0]),t,.17)
    if s==4:put(note(c[0]+7 if c[0]<46 else c[0]-5),t,.09)
    put(note(c[1:][[0,2,1,3,2,1,3,2][s]]+(12 if s in(3,6) else 0),1.8),t+(.012 if s%2 else 0),.075 if s%2 else .1,[-.4,.3][s%2]);i+=1;t+=b/2
def scratch(d):
    x=bp(r.normal(size=int(d*sr)),1800,6500);q=np.linspace(0,1,len(x));return x*np.sin(np.pi*q)**.5*(.65+.35*np.sin(2*np.pi*13*q*d+np.sin(9*q)))
def slide(d=.6):
    x=bp(r.normal(size=int(d*sr)),500,3200);q=np.linspace(0,1,len(x));return x*q**.6*(1-q)**1.6*2.2
def tap():
    t=np.arange(int(.16*sr))/sr;return np.sin(2*np.pi*(130*t-120*t*t))*np.exp(-t*38)+.35*bp(r.normal(size=len(t)),900,4000)*np.exp(-t*70)
put(scratch(.6),pa+.25,.09)
for i in range(6):put(scratch(.2),ca+.75+i*.13,.06)
for t in(et-.2,ob-.15,ai-.15,fim-.1,q0-.25):put(slide(.65),t,.18)
L[-int(1.6*sr):]*=np.linspace(1,0,int(1.6*sr))[:,None]
# narração: Cartesia, voz "Gemma - Decisive Agent", sotaque pt-BR (falas em narracao.py)
from scipy.ndimage import maximum_filter1d,uniform_filter1d
import sys
x=np.frombuffer(open(f'tk/{F}.wav','rb').read()[100:],'<i2').astype(float)/32768  # gravação corrida, sem tratamento de tom
vo=np.zeros(n);vo[int(.25*sr):int(.25*sr)+len(x)]=x;vo*=.9/abs(vo).max()
vo*=.85/abs(vo).max()
duck=uniform_filter1d(maximum_filter1d((abs(vo)>.02).astype(float),int(.5*sr)),int(.25*sr))
L=np.tanh(L*1.3);L*=.8/abs(L).max();L*=(.42-.27*duck)[:,None]
act=abs(vo)>.02;rm=lambda x:20*np.log10(np.sqrt((x**2).mean()));print('voz',rm(vo[act]),'fundo',rm(L[act]))
L+=vo[:,None];L*=.89/abs(L).max();wavfile.write(sys.argv[1]+'-mix.wav',sr,(L*32767).astype('int16'))
