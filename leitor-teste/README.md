# Leitor de Etiquetas (teste)

Versão de teste do Contador ML. A contagem é a mesma: cada etiqueta nova soma 1 e, se bipar de novo, aparece "JÁ ESCANEADO". A novidade: em cada bipe novo o app tira uma foto da etiqueta e tenta ler, sozinho e em segundo plano, a **parada** (`#C-23`), o **endereço**, o **CEP**, a **cidade** e o **complemento**.

**Endereço:** https://nayapereira44-98.github.io/Projetos/leitor-teste/

## Como usar no teste

1. Abra o endereço no celular com internet (na primeira vez ele baixa o leitor de texto, uns segundos).
2. Toque em **Abrir câmera** e bipe normalmente, de um jeito que a etiqueta inteira apareça na tela.
3. A contagem sobe na hora. A leitura do texto aparece depois na lista ("lendo…" e depois o resultado).
4. Em cada pacote, marque **✓ Leu certo** ou **✗ Errou** para a parada e para o endereço. O quadro no topo da lista soma os acertos.
5. No fim, toque em **Enviar fotos para a Claude** e mande cada parte (até 10 fotos por vez) pelo WhatsApp ou salve em Arquivos. Vai junto um arquivo `.json` com o que foi lido e as suas avaliações.

## Como funciona

- Um arquivo só (`index.html`), sem login e sem servidor.
- A contagem fica no próprio celular (chave `lt:v1`, separada do Contador ML). As fotos ficam no banco do navegador (IndexedDB) e são apagadas em **Nova carga (zerar)** ou em **Tirar da contagem**.
- Sem internet: a contagem continua e as fotos ficam guardadas com "lendo depois".
- Leitor de códigos: [ZXing](https://github.com/zxing-js/library) (Apache 2.0). Leitor de texto: [Tesseract.js](https://github.com/naptha/tesseract.js) 5.1.1 (Apache 2.0), em português. Os dois são carregados pela internet (jsDelivr).
- Custo: nenhum (GitHub Pages).
- Para testes no computador: `testImage(url)` no console roda o mesmo caminho (conta, guarda a foto e lê) com uma imagem.

## Limites conhecidos

- A leitura de cada foto leva de 20 a 30 s no computador e deve levar mais no celular; com muitos pacotes, a fila de leitura termina bem depois da contagem.
- A etiqueta pequena (`#C-23`) torta ou amassada é o ponto mais difícil de ler.
- A foto vem do vídeo da câmera (até 1920 px), com menos detalhe que uma foto normal do celular.
