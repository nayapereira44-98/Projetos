/* Utilidades de tela: estado salvo no aparelho, avisos, ícones e pedaços de HTML reutilizados. */
import { NOTAS } from './dados.js';

const CHAVE = 'arena-app-prototipo-v1';
const PADRAO = {
  entrou: false,
  perfil: 'membro',
  nome: '',
  telefone: '',
  checkins: [],
  devocionais: [],
  pedidos: [],
  orei: [],
  inscricoes: {},
  escalas: {},
  reacoes: {},
  kidsCheckin: null,
  ficha: {},
  votos: {},
  presencaAssembleia: false,
  jornadas: {},
  planos: {},
  notificacoesLidas: [],
  publicados: [],
  comunicados: [],
  visitantes: [],
  servir: [],
  relatoriosCelula: [],
  contatados: [],
  escalaPainel: null,
  mapaDecisoes: {},
  privacidade: { aniversario: true, telefone: false },
  config: { letra: 'normal', tema: 'auto', conquistas: true, avisos: true },
};

let estado = carregar();

function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE) || 'null');
    if (!salvo || typeof salvo !== 'object') return structuredClone(PADRAO);
    return { ...structuredClone(PADRAO), ...salvo, config: { ...PADRAO.config, ...(salvo.config || {}) } };
  } catch (e) {
    return structuredClone(PADRAO);
  }
}
export function st() { return estado; }
export function salvar(muda) {
  if (typeof muda === 'function') muda(estado);
  try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (e) { /* sem armazenamento: segue só na memória */ }
}
export function zerar() {
  estado = structuredClone(PADRAO);
  try { localStorage.removeItem(CHAVE); } catch (e) { /* nada */ }
}

/* Escapa texto antes de colocar no HTML. */
export function esc(t) {
  return String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

let timer;
export function avisar(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('visivel');
  clearTimeout(timer);
  timer = setTimeout(() => t.classList.remove('visivel'), 3200);
}

export async function copiar(texto) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto);
      return true;
    }
  } catch (e) { /* tenta o jeito antigo */ }
  const area = document.createElement('textarea');
  area.value = texto;
  area.setAttribute('readonly', '');
  area.style.cssText = 'position:fixed;opacity:0';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  area.remove();
  return ok;
}

export function baixar(nomeArquivo, conteudo, tipo = 'text/plain') {
  const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
  const a = document.createElement('a');
  a.href = url;
  a.download = nomeArquivo;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function dataCurta(iso) {
  const [a, m, d] = String(iso).split('-').map(Number);
  const dt = new Date(a, m - 1, d);
  return dt.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, '');
}
export function dataLonga(iso) {
  const [a, m, d] = String(iso).split('-').map(Number);
  return new Date(a, m - 1, d).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
}

/* Ícones simples (traço), desenhados para o protótipo. */
const P = {
  inicio: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  agenda: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  biblia: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11M12 7v5M10 9h4"/>',
  ofertar: '<path d="M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>',
  mais: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  sino: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  seta: '<path d="m9 5 7 7-7 7"/>',
  voltar: '<path d="m15 5-7 7 7 7"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  maos: '<path d="M12 21V10l-3-6-2 1 1 6-3 3v4l4 3M12 21V10l3-6 2 1-1 6 3 3v4l-4 3"/>',
  pessoas: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15 14a5 5 0 0 1 6 6"/>',
  casa: '<path d="M4 11 12 5l8 6v9H4z"/><path d="M10 20v-5h4v5"/>',
  servir: '<path d="M4 13h4l3 3h5a2 2 0 0 0 0-4h-4"/><path d="M4 20h10l6-5"/><circle cx="15" cy="6" r="3"/>',
  escala: '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 3v3M16 3v3M8 11h8M8 15h5"/>',
  kids: '<circle cx="12" cy="7" r="3"/><path d="M7 21v-6l-2-3 4-2h6l4 2-2 3v6"/>',
  livro: '<path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/>',
  cartao: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16a3 3 0 0 1 6 0M15 10h3M15 13h3"/>',
  estrela: '<path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
  perfil: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  voto: '<path d="M4 20h16M6 20V9h12v11"/><path d="m9 13 2 2 4-4"/><path d="M9 6h6l-1-3h-4z"/>',
  ola: '<path d="M7 11V6a2 2 0 0 1 4 0v4M11 9V4a2 2 0 0 1 4 0v6M15 8a2 2 0 0 1 4 0v6a7 7 0 0 1-7 7 7 7 0 0 1-6-3l-3-5a2 2 0 0 1 3-2l2 2"/>',
  contato: '<path d="M4 5h16v11H8l-4 4z"/>',
  config: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  painel: '<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="13" y="3" width="8" height="5" rx="1"/><rect x="13" y="10" width="8" height="11" rx="1"/><rect x="3" y="13" width="8" height="8" rx="1"/>',
  mapa: '<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
  jornal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z"/>',
  oracao: '<path d="M12 3v6M9 6h6"/><path d="M5 21h14l-2-9H7z"/>',
  fogo: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>',
  sair: '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  copiar: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V4h12"/>',
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>',
  fechar: '<path d="M6 6l12 12M18 6 6 18"/>',
};
export function ic(nome, cls = '') {
  return `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[nome] || ''}</svg>`;
}

/* Caixa cinza no lugar de imagem. */
export function ph(rotulo, cls = '') {
  return `<div class="ph ${cls}" role="img" aria-label="Espaço para ${esc(rotulo.replace(/[[\]]/g, ''))}"><span>${esc(rotulo)}</span></div>`;
}
export const EX = '<span class="exemplo">exemplo</span>';

/* Post-it com a origem da ideia e o que decidir. Só aparece com "Mostrar notas". */
export function nota(chave) {
  const n = NOTAS[chave];
  if (!n) return '';
  const tags = n.origem.map((o) => `<span class="nota-tag nota-${o.toLowerCase()}">${esc(o === 'Arena' ? 'Link da cadeira' : o)}</span>`).join('');
  const dec = n.decidir.length ? `<p><strong>Decidir:</strong></p><ul>${n.decidir.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : '';
  return `<aside class="nota" aria-label="Nota do protótipo"><div class="nota-tags"><strong>De onde veio:</strong> ${tags}</div><p>${esc(n.ideia)}</p>${dec}</aside>`;
}

export function cabecalho(titulo, { voltar = '', sub = '', chaveNota = '' } = {}) {
  const v = voltar ? `<a class="voltar" href="${voltar}">${ic('voltar')}<span>Voltar</span></a>` : '';
  return `${v}<header class="cab-tela"><h1 tabindex="-1">${esc(titulo)}</h1>${sub ? `<p class="suave">${sub}</p>` : ''}</header>${chaveNota ? nota(chaveNota) : ''}`;
}

export function qrSVG(matriz, rotulo) {
  const n = matriz.length;
  let r = '';
  matriz.forEach((linha, y) => linha.forEach((on, x) => { if (on) r += `M${x} ${y}h1v1h-1z`; }));
  return `<svg class="qr" viewBox="-2 -2 ${n + 4} ${n + 4}" role="img" aria-label="${esc(rotulo)}"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${r}" fill="#111"/></svg>`;
}

export function barra(pct, rotulo) {
  const v = Math.max(0, Math.min(100, Math.round(pct)));
  return `<div class="progresso" role="progressbar" aria-valuenow="${v}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(rotulo)}"><i style="width:${v}%"></i></div>`;
}

export function vazio(texto) {
  return `<p class="vazio">${esc(texto)}</p>`;
}
