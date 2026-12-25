import sys,json,subprocess as s,concurrent.futures as c
V="62ae83ad-4f6a-430b-af41-a9bede9286ca"
T=["Janeiro tem trinta e um dias. Você não precisa de trinta e um posts. Precisa saber por que está postando.",
"Faça um teste. Se o post de hoje der muito certo, o que acontece no seu negócio?",
"Alguém pede um orçamento? Visita a loja? Chama no WhatsApp?",
"Se você não sabe responder, esse post ainda não está pronto.",
"Não precisa postar todo dia. Precisa saber por quê. Envie para quem vive postando na correria."]
def go(i):
    b=dict(model_id="sonic-3.6",transcript=T[i],voice=dict(mode="id",id=V),language="pt-BR",output_format=dict(container="wav",encoding="pcm_s16le",sample_rate=48000))
    r=s.run(["curl","-s","-o",f"{i}.wav","-w","%{http_code}","https://api.cartesia.ai/tts/bytes","-H","Cartesia-Version: 2026-03-01","-H","Content-Type: application/json","-d",json.dumps(b)],capture_output=True,text=True).stdout
    if r!="200":return i,r,open(f"{i}.wav",errors="replace").read()[:400]
    t=s.run(["curl","-s","https://api.cartesia.ai/stt","-H","Cartesia-Version: 2026-03-01","-F",f"file=@{i}.wav","-F","model=ink-whisper","-F","language=pt","-F","timestamp_granularities[]=word"],capture_output=True,text=True).stdout
    open(f"{i}.json","w").write(t);j=json.loads(t)
    return i,j.get("duration"),j.get("text",t[:300]),[(w["word"],round(w["start"],2),round(w["end"],2)) for w in j.get("words",[])]
S=[int(a) for a in sys.argv[1:]] or range(5)  # ex.: python3 narracao.py 0 4
with c.ThreadPoolExecutor(1) as e:
    for x in e.map(go,S):print(*x,sep="\n",end="\n\n")
