# App Arena: protótipo navegável

**Protótipo para validação, não é o app final.** Todas as telas funcionam com cliques, os dados são de exemplo, não há login de verdade e nada é enviado a lugar nenhum: o que você faz fica salvo só no seu aparelho (localStorage). Tudo é cinza de propósito: aqui validamos **funcionalidades e organização**, não a identidade visual.

Endereço: https://nayapereira44-98.github.io/Projetos/rascunhos/app-arena/

## Objetivo
A Igreja de Cristo Arena usa hoje o Eklesia, que cobra por membro e tem pouca adesão. A proposta é um **app próprio**, aberto por um link (e instalável na tela inicial), que junta:
- o que o **Eklesia** tem de melhor (gestão completa: membros, células, escalas, Kids, financeiro, assembleia);
- o que o **Churchgether** tem de melhor (presença, alerta de quem sumiu, jornadas devocionais, feed com reações, retrospectiva);
- o **link da cadeira** que a Arena já desenhou (`../igreja-arena/`): Pix em 2 toques, manifesto, jornal, resumo do culto, pedido de oração com visão da equipe, salas de devocional, ministérios, primeira vez e contato.

A dor real é **adesão**. Por isso: entrar só com WhatsApp (sem CPF, sem senha), usar como visitante, letra grande, barra de baixo com 5 itens e motivo para abrir todo dia (devocional, planos, jornadas, sequência).

## Como usar o protótipo
- Abra no celular. No computador, o app do membro aparece em formato de celular e o painel ocupa a tela toda.
- **Entrar:** digite um nome e qualquer WhatsApp com DDD; o código pode ser qualquer número de 4 dígitos. Ou toque em "Só quero dar uma olhada".
- **Ver como** (barra listrada no topo): troca o cargo. Membro, Líder de célula, Líder de ministério, Secretaria, Tesouraria, Pastor (e Visitante). O que aparece muda conforme o cargo.
- **Mostrar notas:** post-its amarelos em cada tela dizendo **de onde veio a ideia** (Eklesia, Churchgether, Link da cadeira ou Novo) e **o que precisa ser decidido**.
- **Mapa de funcionalidades** (Mais → Protótipo): tabela com 81 funcionalidades, quem tem cada uma e a proposta para a v1. Dá para filtrar, mudar a proposta e copiar a lista para o WhatsApp.
- Para recomeçar do zero: Configurações → "Apagar tudo o que fiz no protótipo".

Teste estas ligações entre os dois lados:
1. Envie um pedido de oração no app → como **Pastor**, abra Painel → Pedidos de oração.
2. Preencha "Primeira vez aqui" → como **Pastor/Secretaria**, Membros → Visitantes.
3. Como **Secretaria**, publique uma notícia em Conteúdo → abra o Jornal no app.
4. Como **Secretaria**, envie um aviso em Comunicação → abra Avisos no app.
5. Como **Líder de célula**, envie o relatório em Minha célula → Painel → Células.
6. Faça check-in no Kids → como **Secretaria**, Kids → digite o código na "Saída segura".

## Decisões tomadas
| Decisão | Por quê |
|---|---|
| App pelo link (PWA), sem loja | Custo zero, atualiza na hora, funciona em Android e iPhone. Instala na tela inicial e abre sem internet. |
| Entrar com WhatsApp + código; visitante sem cadastro | A queixa nº 1 do Eklesia é não conseguir entrar. O Churchgether pede CPF, o que afasta visitante. |
| Barra de baixo: Início, Agenda, Bíblia, Ofertar, Mais | No máximo 5 itens, nomes simples. O resto fica no "Mais", em grupos. |
| Letra base de 18 px, com "Maior" (20 px) e "Bem maior" (22 px); modo escuro | Inclui quem tem mais idade. Modo escuro foi pedido por usuário do Churchgether. |
| Sequência e conquistas **particulares**, sem ranking, e desligáveis | Incentivo sem constranger ninguém. |
| Dízimo por pessoa só para a tesouraria; pastor vê totais; nomes escondidos por padrão na tela | Privacidade e LGPD. **Revisar com o pastor.** |
| Textos dos pedidos de oração só para pastor e intercessão; secretaria vê contagem | Pedido de oração revela saúde e fé (dado sensível). |
| Líderes veem só o próprio grupo | Menos exposição de dados e tela mais simples. |

## Mapa de telas
Rotas por hash (dá para abrir direto pelo endereço, ex.: `#/agenda`, `#/gestao/membros`).

