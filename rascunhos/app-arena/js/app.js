/* Casca do app: roteador por hash (#/inicio, #/gestao/membros…), perfis, notas e eventos. */
import * as core from './core.js';
import { st, salvar, esc, avisar, ic, ph } from './ui.js';
import { TELAS, ACOES, FORMS, naoLidas, naoEncontrado } from './membro.js';
import { TELAS_G, ACOES_G, FORMS_G, MUDANCAS_G, FILTROS_G, semAcesso } from './gestao.js';
import { telaMapa, ACOES_MAPA, MUDANCAS_MAPA, FILTROS_MAPA } from './mapa.js';

const ACOES_TODAS = { ...ACOES, ...ACOES_G, ...ACOES_MAPA };
const FORMS_TODOS = { ...FORMS, ...FORMS_G };
const MUDANCAS = { ...MUDANCAS_G, ...MUDANCAS_MAPA };
const FILTROS = { ...FILTROS_G, ...FILTROS_MAPA };
const LIVRES = ['entrar', 'primeira-vez', 'contato', 'sobre', 'mapa', 'gestao'];
const ABAS = [
  { rota: 'inicio', nome: 'Início', icone: 'inicio', tambem: [] },
  { rota: 'agenda', nome: 'Agenda', icone: 'agenda', tambem: [] },
  { rota: 'biblia', nome: 'Bíblia', icone: 'biblia', tambem: [] },
  { rota: 'ofertar', nome: 'Ofertar', icone: 'ofertar', tambem: [] },
  { rota: 'mais', nome: 'Mais', icone: 'mais', tambem: ['celula', 'ministerios', 'escalas', 'kids', 'ensino', 'carteirinha', 'jornada', 'notificacoes', 'perfil', 'assembleia', 'primeira-vez', 'contato', 'configuracoes', 'jornal', 'mensagens', 'oracao', 'sobre'] },
];

const raiz = document.getElementById('raiz');
let alvoFoco = null;

const ctx = {
  render: () => render(false),
  ir: (hash) => { if (location.hash === hash) render(true); else location.hash = hash; },
  aplicarConfig,
};

function aplicarConfig() {
  const c = st().config;
  const html = document.documentElement;
  html.dataset.letra = c.letra;
  if (c.tema === 'claro') html.dataset.theme = 'light';
  else if (c.tema === 'escuro') html.dataset.theme = 'dark';
  else delete html.dataset.theme;
  document.body.classList.toggle('notas-on', !!st().notas);
  const b = document.getElementById('btn-notas');
  if (b) { b.setAttribute('aria-pressed', String(!!st().notas)); b.textContent = st().notas ? 'Esconder notas' : 'Mostrar notas'; }
  const sel = document.getElementById('ver-como');
  if (sel) sel.value = st().perfil;
}

function telaMembro(rota) {
  const fn = TELAS[rota.base];
  return fn ? fn(rota.partes) : naoEncontrado();
}

function layoutMembro(rota, conteudo) {
  if (rota.base === 'entrar') return `<div class="app app-entrar"><main id="tela" tabindex="-1">${conteudo}</main></div>`;
  const n = naoLidas();
  const aba = ABAS.find((a) => a.rota === rota.base || a.tambem.includes(rota.base));
  return `<div class="app">
    <header class="barra-app">
      <a class="marca" href="#/inicio">${ph('[Logo]', 'ph-logo-mini')}<span>Arena</span></a>
      <a class="sino" href="#/notificacoes" aria-label="Avisos${n ? `, ${n} novos` : ''}">${ic('sino')}${n ? `<span class="badge">${n}</span>` : ''}</a>
    </header>
    <main id="tela" tabindex="-1">${conteudo}</main>
    <nav class="nav-inferior" aria-label="Principal"><ul>
      ${ABAS.map((a) => `<li><a href="#/${a.rota}" ${aba === a ? 'aria-current="page"' : ''} class="${a.rota === 'ofertar' ? 'destaque' : ''}">${ic(a.icone)}<span>${a.nome}</span></a></li>`).join('')}
    </ul></nav>
  </div>`;
}

