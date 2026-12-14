---
name: engenharia-reversa-reels
description: Analisa Reels virais (links do Instagram, TikTok ou YouTube Shorts) para descobrir por que funcionaram: gancho, duração, cortes, legenda, música, pedido de ação. Use quando a Naya mandar links de vídeos virais para estudar ou pedir "engenharia reversa", e antes de montar cortes num estilo novo.
---

# Engenharia reversa de Reels virais

Converse em português, sem jargão. O que já foi aprendido está em `edicao-reels/aprendizado-virais.md`. Leia antes e, no fim, acrescente o que for novo.

## 1. Baixar (na pasta de rascunho, nunca no repositório)
```
export RASCUNHO=<pasta de rascunho>
python -m venv $RASCUNHO/venv && $RASCUNHO/venv/bin/pip install -q faster-whisper numpy yt-dlp   # se ainda não existir
```
- **Link de compartilhamento** (`instagram.com/share/...`): descubra o endereço real do Reel com `curl -sIL -o /dev/null -w "%{url_effective}" LINK` e pegue o código depois de `/reel/`. Se o endereço cair na tela de login, ele ainda aparece dentro do `next=`.
- **Download:** cada vídeo vai numa pasta própria, `$RASCUNHO/virais/vN/`:
  ```
  $RASCUNHO/venv/bin/yt-dlp -q --write-info-json --sleep-requests 5 -o "$RASCUNHO/virais/vN/video.%(ext)s" "https://www.instagram.com/reel/CODIGO/"
  ```
- **Se o Instagram bloquear** ("rate-limit", "login page"): tente de novo um por vez, com `--sleep-requests 8`. Nunca peça a senha da Naya. Se continuar bloqueado, peça que ela mande o arquivo do vídeo.

## 2. Medir
```
$RASCUNHO/venv/bin/python -I edicao-reels/ferramentas/transc_m.py vN/audio.wav vN/w.json   # depois de extrair o audio.wav
$RASCUNHO/venv/bin/python -I edicao-reels/ferramentas/analisa_viral.py $RASCUNHO/virais/v*
```
`analisa_viral.py` cria o `audio.wav` e a `folha.jpg` se faltarem. Para transcrever todos de uma vez, passe pares `audio.wav w.json` em sequência ao `transc_m.py`. A ficha de cada vídeo traz:
- curtidas e comentários;
- duração e número de cortes;
- volume;
- em que segundo começa a fala e quanto sobra no fim;
- ritmo, e se há música por baixo;
- o gancho dos primeiros 3 s;
- a fala completa;
- a legenda do post e os pedidos de ação.

## 3. Olhar
Abra `vN/folha.jpg` (1 quadro por segundo) e anote:
- formato (palco, podcast, selfie, moldura com título, tutorial, reação);
- onde fica a legenda na tela, quantas palavras por vez e a cor do destaque;
- se o vídeo usa cartões de texto, imagens de apoio ou zoom.

## 4. Concluir
Para cada vídeo, responda:
1. **Qual é a frase compartilhável?** O que a pessoa diz ao mandar o vídeo para alguém?
2. **Tipo de gancho:** pergunta que dói, proibição, lista de ordens, autoridade com promessa, condição com saída, ou outro.
3. **Formato da frase:** corrente, escolha entre dois lados, inversão, lista, identificação.
4. **Por que comentam:** o tema divide? A pessoa se reconhece? O vídeo pede?
5. **O que serve para o Fernando** (ou para a igreja) e o que NÃO copiar: direitos autorais, preto e branco, palavrão, rosto do público.

## 5. Entregar
- Para a Naya, um resumo curto em linguagem simples: ranking por curtidas, o que se repete e o que vamos aplicar.
- Atualize `edicao-reels/aprendizado-virais.md` com a tabela e as lições novas.
- Se aparecer um recurso visual novo que valha repetir, acrescente-o em `ferramentas/corte.py` e na skill `corte-viral`.
