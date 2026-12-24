import numpy as np,wave
R=44100;N=27*R;L=np.zeros(N+R);X=np.zeros(N+R);g=np.random.default_rng(3)
def put(t,s,v=1,p=0):
    i=int(t*R);s=s[:N+R-i];L[i:i+len(s)]+=s*v*(1-max(0,p));X[i:i+len(s)]+=s*v*(1+min(0,p))
T=lambda d:np.arange(int(d*R))/R
def filt(x,k):
    return np.convolve(x,np.hanning(k)/np.hanning(k).sum(),'same')
def tecla(): 
    t=T(.05);return (filt(g.normal(size=len(t)),5)*np.exp(-t*160)+.5*np.sin(2*np.pi*(170+g.random()*40)*t)*np.exp(-t*90))
def papel(d=.45):
    t=T(d);n=g.normal(size=len(t));return (filt(n,9)-filt(n,60))*np.sin(np.pi*t/d)**2*(1+.5*np.sin(40*t))
def batida(f=52,d=.45):
    t=T(d);return np.sin(2*np.pi*(f*t+ 45/30*(1-np.exp(-30*t))))*np.exp(-t*9)
def nota(f,d=1.3):
    t=T(d);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*5)+.12*np.sin(6*np.pi*f*t)*np.exp(-t*9))*np.exp(-t*3.6)*np.minimum(1,t*300)
def pop(f=500):
    t=T(.12);return np.sin(2*np.pi*(f*t+900*t*t))*np.exp(-t*40)
for i in range(18): put(.2+i*1.05/18+g.random()*.02,tecla(),.55,g.random()-.5)
for i in range(18): put(2+i*.55/18,tecla(),.32,.2)
for i in range(29): put((24.3+i*.8/18 if i<18 else 25.7+(i-18)*.45/11)+g.random()*.01,tecla(),.5,g.random()-.5)
for t in(.9,1.9): put(t,tecla(),.9)
for t in(4.3,4.75,5.95,13.7,17.8,21.8,23.25): put(t-.05,papel(),1.5,.2)
for t in(5.05,6.35,8.7,14.3,18.2,22.2): put(t,batida(),.75)
put(6.9,papel(.3),1.6);put(8.7,papel(.45),1.2)
for i in range(10): put(8+.7*(i/10)**.8,pop(420+i*40),.14)
for t,f in((10.05,520),(10.8,640),(12.1,760)): put(t,pop(f),.42)
for i in range(4): put(14.65+i*.08,pop(330+i*50),.3,-.3);put(15.4+i*.08,pop(420+i*60),.3,.3)
for i in range(14): put(18.2+.72*(i/14),pop(600+i*20),.09)
put(19.35,batida(40,.6),.8)
# base original: pulso e notas (96 bpm), entra no "Respira" e sai no fim
b=60/96;A=[(220,277.18,329.63),(184.99,220,277.18),(146.83,220,293.66),(164.81,246.94,329.63)]
t=3.35;i=0
while t<23.6:
    c=A[(i//8)%4]
    if i%2==0: put(t,batida(48,.35),.33)
    put(t,nota(c[i%3]*(2 if i%4==3 else 1)),.13,.5*np.sin(i))
    if i%8==0: put(t,nota(c[0]/2,2.8),.2)
    t+=b/2;i+=1
for f in(220,277.18,329.63,440): put(26.15,nota(f,1.6),.1)
q=np.stack([L,X],1)[:N];q=np.tanh(q*1.1);q=q/abs(q).max()*.8;q[-2000:]*=np.linspace(1,0,2000)[:,None]
w=wave.open('som.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((q*32767).astype('<i2').tobytes())
