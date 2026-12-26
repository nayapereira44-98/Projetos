# Stories da dassah.co

Conteúdo diário para os stories (1080 x 1920), sem venda: três telas por dia. A primeira chama, a segunda ensina, a terceira traz algo para fazer.

## Visual

Segue o Guia de Marca: bordô, chocolate, seda e escova, papel com grão, monograma "ha" em tom sobre tom, Instrument Serif nos títulos e Source Serif 4 na leitura. Sem personagem, sem desenho e quase sem movimento. O vermelho lacre só aparece quando destaca uma informação.

## Semana 01, de 28/12/2026 a 03/01/2027

Arquivos em `semana-01/`, com o nome `dia-mês_tela`. Publicar na ordem 1, 2, 3.

| Dia | Assunto | Vídeo sem som |
|---|---|---|
| 28/12 | Anotar o que 2026 ensinou | |
| 29/12 | Avisar a pausa do feriado | |
| 30/12 | A conta por trás do desconto | tela 2 |
| 31/12 | O que fica em 2026 e o que segue | |
| 01/01 | Uma foto agora, outra em dezembro | |
| 02/01 | Responder "quanto custa?" | tela 2 |
| 03/01 | Foto melhor com luz da janela | |

## Como refazer

1. Editar os textos em `telas.js`. O visual fica em `stories.html`.
2. `node gera.js fixas` cria as imagens em `saida/` e avisa se algum texto saiu da área visível.
3. `node gera.js` cria as imagens e os vídeos.

Manter textos entre 260 e 1.595 px de altura, porque o Instagram cobre o topo e a base. As telas não dependem de enquete nem de caixinha, que podem não acompanhar um story agendado.
