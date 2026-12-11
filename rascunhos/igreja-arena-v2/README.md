# Igreja de Cristo Arena: wireframe v2 do link da cadeira

**Rascunho navegável (wireframe), não é o site final.** Tudo em cinza, de propósito. A v2 segue o fluxo desenhado à mão: entrada com conta, membro ou visitante, chamada "Você é um mártir?", agenda em calendário, contribuição em círculos, passagens (check-in) e visão da equipe.

Endereço: https://nayapereira44-98.github.io/Projetos/rascunhos/igreja-arena-v2/
A v1 continua em `../igreja-arena/`.

## Como usar o rascunho
- Abra no celular. No computador ele aparece no formato de celular, centralizado.
- Toque em **"Mostrar notas"** (botão amarelo) para ver os post-its: o objetivo de cada tela e o que falta decidir.
- Para testar **sem conta**: na entrada, toque em **Só quero contribuir** ou **É minha primeira vez**.
- Para ver como visitante: **Não tenho conta**, depois **Sou visitante**. Para ver como membro: **Tenho conta**, com qualquer e-mail e senha.
- Dentro do **Menu** há a parte "Protótipo": trocar entre membro e visitante, abrir a **Visão da equipe** e sair da conta.
- Tudo fica só neste aparelho. Nada é enviado. A senha não é guardada.

## Rodada de dezembro: fotos e vídeos do culto (feita)
| Ponto | Agora |
|---|---|
| Check-in com foto | Depois de "Estou no culto", o painel do bilhete oferece **Adicionar foto ou vídeo deste culto** (no celular abre câmera ou galeria, várias de uma vez) e **Agora não**. As miniaturas aparecem na hora, com o botão de remover |
| Adicionar depois | Botão embaixo do bilhete e em cada canhoto de Minhas passagens, no cartão de check-in do Início e em Minhas mídias (escolhe o culto numa lista) |
| Bilhete | Mostra "3 fotos · 1 vídeo" e até 4 miniaturas daquele culto |
| **Minhas mídias** (`#/midias`) | Nova tela, no Menu e com atalho em Minhas passagens. Agrupada por culto (mais recente em cima). Tocar abre grande, com Anterior/Próximo (também pelas setas do teclado), **Baixar** e **Apagar** (pede um segundo toque). Vazia, convida a fazer o check-in e adicionar a primeira foto. Só com conta (membro ou visitante) |
| Agenda | Dias com foto ou vídeo da pessoa ganham um **anel** (contorno), diferente do **ponto cheio** de evento. Legenda embaixo do calendário. Tocar no dia mostra "Suas fotos e vídeos deste culto" |
| Privacidade | Aviso "Suas fotos ficam só com você. Em breve você poderá escolher compartilhar no mural da igreja." e a chave **Compartilhar no mural da Arena** desligada e bloqueada, marcada "em breve" |
| Limites | Foto reduzida para 1600 px no lado maior antes de guardar. Vídeo até 60 segundos e 50 MB, com aviso claro quando passa. Miniatura do vídeo: primeiro quadro (ou bloco cinza com play) |
| Protótipo | "Simular 3 cultos passados" também cria fotos de exemplo (blocos cinza "[Foto do culto]"), para a agenda já mostrar os anéis |

Neste rascunho as fotos e vídeos ficam **só neste aparelho**, no armazenamento do navegador (IndexedDB, que aguenta arquivos grandes; o localStorage só guarda uns 5 MB). Nada é enviado. Se o navegador não permitir guardar (modo anônimo de alguns navegadores), as mídias ficam só até fechar a página, e a tela avisa.

## Próxima etapa: comunidade com feed (ainda não construída)
A chave "Compartilhar no mural da Arena" é a porta para esta etapa. O que precisa decidir e construir:

- **Mural (feed) da igreja:** só aparecem fotos e vídeos que a pessoa **escolher** compartilhar, uma a uma. Ordem por culto, do mais recente. Quem vê: só quem tem conta (sugestão), ou também o público?
- **Reações e curtidas:** um conjunto pequeno (ex.: "Amém", "Glória", coração), sem contagem pública de quem curtiu, para não virar competição.
- **Comentários:** curtos, só com conta. Decidir se a equipe pode desligar comentários de uma foto.
- **Moderação:** toda foto passa por aprovação antes de aparecer (sugestão para começar), feita pela Mídia ou pelo acolhimento. Botão **Denunciar** em toda foto e comentário; com denúncia, a foto sai do ar até alguém revisar. Definir quem aprova, em quanto tempo e quem decide as denúncias.
- **Fotos de crianças e de outras pessoas (LGPD e direito de imagem):**
  - Imagem de pessoa é dado pessoal; de criança e adolescente, a LGPD exige consentimento de pai, mãe ou responsável e o "melhor interesse" da criança.
  - Regra sugerida: no mural, **sem foto em que criança apareça com o rosto identificável**, a não ser com autorização escrita do responsável. Ministério infantil não entra no mural.
  - Quem compartilha confirma, numa caixinha, que as pessoas que aparecem concordam. Quem aparece pode pedir para tirar, e a foto sai na hora.
  - Aviso de privacidade e termos atualizados antes de abrir o mural (com apoio jurídico).
