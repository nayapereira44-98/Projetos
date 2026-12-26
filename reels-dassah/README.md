# Reels da dassah.co

Vídeos verticais (1080 x 1920, 30 quadros por segundo) para o Instagram. Uma pasta por vídeo.

| Vídeo | Duração | Arquivos |
|---|---|---|
| 01 · Primeiro o negócio, depois o post | 29 s | `video.mp4` e `capa.jpg` |
| 02 · Não precisa postar todo dia. Precisa saber por quê. | 29 s | `video.mp4` e `capa.jpg` |
| 03 · Quantos clientes vieram do Instagram em 2026? | 22 s | `video.mp4` (voz Gemma), `video-isabella.mp4` (voz Isabella) e `capa.jpg` |
| 04 · Abri o planejador para você ver | 28 s (Larissa) ou 24 s (Gemma) | `video.mp4`, `video-gemma.mp4` e `capa.jpg` |
| 05 · “Quero mais seguidores” não diz o que fazer | 27 s (Larissa) | `video.mp4` e `capa.jpg` |
| 06 · Oito etapas, na ordem certa | 31 s (Larissa) | `video.mp4` e `capa.jpg` |
| 07 · “Amanhã eu compro”, a história da Ana | 42 s (Larissa) ou 36 s (Daniel) | `video.mp4`, `video-daniel.mp4` e `capa.jpg` |

## Como refazer um vídeo

Dentro da pasta do vídeo:

1. Editar textos e tempos em `animacao.html` (tempos no objeto `T`).
2. `python3 narracao.py` refaz a narração (`0.wav`, `1.wav` e seguintes) na Cartesia, com a voz "Gemma - Decisive Agent" e sotaque pt-BR. Precisa de acesso à API; só é necessário se o texto mudar.
3. `python3 som.py` cria `a.wav`: a narração, mais música e efeitos gerados pelo próprio código, sem trilha de terceiros. Se mudar os tempos, ajustar aqui também.
4. `mkdir -p f && node quadros.js` gera os quadros (precisa do Playwright). `node quadros.js 2.5,9` gera só esses segundos, para conferir.
5. `ffmpeg -framerate 30 -i f/%04d.jpg -i a.wav -vf format=yuv420p -c:v libx264 -crf 18 -c:a aac -af loudnorm=I=-15:TP=-1.5 -ar 48000 -movflags +faststart -shortest video.mp4`

Manter o texto importante entre 250 e 1.500 px de altura: fora disso, os botões do Instagram cobrem.

No vídeo 03, a narração é gravada frase por frase (`narracao.py` gera as tentativas, `frases/` guarda as escolhidas). `python3 voz.py` junta as frases e `python3 som.py gemma` (ou `isabella`) cria o som final, `gemma-mix.wav`.

O vídeo 04 usa a gravação real do planejador. Antes de gerar os quadros: `mkdir -p tela && ffmpeg -i ../../perfil-organizado/midia/celular.mp4 -vf "scale=1172:-2:flags=lanczos,unsharp=5:5:0.6" -q:v 3 tela/%04d.jpg`.

No vídeo 04 a narração é uma gravação corrida, em tom de conversa (`tk/conversa.py`). `python3 som.py gemma` cria o som e `mkdir -p f-gemma && node quadros.js todos gemma` cria os quadros. Para a outra voz, troque `gemma` por `larissa`.

O vídeo 07 é um desenho animado com a Ana, a mesma personagem da fábula "Agora dá pé". As cenas seguem a hora de cada palavra da narração. `python3 narracao.py larissa e1 e` grava a fala e a hora das palavras (copiar o `.json` de `tk/` para `tempo-larissa.js`, com `window.TEMPO=` na frente), `python3 som.py larissa e1` cria `mix-larissa.wav` e `node quadros.js larissa 0 1270` cria os quadros em `f-larissa/`. `node quadros.js larissa 2.5,9` gera só esses segundos, para conferir. Para a outra voz, usar `daniel e2` e 1090 quadros.
