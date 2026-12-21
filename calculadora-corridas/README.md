# Calculadora das corridas

Quando cai o dinheiro das entregas (Mercado Livre, Amazon, Uber ou outro), digita o valor e a calculadora mostra quanto transferir para cada conta, por porcentagem.

## Como funciona
- **Calcular**: valor que caiu, de onde veio, em qual conta caiu e o dia. Mostra o valor de cada conta, com "Copiar valor para o Pix". O dízimo sai primeiro, sobre o valor inteiro.
- **Histórico**: cada pagamento com data, origem e a divisão feita naquele dia (conta por conta). Resumo por mês, desde quarta, por origem e dízimo do mês. Dá para apagar um registro (dois toques).
- **Ajustar porcentagens e contas**: editar nomes, porcentagens e a conta de cada divisão; a soma avisa se não der 100%.

## Dados
Tudo fica só no celular (localStorage, chave `calc-corridas`). Nada é enviado para servidor.

## Instalar no celular
Abrir o link no navegador e usar "Adicionar à Tela de Início" (iPhone: Safari, botão Compartilhar; Android: Chrome, menu ⋮).