**App do membro**
| Tela | Rota | O que faz |
|---|---|---|
| Boas-vindas | `#/entrar` | WhatsApp + código ou visitante |
| Início | `#/inicio` | Próximo culto com check-in, escala pendente, devocional, jornada, atalhos, avisos, próximos eventos |
| Agenda | `#/agenda`, `#/agenda/<evento>` | Cultos fixos, eventos com filtro, inscrição grátis e paga (Pix simulado), ingresso com QR, pôr na agenda (.ics) |
| Jornal | `#/jornal` | Notícias + comunidade com reações (Amém, Orando, Amei) |
| Bíblia | `#/biblia`, `/devocional`, `/ler/<cap>`, `/plano/<id>`, `/jornada/<id>` | Devocional do dia, jornadas (21 dias de oração), planos de leitura, capítulos de exemplo, salas de devocional |
| Mensagens | `#/mensagens` | Ao vivo, resumo do último culto, anteriores, podcast, downloads |
| Pedido de oração | `#/oracao` | Tema em 1 toque, anônimo por padrão, mural opcional com "Orei" |
| Ofertar | `#/ofertar` | Pix (dízimo, oferta, missões, campanha), copiar chave, Pix com valor (simulado), histórico, informe anual |
| Minha célula | `#/celula` | Próximo encontro, "eu vou", estudo, participantes; para o líder, relatório; para visitante, encontrar célula |
| Ministérios | `#/ministerios` | "Quero servir" |
| Minhas escalas | `#/escalas` | Confirmar, não posso, pedir troca |
| Kids | `#/kids` | Check-in com QR e código, etiquetas, ficha de saúde com autorização |
| Ensino | `#/ensino` | Minha turma da EBD, outras turmas |
| Carteirinha | `#/carteirinha` | Carteirinha com QR |
| Minha jornada | `#/jornada` | Sequências, 12 semanas, conquistas, retrospectiva do ano |
| Avisos | `#/notificacoes` | Recados com público ("para Recepção") |
| Perfil e família | `#/perfil` | Dados, família, privacidade, baixar dados, apagar conta |
| Assembleia | `#/assembleia` | Quórum, presença, voto secreto |
| Primeira vez | `#/primeira-vez` | Visitante deixa contato com autorização |
| Manifesto | `#/sobre` | "Por que Arena?" |
| Contato | `#/contato` | Canais, endereço, horários, como instalar |
| Mais | `#/mais` | Menu agrupado + atalho do painel para cargos |
| Configurações | `#/configuracoes` | Letra, cores, conquistas, avisos |
| Mapa de funcionalidades | `#/mapa` | Tabela de decisão |

**Painel da liderança** (`#/gestao/...`; menu lateral no computador, faixa rolável no celular)
Visão geral · Membros e visitantes (lista, ficha, famílias, funil do visitante) · Células · Ministérios e escalas (montar escala com aviso de conflito) · Kids (quem está na sala, alertas, saída por código) · Ensino/EBD · Pedidos de oração (contagem, frase para o púlpito, modo púlpito) · Eventos e inscrições · Comunicação · Conteúdo · Financeiro (categorias, dízimos por pessoa, lançamentos, CSV, recibo) · Patrimônio e salas · Assembleia (resultado e rascunho da ata) · Relatórios · Usuários e permissões (tabela cargo × módulo) · Configurações.

## O que veio de onde
| Origem | Funcionalidades |
|---|---|
| Eklesia | Cadastro e ficha, famílias, aniversariantes, células com relatório, escalas, Kids completo (QR, etiqueta, ficha médica, autorizados), EBD, eventos com inscrição paga, campanhas, financeiro, patrimônio e reservas, assembleia com votação, notificações segmentadas |
| Churchgether | Check-in no culto, alerta de 14 dias sem presença, sequência, conquistas, retrospectiva do ano, jornadas devocionais com progresso, feed com reações, carteirinha, excluir conta |
| Link da cadeira (Arena) | Pix em 2 toques, para onde vai o dinheiro, manifesto, jornal, agenda da semana, resumo do culto, pedido de oração com visão da equipe e frase do púlpito, salas de devocional, quero servir, primeira vez, contato, compartilhar |
| Novo (nenhum dos dois) | Entrar só com WhatsApp, visitante sem cadastro, Bíblia no app, letra maior, conflito automático de escala, mural de oração opcional, informe anual, permissões claras por cargo, mapa de decisão |

O detalhamento completo está na tela **Mapa de funcionalidades**. Nenhum texto, nome de tela ou aparência dos dois apps foi copiado; só as funcionalidades.

## Arquitetura e custo da versão real
Sugestão: o mesmo app pelo link, com um servidor só onde precisa (login, dados compartilhados, avisos).

| Parte | Serviço | Custo estimado |
|---|---|---|
| Telas (app pelo link) | GitHub Pages ou Cloudflare Pages | Grátis |
| Banco, login, arquivos, regras de acesso | Supabase, plano grátis (500 MB de banco, 1 GB de arquivos, 50 mil usuários ativos/mês) | Grátis para uma igreja deste porte. Plano pago: cerca de US$ 25/mês, se crescer ou para ter backup diário automático |
| Código por WhatsApp/SMS | Twilio ou outro provedor, ligado ao login do Supabase | Centavos por código enviado (ex.: 300 membros entrando 1 vez ≈ poucas dezenas de reais). Alternativa grátis: link por e-mail |
| Avisos no celular (push) | Web Push padrão do navegador | Grátis |
| Pagamento de inscrições | Mercado Pago ou Stripe (página deles, cartão nunca passa pelo app) | Só a taxa por venda |
| Pix com valor (dinâmico) | API Pix do banco da igreja ou intermediário | Depende do banco; Pix com chave copiada continua grátis |
| Domínio próprio (opcional) | ex.: app.igrejaarena.com.br | Cerca de R$ 40/ano |

