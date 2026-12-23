# Perfil Organizado · página de venda

Landing page do Perfil Organizado, planejador de redes sociais no Notion da dassah.co (R$ 67, pagamento único).

- **Endereço (rascunho):** https://nayapereira44-98.github.io/Projetos/rascunhos/perfil-organizado/
- **Como é feita:** a página está em `index.html`; os vídeos e as fotos reais do planejador estão na pasta `midia/`. Não usa banco de dados nem coleta dados de quem visita.
- **Serviços:** Cakto (pagamento), Google Fonts (letras Fraunces, Inter e Reenie Beanie) e GitHub Pages (hospedagem gratuita).

## Como mudar

- **Link de compra:** em `index.html`, use "Localizar e substituir" no endereço `https://pay.cakto.com.br/uhcaurr`. É o mesmo em todos os botões.
- **Preço:** procure por `67`. Aparece na descrição da página, no botão principal, na oferta e na barra do celular.
- **E-mail de contato:** procure por `victoria.lima@dassah.co`.
- **Pastas:** a página é um arquivo de pastas. As cinco abas (Por dentro, O método, Para quem é, Preço, Dúvidas) são o menu e também as seções. O nome de cada aba aparece em três lugares do `index.html`: na pilha da abertura (`pilha`), no menu fixo (`menu`) e na própria seção (`rotulo`). As cores ficam no começo do estilo, em `.p1` a `.p5`.
- **Bilhete da abertura:** procure por `De 20 para 30 encomendas`. A letra manuscrita é a Reenie Beanie.
- **Vídeos e fotos:** substitua o arquivo em `midia/` mantendo o mesmo nome e as mesmas medidas. `computador.mp4` roda dentro da janela e `celular.mp4` dentro do aparelho (capas: `capa-computador.jpg` e `capa-celular.jpg`). As fotos `foto-*.jpg` formam a galeria, que anda sozinha em ciclo, pode ser arrastada e amplia ao clicar. Vídeos e galeria têm botão de pausar. Algumas fotos também aparecem como impressões na abertura e ao lado do preço.
- **Movimento:** ao clicar numa aba, a pasta sobe e abre em cerca de 0,7 s. Quem pede menos movimento no aparelho vê a troca na hora, sem animação.

## Antes de divulgar

1. Ativar o produto na Cakto e fazer uma compra de teste.
2. Retirar a linha `<meta name="robots" content="noindex">`, que esconde a página do Google.
3. Acrescentar uma imagem de compartilhamento para WhatsApp e Instagram e o endereço definitivo da página.
