# Comprando na Planta

Para casais que querem ficar juntos, mas estão com dificuldades. A ideia é a de comprar um imóvel na planta: ninguém compra ninguém, mas uma vida a dois, como um imóvel de alto valor, passa por etapas que quase ninguém vê.

**Endereço:** https://nayapereira44-98.github.io/Projetos/comprando-na-planta/
**Jornada e escopo (rascunho):** https://nayapereira44-98.github.io/Projetos/rascunhos/comprando-na-planta/

## Como funciona
Igual ao Nós Dois (`../compatibilidade-casal/`), que é a base deste projeto: cada um responde no próprio celular, manda o link para o par, e no fim aparece a planta do casal (porcentagem, plano para chegar a 90%, pontos fortes, conversas para ter e reflexões de fé).

## As etapas da obra
| Etapa | O que olha | Base |
|---|---|---|
| 1. Terreno | Quem é você | Big Five (itens próprios inspirados no IPIP) |
| 2. Fundação | Como você se apega | Ansiedade e evitação (ECR-R) |
| 3. Pedra angular | Fé e vida a dois | Versículos bíblicos (Efésios 2:20 para o nome da etapa) |
| 4. Estrutura | Como vocês conversam e brigam | Conceitos de John Gottman (quatro cavaleiros, reparo) |
| 5. Planta baixa | A vida que vocês querem, com dinheiro | Valores de vida, mais 5 perguntas sobre dinheiro inspiradas nas ideias de Gustavo Cerbasi (*Casais inteligentes enriquecem juntos*), com palavras próprias |
| 6. Acabamento | Como você se sente amado(a) | Linguagens do amor (Gary Chapman). Ferramenta de conversa, não científica |
| ★ Memorial descritivo | O retrato do casal e o que construir nos próximos 15 dias | Próximo passo da sprint |

São 89 perguntas, cerca de 20 minutos.

## Versículos
Hoje aparecem em texto adaptado, com a referência. A versão escolhida é a NVT: antes de vender o produto, confirmar com a editora Mundo Cristão as regras para citar o texto.

## Cuidados
- Não substitui aconselhamento pastoral nem terapia de casal (aviso na tela).
- Indica o Ligue 180 e o 190 para casos de violência, ameaça ou medo.

## Privacidade
Sem servidor, conta ou banco de dados. O progresso fica no próprio celular (`cp1:progress`, `cp1:sent`, `cp1:result`, `cp1:theme`, `cp1:plan:…`), separado do Nós Dois. As respostas vão codificadas depois do `#` do link.

## Arquivos
- `index.html`: página e visual (tons de terra, claro e escuro).
- `core.js`: etapas, perguntas, contas e link. Testes: `node core.test.js`.
- `app.js`: telas e navegação.

## Serviços e custo
Só o GitHub Pages (grátis).
