# junta as frases escolhidas; na Gemma, amplia em 30% as subidas e descidas do tom
import sys,numpy as np,parselmouth
from parselmouth.praat import call
from scipy.io import wavfile
sr=48000;AT=dict(a=.2,b=3.9,c=7.0,d=11.2,e=15.9,f=20.9)
SEL={'gemma':(['h0_x1','b1_x1','c0_x0','d1_x1','e1_x0','f1_x0'],1.3)}
def tom(x):
    p=parselmouth.Sound(x,sr).to_pitch(0.01,120,500).selected_array['frequency'];v=p[p>0];st=12*np.log2(v/np.median(v));return st.std()
for nome,(fs,k) in SEL.items():
    vo=np.zeros(sr*24);r=[]
    for f in fs:
        x=np.frombuffer(open(f'frases/{f}.wav','rb').read()[100:],'<i2').astype(float)/32768;a=tom(x)
        if k>1:
            s=parselmouth.Sound(x,sr);m=call(s,'To Manipulation',.01,120,500);t=call(m,'Extract pitch tier');med=call(s.to_pitch(.01,120,500),'Get quantile',0,0,.5,'Hertz')
            call(t,'Formula',f'{med}*(self/{med})^{k}');call([t,m],'Replace pitch tier');x=call(m,'Get resynthesis (overlap-add)').values[0]
        r.append((f[:4],round(a,1),round(tom(x),1)))
        on=abs(x)>.02;x=x*(.12/np.sqrt((x[on]**2).mean()));
        n=240;x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n);i=int(AT[f[0].replace('h','a')]*sr);vo[i:i+len(x)]+=x
    print(nome,r,round(abs(vo).max(),2));wavfile.write(f'{nome}.wav',sr,(vo/abs(vo).max()*.95*32767).astype('int16'))
