import wave,numpy as np,json
from faster_whisper import WhisperModel
w=wave.open('v16.wav');a=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(np.float32)/32768
m=WhisperModel("small",device="cpu",compute_type="int8",cpu_threads=4);s,_=m.transcribe(a,language="pt",beam_size=3,word_timestamps=True)
W=[]
for x in s:
    print(f"{x.start:.1f} {x.text.strip()}");W+=[(round(float(q.start),2),round(float(q.end),2),q.word.strip()) for q in x.words]
json.dump(W,open('palavras.json','w'),ensure_ascii=False)
