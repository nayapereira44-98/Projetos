# Loja dassah.co: vitrine de produtos

Página para o link da bio. Reúne os produtos digitais da dassah.co: **Perfil Organizado** e **Piscina de Agentes**.

Endereço: https://vitrine.dassah.co/

Publicação: Cloudflare Pages, projeto `loja-dassah`. Toda mudança nesta pasta que chega à `main` vai ao ar sozinha. O domínio aponta para `loja-dassah.pages.dev` (CNAME no DNS do dassah.co).

Os endereços antigos (GitHub Pages, `loja-dassah/` e `rascunhos/loja-dassah/`) levam para cá.

Link para a bio do Instagram: https://vitrine.dassah.co/?utm_source=ig&utm_medium=social&utm_content=link_in_bio

## O que tem

- Banner com o logotipo e o monograma em relevo.
- Um cartão por produto: capa e vídeos (passe para o lado), preço e botões que levam à página de venda do produto. A compra acontece lá.
- Faixa "Alguma dessas é a sua?": cada frase leva ao produto que ajuda. São situações, não depoimentos.
- Versão clara e escura, conforme o aparelho.
- Marcações `utm_` no link da bio seguem até a página de venda e, dela, para a Cakto, junto com `sck=vitrine`.

## Como mudar

Tudo está em `index.html`:

- **Preço e links:** procure por `PRODUTO:`. O preço aparece em três lugares: aqui, na página do produto e na Cakto. Mude em todos.
- **Fim do lançamento do Perfil Organizado:** em 11/01/2027, troque R$ 97 por R$ 197 e apague a frase do lançamento.
- **Produto novo:** copie um `<article class="cartao">`, troque os textos e as imagens (4:3, 960 x 720) e apague o "Em breve".
- **Frases:** procure por `SITUAÇÕES`.

## Serviços e créditos

- Sem servidor, sem cadastro, sem coleta de dados. Hospedagem no Cloudflare Pages, fontes Fraunces e Inter (Google Fonts, licença OFL).
- Capas e vídeos vêm das páginas dos dois produtos (origem das fotos da Piscina: `piscina-de-agentes/README.md`). O vídeo da Piscina é uma gravação da demonstração da página dela.
- Identidade: Guia de Marca Dassah v4.