- **Onde guardar e quanto custa (versão real):**
  - **Supabase Storage**: 1 GB grátis no plano gratuito; no plano Pro (cerca de US$ 25 por mês) vêm 100 GB e depois cerca de US$ 0,021 por GB por mês. Fotos ficam em uma pasta por pessoa, com regras de acesso (RLS): cada um vê só as suas, e o mural só as aprovadas.
  - **Foto** reduzida para 1600 px fica com uns 300 a 500 KB. **Vídeo** pesa muito: 60 s de celular dá 50 a 120 MB sem compressão. Saídas: limitar a 30 ou 60 s, comprimir antes de enviar (uns 10 a 15 MB por minuto), ou mandar os vídeos para o **YouTube (não listado)** ou **Cloudflare Stream** (cerca de US$ 5 por 1.000 minutos guardados e US$ 1 por 1.000 minutos assistidos).
  - **Estimativa para ~300 membros** (suposição: metade guarda 2 fotos por mês e 1 em cada 10 guarda 1 vídeo de 30 s comprimido): fotos 300 fotos × 0,4 MB = ~120 MB por mês; vídeos 30 × ~7 MB = ~210 MB por mês. Total **~330 MB por mês, ~4 GB por ano**. O grátis (1 GB) acaba em uns 3 meses; no Pro cabe com folga por anos. Sem comprimir vídeo, seriam ~2 GB só de vídeo por mês.
  - Backup: exportar a pasta do Storage uma vez por mês, ou guardar uma cópia num Google Drive da igreja.
- **Perguntas para a igreja:** o mural é só para membros? Quem modera? Vídeo entra no mural ou só foto? Por quanto tempo as fotos ficam guardadas?

## O que mudou nesta rodada (v2, ajustes de dezembro)
| Ponto | Antes | Agora |
|---|---|---|
| Sem conta | Tudo pedia conta | **Contribuir** e **Primeira vez** abrem sem conta: atalhos "Só quero contribuir" e "É minha primeira vez" na entrada, topo simples com "Entrar" e, no fim da tela, o convite "Crie sua conta para ganhar sua passagem a cada culto". Nada bloqueia o Pix |
| Primeira vez sem conta | Usava os dados da conta | Pede só o necessário: recado (nome e WhatsApp opcionais), Voltarei (nome e WhatsApp), carona (nome, WhatsApp e bairro) |
| Entrada | Título da igreja e 2 botões | Fundo escuro em tela cheia com o vídeo do logo, "Bem-vindo" e botões empilhados embaixo, na zona do polegar |
| Cadastro e login | Painel com borda curva | Cartão que sobe por cima do vídeo: Google, "ou", Nome e Sobrenome lado a lado, E-mail, Senha com "Mostrar", botão escuro "Criar conta", termos em letra pequena, "Já tem conta? Entrar" |
| Janelas | Já subiam de baixo | Painéis que sobem de baixo com **alça**: fecham pelo botão, tocando fora, arrastando a alça para baixo ou com Esc; o foco fica preso dentro |
| Campos | Variava | Letra de 16 px em todos os campos (iPhone não dá zoom), teclado e preenchimento automático certos, rótulo sempre acima. Espaços na escala 4/8/16/24/32 e cantos: cartão 24, peças internas 8 (24 menos o espaço interno de 16) |
| Início | Sem frase | Cartão **Frase do dia** (fundo liso escuro, letra grande, "Compartilhar" com a frase e o link). Frases de exemplo |
| Foto da cadeira | Não tinha | Espaço para foto de uma cadeira de destaque entre as outras, no cartão "Primeira vez aqui?" e no topo da Primeira vez. A Mídia fotografa a cadeira da própria igreja (o QR fica atrás das cadeiras) |
| Passagens | Sem tema | Faixa com a ilustração do avião de papel com sombra de avião ("Meus planos / Os planos de Deus") e ícone de avião em traço no bilhete |

