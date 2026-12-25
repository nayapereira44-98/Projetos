# Reels da dassah.co

Vídeos verticais (1080 x 1920, 30 quadros por segundo) para o Instagram. Uma pasta por vídeo.

| Vídeo | Duração | Arquivos |
|---|---|---|
| 01 · Primeiro o negócio, depois o post | 21 s | `video.mp4` e `capa.jpg` |

## Como refazer um vídeo

Dentro da pasta do vídeo:

1. Editar textos e tempos em `animacao.html` (tempos no objeto `T`).
2. `python3 som.py` cria `a.wav`: música e efeitos gerados pelo próprio código, sem trilha de terceiros. Se mudar os tempos, ajustar aqui também.
3. `mkdir -p f && node quadros.js` gera os quadros (precisa do Playwright). `node quadros.js 2.5,9` gera só esses segundos, para conferir.
4. `ffmpeg -framerate 30 -i f/%04d.jpg -i a.wav -vf format=yuv420p -c:v libx264 -crf 18 -c:a aac -af loudnorm=I=-16:TP=-1.5 -ar 48000 -movflags +faststart -shortest video.mp4`

Manter o texto importante entre 250 e 1.500 px de altura: fora disso, os botões do Instagram cobrem.
