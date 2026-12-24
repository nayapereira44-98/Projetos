import json,base64,subprocess,sys,os,re,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
from falas import F
SR=48000;G='62ae83ad-4f6a-430b-af41-a9bede9286ca';S='28a942b5-74f3-47bb-9b56-4c3f2562d3ba'
# blocos: (ate qual fala, emocao, velocidade)
B=[('motor','content',1.0),('rot','content',1.02),('palma','content',1.0),('vazio','sad',.95),('madru','content',1.02),('mais','sad',.98),('ponto','neutral',1.0),('moca','content',.92),('boca','sad',.95),('letreiro','content',1.0),('conta','content',1.0),('curt','neutral',.98),('po3','content',1.0),('tempo','neutral',1.0),('dirigir','content',1.0)]
D={x[0]:x for x in F};ids=[x[0] for x in F];gr=[];i=0
for fim,e,s in B: j=ids.index(fim)+1;gr.append((ids[i:j],e,s));i=j
def pede(g):
    L,e,s=g;txt=' '.join(D[k][2] or D[k][1] for k in L);v=S if D[L[0]][3]=='s' else G;c=f'c/{L[0]}.json';os.makedirs('c',exist_ok=True)
    key=[txt,e,s,v]
    if os.path.exists(c) and json.load(open(c))['key']==key: return json.load(open(c))
    body=dict(model_id='sonic-3.6',transcript=txt,voice=dict(id=v),locale='pt-BR',output_format=dict(container='raw',encoding='pcm_s16le',sample_rate=SR),add_timestamps=True,generation_config=dict(speed=s,emotion=e))
    r=subprocess.run(['curl','-s','-m','60','-N','https://api.cartesia.ai/tts/sse','-H','Cartesia-Version: 2026-08-14','-H','Content-Type: application/json','-d',json.dumps(body)],capture_output=True,text=True).stdout
    a='';au=b'';W=[]
    for l in r.splitlines():
        if not l.startswith('data:'): continue
        m=json.loads(l[5:])
        if m['type']=='chunk': au+=base64.b64decode(m['data'])
        elif m['type']=='timestamps': w=m['word_timestamps'];W+=list(zip(w['words'],w['start'],w['end']))
        elif m['type']=='error': sys.exit(str(m))
    if not au: sys.exit(r[:500])
    o=dict(key=key,W=W,a=base64.b64encode(au).decode());json.dump(o,open(c,'w'));return o
with ThreadPoolExecutor(2) as ex: R=list(ex.map(pede,gr))
out=[np.zeros(int(.12*SR))];t=.12;T=[];P=[]
for (L,e,s),r in zip(gr,R):
    x=np.frombuffer(base64.b64decode(r['a']),np.int16).astype(float)/32768;W=r['W'];n=[len((D[k][2] or D[k][1]).split()) for k in L]
    if sum(n)!=len(W): print('ATENCAO contagem',L,sum(n),len(W),[w[0] for w in W])
    env=np.convolve(np.abs(x),np.ones(480)/480,'same');k0=0
    x=x/np.sqrt((x[env>.02]**2).mean())*.12
    cor=[];p=0
    for m in n: cor.append((W[p][1],W[p+m-1][2]));p+=m
    for q,k in enumerate(L):
        a,b=cor[q]
        # corte no ponto mais silencioso entre as falas
        def vale(u,v):
            i,j=int(max(0,u)*SR),int(min(len(x)/SR,v)*SR)
            return i+int(np.argmin(env[i:j])) if j-i>10 else i
        ini=vale(cor[q-1][1]-.05,a+.03) if q else max(0,int((a-.05)*SR))
        fi=vale(b-.05,cor[q+1][0]+.03) if q+1<len(L) else min(len(x),int((b+.25)*SR))
        y=x[ini:fi].copy();f=min(240,len(y)//4);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f)
        on=np.where(env[ini:fi]>.012)[0]; la,lb=(on[0]/SR,on[-1]/SR) if len(on) else (0,len(y)/SR)
        T.append(dict(id=k,leg=D[k][1],a=round(t+la,3),b=round(t+lb,3)))
        w0=sum(n[:q])
        for w,u,v in W[w0:w0+n[q]]: P.append([round(t+u-ini/SR,2),round(t+v-ini/SR,2),w])
        rab=len(y)/SR-lb;g=max(0,D[k][4]-rab) # pausa minima do roteiro
        out+=[y,np.zeros(int(g*SR))];t+=len(y)/SR+int(g*SR)/SR
        print(f"{T[-1]['a']:6.2f} {T[-1]['b']:6.2f} {k}")
w=np.concatenate(out);sf.write('voz.wav',w,SR);json.dump(dict(D=round(len(w)/SR,3),T=T),open('tempos.json','w'),ensure_ascii=False);json.dump(P,open('palavras.json','w'),ensure_ascii=False);print('TOTAL',len(w)/SR)
