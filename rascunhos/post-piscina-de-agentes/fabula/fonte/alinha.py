import json,re,unicodedata,difflib
L=["Toda tarefa que a Ana deixa pra depois vira água.","O orçamento. A cobrança. O post. O jantar.","Dez da noite, e a água já tá no pescoço.","Aí ela pede ajuda pra inteligência artificial.","E ela, muito animada, entrega... um poema.","Ela não é ruim. É tipo gente no primeiro dia de trabalho: cheia de vontade, só que ninguém explicou o serviço.","Um agente é isso: o bilhete que explica o serviço.","O que perguntar, o que entregar, e o que não inventar.","Com o bilhete, ela pergunta: quantos doces? E tem entrega?","E o orçamento sai. A Ana confere, e manda.","A Piscina de Agentes são 30 bilhetes desses, já escritos.","Pra trabalho, pra estudo e pra casa. Você copia, cola na IA, e responde.","As tarefas não somem. Mas agora... dá pé.","Comenta PISCINA. E testa um, de graça.","Quer fazer, mas não tem tempo? A gente implementa pra você."]
n=lambda w:re.sub(r'\W','',unicodedata.normalize('NFD',w.lower()).encode('ascii','ignore').decode())
M=json.load(open('pf_dora.json'));W=json.load(open('pf_dora.pal.json'));T=[]
for i,l in enumerate(L):
    a,b=M[i];ws=l.split();h=[w for w in W if a-.25<=w[1]<b];c=[None]*len(ws)
    for x in difflib.SequenceMatcher(None,[n(w) for w in ws],[n(w[0]) for w in h]).get_matching_blocks():
        for j in range(x.size): c[x.a+j]=h[x.b+j][1]
    c[0]=a;p=[0]
    for w in ws: p.append(p[-1]+len(w)+(4 if w[-1] in '.,:?' else 1))
    k=[j for j,v in enumerate(c) if v is not None]
    for j in range(len(ws)):
        if c[j] is None:
            e=max(q for q in k if q<j);d=[q for q in k if q>j];f,fp=(c[d[0]],p[d[0]]) if d else (b,p[-1]);c[j]=c[e]+(f-c[e])*(p[j]-p[e])/(fp-p[e])
    T.append([[w,round(max(a,v),2)] for w,v in zip(ws,c)])
json.dump({'m':M,'p':T,'fim':round(M[-1][1]+1.6,2)},open('tempo.json','w'),ensure_ascii=False)
for m,t in zip(M,T): print(m,' '.join(f'{w}@{v}' for w,v in t))
