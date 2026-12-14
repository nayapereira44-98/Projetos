---
name: capa-do-reels
description: Cria a capa de um Reel (1080x1920, legível no recorte 1080x1350 do perfil) com um quadro do próprio vídeo e a frase principal. Use quando entregar um corte e a Naya quiser capa, ou quando pedir para padronizar a grade do perfil.
---

# Capa do Reels

## Medidas
- **Arquivo:** 1080x1920.
- **Recorte do perfil:** o Instagram mostra só o miolo **1080x1350** (de y=285 a y=1635). O texto tem de caber nessa área.
- **Margens:** deixe livres os 250 px de cima e os 400 px de baixo.

## Como fazer
1. **Quadro.** Escolha um quadro do vídeo com expressão séria e firme, combinando com o tema, de olhos abertos e sem borrão. Exporte em alta:
   ```
   ffmpeg -ss T -i nome.mp4 -frames:v 1 -q:v 2 quadro.jpg
   ```
2. **Frase:** de 3 a 7 palavras. A frase do vídeo, ou a pergunta-gancho. Uma palavra em itálico dourado.
3. **Montagem:** em HTML/CSS, capturado com Playwright (já instalado, `deviceScaleFactor: 1`, viewport 1080x1920), ou com Pillow.
   - **Fonte:** Caladea. **Texto:** branco com sombra suave. **Destaque:** dourado (#F2C84F).
   - **Posição:** o texto fica na faixa que não tem rosto (em geral entre y=1150 e y=1550), sobre um degradê escuro discreto.
   - **Cor:** colorida, igual ao vídeo. Nada de preto e branco.
4. **Prévia do perfil.** Recorte o miolo 1080x1350 e confira se a frase continua legível:
   ```
   ffmpeg -i capa.png -vf crop=1080:1350:0:285 previa_perfil.png
   ```

## Regras
- Texto nunca em cima de rosto.
- Nada de rosto do público.
- O Fernando nunca aparece sorrindo em tema sério.
- Nada de logos ou imagens de terceiros.
- **Grade do perfil:** mantenha o mesmo estilo em todas as capas (mesma fonte, mesma posição do texto, mesmo dourado).
- **Opções:** entregue 2 versões, uma com fundo do vídeo e outra com o quadro desfocado e só a frase, com SendUserFile. Junte a prévia do perfil.
