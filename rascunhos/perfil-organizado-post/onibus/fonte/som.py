import numpy as np,json,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
SR=48000;d=json.load(open('tempos.json'));D=d['D'];N=int(D*SR);A={x['id']:x for x in d['T']};r=np.random.default_rng(5)
v,_=sf.read('voz.wav');v=resample_poly(v,2,1)[:N];v=np.pad(v,(0,N-len(v)))
v=sosfilt(butter(2,80,'hp',fs=SR,output='sos'),v);v=v+.22*sosfilt(butter(2,[2500,7000],'bp',fs=SR,output='sos'),v)
M=np.zeros((N+SR*3,2));F=np.zeros((N+SR*3,2))
def put(B,t,s,g=1,p=0):
    i=int(max(0,t)*SR);s=s[:len(B)-i];B[i:i+len(s),0]+=s*g*(1-max(0,p));B[i:i+len(s),1]+=s*g*(1+min(0,p))
T=lambda q:np.arange(int(q*SR))/SR
mar=lambda f,q=.7:(lambda t:(np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*3.93*f*t)*np.exp(-t*22))*np.exp(-t*7)*np.minimum(1,t*600))(T(q))
def dedo(f,q=1.1):# corda pulsada
    n=int(SR/f);b=r.uniform(-1,1,n);b=np.convolve(b,np.ones(5)/5,'same');o=np.zeros(int(q*SR));o[:n]=b
    k=n
    while k<len(o):
        m=min(n,len(o)-k);a=o[k-n:k-n+m];o[k:k+m]=.994*.5*(a+np.roll(o[k-n:k],1)[:m]);k+=n
    return o*np.minimum(1,(len(o)-np.arange(len(o)))/2000)
