# Igreja de Cristo Arena: link da cadeira v3 (identidade oficial)

**Protótipo navegável com a identidade visual oficial (Guia de Marca ARENA 2027).** É o mesmo caminho e o mesmo conteúdo do wireframe v2, agora com as cores, as fontes, o logo e os elementos da marca, mais os ajustes de texto feitos no documento.

Endereço: https://nayapereira44-98.github.io/Projetos/rascunhos/igreja-arena-v3/
A v2 (cinza, com as notas de validação) continua em `../igreja-arena-v2/` e a v1 em `../igreja-arena/`.

## Como usar
- Abra no celular. No computador ele aparece no formato de celular, centralizado.
- Para testar **sem conta**: na entrada, toque em **Quero contribuir** ou **É minha primeira vez**.
- Para ver como visitante: **Não tenho conta**, depois **Sou visitante**. Para ver como membro: **Tenho conta**, com qualquer e-mail e senha.
- No **Menu**, a parte "Protótipo · versão para validação" troca entre membro e visitante, abre a **Visão da equipe** e sai da conta.
- Tudo fica só neste aparelho. Nada é enviado. A senha não é guardada. Os dados de teste da v3 ficam separados dos da v2.

## O que mudou em relação à v2
| Parte | v2 | v3 |
|---|---|---|
| Cores | Cinzas | Paleta oficial: preto quente #231f20, dourado #c08633, creme #f0e9e0, areia #e0d2b6, vinho #6d1f12, oliva #56471e. Fundo creme com cartões areia; entrada, chamada, Pix e frase do dia em preto com ouro |
| Fontes | Do sistema | **Cinzel** nos títulos, **Rajdhani** em caixa alta nos rótulos e botões, **Montserrat** no texto (Google Fonts). Campos continuam com 16 px |
| Botões | Pretos | Dourados com texto preto (contraste 5,2:1, passa no AA) |
| Logo | [Logo] | Logo oficial: versão escura na barra do topo, versão branca e dourada na entrada e no tema escuro |
| Entrada | Círculo cinza girando | Logo sobre o preto, com entrada suave (aparece e sobe) e um brilho dourado passando. Sem animação para quem pediu menos movimento no celular |
| Chamada "Você é um mártir?" | Caixa cinza | Vídeo do culto ao fundo (17 s, mudo, em loop), com véu escuro para o texto ler bem. Quem pediu menos movimento vê só a foto de capa |
| Ornamentos | Nenhum | Faixa grega dourada (chamada, Pix, manifesto, bilhete), divisor com losango, moldura em arco nas fotos da cadeira e dos pastores, coliseu e cantoneiras no manifesto, pergaminho no devocional, estandartes vermelho e preto nos ministérios, ramo dourado na frase do dia, cruz, chi-rho, ichthys e alfa-ômega como ícones do dia a dia |
| Selos | Círculos tracejados | Tocha (1ª passagem), escudo (4 domingos), elmo (10 cultos), ramo dourado (levou alguém), chi-rho (também na quarta). Apagados até conquistar |
| Bilhete | Cinza | Papel creme com faixa grega, logo, "Destino: Eternidade" em Cinzel vinho e louros |
| Notas | Botão "Mostrar notas" e faixa "Wireframe v2" | Retirados. As notas de validação continuam na v2 |
| Ícone do app | Cruz genérica | Logo sobre #231f20 (192, 512, maskable e 180 para iPhone); cor do tema #231f20 |

### Ajustes de texto do documento
- Entrada: saiu o separador "ou entre sem conta" (os dois botões ficaram). "Só quero contribuir" virou **"Quero contribuir"**.
- Cadastro: frase **"Bem-vindo ao Canal oficial da Igreja de Cristo Arena."**; primeiro **Sou visitante**, depois **Já sou membro**; link **"Já tenho conta? Entrar"**.
- Login: **"Entre sempre com a mesma conta para guardar seu histórico."**
- O restante dos textos é igual ao da v2.

## Mapa das telas
| Endereço | Tela |
|---|---|
| `#/entrada` | Tela 1: logo animado, Não tenho conta / Tenho conta, Quero contribuir, É minha primeira vez, termos |
| `#/entrada/cadastro` | Tela 2: Criar conta, "Bem-vindo ao Canal oficial da Igreja de Cristo Arena." |
| `#/entrada/login` | Bem-vindo de volta (entrar) |
| `#/inicio` | Tela 3: Você é um mártir? (com vídeo de fundo), Nossa agenda, Contribua, check-in, Jornal Arena, Relembre o culto, dia a dia |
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
| Instalar no celular | Funciona (manifest + ícones) | Igual (o ícone já é o logo oficial) |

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
- `style.css`: cores, fontes e espaçamentos em variáveis no topo; a camada "Identidade ARENA" no fim aplica a marca.
- `app.js`: telas, botões, login simulado, dados no aparelho e o vídeo da chamada.
- `core.js`: lógica pura (igual à v2).
- `testes/`: `core.test.cjs` (lógica) e `textos.test.cjs` (ajustes de texto, vídeo e arquivos da marca). Rodar nesta pasta: `node --test testes/*.cjs`.
- `marca/`: logo, ornamentos e vídeo, só os que são usados (otimizados em WebP; vídeo de 1,6 MB).
- `manifest.webmanifest` e `icones/`: para instalar no celular.

Sem servidor e sem custo: roda no navegador e é publicado no GitHub Pages. Fontes: Google Fonts (grátis, licença aberta SIL OFL).

## Créditos
Logo, paleta, tipografia, elementos gráficos e vídeo: Guia de Marca ARENA 2027 e material da Igreja de Cristo Arena. Fontes Cinzel, Rajdhani e Montserrat (SIL Open Font License, via Google Fonts). Estrutura de telas, frases de exemplo e versículos: iguais à v2 (Malaquias 3:10, 2 Coríntios 9:7, Romanos 10:14). Sem cópia de marca, texto ou código de terceiros.
