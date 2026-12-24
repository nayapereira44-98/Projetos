import sys,json,subprocess,numpy as np
from faster_whisper import WhisperModel
w=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
for v in sys.argv[1:]:
    s,_=w.transcribe(np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',v+'.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32),language='pt',word_timestamps=True);W=[(x.word,round(x.start,2),round(x.end,2)) for g in s for x in g.words];json.dump(W,open(v+'.pal.json','w'),ensure_ascii=False);print(v,' '.join(x[0].strip() for x in W))
