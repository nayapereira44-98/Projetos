---
name: garimpo-de-frases
description: Encontra, numa palestra, aula, entrevista ou pregação longa, as frases com mais potencial de viralizar e monta a fala do corte (gancho, desenvolvimento e fecho). Use quando a Naya mandar um vídeo longo e pedir cortes, ou antes de qualquer corte-viral.
---

# Garimpo de frases

**A frase é o que viraliza, não a edição.** Gaste mais tempo aqui do que na montagem.

## 1. Transcrever
- Guarde o vídeo em `$RASCUNHO/b/<nome>/original.mp4`. Os nomes do banco do Fernando são aula, esc, corr, evt, st e liv.
- Extraia o áudio e transcreva:
```
ffmpeg -i original.mp4 -vn -ac 1 -ar 16000 audio.wav
$RASCUNHO/venv/bin/python -I edicao-reels/ferramentas/transc_m.py audio.wav words_m.json
```

## 2. Pré-seleção automática
```
$RASCUNHO/venv/bin/python -I edicao-reels/ferramentas/garimpo.py $RASCUNHO/b/<nome>/words_m.json --min 8 --max 25 --top 20
```
- Cada linha traz uma nota, os tempos e o texto do trecho, e diz por que ele pontuou: "fala com você", "pergunta", "começa com ordem", "contraste", "frase absoluta".
- Trechos com "muleta" (né, tipo, aí) perdem pontos.
- A nota é só um filtro. **Leia a transcrição inteira**: as melhores frases às vezes ficam no meio de um trecho fraco.

## 3. Escolher (critérios dos virais analisados)
Uma frase boa passa nestes 4 testes:
1. **Sozinha:** faz sentido sem nada do que veio antes.
2. **Compartilhável:** dá para completar "mandei pra você porque…".
3. **Começa forte:** a primeira palavra já é o gancho. Não pode começar com "então", "e aí" ou "como eu falei".
4. **Curta:** de 13 a 22 s para alcance máximo. Até 60 s só se for uma sequência de frases curtas e completas.

Formatos que funcionaram:
| Formato | Exemplo |
|---|---|
| Corrente | A gera B, B gera C |
| Escolha entre dois lados | protagonista ou vitimista |
| Inversão | não define X, define Y |
| Lista de ordens secas | uma regra por frase |
| Pergunta que dói | — |
| Condição + saída | se ninguém te chama, seja o dono da bola |

## 4. Montar a fala (`voice`)
- **Gancho (0 a 3 s):** a frase mais forte ou a pergunta. Pode vir de outro ponto da palestra, desde que o sentido continue fiel ao que ele disse.
- **Desenvolvimento:** 1 a 3 frases que provam ou explicam.
- **Fecho:** a frase de efeito, terminando seco na última palavra.
- **Cortes:** junte trechos cortando nas pausas entre palavras (os tempos estão no `words_m.json`). Deixe 0,05 s de folga antes e depois.
- **Fidelidade:** nunca junte pedaços que mudem o sentido do que a pessoa disse.

## 5. Conferir
Rode `corte.py cfg.json --roteiro` (veja a skill `corte-viral`) e leia o roteiro em voz alta. A história tem de ter começo, meio e fim.

## Fernando: cuidados
- Nada de fala sobre saúde.
- Nada de trecho em que ele esteja sorrindo se o assunto for sério.
- No Shark Tank, use só as falas dele; nunca a do apresentador.
- Use o vídeo do livro verde (liv) só como imagem de apoio: quem fala nele é outro homem.
- O evento (evt) tem som ruim: só como imagem de apoio.
