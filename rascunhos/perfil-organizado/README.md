# Perfil Organizado · página de venda

Landing page do Perfil Organizado, planejador de redes sociais no Notion da dassah.co (R$ 97 no lançamento, pagamento único).

- **Endereço (rascunho):** https://nayapereira44-98.github.io/Projetos/rascunhos/perfil-organizado/
- **Como é feita:** a página está em `index.html`; os vídeos e as fotos reais do planejador estão na pasta `midia/`. Não usa banco de dados nem coleta dados de quem visita.
- **Serviços:** Cakto (pagamento), Google Fonts (letras Fraunces, Inter e Reenie Beanie) e GitHub Pages (hospedagem gratuita).

## Como mudar

- **Link de compra:** em `index.html`, use "Localizar e substituir" no endereço `https://pay.cakto.com.br/uhcaurr`. É o mesmo em todos os botões.
- **Preço:** procure por `97`. Aparece na descrição da página, na abertura, na pasta Preço e na barra do celular. O valor cobrado é o que está na Cakto: mude nos dois lugares.
- **Prazo do lançamento:** a frase `Por tempo limitado. Depois, R$ 197.` fica num lugar só, na pasta Preço, logo abaixo do comentário `PRAZO DO LANÇAMENTO`. Quando houver data, troque por algo como `Até 10/01. Depois, R$ 197.`. Quando o prazo acabar, suba o preço para R$ 197 na página e na Cakto e retire as menções a lançamento (abertura, pasta Preço e barra do celular). Não use "de R$ 197 por R$ 97": o produto nunca foi vendido a R$ 197.
- **E-mail de contato:** procure por `victoria.lima@dassah.co`.
- **Pastas:** a página é um arquivo de pastas. As cinco abas (Por dentro, O método, Para quem é, Preço, Dúvidas) são o menu e também as seções. O nome de cada aba aparece em três lugares do `index.html`: na pilha da abertura (`pilha`), no menu fixo (`menu`) e na própria seção (`rotulo`). As cores ficam no começo do estilo, em `.p1` a `.p5`.
- **Bilhete da abertura:** procure por `De 20 para 30 encomendas`. A letra manuscrita é a Reenie Beanie.
- **Vídeos e fotos:** substitua o arquivo em `midia/` mantendo o mesmo nome e as mesmas medidas. `computador.mp4` roda dentro da janela e `celular.mp4` dentro do aparelho (capas: `capa-computador.jpg` e `capa-celular.jpg`). As fotos `foto-*.jpg` formam a galeria, que anda sozinha em ciclo, pode ser arrastada e amplia ao clicar. Vídeos e galeria têm botão de pausar. Algumas fotos também aparecem como impressões na abertura e ao lado do preço.
- **Movimento:** ao clicar numa aba, a pasta sobe e abre em cerca de 0,7 s. Quem pede menos movimento no aparelho vê a troca na hora, sem animação.

## Antes de divulgar

1. Conferir se a Cakto cobra R$ 97, ativar o produto e fazer uma compra de teste.
2. Retirar a linha `<meta name="robots" content="noindex">`, que esconde a página do Google.
3. Acrescentar uma imagem de compartilhamento para WhatsApp e Instagram e o endereço definitivo da página.
