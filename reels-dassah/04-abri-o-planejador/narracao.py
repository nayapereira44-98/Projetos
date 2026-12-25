import json,subprocess as s,concurrent.futures as c,time,numpy as np,parselmouth,warnings
G="62ae83ad-4f6a-430b-af41-a9bede9286ca"
P={'a':["Abri o planejador, pra você ver por dentro!","Olha só: abri o planejador, pra você ver por dentro!"],
'b':["São oito etapas, na ordem certa.","São oito etapas... na ordem certa!"],
'c':["Primeiro: um objetivo. Com número... e com data!","Primeiro, vem o objetivo: com número, e com data!"],
'd':["Depois, os posts: cada um com o seu dia, no calendário.","Aí sim, os posts! Cada um com o seu dia, no calendário."],
'e':["O Perfil Organizado custa noventa e sete reais, até dez de janeiro.","O Perfil Organizado custa noventa e sete reais, só até dez de janeiro!"],
'f':["Quer ver mais? O link está na bio!","Gostou? O link está na bio!"]}
def m(f):
    x=np.frombuffer(open(f,'rb').read()[100:],'<i2').astype(float)/32768
    p=parselmouth.Sound(x,48000).to_pitch(0.01,120,500).selected_array['frequency'];v=p[p>0];st=12*np.log2(v/np.median(v))
    return round(len(x)/48000,2),round(float(st.std()),2),round(float(np.percentile(st,95)-np.percentile(st,5)),1)
def go(j):
    k,i,e,n=j;f=f"{k}{i}_{e or 'x'}{n}.wav";b=dict(model_id="sonic-3.6",transcript=P[k][i],voice=dict(mode="id",id=G),language="pt-BR",output_format=dict(container="wav",encoding="pcm_s16le",sample_rate=48000))
    if e:b["generation_config"]=dict(emotion=e)
    for _ in range(4):
        r=s.run(["curl","-s","-o",f,"-w","%{http_code}","https://api.cartesia.ai/tts/bytes","-H","Cartesia-Version: 2026-03-01","-H","Content-Type: application/json","-d",json.dumps(b)],capture_output=True,text=True).stdout
        if r=="200":return f,*m(f)
        time.sleep(1)
    return f,r
J=[(k,i,None,n) for k in P for i in(0,1) for n in(0,1)]
with c.ThreadPoolExecutor(2) as x:
    for r in x.map(go,J):print(*r)
