# Verificação antes de entregar

Ciclo para seguir antes de dizer "pronto". Adaptado do `verification-loop` do [ECC](https://github.com/affaan-m/ECC) (licença MIT): lá são build, tipos, lint, testes, segurança e revisão do que mudou; aqui, o equivalente para os sites deste repositório. Ele complementa o passo 4 ("Testar de verdade") de "Como construir"; não o substitui.

## As cinco etapas

1. **Verificação automática** (da raiz do repositório):
   ```
   node .claude/ferramentas/verificar.js <pasta-do-projeto> --fotos /tmp/fotos-<projeto>
   ```
   Abre a página no celular (390 px) e no computador (1280 px), claro e escuro, e confere: erros no console e de JavaScript, arquivos que não carregam, rolagem para o lado, título, viewport, descrição, `h1`, imagens sem `alt`, campos sem rótulo, botões sem texto, botões pequenos e chaves secretas. Se der **NÃO PRONTO**, corrija e rode de novo. Olhe as fotos.
2. **Testes da lógica**, se o projeto tiver (`core.js` com testes, `npm test`). Rodar só contra dados de teste, nunca contra o banco de produção.
3. **Usar a tela na mão** com o Playwright: o fluxo principal de ponta a ponta (ex.: adicionar endereço, salvar, reabrir), o formulário com erro de propósito, e o que acontece sem internet se o projeto funciona offline.
4. **Revisão** seguindo `referencias/revisao.md`.
5. **Conferir o que vai ser salvo:** `git status` e `git diff --stat`. Só arquivos do projeto pedido, nada de arquivo de teste, foto ou rascunho perdido em outra pasta.

## Como relatar

Antes do resumo final para a Naya, monte este quadro (curto, sem jargão):

```
Verificação
- Celular e computador, claro e escuro: ✅ / ❌ (o que falhou)
- Fluxo principal usado na mão: ✅ / ❌
- Testes da lógica: ✅ / não se aplica
- Revisão: Aprovado / Aprovado com ressalvas / Bloqueado
- Chaves e dados pessoais: ✅ / ❌
Resultado: PRONTO PARA ENTREGAR / NÃO PRONTO
Link para conferir: https://nayapereira44-98.github.io/Projetos/<pasta>/
```

Se uma etapa não pôde ser feita, escreva "não feito" e o motivo; nunca marque ✅ no que não rodou. O link só funciona depois que a mudança entra na `main`: deixe claro se ainda falta isso.

## Avisos que não bloqueiam

O verificador separa ⚠️ (aviso) de ❌ (erro). Avisos como "sem meta description" ou "botão menor que 44 px" entram como Ajuste fino na entrega. Recursos de fora (fontes, mapas, CDN) podem falhar só por causa da rede do ambiente de teste: confira no link publicado antes de tratar como erro.
