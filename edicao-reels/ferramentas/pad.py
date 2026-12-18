"""Trilha de fundo original (sem direitos autorais): acordes C-Am-F-G suaves + notas soltas. uso: python pad.py saida_raw.wav
Depois: ffmpeg -i saida_raw.wav -af "lowpass=f=3200,aecho=0.8:0.7:120|260|430:0.35|0.25|0.18,highpass=f=60,loudnorm=I=-20:TP=-2" -ac 2 -ar 48000 pad.wav"""
import numpy as np, wave, sys
sr=48000; L=4.0; dur=64
prog=[[130.81,261.63,329.63,392.0],[110.0,220.0,261.63,329.63],[87.31,174.61,220.0,261.63],[98.0,196.0,246.94,293.66]]
t=np.arange(int(sr*dur))/sr; out=np.zeros_like(t)
for k in range(int(dur/L)+1):
    ch=prog[k%4]; t0=k*L; m=(t>=t0-1.5)&(t<t0+L+1.5); tt=t[m]-t0
    env=np.clip(np.minimum((tt+1.5)/2.5,(L+1.5-tt)/2.5),0,1)**2; s=np.zeros_like(tt)
    for j,f in enumerate(ch):
        a=0.5 if j==0 else 0.28
        for det in (-0.6,0.6): s+=a*np.sin(2*np.pi*(f+det)*tt)
        s+=0.06*np.sin(2*np.pi*2*f*tt)
    out[m]+=s*env
for k in range(int(dur/L)):
    ch=prog[k%4]
    for b in range(4):
        f=ch[1+b%3]*2; t0=k*L+b*1.0+0.02; m=(t>=t0)&(t<t0+2.5); tt=t[m]-t0
        out[m]+=0.12*np.sin(2*np.pi*f*tt)*np.exp(-tt*2.2)*(1-np.exp(-tt*80))
out=out/np.abs(out).max()*0.7; out*=np.minimum(1,np.minimum(t/2,(dur-t)/3))
w=wave.open(sys.argv[1],"wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
