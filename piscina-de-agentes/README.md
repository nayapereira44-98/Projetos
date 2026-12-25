# Piscina de Agentes: página de venda

Página que apresenta e vende a biblioteca no Notion com 30 agentes de IA em português, em 6 áreas. Traz um agente grátis para testar. A ideia central: o que se vende é a escolha e a organização, não os agentes soltos.

Endereço: https://piscinadeagentes.dassah.co/

Publicação: Cloudflare Pages, projeto `piscina-de-agentes`. Toda mudança nesta pasta que chega à `main` vai ao ar sozinha. O domínio aponta para `piscina-de-agentes.pages.dev` (CNAME no DNS do dassah.co). O endereço antigo (GitHub Pages) continua funcionando.

## Como a página se comporta

- No topo, a foto cai na água, a linha d'água ondula e as gotas somem em cerca de 1,5 segundo. Tocar na água solta mais respingos. Quem pede menos movimento no aparelho vê tudo parado.
- A seção "É isto que você abre." mostra o template do Notion em uso, no computador e no celular, em um ciclo de 18 segundos. Não é vídeo: a tela foi recriada dentro da página, com o conteúdo do template. Só anda quando aparece na tela, tem botão de pausa e, para quem pede menos movimento, vira um quadro parado.
- Dois vídeos sem som: a água atrás da demonstração e o mergulho no fechamento. Só carregam perto da tela, param fora dela e têm botão de pausa. Com economia de dados, movimento reduzido ou falha, fica a foto.
- Os seis arcos escolhem a área e mostram os 5 agentes dela. O botão "Ver os 30" mostra todos.
- A instrução do Professor Particular e a ficha de exemplo ficam recolhidas atrás de um toque. Se o aparelho não deixar copiar, a página abre a instrução e já seleciona o texto.
- Tem versão clara e escura, conforme o aparelho.

## Como configurar

Abra o `index.html` e procure por `CONFIGURAÇÃO`. Escreva entre as aspas:

- `PRECO`: preço de lançamento, mostrado em toda a página (hoje, R$ 79). Vazio: o preço some de todos os lugares.
- `PRECO_DEPOIS`: preço que vale depois do lançamento (R$ 97). Vazio: a frase "Preço de lançamento..." some. Quando o lançamento acabar, coloque o preço novo em `PRECO` e esvazie este.
- `LINK_PAGAMENTO`: endereço da página de pagamento na Cakto. Enquanto estiver vazio, a oferta avisa "As vendas abrem em breve."
- `EMAIL_SUPORTE`: e-mail para dúvidas e reembolso.
- `LINK_PRIVACIDADE` e `LINK_TERMOS`: política de privacidade e termos de uso (`privacidade.html` e `termos.html`, com o visual em `texto.css`).

E-mail, política e termos só aparecem no rodapé quando preenchidos.

## Antes de vender

1. Preencher a configuração e fazer uma compra de teste na Cakto, conferindo se o e-mail com o acesso chega.
2. Para trocar o e-mail de atendimento, mude em três lugares: `EMAIL_SUPORTE` no `index.html`, `privacidade.html` e `termos.html`. Mude também no painel da Cakto.
3. Não colocar aqui o texto dos agentes pagos: este repositório é público. Só o Professor Particular é aberto.

## Serviços e créditos

- Sem servidor, sem cadastro e sem coleta de dados pela página. Custo de publicação: zero (GitHub Pages).
- Fontes Manrope e Covered By Your Grace (a letra de giz, só nas anotações curtas e nos números dos passos), do Google Fonts (licença aberta OFL).
- Notion é marca de seu dono. A página não usa o logotipo dele.

### Fotos (pasta `img/`)

Todas foram só cortadas, reduzidas e ajustadas na cor geral. No topo para computador, a água das laterais foi alongada e desfocada para preencher telas largas; a pessoa não foi alterada. As nuvens foram recortadas do céu da foto.

| Arquivo | O que é | Origem | Licença |
|---|---|---|---|
| `topo-*`, `compartilhar.jpg` | Pessoa caindo na piscina | [PxHere 1331001](https://pxhere.com/en/photo/1331001) | CC0 |
| `pilula` | Água azul | [PxHere 1130496](https://pxhere.com/en/photo/1130496) | CC0 |
| `nuvens`, `arco-marketing` | Céu | [PxHere 1248502](https://pxhere.com/en/photo/1248502) | CC0 |
| `profundidade`, `piscina-*`, `pes-*`, demais `arco-*` | Piscina, pés, nado, borda, água e boia | [Burst, da Shopify](https://www.shopify.com/stock-photos) | Licença Burst: uso comercial livre, sem crédito obrigatório |

### Vídeos (pasta `vid/`)

| Arquivo | O que é | Origem | Licença |
|---|---|---|---|
| `agua*`, `img/agua-viva-*` | Água em movimento, desacelerada, desfocada e escurecida | [Coverr](https://coverr.co), "Flowing water" | Coverr: uso comercial livre, sem crédito obrigatório |
| `mergulho*`, `img/mergulho-*` | Casal mergulhando no mar, com ajuste de cor | [Coverr](https://coverr.co), "A couple diving into the ocean" | Coverr: uso comercial livre, sem crédito obrigatório |

### Visual do Notion (pasta `img/notion/`)

Capas e ícones da demonstração, em versão leve (66 KB ao todo, baixados só quando a demonstração está chegando na tela). Os originais ficam em `rascunhos/template-notion/`; desenhos dos ícones: Phosphor (licença MIT).

- `icones.webp`: 25 ícones numa imagem só, 5 por linha: boia, agentes 01 a 20 e os números 1 a 4 dos passos.
- `boia.webp`, `professor.webp`: ícones grandes. `capa.webp`, `capa-professor.webp`: capas.

Se o template mudar no Notion (nome de agente, ícone, texto da ficha), atualize também a demonstração: no `index.html`, procure por `id="demo"`. O conteúdo aparece duas vezes, no computador e no celular.

Se o título do topo mudar, a imagem `compartilhar.jpg` (a que aparece no WhatsApp) precisa ser refeita.

## Origem da venda

As marcações `utm_` e `sck` do endereço seguem para o link de pagamento da Cakto. Quem chega pela vitrine (`loja-dassah/`) vai com `sck=vitrine`.