**Total: R$ 0 a cerca de R$ 150/mês, sem cobrança por membro.** Comparação: o Eklesia anuncia "a partir de R$ 45–49,90/mês" sem tabela pública e, na prática, a Arena paga por membro; o Churchgether começa em R$ 590/mês + implantação + valor por unidade por faixa de membros. Quanto mais a igreja cresce, maior a diferença.

Cuidados na versão real: regras de acesso (RLS) ligadas em toda tabela, uma regra por cargo igual à tabela "Usuários e permissões"; chaves secretas só no servidor; backup semanal exportado.

## LGPD (dados pessoais)
- **Crianças (Kids):** nome, foto, alergias e quem pode buscar. Só com autorização do responsável (já no protótipo), visível só para a equipe do Kids do dia, revisão anual.
- **Saúde:** ficha médica e pedidos de oração são **dados sensíveis**. Coletar o mínimo, explicar para quê, apagar pedidos depois de 30 dias.
- **Dízimos:** só a tesouraria vê valores por pessoa; guardar pelo prazo legal; o membro vê o próprio histórico.
- **Pedidos de oração:** anônimos por padrão, texto só para pastor e intercessão, mural só se a pessoa marcar e sem nome completo.
- **Direitos do titular:** "Baixar meus dados" e "Apagar minha conta" no perfil (já no protótipo); aviso de privacidade em linguagem simples antes do lançamento; um responsável pelos dados na igreja.

## Perguntas em aberto
1. **Lista da v1:** passar o Mapa de funcionalidades com o pastor e a líder de Mídia (a proposta inicial marca 42 itens como essenciais; dá para enxugar).
2. **Entrada:** código por WhatsApp (pequeno custo por envio) ou link por e-mail (grátis)? Quem aprova que a pessoa é membro?
3. **Check-in:** livre, só no horário do culto, perto da igreja, ou com QR no telão?
4. **Pix:** mesma chave para dízimo, oferta e missões? Vale integrar Pix com valor para ter histórico automático?
5. **Financeiro:** a tesouraria quer o módulo ou continua com o sistema/planilha atual?
6. **Pastor vê dízimo por pessoa?** Hoje o protótipo mostra só totais.
7. **Comunidade:** membros podem postar? Quem modera? (Sugestão para a v1: só ministérios.)
8. **Kids:** existe impressora de etiquetas? Quantas salas e voluntários?
9. **Assembleia pelo app:** o estatuto permite?
10. **Bíblia:** qual tradução? Versões modernas exigem licença; domínio público ou licença aberta são grátis.
11. **Conteúdo:** quem escreve devocional, notícias e resumo do culto, e com que frequência?

## Próximos passos
1. Validar o protótipo com o pastor e a líder de Mídia (com as notas ligadas) e fechar o Mapa de funcionalidades.
2. Responder as perguntas em aberto.
3. Aplicar a identidade visual (as cores estão em variáveis no topo de `css/app.css`).
4. Criar a conta do Supabase (a Naya cria; o passo a passo vem junto) e ligar a v1: login, perfil, agenda, conteúdo, pedidos de oração, check-in, células e escalas.
5. Teste com um grupo pequeno (uma célula e um ministério) por 2 semanas.
6. Lançamento no culto com o QR das cadeiras apontando para o app.

## Arquivos
- `index.html`: casca da página e barra do protótipo.
- `css/app.css`: visual em cinza, tema escuro e tamanhos de letra.
- `js/app.js`: roteador por hash, troca de cargo, notas.
- `js/membro.js`, `js/gestao.js`, `js/mapa.js`: as telas.
- `js/core.js`: regras sem tela (permissões, sequências, conflitos de escala, frase do púlpito, agenda .ics, votação). Testes em `testes/core.test.mjs` (rodar `node --test testes/core.test.mjs` nesta pasta).
- `js/dados.js`: dados de exemplo, post-its e linhas do Mapa de funcionalidades.
- `manifest.webmanifest`, `sw.js`, `icones/`: instalação na tela inicial e funcionamento sem internet.

Tudo marcado com **EXEMPLO** é inventado (nomes, números, valores, datas, chave Pix, WhatsApp 5500000000000). O QR desenhado é ilustrativo e não lê na câmera.

## Créditos
Pesquisa de funcionalidades do Eklesia e do Churchgether feita em 08/12/2026 em fontes públicas (sites, lojas de aplicativos). Nenhum código, texto ou imagem deles foi usado. Trechos bíblicos de exemplo: tradução de João Ferreira de Almeida em edição antiga de domínio público (conferir com a fonte definitiva antes de publicar). Versículo de ofertar: 2 Coríntios 9:7. Sem bibliotecas de terceiros.
