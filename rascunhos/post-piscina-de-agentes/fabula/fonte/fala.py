# python daniel.py <tomada>   grava a narração com a voz Daniel (Cartesia, sonic-3.6, pt-BR). A chave é colocada pelo ambiente.
import sys,json,base64,subprocess,numpy as np,soundfile as sf
R=44100;V='47c38ca4-5f35-497b-b1a3-415245fb35e1'
C=[("Toda tarefa que a Ana deixa pra depois vira água. O orçamento. A cobrança. O post. O jantar. Dez da noite, e a água já tá no pescoço.",.45),
("Aí ela pede ajuda pra inteligência artificial. E ela, muito animada, entrega... um poema.",.6),
("Ela não é ruim. É tipo gente no primeiro dia de trabalho: cheia de vontade, só que ninguém explicou o serviço.",.45),
("Um agente é isso: o bilhete que explica o serviço. O que perguntar, o que entregar, e o que não inventar.",.4),
("Com o bilhete, ela pergunta: quantos doces? E tem entrega? E o orçamento sai. A Ana confere, e manda.",.45),
("A Piscina de Agentes são trinta bilhetes desses, já escritos. Pra trabalho, pra estudo e pra casa. Você copia, cola na I A, e responde.",.45),
("As tarefas não somem. Mas agora... dá pé.",.7),
("Comenta: piscina. E testa um, de graça.",.4),
("Quer fazer, mas não tem tempo? A gente implementa pra você.",.0)]
k=sys.argv[1];out=[];t=0;P=[];B=[]
for s,g in C:
    q=dict(model_id='sonic-3.6',transcript=s,voice=dict(mode='id',id=V),output_format=dict(container='raw',encoding='pcm_s16le',sample_rate=R),locale='pt-BR',add_timestamps=True)
    r=subprocess.run(['curl','-sS','-m','60','https://api.cartesia.ai/tts/sse','-H','Cartesia-Version: 2026-03-01','-H','Content-Type: application/json','-d',json.dumps(q)],capture_output=True,text=True).stdout
    a=b'';W=[]
    for l in r.splitlines():
        if l.startswith('data:'):
            e=json.loads(l[5:])
            if e.get('type')=='chunk': a+=base64.b64decode(e['data'])
            elif e.get('type')=='timestamps': w=e['word_timestamps'];W+=list(zip(w['words'],w['start'],w['end']))
            elif e.get('type')=='error': sys.exit(str(e))
    if not a: sys.exit(r[:500])
    a=np.frombuffer(a,'<i2')/32768;n=np.nonzero(np.abs(a)>.01)[0];i,f=max(0,n[0]-1500),n[-1]+4000;a=a[i:f]
    P+=[(w,round(t+x-i/R,2),round(t+y-i/R,2)) for w,x,y in W];B.append([round(t,3),round(t+len(a)/R,3)]);out+=[a,np.zeros(int(g*R))];t+=len(a)/R+g
sf.write(k+'.wav',np.concatenate(out),R);json.dump(dict(pal=P,blocos=B),open(k+'.ts.json','w'),ensure_ascii=False);print(k,round(t,1),[round(b-a,1) for a,b in B],len(P))
