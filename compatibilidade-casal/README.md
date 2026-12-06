# Nós Dois: teste de compatibilidade para casais

Um teste para o casal se conhecer melhor. Cada um responde no próprio celular (84 perguntas, cerca de 20 minutos), e no fim aparece o resultado do casal: a porcentagem de compatibilidade, um plano de 4 semanas para chegar a 90%, pontos fortes, conversas para ter, gráficos comparando os dois e reflexões de fé com versículos. O tom é de conversa, nunca de aprovado ou reprovado.

**Endereço:** https://nayapereira44-98.github.io/Projetos/compatibilidade-casal/

## Como usar
1. A primeira pessoa abre o endereço, escreve o próprio nome e o do par e responde.
2. No fim, toca em "Enviar para…" (WhatsApp, outros apps ou copiar o link).
3. A outra pessoa abre o link, vê "… te convidou", responde sem ver as respostas da primeira e, ao terminar, vê o resultado.
4. Ela manda o link do resultado de volta, e os dois leem juntos.

Dá para fechar a página no meio: o progresso fica salvo no celular e o início mostra "Continuar o teste".

## Porcentagem do casal
O resultado mostra a **compatibilidade do casal hoje** em porcentagem (por exemplo, "69%"), com uma marca de meta em 90% no anel. É a média ponderada das seis partes, e os pesos aparecem na tela:

| Parte | Peso | Como cada parte vira porcentagem |
|---|---|---|
| Comunicação | 20% | Média dos hábitos saudáveis dos dois |
| Valores e planos | 20% | Quanto mais perto as respostas dos dois, maior |
| Fé | 20% | Quanto mais perto as respostas dos dois, maior |
| Vínculo | 15% | Segurança dos dois (menos medo de perder e menos fuga da proximidade); o par ansioso + evitativo perde 8 pontos |
| Personalidade | 15% | Quanto mais parecidos os traços, maior (energia social e abertura pesam metade) |
| Linguagens do amor | 10% | Quanto mais parecido o jeito de se sentir amado |

## Plano para chegar a 90%
Logo depois do resumo aparece o plano:
- "Faltam X pontos para 90%" e uma barra de hoje até onde o plano leva. Se o casal já passou de 90%, aparece "Vocês já passaram de 90%" com um plano para manter as três partes mais baixas.
- Uma ação por parte, na ordem do quanto pode somar ("+8 pontos se vocês levarem Comunicação de 49% para 89%"). A soma das ações é exatamente o que falta para 90%.
- Os pontos são distribuídos pelo espaço que cada parte tem para crescer, vezes o peso, vezes o quanto ela costuma mudar: comunicação, valores e fé mudam bastante; vínculo, um pouco menos; linguagens do amor e personalidade, pouco. Por isso personalidade sempre ganha menos, e o texto diz isso com honestidade.
- Cada ação traz o porquê (com as respostas reais do casal), a frequência e um passo por semana. Na fé, inclui devocional juntos 3 vezes por semana, casal mentor da igreja e versículo.
- Plano de 4 semanas com caixinhas de marcar. Elas ficam salvas no celular (`cc1:plan:<código do resultado>`), separadas por resultado.
- No fim: "Refaçam o teste em 30 dias para ver a evolução", com botão para refazer.
- A mensagem de compartilhar já leva a porcentagem: "Nossa compatibilidade no Nós Dois deu 69%. Veja nosso resultado e o plano para chegar a 90%".

## Partes do teste
| Parte | Perguntas | Base |
|---|---|---|
| Personalidade | 20 (4 por traço) | Big Five, itens próprios inspirados no IPIP (domínio público) |
| Jeito de se vincular | 12 | Duas dimensões do ECR-R (Fraley, Waller e Brennan, 2000): ansiedade e evitação |
| Comunicação e conflitos | 14 | Conceitos de John Gottman (quatro cavaleiros, reparo, mapas do amor, admiração) |
| Linguagens do amor | 10 (escolha A ou B) | Gary Chapman. Ferramenta de conversa, não científica |
| Valores e planos de vida | 14 | Filhos, dinheiro, onde morar, carreira, família, rotina, casa, lazer |
| Fé e relacionamento cristão | 14 | Versículos bíblicos, respeitando as diferentes tradições cristãs |

Todas as perguntas foram escritas para este teste (os questionários oficiais do Gottman e do ECR-R não foram copiados). Os versículos aparecem em texto adaptado, com a referência para ler na tradução preferida.

O teste é para autoconhecimento e não substitui aconselhamento pastoral nem terapia de casal (o aviso aparece na tela).

## Privacidade
- Não há servidor, conta nem banco de dados. Nada é enviado para lugar nenhum.
- O progresso fica no `localStorage` do próprio celular (`cc1:progress`, `cc1:sent`, `cc1:result`, `cc1:theme` e `cc1:plan:…` para as caixinhas do plano).
- As respostas vão codificadas (não criptografadas) depois do `#` do link. Essa parte do endereço não chega ao servidor do GitHub Pages. Quem tiver o link consegue abrir o resultado, por isso a tela orienta a enviar só para o par.
- Para apagar: "Fazer o teste de novo" ou limpar os dados do site no navegador.

## Arquivos
- `index.html`: página e visual (claro e escuro automáticos, botão de tema no rodapé).
- `core.js`: perguntas, textos do resultado, contas e o link codificado. Sem tela, testável.
- `app.js`: telas e navegação.
- `core.test.js`: testes da lógica (`node core.test.js`), incluindo 300 casais aleatórios para conferir que a porcentagem é a média ponderada e que o plano sempre chega a 90% (ou mostra "já passaram").

Funciona offline depois de aberto: não usa nenhuma biblioteca nem fonte externa.

## Serviços e custo
Só o GitHub Pages (grátis). Não há backup a fazer: cada resultado vive no próprio link.
