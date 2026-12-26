# python fala.py voz tomada modo   (modo: e = com emoção por cena, n = sem)
import sys,json,base64,subprocess,re,time,numpy as np,wave
R=48000;V=dict(larissa='8d826d43-20ad-4c56-8d37-1048eccca1bf',daniel='47c38ca4-5f35-497b-b1a3-415245fb35e1')
# {legenda|fala}
C=[("A Ana faz um bolo maravilhoso! Só que na hora de postar... ela trava.",.35,'content'),
("Escreve, apaga, escreve de novo... e posta: bom dia.",.55,'neutral'),
("Aí ela vê o Perfil Organizado: um planejador de redes sociais, em oito etapas. {R$ 97.|Noventa e sete reais.}",.3,'excited'),
("Nossa, é disso que eu preciso! Ah... amanhã eu compro.",.9,'excited'),
("No dia seguinte ela volta lá, toda animada, e... {R$ 197?!|cento e noventa e sete?!}",.6,'surprised'),
("Ai, Ana.",.6,'neutral'),
("Mas calma, que essa história só acontece amanhã! Hoje ainda é dia dez, e ainda tá {R$ 97.|noventa e sete.}",.35,'content'),
("O link tá na bio.",0,'content')]
v,k,m=sys.argv[1:4];out=[];t=0;P=[]
n=lambda s:re.sub(r'\W','',s.lower())
for s,g,em in C:
    fala=re.sub(r'\{[^|]*\|([^}]*)\}',r'\1',s)
    q=dict(model_id='sonic-3.6',transcript=fala,voice=dict(mode='id',id=V[v]),output_format=dict(container='raw',encoding='pcm_s16le',sample_rate=R),language='pt-BR',add_timestamps=True)
    if m=='e' and em!='neutral': q['generation_config']=dict(emotion=em)
    for z in range(5):
        r=subprocess.run(['curl','-sS','-m','60','https://api.cartesia.ai/tts/sse','-H','Cartesia-Version: 2026-03-01','-H','Content-Type: application/json','-d',json.dumps(q)],capture_output=True,text=True).stdout
        a=b'';W=[]
        for l in r.splitlines():
            if l.startswith('data:'):
                e=json.loads(l[5:])
                if e.get('type')=='chunk': a+=base64.b64decode(e['data'])
                elif e.get('type')=='timestamps': w=e['word_timestamps'];W+=list(zip(w['words'],w['start'],w['end']))
        if a: break
        time.sleep(2)
    if not a: sys.exit(r[:600])
    a=np.frombuffer(a,'<i2')/32768;z=np.nonzero(np.abs(a)>.01)[0];i,f=max(0,z[0]-1500),z[-1]+4000;a=a[i:f]
    W=[w for w in W if n(w[0])]
    toks=re.findall(r'\{[^}]*\}|\S+',s);L=[];j=0
    for c in toks:
        if c[0]=='{': leg,fl=c[1:-1].split('|');q2=len(fl.split())
        else: leg,q2=c,1
        if not n(leg): continue
        L.append([leg,round(max(0,t+W[j][1]-i/R),2)]);j+=q2
    assert j==len(W),(j,len(W),W)
    P.append(dict(p=L,a=round(t,2),b=round(t+len(a)/R,2)));out+=[a,np.zeros(int(g*R))];t+=len(a)/R+g
w_=wave.open(f'tk/{v}-{k}.wav','wb');w_.setparams((1,2,R,0,'NONE',''));w_.writeframes((np.concatenate(out)*32767).astype('<i2').tobytes());w_.close();json.dump(P,open(f'tk/{v}-{k}.json','w'),ensure_ascii=False)
import parselmouth
f0=parselmouth.Sound(np.concatenate(out),R).to_pitch().selected_array['frequency'];f0=f0[f0>0]
print(v,k,m,'%.1fs'%t,'variação %.2f st'%np.std(12*np.log2(f0/np.median(f0))),[round(b['b']-b['a'],1) for b in P],flush=True)
