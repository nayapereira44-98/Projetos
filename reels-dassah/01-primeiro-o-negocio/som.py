import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
sr=48000;D=21;n=sr*D;L=np.zeros((n,2));r=np.random.default_rng(3)
def put(x,t,g,p=0):
    i=int(t*sr);x=x[:n-i]*g;L[i:i+len(x),0]+=x*(1-p*.5);L[i:i+len(x),1]+=x*(1+p*.5)
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
def note(m,d=2.6):
    f=440*2**((m-69)/12);t=np.arange(int(d*sr))/sr
    y=sum(a*np.sin(2*np.pi*f*h*t*(1+.0003*h*h))*np.exp(-t*(1.6+1.3*h)) for h,a in[(1,1),(2,.4),(3,.14),(4,.05)])
    return y*np.minimum(1,t/.012)*np.minimum(1,(d-t)/.1)
# piano suave, 92 bpm
b=60/92;ch=[(45,57,60,64,67),(41,57,60,65,69),(48,55,60,64,67),(43,55,59,62,67)]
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
for t,d in[(2.2,.42),(2.75,.5),(9.0,.9),(12.6,.5),(13.08,.25)]:put(scratch(d),t,.11)
for t in(5.0,11.0,16.6):put(slide(),t,.24)
for t in(6.62,7.12,7.62,13.22):put(tap(),t+.12,.32)
L[-int(1.6*sr):]*=np.linspace(1,0,int(1.6*sr))[:,None]
L=np.tanh(L*1.3);L*=.8/abs(L).max();wavfile.write('a.wav',sr,(L*32767).astype('int16'))