function layoutPainel(rota) {
  const perfil = st().perfil;
  const p = core.PERFIS.find((x) => x.id === perfil);
  const modulo = rota.partes[1] || 'visao';
  let conteudo;
  if (!core.temPainel(perfil)) {
    conteudo = `<header class="cab-tela"><h1 tabindex="-1">Painel da liderança</h1></header>
      <div class="aviso-box alerta"><strong>Como ${esc(p ? p.nome : '')}, você não vê o painel.</strong><p>O painel aparece para líderes, secretaria, tesouraria e pastor. Escolha um cargo no "Ver como" lá em cima.</p></div>
      <a class="btn" href="#/inicio">Voltar ao app</a>`;
  } else if (!core.podeVer(perfil, modulo)) {
    conteudo = semAcesso(modulo);
  } else {
    const fn = TELAS_G[modulo];
    conteudo = fn ? fn(core.nivelAcesso(perfil, modulo), rota.partes) : naoEncontrado();
  }
  const grupos = {};
  core.MODULOS.filter((m) => core.podeVer(perfil, m.id)).forEach((m) => { (grupos[m.grupo] = grupos[m.grupo] || []).push(m); });
  const menu = Object.entries(grupos).map(([g, ms]) => `<p class="menu-grupo-p">${esc(g)}</p><ul>${ms.map((m) => `<li><a href="#/gestao/${m.id}" ${m.id === modulo ? 'aria-current="page"' : ''}>${esc(m.nome)}</a></li>`).join('')}</ul>`).join('');
  return `<div class="painel">
    <aside class="painel-menu">
      <a class="marca" href="#/gestao/visao">${ph('[Logo]', 'ph-logo-mini')}<span>Painel Arena</span></a>
      <p class="painel-cargo">${esc(p ? p.nome : '')}</p>
      <nav aria-label="Módulos do painel">${menu}<p class="menu-grupo-p">Protótipo</p><ul><li><a href="#/mapa">Mapa de funcionalidades</a></li><li><a href="#/inicio">← Voltar ao app do membro</a></li></ul></nav>
    </aside>
    <main id="tela" class="painel-tela" tabindex="-1">${conteudo}</main>
  </div>`;
}

function layoutLargo(conteudo) {
  return `<div class="largo"><nav class="largo-topo" aria-label="Voltar"><a href="#/mais">${ic('voltar')} Voltar ao app</a><a href="#/gestao/visao">Painel da liderança</a></nav><main id="tela" tabindex="-1">${conteudo}</main></div>`;
}

function render(navegou) {
  let rota = core.lerRota(location.hash);
  if (!st().entrou && !LIVRES.includes(rota.base)) {
    history.replaceState(null, '', '#/entrar');
    rota = core.lerRota('#/entrar');
  }
  let html;
  if (rota.base === 'gestao') html = layoutPainel(rota);
  else if (rota.base === 'mapa') html = layoutLargo(telaMapa());
  else html = layoutMembro(rota, telaMembro(rota));
  raiz.innerHTML = html;
  document.body.dataset.layout = rota.base === 'gestao' ? 'painel' : rota.base === 'mapa' ? 'largo' : 'membro';

  const h1 = raiz.querySelector('h1');
  document.title = `${h1 ? h1.textContent.trim() : 'App Arena'} · App Arena (protótipo)`;
  if (navegou) {
    window.scrollTo(0, 0);
    if (h1) h1.focus({ preventScroll: true });
  } else if (alvoFoco) {
    const el = raiz.querySelector(alvoFoco);
    if (el) el.focus({ preventScroll: true });
    alvoFoco = null;
  }
}

function seletor(el) {
  const partes = ['acao', 'id', 'v', 'k'].filter((k) => el.dataset[k] !== undefined).map((k) => `[data-${k}="${CSS.escape(el.dataset[k])}"]`);
  return partes.length ? partes.join('') : null;
}

/* ---------- Eventos (delegados) ---------- */
document.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-acao]');
  if (!el || !raiz.contains(el)) return;
  const fn = ACOES_TODAS[el.dataset.acao];
  if (!fn) return;
  alvoFoco = seletor(el);
  fn(el, ctx);
});
document.addEventListener('change', (ev) => {
  const el = ev.target;
  if (el.dataset.acaoChange && MUDANCAS[el.dataset.acaoChange]) MUDANCAS[el.dataset.acaoChange](el, ctx);
  else if (el.tagName === 'SELECT' && el.dataset.filtro && FILTROS[el.dataset.filtro]) {
    FILTROS[el.dataset.filtro](el, ctx);
    const n = document.getElementById(el.id);
    if (n) n.focus();
  }
});
document.addEventListener('input', (ev) => {
  const el = ev.target;
  if (el.tagName === 'INPUT' && el.dataset.filtro && FILTROS[el.dataset.filtro]) FILTROS[el.dataset.filtro](el, ctx);
});
document.addEventListener('submit', (ev) => {
  const f = ev.target.closest('form[data-form]');
  if (!f) return;
  ev.preventDefault();
  const fn = FORMS_TODOS[f.dataset.form];
  if (fn) fn(f, ctx);
});

document.getElementById('ver-como').addEventListener('change', (ev) => {
  const novo = ev.target.value;
  salvar((s) => { s.perfil = novo; s.entrou = true; });
  const p = core.PERFIS.find((x) => x.id === novo);
  avisar(`Agora vendo como: ${p.nome}`);
  if (location.hash.startsWith('#/entrar') || !location.hash) ctx.ir('#/inicio'); else render(false);
});
document.getElementById('btn-notas').addEventListener('click', () => {
  salvar((s) => { s.notas = !s.notas; });
  aplicarConfig();
});

window.addEventListener('hashchange', () => render(true));

/* Monta o seletor de perfis. */
document.getElementById('ver-como').innerHTML = core.PERFIS.map((p) => `<option value="${p.id}">${esc(p.nome)}</option>`).join('');
aplicarConfig();
if (!location.hash) history.replaceState(null, '', st().entrou ? '#/inicio' : '#/entrar');
render(false);

/* Funciona sem internet depois da primeira visita. */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => { /* sem modo offline: o app segue funcionando online */ });
  });
}
