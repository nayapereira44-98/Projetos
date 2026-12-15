# Ferramentas do agente dev

| Arquivo | O que faz |
|---|---|
| `verificar.js` | Verificação antes de entregar: `node .claude/ferramentas/verificar.js <pasta> [--fotos <pasta>]`. Abre a página no celular e no computador, nos temas claro e escuro, e lista erros (❌) e avisos (⚠️). |
| `hook-segredos.js` | Trava ligada em `.claude/settings.json`: bloqueia `git commit` e `git push` quando acha chave secreta no que vai ser salvo. Diz o arquivo e a linha, nunca o valor. |
| `segredos-padroes.js` | Lista dos tipos de chave procurados, usada pelas duas ferramentas acima. A chave pública `anon` do Supabase é permitida. |

Precisa de Node.js e Playwright (já instalados no ambiente do Claude Code na nuvem).

Créditos: ideias adaptadas do [ECC](https://github.com/affaan-m/ECC), de Affaan Mustafa, licença MIT. Nenhum código foi copiado: os scripts foram escritos para este repositório a partir das ideias de verificação, revisão e trava de segredos.
