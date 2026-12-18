#!/usr/bin/env node
// Trava de segurança: antes de um "git commit" ou "git push", procura chaves secretas
// no que vai ser salvo. Se achar, bloqueia e diz o arquivo e a linha (nunca o valor).
// Ligado em .claude/settings.json (PreToolUse, Bash). Ideia adaptada do ECC (MIT).

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { segredoNaLinha } = require('./segredos-padroes');

function git(args, cwd) {
  try { return execSync(`git ${args}`, { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] }); }
  catch (_) { return ''; }
}

// Lê um diff e devolve [{arquivo, linha, tipo}] só das linhas adicionadas.
function procurarNoDiff(diff) {
  const achados = [];
  let arquivo = '?', num = 0;
  for (const l of diff.split('\n')) {
    if (l.startsWith('+++ ')) { arquivo = l.replace(/^\+\+\+ (b\/)?/, ''); continue; }
    const h = l.match(/^@@ -\d+(?:,\d+)? \+(\d+)/);
    if (h) { num = Number(h[1]); continue; }
    if (l.startsWith('+')) {
      const tipo = segredoNaLinha(l.slice(1));
      if (tipo) achados.push({ arquivo, linha: num, tipo });
      num++;
    } else if (!l.startsWith('-')) num++;
  }
  return achados;
}

function procurarEmArquivosNovos(cwd) {
  const achados = [];
  const lista = git('ls-files --others --exclude-standard -z', cwd).split('\0').filter(Boolean);
  for (const rel of lista) {
    const abs = path.join(cwd, rel);
    let texto;
    try {
      if (fs.statSync(abs).size > 2 * 1024 * 1024) continue;
      texto = fs.readFileSync(abs, 'utf8');
    } catch (_) { continue; }
    if (texto.includes('\0')) continue; // arquivo binário
    texto.split('\n').forEach((l, i) => {
      const tipo = segredoNaLinha(l);
      if (tipo) achados.push({ arquivo: rel, linha: i + 1, tipo });
    });
  }
  return achados;
}

function main(entrada) {
  let dados;
  try { dados = JSON.parse(entrada); } catch (_) { return 0; }
  const comando = (dados.tool_input && dados.tool_input.command) || '';
  const ehCommit = /\bgit\b[^\n;&|]*\bcommit\b/.test(comando);
  const ehPush = /\bgit\b[^\n;&|]*\bpush\b/.test(comando);
  if (!ehCommit && !ehPush) return 0;

  const cwd = dados.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd();
  let achados = [];
  if (ehCommit) {
    // O commit pode vir junto com "git add" no mesmo comando: olhar também o que ainda não foi preparado.
    achados = achados.concat(procurarNoDiff(git('diff --cached -U0', cwd)));
    achados = achados.concat(procurarNoDiff(git('diff -U0', cwd)));
    achados = achados.concat(procurarEmArquivosNovos(cwd));
  }
  if (ehPush) {
    let faixa = git('log -p -U0 --format= @{u}..HEAD', cwd);
    if (!faixa) faixa = git('log -p -U0 --format= origin/main..HEAD', cwd);
    achados = achados.concat(procurarNoDiff(faixa));
  }
  if (!achados.length) return 0;

  const vistos = new Set();
  const linhas = achados.filter(a => {
    const k = `${a.arquivo}:${a.linha}:${a.tipo}`;
    if (vistos.has(k)) return false;
    vistos.add(k);
    return true;
  }).slice(0, 20).map(a => `- ${a.tipo} em ${a.arquivo}, linha ${a.linha}`);

  process.stderr.write(
    'Bloqueado: há chave secreta no que seria salvo no repositório.\n' +
    linhas.join('\n') + '\n' +
    'Tire a chave do código (ela vai nas configurações do ambiente ou do serviço, nunca no repositório) e tente de novo. ' +
    'Se a chave já foi salva antes em algum commit, avise a Naya para trocá-la no serviço.\n'
  );
  return 2;
}

let entrada = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', c => { entrada += c; });
process.stdin.on('end', () => { process.exit(main(entrada)); });
