---
name: corte-viral
description: Monta e renderiza um Reel vertical pronto para postar (1080x1920, colorido, legenda elegante, música por baixo, -14 LUFS, final em loop) a partir dos trechos escolhidos. Use para qualquer corte do Fernando Serafim ou da igreja, depois do garimpo-de-frases.
---

# Corte viral

- **Ferramenta:** `edicao-reels/ferramentas/corte.py`. A documentação completa das opções está no topo do arquivo.
- **Onde trabalhar:** sempre na pasta de rascunho, com `RASCUNHO=<pasta>`.
- **Vídeos:** nunca no repositório, que é público.

## Receita padrão (o que se repetiu nos 8 virais analisados)
| Item | Regra |
|---|---|
| Início | A fala começa em 0,00 s, já com a frase-gancho e movimento (zoom lento). |
| Fim | Seco, na última palavra (`"loop": true`, sobra de 0,3 s), para emendar no começo. |
| Duração | 13 a 22 s de preferência; até 60 s se forem frases curtas e completas. |
| Cortes | De 0 a 2 trocas de imagem. Nada de cortes rápidos. |
| Legenda | 1 a 3 palavras por vez, no centro, abaixo do rosto (`"legenda": "curta"`). Palavra-chave em dourado e itálico (`keys`). Fonte Caladea. |
| Som | Voz em -14 LUFS e trilha original baixa por baixo (`"musica": "pad"`). Se a voz estiver abafada, use `"eq": true`. |
| Cor | `"look": "cor"`. Nunca preto e branco. |

## Formatos
1. **vertical** (padrão): a pessoa ocupa a tela. Texto-gancho no topo só nos 3 primeiros segundos (`hook`).
2. **cartão de ênfase** (`cards`): na frase mais forte, a imagem desfoca e a frase aparece grande no centro.
   - O texto do cartão é **exatamente o que está sendo dito** naquele trecho.
   - Use no máximo 1 ou 2 cartões por vídeo. Um deles pode ser o fecho.
3. **moldura** (`"formato": "moldura"`): fundo claro, título fixo no topo e vídeo quadrado no meio. Foi o formato dos dois curtos de maior alcance.
   - **Contraria a regra da Naya** de "texto só nos 3 primeiros segundos". Só use se ela aprovar, como teste.

## Passo a passo
1. **Configuração.** Escreva o `cfg.json`. Atenção: no JSON, escreva `0.5`, nunca `.5`. Exemplo para o Fernando:
```json
{"voice": [["esc", 7.6, 17.1], ["esc", 41.0, 48.8]],
 "shots": [[0, "A"], [9.5, ["aula", 38.0, 0.8]], [12.0, "A"]],
 "keys": ["renúncia", "escolha"], "hook": "Você não pode ter tudo.",
 "cards": [[14.2, 17.3, "Toda escolha é uma renúncia."]],
 "musica": "pad", "eq": true}
```
   - `voice`: os trechos da fala, como `[fonte, início, fim]`.
   - `shots`: o que aparece na imagem a partir de cada segundo.
     - `"A"` é o vídeo sincronizado com a fala.
     - `[fonte, início, velocidade, {enquadramento}]` é uma imagem de apoio, que **precisa ter ligação com o que está sendo dito**.
     - `["img", "fotos/arquivo.jpg", {"cx": 0.5, "cy": 0.4}]` usa uma foto do banco, com zoom lento.
   - Antes de escolher o material, leia o catálogo do banco em `$RASCUNHO/b/catalogo.md`. Ele diz o que cada vídeo e foto mostra, quais não têm som e os cuidados de cada um.
   - Enquadramento: `cx`, `cy` = centro do rosto; `z` = zoom; `fpos` = altura do rosto; `capy` = altura da legenda naquele plano.
   - Os padrões do banco do Fernando já estão no `corte.py`.
2. **Roteiro:** `$RASCUNHO/venv/bin/python -I edicao-reels/ferramentas/corte.py cfg.json --roteiro`. Confira as legendas e corrija palavras erradas com `fix`.
3. **Renderizar:** `RASCUNHO=... $RASCUNHO/venv/bin/python -I edicao-reels/ferramentas/corte.py cfg.json $RASCUNHO/saida/nome.mp4`
4. **Revisar** com a skill `revisao-do-corte`.
5. **Comprimir para postar:**
```
ffmpeg -i nome.mp4 -c:v libx264 -crf 21 -maxrate 8M -bufsize 16M -preset medium -pix_fmt yuv420p -c:a copy -movflags +faststart nome_post.mp4
```
6. **Entregar** com SendUserFile, junto com a legenda do post (skill `legenda-do-post`).

## Regras fixas
- **Texto:** nunca em cima de rosto. Se o rosto estiver baixo no quadro, suba ou desça a legenda com `capy`.
- **Fernando:**
  - nunca sorrindo em assunto sério;
  - sem rosto do público;
  - sem dados de saúde;
  - sem o apresentador do Shark Tank (use `z` alto para tirar outras pessoas do quadro).
- **Igreja:**
  - sem rosto de criança;
  - sem rosto do público de perto;
  - sem nomes de crianças;
  - sem horários e endereços.
- **Direitos autorais:** nada de filmes, TV, Disney, músicas com direitos ou vídeo de outra pessoa. A trilha é a original (`pad`).
- **Aparência:** profissional, nada com cara de IA. Nada de efeitos chamativos, emojis na tela ou transições de "app".
- **Ferramentas antigas:** `mont2.py` continua funcionando para refazer as montagens antigas (r1, r2, r3). Para os cortes novos, use `corte.py`.
