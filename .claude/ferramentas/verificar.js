#!/usr/bin/env node
// Verificação antes de entregar: abre a página como a Naya e o público abririam
// e confere o que costuma quebrar. Ciclo inspirado no "verification-loop" do ECC
// (github.com/affaan-m/ECC, licença MIT), adaptado para sites estáticos.
//
// Uso (da raiz do repositório):
//   node .claude/ferramentas/verificar.js <pasta-ou-arquivo> [--fotos <pasta>]
// Exemplos:
//   node .claude/ferramentas/verificar.js rota-endereco
//   node .claude/ferramentas/verificar.js rascunhos/igreja-arena --fotos /tmp/fotos
//
// Resultado: lista com ✅ ⚠️ ❌ e "PRONTO PARA ENTREGAR" ou "NÃO PRONTO".
// Sai com código 1 quando há erro (❌). Avisos (⚠️) não impedem a entrega.

const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { segredoNaLinha } = require('./segredos-padroes');

const RAIZ = path.resolve(__dirname, '..', '..');
const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.txt': 'text/plain', '.pdf': 'application/pdf',
};

const TAMANHOS = [
  { nome: 'Celular', width: 390, height: 844 },
  { nome: 'Computador', width: 1280, height: 800 },
];
const TEMAS = [{ nome: 'claro', esquema: 'light' }, { nome: 'escuro', esquema: 'dark' }];

function lerArgs() {
  const args = process.argv.slice(2);
  const alvo = args.find(a => !a.startsWith('--'));
  const i = args.indexOf('--fotos');
  const fotos = i >= 0 ? args[i + 1] : null;
  if (!alvo) {
    console.error('Diga qual pasta verificar. Ex.: node .claude/ferramentas/verificar.js rota-endereco');
    process.exit(2);
  }
  return { alvo, fotos };
}

// Servidor local simples, com a raiz do repositório como no GitHub Pages (/Projetos/...).
function servir() {
  return new Promise(resolve => {
    const srv = http.createServer((req, res) => {
      let url = decodeURIComponent(req.url.split('?')[0]).replace(/^\/Projetos/, '');
      let arq = path.join(RAIZ, url);
      if (!arq.startsWith(RAIZ)) { res.writeHead(403); return res.end(); }
      try { if (fs.statSync(arq).isDirectory()) arq = path.join(arq, 'index.html'); } catch (_) { /* segue */ }
      fs.readFile(arq, (err, dados) => {
        if (err) { res.writeHead(404); return res.end('não encontrado'); }
        res.writeHead(200, { 'Content-Type': TIPOS[path.extname(arq).toLowerCase()] || 'application/octet-stream' });
        res.end(dados);
      });
    });
    srv.listen(0, '127.0.0.1', () => resolve(srv));
  });
}

