import json,subprocess as s,concurrent.futures as c
V="62ae83ad-4f6a-430b-af41-a9bede9286ca"
T=["O que eu posto amanhã? Essa pergunta vem depois.",
"Antes, vem outra: o que o seu negócio precisa em janeiro? Mais encomendas? Mais orçamentos? Uma terça-feira cheia?",
"Escolha uma coisa só, com número e prazo. Por exemplo: de vinte para trinta encomendas por mês, até abril. Agora sim, você sabe que post fazer.",
"Primeiro o negócio. Depois o post. E você, qual é o seu objetivo para janeiro? Conta nos comentários."]
def go(i):
    b=dict(model_id="sonic-3.6",transcript=T[i],voice=dict(mode="id",id=V),language="pt-BR",output_format=dict(container="wav",encoding="pcm_s16le",sample_rate=48000))
    r=s.run(["curl","-s","-o",f"{i}.wav","-w","%{http_code}","https://api.cartesia.ai/tts/bytes","-H","Cartesia-Version: 2026-03-01","-H","Content-Type: application/json","-d",json.dumps(b)],capture_output=True,text=True).stdout
    if r!="200":return i,r,open(f"{i}.wav",errors="replace").read()[:400]
    t=s.run(["curl","-s","https://api.cartesia.ai/stt","-H","Cartesia-Version: 2026-03-01","-F",f"file=@{i}.wav","-F","model=ink-whisper","-F","language=pt","-F","timestamp_granularities[]=word"],capture_output=True,text=True).stdout
    open(f"{i}.json","w").write(t);j=json.loads(t)
    return i,j.get("duration"),j.get("text",t[:300]),[(w["word"],round(w["start"],2),round(w["end"],2)) for w in j.get("words",[])]
with c.ThreadPoolExecutor(4) as e:
    for x in e.map(go,range(4)):print(*x,sep="\n",end="\n\n")
