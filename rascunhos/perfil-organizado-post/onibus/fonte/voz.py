import numpy as np,json,soundfile as sf,onnxruntime as ort,re,sys
from kokoro_onnx.tokenizer import Tokenizer
from falas import F
tk=Tokenizer();o=ort.SessionOptions();o.intra_op_num_threads=4;S=ort.InferenceSession('k/m.onnx',o)
V={'d':'pf_dora','s':'pm_santa','a':'pm_alex'};V={k:np.fromfile(f'k/{v}.bin',np.float32).reshape(-1,1,256) for k,v in V.items()}
SR=24000
def fala(t,v,sp):
    p=tk.phonemize(t,'pt-br');ids=tk.tokenize(p);x=S.run(None,{'input_ids':np.array([[0,*ids,0]],np.int64),'style':V[v][len(ids)],'speed':np.array([sp],np.float32)})[0].squeeze()
    e=np.convolve(np.abs(x),np.ones(240)/240,'same');i=np.where(e>.006)[0];return x[max(0,i[0]-360):i[-1]+900],p
out=[np.zeros(int(.12*SR))];t=.12;T=[]
for id,leg,fal,v,g in F:
    x,p=fala(fal or leg,v,1.12 if v=='d' else 1.0);x=x/np.abs(x).max()*.8
    T.append(dict(id=id,leg=leg,a=round(t,3),b=round(t+len(x)/SR,3)));out+=[x,np.zeros(int(g*SR))];t+=len(x)/SR+g
    print(T[-1]['a'],T[-1]['b'],p)
w=np.concatenate(out);sf.write('voz.wav',w,SR);json.dump(dict(D=round(len(w)/SR,3),T=T),open('tempos.json','w'),ensure_ascii=False);print('TOTAL',len(w)/SR)