// Conferências de estrutura e acessibilidade feitas dentro da página.
function inspecionar() {
  const visivel = el => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
  };
  const descrever = el => {
    let d = el.tagName.toLowerCase();
    if (el.id) d += '#' + el.id;
    else if (el.classList.length) d += '.' + [...el.classList].slice(0, 2).join('.');
    const t = (el.innerText || el.value || el.getAttribute('aria-label') || '').trim().slice(0, 30);
    return t ? `${d} ("${t}")` : d;
  };
  const textoAcessivel = el => (
    (el.innerText || '').trim() || el.getAttribute('aria-label') || el.getAttribute('title') ||
    (el.getAttribute('aria-labelledby') && document.getElementById(el.getAttribute('aria-labelledby'))?.innerText) ||
    el.querySelector('img[alt]:not([alt=""])')?.alt || el.querySelector('svg title')?.textContent || el.value || ''
  ).trim();

  const meta = n => document.querySelector(`meta[name="${n}"]`)?.content || '';
  const campos = [...document.querySelectorAll('input, select, textarea')].filter(el =>
    !['hidden', 'submit', 'button', 'reset', 'image'].includes((el.type || '').toLowerCase()));
  const semRotulo = campos.filter(el => {
    if (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.closest('label')) return false;
    return !(el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`));
  });
  const clicaveis = [...document.querySelectorAll('button, [role="button"], input[type="button"], input[type="submit"], a[href]')];
  const semTexto = clicaveis.filter(el => visivel(el) && !textoAcessivel(el));
  const pequenos = [...document.querySelectorAll('button, [role="button"], input[type="button"], input[type="submit"], input[type="checkbox"], input[type="radio"], select')]
    .filter(el => {
      if (!visivel(el)) return false;
      const alvo = el.closest('label') || el;
      const r = alvo.getBoundingClientRect();
      return Math.min(r.width, r.height) < 44;
    });
  const imgs = [...document.querySelectorAll('img')];

  return {
    lang: document.documentElement.lang || '',
    titulo: document.title || '',
    descricao: meta('description'),
    viewport: meta('viewport'),
    h1: document.querySelectorAll('h1').length,
    imgSemAlt: imgs.filter(i => !i.hasAttribute('alt')).map(i => i.getAttribute('src') || '(sem src)').slice(0, 5),
    imgSemTamanho: imgs.filter(i => !i.getAttribute('width') || !i.getAttribute('height')).length,
    camposSemRotulo: semRotulo.map(descrever).slice(0, 5),
    totalCamposSemRotulo: semRotulo.length,
    semTexto: semTexto.map(descrever).slice(0, 5),
    totalSemTexto: semTexto.length,
    pequenos: pequenos.map(descrever).slice(0, 5),
    totalPequenos: pequenos.length,
  };
}

function largurasEstouradas() {
  const larg = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth <= larg + 1) return null;
  const culpados = [...document.querySelectorAll('body *')].filter(el => {
    const r = el.getBoundingClientRect();
    return r.right > larg + 1 && r.width > 0 && getComputedStyle(el).position !== 'fixed';
  }).slice(0, 3).map(el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : el.classList.length ? '.' + el.classList[0] : ''));
  return { total: document.documentElement.scrollWidth, larg, culpados };
}

function procurarSegredos(pastaAbs) {
  const achados = [];
  const andar = dir => {
    for (const nome of fs.readdirSync(dir)) {
      if (nome === '.git' || nome === 'node_modules') continue;
      const abs = path.join(dir, nome);
      const st = fs.statSync(abs);
      if (st.isDirectory()) { andar(abs); continue; }
      if (st.size > 2 * 1024 * 1024) continue;
      const texto = fs.readFileSync(abs, 'utf8');
      if (texto.includes('\0')) continue;
      texto.split('\n').forEach((l, i) => {
        const tipo = segredoNaLinha(l);
        if (tipo) achados.push(`${tipo} em ${path.relative(RAIZ, abs)}, linha ${i + 1}`);
      });
    }
  };
  if (fs.statSync(pastaAbs).isDirectory()) andar(pastaAbs);
  else {
    fs.readFileSync(pastaAbs, 'utf8').split('\n').forEach((l, i) => {
      const tipo = segredoNaLinha(l);
      if (tipo) achados.push(`${tipo} em ${path.relative(RAIZ, pastaAbs)}, linha ${i + 1}`);
    });
  }
  return achados;
}

async function main() {
  const { alvo, fotos } = lerArgs();
  const alvoAbs = path.resolve(RAIZ, alvo);
  if (!fs.existsSync(alvoAbs)) { console.error(`Não encontrei "${alvo}".`); process.exit(2); }
  const relWeb = path.relative(RAIZ, alvoAbs).split(path.sep).join('/');
  const ehPasta = fs.statSync(alvoAbs).isDirectory();
  if (fotos) fs.mkdirSync(fotos, { recursive: true });

  const erros = [];
  const avisos = [];
  const oks = [];

  const segredos = procurarSegredos(alvoAbs);
  if (segredos.length) erros.push('Chave secreta no código: ' + segredos.slice(0, 5).join('; '));
  else oks.push('Nenhuma chave secreta nos arquivos');

  const srv = await servir();
  const base = `http://127.0.0.1:${srv.address().port}/Projetos/${relWeb}${ehPasta ? '/' : ''}`;
  const navegador = await chromium.launch();
  let estrutura = null;

  try {
    for (const tam of TAMANHOS) {
      for (const tema of TEMAS) {
        const rotulo = `${tam.nome} ${tam.width}px, tema ${tema.nome}`;
        const ctx = await navegador.newContext({
          viewport: { width: tam.width, height: tam.height }, colorScheme: tema.esquema,
          deviceScaleFactor: 1, serviceWorkers: 'block',
        });
        const pag = await ctx.newPage();
        const problemas = [];
        const externosFalhos = new Set();
        pag.on('console', m => { if (m.type() === 'error') problemas.push('erro no console: ' + m.text().slice(0, 150)); });
        pag.on('pageerror', e => problemas.push('erro de JavaScript: ' + String(e.message).slice(0, 150)));
        pag.on('requestfailed', r => {
          const u = r.url();
          if (u.startsWith('http://127.0.0.1')) problemas.push('arquivo não carregou: ' + u.replace(/^http:\/\/127\.0\.0\.1:\d+/, ''));
          else externosFalhos.add(new URL(u).host);
        });
        pag.on('response', r => {
          const u = r.url();
          if (u.startsWith('http://127.0.0.1') && r.status() >= 400) problemas.push(`arquivo não encontrado (${r.status()}): ` + u.replace(/^http:\/\/127\.0\.0\.1:\d+/, ''));
        });

        await pag.goto(base, { waitUntil: 'load', timeout: 30000 }).catch(e => problemas.push('a página não abriu: ' + e.message.slice(0, 120)));
        await pag.waitForTimeout(800);

        const estouro = await pag.evaluate(largurasEstouradas).catch(() => null);
        if (estouro) problemas.push(`rolagem para o lado: a página tem ${estouro.total}px numa tela de ${estouro.larg}px` + (estouro.culpados.length ? ` (passam da borda: ${estouro.culpados.join(', ')})` : ''));

        if (!estrutura && tam.width === 390) estrutura = await pag.evaluate(inspecionar).catch(() => null);

        if (fotos) {
          const nome = `${relWeb.replace(/[\/]/g, '_')}-${tam.width}-${tema.nome}.png`;
          await pag.screenshot({ path: path.join(fotos, nome), fullPage: true }).catch(() => {});
        }

        if (problemas.length) erros.push(`${rotulo}: ` + [...new Set(problemas)].slice(0, 6).join(' | '));
        else oks.push(`${rotulo}: abriu sem erro e sem rolagem para o lado`);
        if (externosFalhos.size) avisos.push(`${rotulo}: não carregou de fora (${[...externosFalhos].join(', ')}). Pode ser só a rede deste ambiente; confira no link publicado.`);
        await ctx.close();
      }
    }
  } finally {
    await navegador.close();
    srv.close();
  }

  if (estrutura) {
    const e = estrutura;
    if (e.lang.toLowerCase() !== 'pt-br') avisos.push(`Idioma da página é "${e.lang || 'vazio'}"; o padrão é lang="pt-BR"`);
    if (!e.viewport) erros.push('Falta a meta viewport: no celular a página aparece minúscula');
    if (!e.titulo) erros.push('Página sem título (title)');
    if (!e.descricao) avisos.push('Sem meta description (texto que aparece no Google e ao compartilhar)');
    if (e.h1 !== 1) avisos.push(`A página tem ${e.h1} títulos principais (h1); o ideal é 1`);
    if (e.imgSemAlt.length) erros.push('Imagens sem texto alternativo (alt): ' + e.imgSemAlt.join(', '));
    if (e.imgSemTamanho) avisos.push(`${e.imgSemTamanho} imagem(ns) sem width/height (a página "pula" ao carregar)`);
    if (e.totalCamposSemRotulo) erros.push(`${e.totalCamposSemRotulo} campo(s) sem rótulo (label): ` + e.camposSemRotulo.join(', '));
    if (e.totalSemTexto) erros.push(`${e.totalSemTexto} botão(ões) ou link(s) sem texto para leitor de tela: ` + e.semTexto.join(', '));
    if (e.totalPequenos) avisos.push(`${e.totalPequenos} botão(ões) menor(es) que 44px no celular (difícil de tocar): ` + e.pequenos.join(', '));
    if (e.viewport && e.titulo && !e.imgSemAlt.length && !e.totalCamposSemRotulo && !e.totalSemTexto) oks.push('Estrutura básica e acessibilidade: título, viewport, rótulos, textos alternativos');
  }

  console.log(`\nVerificação de ${relWeb}${ehPasta ? '/' : ''}\n`);
  oks.forEach(t => console.log('✅ ' + t));
  avisos.forEach(t => console.log('⚠️  ' + t));
  erros.forEach(t => console.log('❌ ' + t));
  console.log(`\nResultado: ${erros.length ? 'NÃO PRONTO' : 'PRONTO PARA ENTREGAR'} (${erros.length} erro(s), ${avisos.length} aviso(s))`);
  if (fotos) console.log(`Fotos das telas em: ${path.resolve(fotos)}`);
  console.log('Isto não substitui usar a tela: confira também os botões e o fluxo principal na mão.\n');
  process.exit(erros.length ? 1 : 0);
}

main().catch(e => { console.error('A verificação falhou: ' + e.message); process.exit(2); });
