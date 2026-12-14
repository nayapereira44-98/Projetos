# Edição de Reels

Ferramentas que o agente `editor-video` usa para montar os Reels do Fernando Serafim e os cortes de culto da igreja. Os vídeos ficam só na pasta de rascunho de cada conversa, nunca aqui, porque este repositório é público.

## Ferramentas (`ferramentas/`)

| Arquivo | Para quê |
|---|---|
| `mont2.py` | Montagem dos Reels do Fernando: a fala é a base e a imagem alterna o vídeo dele com imagens de apoio. |
| `mont4.py` | Montagem dos cortes de culto: imagens paradas com movimento lento, legenda por trecho, música por baixo e equalização da voz. |
| `corte.py` | **Cortes virais novos** (padrão): legenda curta no centro com destaque dourado, cartões de ênfase, formato moldura, trilha por baixo, final em loop. |
| `analisa_viral.py` | Engenharia reversa: mede duração, cortes, volume, ritmo, música, gancho e legenda de Reels baixados. |
| `garimpo.py` | Pré-seleciona, numa transcrição longa, os trechos com mais cara de viral. |
| `transc_m.py` | Transcreve com o tempo de cada palavra (faster-whisper medium). |
| `pad.py` | Gera uma trilha original, sem direitos autorais. |

## Como preparar
1. Instale as dependências na pasta de rascunho:
   ```
   python -m venv $RASCUNHO/venv && $RASCUNHO/venv/bin/pip install faster-whisper numpy yt-dlp
   ```
2. Defina a pasta de trabalho: `export RASCUNHO=<pasta de rascunho>`.
3. Guarde cada vídeo em `$RASCUNHO/b/<id>/original.mp4`.
4. Ver o roteiro: `python -I mont2.py cfg.json --roteiro`.
5. Renderizar: `python -I mont2.py cfg.json saida.mp4`.

## Skills (em `.claude/skills/`)
Fluxo de um corte viral: `engenharia-reversa-reels` (estudar virais) → `garimpo-de-frases` → `corte-viral` → `revisao-do-corte` → `legenda-do-post` e `capa-do-reels`.
O que aprendemos com os virais está em [`aprendizado-virais.md`](aprendizado-virais.md).
