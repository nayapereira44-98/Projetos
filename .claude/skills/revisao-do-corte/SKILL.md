---
name: revisao-do-corte
description: Confere um Reel renderizado antes de entregar: rostos, texto em cima de rosto, sorriso em tema sério, legenda fiel, volume -14 LUFS, início em 0 s e final em loop. Use depois de todo corte-viral e antes de enviar qualquer vídeo para a Naya.
---

# Revisão do corte

Nada vai para a Naya sem passar por aqui.

## 1. Folha de quadros (1 por segundo)
```
ffmpeg -loglevel error -y -i nome.mp4 -vf "fps=1,scale=270:-2,tile=6x5" -frames:v 1 folha.jpg
```
Abra `folha.jpg` com Read e confira quadro a quadro:
- [ ] Nenhum texto em cima de rosto. Se houver, ajuste `capy` no plano.
- [ ] Nenhum rosto do público. Na igreja, nenhuma criança.
- [ ] O Fernando não aparece sorrindo quando o assunto é sério.
- [ ] Sem o apresentador do Shark Tank e sem dados de saúde.
- [ ] As imagens de apoio têm ligação com o que está sendo dito naquele segundo.
- [ ] Há movimento nos 3 primeiros segundos e as cores estão naturais, sem preto e branco.
- [ ] A legenda dá para ler no celular e a palavra-chave está destacada.

Para olhar um segundo específico com mais detalhe:
```
ffmpeg -ss 4.5 -i nome.mp4 -frames:v 1 q.jpg
```

## 2. Números
```
ffmpeg -i nome.mp4 -af ebur128 -f null - 2>&1 | grep -A1 Integrated      # tem de dar -14 (±1) LUFS
ffprobe -v error -show_entries format=duration -of csv=p=0 nome.mp4      # duração
```
- [ ] Volume entre -15 e -13 LUFS.
- [ ] Duração dentro do alvo (13 a 22 s de preferência).
- [ ] A fala começa em 0 s e o vídeo termina até 0,4 s depois da última palavra. Confira o fim no `--roteiro`.

## 3. Legenda fiel
- Rode `corte.py cfg.json --roteiro` e compare com o áudio.
- Palavra errada do transcritor deve ser corrigida com `fix`.
- O texto dos cartões tem de ser o que foi falado.

## 4. Clareza da voz (sem ouvir)
Se houver dúvida, transcreva o vídeo final com `transc_m.py` e compare com o roteiro. Palavras faltando ou trocadas indicam voz abafada: renderize de novo com `"eq": true`. **Não use limpadores de voz por IA**: em ambiente com eco eles pioraram a fala.

## 5. Arquivo para postar
- Comprima com o comando da skill `corte-viral`. O arquivo final deve ficar abaixo de 100 MB.
- Confira se é vertical 1080x1920: `ffprobe -v error -show_entries stream=width,height -of csv=p=0 nome_post.mp4`.

Se algum item falhar, corrija e revise de novo. Na entrega, diga à Naya em uma linha o que foi conferido.
