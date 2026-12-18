import sys, json, wave
import numpy as np
from faster_whisper import WhisperModel
m = WhisperModel("medium", device="cpu", compute_type="int8")
for f, out in zip(sys.argv[1::2], sys.argv[2::2]):
    w_ = wave.open(f); a = np.frombuffer(w_.readframes(w_.getnframes()), np.int16).astype(np.float32) / 32768
    segs, _ = m.transcribe(a, language="pt", word_timestamps=True, vad_filter=False)
    res = [dict(s=s.start, e=s.end, t=s.text, words=[dict(w=w.word, s=w.start, e=w.end) for w in s.words]) for s in segs]
    json.dump(res, open(out, "w"), ensure_ascii=False)
    print(out, len(res), flush=True)