As imagens de referência serviram só de ideia: nenhuma foi copiada para o site.

## O que mudou da v1 para a v2
| Ponto | v1 | v2 |
|---|---|---|
| Entrada | Abria direto na página | Vídeo do logo animado no fundo, com "Não tenho conta" e "Tenho conta" |
| Conta | Não tinha | Cadastro (nome, sobrenome, e-mail, senha ou Google simulado) e escolha **membro ou visitante**. O celular continua conectado |
| Visitante | Igual a todos | Vê quase tudo; as ferramentas de membro aparecem com cadeado e o botão "Quero ser membro" |
| Topo | Foto + "Você faz parte disso" | Chamada editável **"Você é um mártir?"**, que leva ao manifesto |
| Navegação | Página única que rola, barra com 5 itens | Uma tela para cada assunto, barra com 3 botões (Início, **Menu**, Contribuir) e Menu com 12 círculos |
| Contribuir | Chips + chave Pix | Círculos Dízimo, Oferta e Missões (escolhe a missão), "O que a Bíblia diz", Pix copia e cola por tipo, "Compartilhar Pix com um irmão" |
| Agenda | Lista da semana | **Calendário do mês** com pontos, eventos do dia, Vou, Agenda (arquivo do calendário ou Google Agenda) e Levar alguém |
| Vou | Só um aviso | "Importante lembrar": lembrete e prévia do recado do pastor no dia |
| Primeira vez | 2 botões de WhatsApp | Recado para o Pr. Leandro, **Voltarei outro dia** (escolhe o culto) e **Precisa de carona?** |
| Ministérios | "Quero servir" no WhatsApp | Grupo da comunidade ou formulário curto (só membros) |
| Gamificação | Não tinha | **Minhas passagens**: check-in "Estou no culto" gera um bilhete rumo à Eternidade, com selos |
| Equipe | Só a contagem de oração | Visitantes (1ª visita, voltas, último culto, situação), "Voltarei outro dia", quantos vão aos eventos, oração, carona e recados |
| Guardar link | Instrução escrita | Botão "Guardar no celular" (no Android abre a instalação; no iPhone mostra 2 passos) |

## Mapa das telas
| Endereço | Tela |
|---|---|
| `#/entrada` | Tela 1: vídeo do logo, Não tenho conta / Tenho conta, termos |
| `#/entrada/cadastro` | Tela 2: Bem-vindo à Igreja de Cristo Arena (cadastro) |
| `#/entrada/login` | Bem-vindo de volta (entrar) |
| `#/inicio` | Tela 3: Você é um mártir?, Nossa agenda, Contribua, check-in, Jornal Arena, Relembre o culto, dia a dia |
| `#/contribuir` | Contribua com a obra (abre sem conta) |
| `#/manifesto` | Manifesto e o significado de Arena |
| `#/agenda` | Calendário do mês |
| `#/noticias` | Jornal Arena |
| `#/resumo` | Resumo da palavra + próximo culto |
| `#/primeira-vez` | Primeira vez aqui (abre sem conta) |
| `#/ministerios` | Ministérios + Faça parte |
| `#/devocional` | Devocional + salas |
| `#/oracao` | Pedido de oração |
| `#/pastores` | Fale com os pastores |
| `#/contatos` | Redes, sedes, guardar e compartilhar |
| `#/passagens` | Minhas passagens |
| `#/midias` | Minhas mídias (fotos e vídeos dos cultos) |
| `#/equipe` | Visão da equipe (não pública) |

Para testar como se fosse outro dia, coloque `?hoje=2026-12-13` antes do `#` no endereço.

## Decisões tomadas
- **Menu:** uma barra com só 3 botões grandes e com nome (Início, Menu, Contribuir). O Menu abre a grade de círculos do desenho. Para todas as idades: poucos botões fixos, sempre com texto escrito.
- **Membro ou visitante:** escolha com caixas que só aceitam uma opção (as duas juntas não fazem sentido).
- **O que fica bloqueado para visitante:** entrar em ministério, entrar nas salas de devocional, ver quantos vão aos eventos e eventos só para membros. Contribuir, agenda, oração, passagens e Primeira vez ficam abertos.
- **Passagens também para visitantes:** cada check-in de visitante é uma "volta" na visão da equipe.
- **Pedido de oração:** continua anônimo por padrão, mesmo com conta.
- **Contribuir sem login: decidido, abertos.** Contribuir e Primeira vez abrem sem conta. As outras telas levam para a entrada e, depois do cadastro, a pessoa volta para a tela que tentou abrir.
- **Termos com caixinha**, mesmo em letra pequena: a conta guarda presença no culto (dado de fé, sensível pela LGPD), então o aceite precisa ser claro.

