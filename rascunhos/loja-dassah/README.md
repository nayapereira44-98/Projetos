# Loja dassah.co: vitrine de produtos

Página para o link da bio. Reúne os produtos digitais da dassah.co: **Perfil Organizado** e **Piscina de Agentes**. Em validação.

Endereço, depois de publicada: https://nayapereira44-98.github.io/Projetos/rascunhos/loja-dassah/

## O que tem

- Banner com o logotipo e o monograma em relevo.
- Um cartão por produto: capa e vídeos (passe para o lado), preço, botão de compra e link para a página do produto.
- Faixa "Alguma dessas é a sua?": cada frase leva ao produto que ajuda. São situações, não depoimentos.
- Versão clara e escura, conforme o aparelho.
- Marcações `utm_` no link da bio seguem para a página de pagamento da Cakto. A venda da Piscina que sai daqui leva `sck=vitrine`.

## Como mudar

Tudo está em `index.html`:

- **Preço e link de compra:** procure por `PRODUTO:`. O preço aparece em três lugares: aqui, na página do produto e na Cakto. Mude em todos.
- **Fim do lançamento do Perfil Organizado:** em 11/01/2027, troque R$ 97 por R$ 197 e apague a frase do lançamento.
- **Produto novo:** copie um `<article class="cartao">`, troque os textos e as imagens (4:3, 960 x 720) e apague o "Em breve".
- **Frases:** procure por `SITUAÇÕES`.
- **Publicar de vez:** apague a linha `robots` e troque os endereços no começo do arquivo.

## Serviços e créditos

- Sem servidor, sem cadastro, sem coleta de dados. Pagamento na Cakto, hospedagem no GitHub Pages, fontes Fraunces e Inter (Google Fonts, licença OFL).
- Capas e vídeos vêm das páginas dos dois produtos (origem das fotos da Piscina: `piscina-de-agentes/README.md`). O vídeo da Piscina é uma gravação da demonstração da página dela.
- Identidade: Guia de Marca Dassah v4.
