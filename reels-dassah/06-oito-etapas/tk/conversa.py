import json,subprocess as s,concurrent.futures as c,time
V=dict(gemma="62ae83ad-4f6a-430b-af41-a9bede9286ca",larissa="8d826d43-20ad-4c56-8d37-1048eccca1bf",mirella="2f4d204f-a5dc-4196-81bc-155986b76ab6",isabella="c9611be8-aae9-4a93-bb1c-98dd6b7d52a4")
T="Se planejar post te cansa, pode ser porque você começa pelo calendário. Só que ele é a sétima etapa. Antes dele, tem umas perguntas. O que o meu negócio precisa? Pra quem eu falo? O que já existe, e onde é o meu espaço? Sobre o que eu falo sempre? E aí sim: o que eu posto? Agora o calendário fica fácil, né? E no fim do mês, falta só uma: funcionou pro negócio? São oito etapas, nessa ordem. Tá tudo lá no link da bio."
def go(j):
    v,n=j;f=f"{v}{n}.wav";b=dict(model_id="sonic-3.6",transcript=T,voice=dict(mode="id",id=V[v]),language="pt-BR",output_format=dict(container="wav",encoding="pcm_s16le",sample_rate=48000))
    for _ in range(6):
        r=s.run(["curl","-s","-o",f,"-w","%{http_code}","https://api.cartesia.ai/tts/bytes","-H","Cartesia-Version: 2026-03-01","-H","Content-Type: application/json","-d",json.dumps(b)],capture_output=True,text=True).stdout
        if r=="200":break
        time.sleep(1)
    return f,r
if __name__=="__main__":
    with c.ThreadPoolExecutor(2) as x:
        for r in x.map(go,[(v,n) for v in ['larissa'] for n in(0,1,2)]):print(*r)