## O que é simulado e o que a versão real precisa
| Parte | No protótipo | Na versão real |
|---|---|---|
| Login e Google | De mentira, no aparelho | Supabase Auth ou Firebase Auth (grátis no começo), com login Google de verdade |
| Dados (passagens, Vou, Voltarei, carona, oração) | No aparelho (localStorage) | Banco no servidor (Supabase), com regras de acesso por perfil |
| Visão da equipe | Botão "Entrar como equipe" | Login da equipe; só pastor e acolhimento veem visitantes |
| Check-in | Botão livre, 1 por dia | Só no horário do culto, com QR do dia ou localização |
| Fotos e vídeos do culto | No aparelho (IndexedDB), fotos reduzidas a 1600 px | Supabase Storage (ou YouTube/Cloudflare Stream para vídeo), com regras de acesso; ver "Próxima etapa" |
| Pix | Copia e cola estático gerado da chave de exemplo (formato oficial) | Chave real da tesouraria. Para valor, recibo e confirmação: Pix dinâmico do banco ou Mercado Pago / PagBank. Não existe link universal que abra "o banco da pessoa" |
| Recado do pastor no dia | Prévia na tela | Mensagem automática no WhatsApp (serviço pago por mensagem). Ligação automática é possível depois, com serviço pago |
| Calendário | Arquivo de agenda e link do Google Agenda (já funcionam) | Igual |
| Instalar no celular | Funciona (manifest + ícones) | Igual, com o ícone da identidade nova |

### LGPD (dados pessoais)
O app passa a guardar nome, e-mail, presença nos cultos, fotos e vídeos (imagem de pessoas, inclusive de crianças), WhatsApp (Voltarei outro dia), bairro (carona) e pedidos de oração. Fé e saúde são **dados sensíveis**. Antes da versão real: aviso de privacidade escrito, pedir só o necessário, definir quem vê cada coisa, prazo para apagar e botão "apagar minha conta".

## Perguntas em aberto
1. ~~Deixamos "Contribuir" e "Primeira vez" abertos sem conta?~~ **Decidido: sim, abertos** (ver "Decisões tomadas").
2. Quais ferramentas são só de membro? (a lista acima é uma proposta)
3. Como alguém vira membro no app: quem aprova a troca de visitante para membro?
4. Quem liga ou manda mensagem para quem disse "Voltarei outro dia"? O Pr. Leandro, o acolhimento ou um membro?
5. Carona: quem organiza? Há membros dispostos a dar carona?
6. Ministérios: quem avalia, quem conversa e quem acolhe quem quer fazer parte?
7. Dízimo, oferta e cada missão usam a mesma chave Pix? Quais missões existem de verdade?
8. Recado do pastor no dia: mensagem automática no WhatsApp (custa por mensagem) está aprovada?
9. Quais selos fazem sentido para a igreja? (hoje: 1ª passagem, 4 domingos seguidos, 10 cultos, levou alguém, também na quarta)
10. Endereços reais das sedes e lista de "outras sedes".

## Arquivos
- `index.html`: as telas e os textos.
- `style.css`: o visual em cinza (cores em variáveis no topo, prontas para a identidade).
- `app.js`: telas, botões, login simulado e dados no aparelho.
- `core.js`: lógica pura (quais telas abrem sem conta, calendário, arquivo de agenda, Pix copia e cola, passagens e selos, situação do visitante, frase do púlpito, frase do dia, limites e agrupamento das mídias por culto).
- `testes/core.test.cjs`: testes da lógica. Rodar nesta pasta: `node --test testes/core.test.cjs`.
- `manifest.webmanifest` e `icones/`: para instalar no celular.

Sem servidor e sem custo: roda no navegador e é publicado no GitHub Pages.

## Créditos
Entrada, cartão de cadastro, painéis que sobem de baixo, frase do dia, foto da cadeira e tema do avião: ideias tiradas de referências visuais reunidas pela equipe (só a ideia; nenhuma imagem, marca ou texto copiado). Frases do dia são exemplo. Ideia do bilhete inspirada em cartões de embarque e ingressos digitais (só a estrutura: picote, número, código de barras). Sem cópia de marca, texto ou código de terceiros. Versículos: Malaquias 3:10, 2 Coríntios 9:7, Romanos 10:14. Ícones reaproveitados do protótipo `app-arena`.
