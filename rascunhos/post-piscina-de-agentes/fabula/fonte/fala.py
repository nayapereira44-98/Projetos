import sys,json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
F=[("Toda tarefa que a Ana deixa pra depois, vira água.",.35),
("O orçamento. A cobrança. O pósti. O jantar.",.3),
("Dez da noite, e a água já tá no pescoço.",.45),
("Aí ela pede ajuda pra inteligência artificial.",.15),
("E ela, muito animada, entrega... um poema.",.6),
("Ela não é ruim. É tipo gente no primeiro dia de trabalho: cheia de vontade, só que ninguém explicou o serviço.",.4),
("Um agente é isso: o bilhete que explica o serviço.",.25),
("O que perguntar, o que entregar, e o que não inventar.",.35),
("Com o bilhete, ela pergunta: Quantos doces? E tem entrega?",.2),
("E o orçamento sai. A Ana confere, e manda.",.35),
("A Piscina de Agentes são trinta bilhetes desses, já escritos.",.2),
("Pra trabalho, pra estudo e pra casa. Você copia, cola na I A, e responde.",.4),
("As tarefas não somem. Mas agora... dá pé.",.7),
("Comenta: piscina. E testa um, de graça.",.3),
("Quer fazer, mas não tem tempo? A gente implementa pra você.",.8)]
v=sys.argv[1];k=Kokoro('k.onnx','k.bin');out=[];t=0;m=[]
for i,(s,p) in enumerate(F):
    a,r=k.create(s,voice=v,speed=1.0,lang='pt-br');n=np.nonzero(np.abs(a)>.012)[0];a=a[max(0,n[0]-600):n[-1]+1800]
    m.append([round(t,3),round(t+len(a)/r,3)]);out+=[a,np.zeros(int(p*r))];t+=len(a)/r+p
sf.write(v+'.wav',np.concatenate(out),r);json.dump(m,open(v+'.json','w'));print(v,round(t,1),m)
