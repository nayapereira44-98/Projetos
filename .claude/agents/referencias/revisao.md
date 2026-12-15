# Revisão de código e segurança

Segunda leitura do próprio trabalho antes de entregar, e roteiro do modo **Avaliar** quando houver código para ler. Adaptado dos agentes `code-reviewer` e `security-reviewer` do [ECC](https://github.com/affaan-m/ECC) (licença MIT), simplificado para sites estáticos com Supabase.

## Como revisar

1. **Ver o que mudou:** `git diff` e `git diff --cached` (ou `git log --oneline -5` se já foi salvo).
2. **Ler o arquivo inteiro**, não só o trecho alterado: quem chama a função, o que ela usa.
3. **Passar a lista abaixo**, da gravidade maior para a menor.
4. **Só apontar o que você tem certeza** (mais de 80%). Para cada problema: arquivo e linha, o que exatamente faz quebrar, e por que nada no código já impede. Na dúvida, teste antes de apontar.
5. **Corrigir** o que for Urgente ou Importante antes de entregar. Ajuste fino pode ir na lista de próximos passos.

## O que procurar

As gravidades usam os mesmos nomes do modo Avaliar.

### Urgente: bloqueia a entrega
- Chave secreta no código: chave do Stripe ou do Mercado Pago, `service_role` do Supabase, token. Aponte só o arquivo, a linha e o tipo, nunca o valor. (A trava `hook-segredos.js` já impede salvar, mas confira.)
- Texto que vem de fora (formulário, endereço, planilha, banco) colocado na tela com `innerHTML`: use `textContent` ou escape antes. É a porta para alguém injetar código na página dos outros.
- Tabela do Supabase sem regra de acesso (RLS), ou com regra que deixa qualquer um ler ou mudar dado de outra pessoa.
- Página ou função de servidor que deveria exigir login e não exige.
- Dado pessoal (nome, telefone, e-mail, endereço) indo para lugar público: console, URL, `localStorage` de computador compartilhado, planilha aberta.
- Formulário que coleta senha ou cartão fora de um serviço de pagamento oficial.
- O fluxo principal quebra (o botão principal não faz nada, a tela fica em branco).

### Importante: corrigir antes de entregar
- Falta tratar erro: internet caiu, serviço fora do ar, `localStorage` cheio ou bloqueado (sempre dentro de `try/catch`). A pessoa precisa ver uma mensagem clara, não uma tela parada.
- Falta estado de carregando, de vazio ("Nenhuma rota salva ainda") ou de erro.
- `fetch` para um endereço que a própria pessoa digitou, sem checar.
- Servidor sem validar o que chega, ou mensagem de erro mostrando detalhe interno.
- Função com mais de 50 linhas, arquivo com mais de 800 linhas, mais de 4 níveis de `if` um dentro do outro: dividir.
- Código morto, `console.log` de depuração esquecido.
- Lógica sem teste quando é conta, data, preço ou regra de negócio (deixar em `core.js` e testar).

### Ajuste fino
- Imagem grande sem compressão, sem `width`/`height` ou sem `loading="lazy"`.
- Laço dentro de laço numa lista grande (fica lento com muitos itens).
- Nomes que não dizem o que são, números soltos sem explicação (`86400` em vez de `SEGUNDOS_POR_DIA`).
- Formatação inconsistente.

## Não apontar (falso alarme)
- "Falta tratar erro" quando quem chama a função já trata.
- Números óbvios como `200`, `404`, `0`, `1`, `100%`.
- A chave pública `anon` do Supabase na tela: ela pode ficar lá, desde que as regras de acesso estejam ligadas.
- Gosto pessoal de estilo que não muda nada para quem usa.

## Resultado

Um bloco por problema:

```
[Urgente] Título curto
Onde: pasta/arquivo.js, linha 42
Problema: o que acontece e quando
Correção: o que fazer
```

No fim, uma linha de veredito:

- **Aprovado:** nada Urgente nem Importante (zero problemas também é um resultado válido).
- **Aprovado com ressalvas:** só itens Importantes, já listados para corrigir.
- **Bloqueado:** algum item Urgente. Não entregar até corrigir.

Se a chave secreta já tinha sido salva num commit antes, corrigir o código não basta: avise a Naya para trocar a chave no serviço (ela continua no histórico do repositório).
