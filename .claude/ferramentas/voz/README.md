# Vozes gratuitas

Transforma texto em narração em português, sem assinatura. Quem usa é o agente `voz`; basta pedir: "narre este texto com a voz Dora".

| Ferramenta | Para quê | Tamanho |
|---|---|---|
| Kokoro | três vozes prontas: Dora, Alex e Santa | cerca de 500 MB |
| Chatterbox | imitar uma voz a partir de 10 a 20 segundos de gravação | alguns GB |

```bash
bash instalar.sh tudo
python3 narrar.py roteiro.txt narracao.mp3 --voz dora
python3 narrar.py roteiro.txt narracao.mp3 --clonar minha-voz.wav
```

- Os modelos ficam fora do repositório, em `~/.cache/voz-naya`. Numa sessão nova na nuvem é preciso instalar outra vez.
- Clone apenas vozes com autorização da pessoa.
- O Chatterbox põe no áudio uma marca inaudível que o identifica como feito por IA.
