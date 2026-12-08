# Igreja de Cristo Arena: wireframe do link da cadeira

**Rascunho navegável (wireframe), não é o site final.** Tudo em cinza, de propósito: aqui validamos só a **estrutura** (quais blocos, em que ordem, com que conteúdo). A identidade visual entra depois.

Endereço: https://nayapereira44-98.github.io/Projetos/rascunhos/igreja-arena/

## Objetivo
Hoje o QR Code atrás das cadeiras leva só ao Pix. A ideia é trocar por um QR que abre este link, uma espécie de "jornal digital" da igreja. Na chamada para ofertar, a pessoa escaneia, contribui em 2 toques e, no mesmo lugar, se sente parte do movimento: vê o que está acontecendo, pede oração, entra num grupo de devocional e encontra um ministério para servir.

## Como usar o rascunho
- Abra no celular (no computador ele aparece no formato de celular, centralizado).
- Toque em **"Mostrar notas"** (botão amarelo no canto) para ver os post-its numerados: objetivo de cada bloco, de onde vem o conteúdo, quem atualiza e o que precisa ser decidido.
- A barra de baixo leva direto para Início, Ofertar, Agenda, Oração e Devocionais.
- O que já funciona: copiar a chave Pix, trocar Dízimo/Oferta/Missões, abrir o manifesto, enviar um pedido de oração (fica só no aparelho), ver a contagem na "visão da equipe", "Quero servir" abrindo o WhatsApp com mensagem pronta e "Compartilhar".
- Tudo marcado com **EXEMPLO** é inventado (datas, horários, percentuais, chave Pix, número de WhatsApp 5500000000000). Textos entre [colchetes] a igreja escreve.

## Mapa das seções
| # | Bloco | Por que está aí |
|---|---|---|
| 1 | Topo / boas-vindas | Reconhecer a igreja na hora e sentir que pertence. Atalho "Primeira vez aqui?". |
| 2 | **Contribuir** (destaque) | É o motivo do QR. Logo no topo, para ofertar em 2 toques na hora da chamada, mostrando para onde vai o dinheiro. |
| 3 | Manifesto "Por que Arena?" | Dar sentido de movimento: a pessoa entende o porquê e quer fazer parte. |
| 4 | Jornal da Arena (carrossel) | Notícias e eventos, com "Quero ir" e "+ Agenda". |
| 5 | Agenda da semana | Saber quando voltar. Especiais aparecem em destaque. |
| 6 | Perdeu o culto? Resumo da palavra | Quem faltou não fica de fora; quem veio revê e compartilha. |
| 7 | Pedido de oração | Cuidado. Tema em um toque, anônimo por padrão. |
| 7b | Visão da equipe (não é pública) | Resumo por tema para quem conduz anunciar na primeira oração. |
| 8 | Devocionais | Devocional do dia + salas/grupos para o dia a dia. |
| 9 | Ministérios | Transformar "quero ajudar" em conversa com a liderança pelo WhatsApp. |
| 10 | Primeira vez aqui? | Não perder o visitante. |
| 11 | Contato e redes | Todos os canais oficiais num lugar só. |
| 12 | Rodapé | Salvar na tela inicial e compartilhar o link. |

## Perguntas em aberto (para a líder de Mídia e o pastor)
1. **Conteúdo e frequência:** quem atualiza as notícias, a agenda e o resumo do culto? Com que frequência (sugestão: toda semana, resumo até segunda)?
2. **Pix estático ou dinâmico:** com chave fixa, o botão só copia a chave. Para "abrir no app do banco" com valor e destino certos, é preciso Pix Copia-e-Cola / QR dinâmico do banco ou de um serviço de pagamento. Dízimo, oferta e missões usam a mesma chave? Decidir com a tesouraria.
3. **Pedido de oração:** fica aberto a todos? Anônimo por padrão? Quem lê os textos (só a intercessão)? O púlpito vê só a contagem ou também os textos? Por quanto tempo guardar? Pedido de oração pode revelar saúde e fé, que são **dados sensíveis pela LGPD**: coletar o mínimo, ter aviso de privacidade e apagar depois de um prazo.
4. **Ministérios e salas:** quais existem de verdade? Um WhatsApp só (secretaria) ou um líder por ministério? Os links dos grupos podem ser públicos?
5. **Primeira vez:** quem responde o visitante? WhatsApp direto ou formulário curto?
6. **Painel para a equipe:** para a Mídia atualizar sem mexer em código, há dois caminhos:
   - **Planilha Google** como fonte do conteúdo (notícias, agenda, resumo): simples, grátis, a equipe já sabe usar. Bom para começar.
   - **Supabase** (banco de dados com login): necessário para os pedidos de oração e a visão da equipe com senha. Plano grátis atende uma igreja desse porte.

## Próximos passos
1. Validar a estrutura com a líder de Mídia (com as notas ligadas).
2. Aplicar a identidade visual atual.
3. Versão com a identidade nova.
4. Ligar o conteúdo à planilha/painel e os pedidos ao servidor.
5. Gerar o QR definitivo e trocar os adesivos das cadeiras.

## Arquivos
- `index.html`: a página e os textos.
- `style.css`: o visual em cinza (cores em variáveis no topo, prontas para receber a identidade).
- `app.js`: botões, formulário, notas e navegação.
- `core.js`: contas do resumo de pedidos e montagem do link do WhatsApp.

Sem servidor e sem custo: tudo roda no navegador e é publicado no GitHub Pages. Nada é enviado; o pedido de oração de teste fica só no aparelho.

## Créditos
Formato de "link de bolso" inspirado na estrutura de cartões de visita digitais (NFC). Sem cópia de marca, texto ou código de terceiros. Versículo: 2 Coríntios 9:7.
