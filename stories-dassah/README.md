# Stories da dassah.co

Conteúdo diário para os stories (1080 x 1920), sem venda: três telas por dia. A primeira chama, a segunda ensina, a terceira traz algo para fazer.

## Semana 01, de 28/12/2026 a 03/01/2027

Arquivos em `semana-01/`, com o nome `dia-mês_tela`. Publicar na ordem 1, 2, 3.

| Dia | Assunto | Vídeo |
|---|---|---|
| 28/12 | Anotar o que 2026 ensinou | tela 2 |
| 29/12 | Avisar a pausa do feriado | |
| 30/12 | A conta por trás do desconto | tela 2 |
| 31/12 | O que fica em 2026 e o que segue | |
| 01/01 | Uma foto agora, outra em dezembro | |
| 02/01 | Responder "quanto custa?" | tela 2 |
| 03/01 | Foto melhor com luz da janela | tela 2 |

## Como refazer

1. Editar textos e desenhos em `telas.js` (`kit.js` guarda a Ana e os outros desenhos).
2. `node gera.js fixas` cria as imagens em `saida/` e a última cena dos vídeos em `cap/`.
3. `node gera.js video 28-12_2` cria os quadros em `f/28-12_2/`, e `python3 som.py` cria os sons.
4. `ffmpeg -framerate 30 -i f/28-12_2/%04d.jpg -i 28-12_2.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -crf 18 -c:a aac -af loudnorm=I=-18:TP=-2 -ar 48000 -movflags +faststart -shortest saida/28-12_2.mp4`

Manter textos entre 270 e 1.580 px de altura, porque o Instagram cobre o topo e a base. As telas não dependem de enquete nem de caixinha, que podem não acompanhar um story agendado.