ba=lambda f:(lambda t:np.sin(2*np.pi*f*t)*np.exp(-t*5)*np.minimum(1,t*200))(T(.5))
ch=lambda:(lambda t:sosfilt(butter(2,6000,'hp',fs=SR,output='sos'),r.normal(size=len(t)))*np.exp(-t*70))(T(.08))
bu=lambda:(lambda t:np.sin(2*np.pi*(55*t+3*(1-np.exp(-40*t))))*np.exp(-t*14))(T(.3))
hz=lambda m:440*2**((m-69)/12)
b=60/112
AL=[(48,[60,64,67,72]),(45,[57,60,64,69]),(53,[57,60,65,69]),(55,[59,62,67,71])];TR=[(45,[57,60,64,69]),(41,[57,60,65,69]),(38,[57,62,65,69]),(40,[56,59,64,68])]
def toca(t0,t1,H,cheio,mel):
    t=t0;i=0
    while t<t1-.05:
        c=H[(i//8)%4]
        if i%4==0: put(M,t,ba(hz(c[0]-12 if c[0]>50 else c[0])),.5)
        if i%2==1 or i%8==0: 
            for j,m in enumerate(c[1][:3]): put(M,t+j*.012,dedo(hz(m)),.17,.3)
        if mel and i%8 in(0,3,4,6): put(M,t,mar(hz(c[1][(i*5//2)%4]+12)),.17,-.35)
        if cheio:
            if i%4==0: put(M,t,bu(),.42)
            put(M,t,ch(),.05 if i%2 else .09,.2)
        t+=b/2;i+=1
q=lambda k:A[k]['a']-.06
toca(.1,q('vazio'),AL,1,1)
toca(q('vazio'),q('cor'),TR,0,0)
toca(q('cor'),A['mais']['a']+1.7,AL,1,1)
toca(A['mais']['a']+1.7,q('boca'),TR,0,0)
toca(q('mapa')+.9,q('letreiro'),TR,0,1)
toca(q('letreiro'),q('tempo'),AL,1,1)
toca(q('tempo'),q('dassah'),TR,0,0)
toca(q('dassah'),D-1.2,AL,1,1)
for m in(48,60,64,67,72,76): put(M,D-1.2,dedo(hz(m),1.2),.2)
# efeitos
def vento(q_=.32): t=T(q_);n=r.normal(size=len(t));return sosfilt(butter(2,[500,3500],'bp',fs=SR,output='sos'),n)*np.sin(np.pi*t/q_)**2
pop=lambda f=480:(lambda t:np.sin(2*np.pi*(f*t+1400*t*t))*np.exp(-t*38))(T(.13))
sino=lambda f=1320:(lambda t:(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*2.76*f*t))*np.exp(-t*6))(T(.8))
buz=lambda:(lambda t:sum(np.sin(2*np.pi*f*k*t)/k for f in(392,494) for k in(1,2,3))*np.minimum(1,t*80)*np.minimum(1,(.22-t)*60).clip(0))(T(.22))
for k in('placa','acena','cor','subiu','insta','po','tempo','dirigir'): put(F,q(k)-.08,vento(),.5)
put(F,A['placa']['a']+1.75,pop(),.35)
for i in range(16): put(F,q('motor')+.05+i*.062,sino(1900+(i%2)*300)[:3500],.07)
t=T(.8);put(F,q('motor')+1.5,np.sin(2*np.pi*(48*t+3*np.sin(2*np.pi*22*t)))*np.exp(-t*2.5)*(.6+.4*np.sign(np.sin(2*np.pi*22*t))),.3)
for k in(0,1): put(F,q('acena')+.35+k*.26,buz(),.045)
for i in range(70): put(F,q('palma')+.9+r.random()*1.4,sosfilt(butter(2,[900,4000],'bp',fs=SR,output='sos'),r.normal(size=1400)*np.exp(-np.arange(1400)/220)),.16,r.uniform(-.7,.7))
for i in range(6): put(F,q('cor')+i/4.2,pop(420+i*60),.22)
put(F,A['mais']['a']+1.75,np.concatenate([mar(196,.35),mar(185,.35),mar(174,.7)]),.3)
for k in range(3): # grilo
    for j in range(4): t=T(.035);put(F,q('boca')+1.35+k*.42+j*.05,np.sin(2*np.pi*4300*t)*np.sin(np.pi*t/.035),.07,.4)
put(F,q('mapa')+1.35,vento(.5),.7)
put(F,q('cheg')+.42,pop(300),.6)
for i in range(4): put(F,q('paradas')+.18+i*.2,pop(420+i*70),.35)
for i in range(8): put(F,q('dias')+.15+(i%4)*.07+(i//4)*.35,pop(600),.1)
put(F,q('letreiro')+2,sino(),.18);put(F,q('letreiro')+2.1,sino(1760),.15)
put(F,A['subiu']['b']-.15,sino(1050),.22);put(F,q('mais2')+.95,sino(1180),.18);put(F,q('mais2')+1.4,sino(1320),.18)
for i in range(3): put(F,A['conta']['a']+2.3+i*.35,pop(500+i*80),.25)
for i,x in enumerate((.35,1.45,2.35)): put(F,q('po2')+x,pop(420+i*90),.3)
put(F,q('po3')+1.3,sino(1320),.16)
put(F,q('dassah')+.25,sino(990),.16)
for k in(0,1): put(F,q('dirigir')+.75+k*.26,buz(),.04)
env=np.convolve(np.abs(v),np.ones(4800)/4800,'same');duck=1-.5*np.clip(env/.05,0,1)
M=M[:N]*duck[:,None];F=F[:N]
v=v/np.sqrt((v[np.abs(v)>.01]**2).mean())*.14;v=np.tanh(v*1.3)/1.3
x=v[:,None]+M*.36+F*.5;x[-9000:]*=np.linspace(1,0,9000)[:,None];x=x/np.abs(x).max()*.89;sf.write('som.wav',x,SR)
rms=lambda z:20*np.log10(np.sqrt((z**2).mean())+1e-9);k=env>.03;print('voz',rms(v[k]),'musica sob a voz',rms((M*.36)[k]),'efeitos',rms((F*.5)[k]))
