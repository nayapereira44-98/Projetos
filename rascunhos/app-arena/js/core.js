/* Lógica pura do app (sem tela). Pode ser testada com: node --test testes/core.test.mjs */

/* ---------- Perfis e permissões ---------- */
export const PERFIS = [
  { id: 'visitante', nome: 'Visitante', desc: 'Entrou sem cadastro. Vê o essencial e é convidado a criar conta.' },
  { id: 'membro', nome: 'Membro', desc: 'Usa o app no dia a dia. Não vê o painel da liderança.' },
  { id: 'lider-celula', nome: 'Líder de célula', desc: 'Vê só a própria célula: presença, relatório e quem sumiu.' },
  { id: 'lider-ministerio', nome: 'Líder de ministério', desc: 'Monta as escalas do seu ministério e avisa a equipe.' },
  { id: 'secretaria', nome: 'Secretaria', desc: 'Cadastros, eventos, comunicação, Kids, EBD e assembleia. Não vê valores de dízimo.' },
  { id: 'tesouraria', nome: 'Tesouraria', desc: 'Financeiro completo, dízimos por pessoa e recibos. Não vê pedidos de oração.' },
  { id: 'pastor', nome: 'Pastor', desc: 'Vê tudo o que importa para cuidar da igreja. Valores de dízimo só somados.' },
];

export const MODULOS = [
  { id: 'visao', nome: 'Visão geral', grupo: 'Acompanhar' },
  { id: 'membros', nome: 'Membros e visitantes', grupo: 'Pessoas' },
  { id: 'celulas', nome: 'Células', grupo: 'Pessoas' },
  { id: 'escalas', nome: 'Ministérios e escalas', grupo: 'Pessoas' },
  { id: 'kids', nome: 'Kids', grupo: 'Pessoas' },
  { id: 'ebd', nome: 'Ensino / EBD', grupo: 'Pessoas' },
  { id: 'oracao', nome: 'Pedidos de oração', grupo: 'Cuidado' },
  { id: 'eventos', nome: 'Eventos e inscrições', grupo: 'Comunicar' },
  { id: 'comunicacao', nome: 'Comunicação', grupo: 'Comunicar' },
  { id: 'conteudo', nome: 'Conteúdo', grupo: 'Comunicar' },
  { id: 'financeiro', nome: 'Financeiro', grupo: 'Administrar' },
  { id: 'patrimonio', nome: 'Patrimônio e salas', grupo: 'Administrar' },
  { id: 'assembleia', nome: 'Assembleia', grupo: 'Administrar' },
  { id: 'relatorios', nome: 'Relatórios', grupo: 'Administrar' },
  { id: 'usuarios', nome: 'Usuários e permissões', grupo: 'Sistema' },
  { id: 'configuracoes', nome: 'Configurações', grupo: 'Sistema' },
];

/* Quem vê cada módulo do painel. "proprio" = só o que é dele (a própria célula, o próprio ministério). */
export const PERMISSOES = {
  visitante: {},
  membro: {},
  'lider-celula': { visao: 'proprio', celulas: 'proprio', membros: 'proprio', comunicacao: 'proprio' },
  'lider-ministerio': { visao: 'proprio', escalas: 'proprio', comunicacao: 'proprio', eventos: 'ver' },
  secretaria: {
    visao: 'total', membros: 'total', celulas: 'total', escalas: 'total', kids: 'total', ebd: 'total',
    oracao: 'contagem', eventos: 'total', comunicacao: 'total', conteudo: 'total', patrimonio: 'total',
    assembleia: 'total', relatorios: 'total', configuracoes: 'total',
  },
  tesouraria: { visao: 'financeiro', financeiro: 'total', relatorios: 'financeiro', patrimonio: 'ver', membros: 'nomes' },
  pastor: {
    visao: 'total', membros: 'total', celulas: 'total', escalas: 'total', kids: 'ver', ebd: 'ver',
    oracao: 'total', eventos: 'total', comunicacao: 'total', conteudo: 'total', financeiro: 'somado',
    patrimonio: 'ver', assembleia: 'total', relatorios: 'total', usuarios: 'total', configuracoes: 'total',
  },
};

export const NIVEIS_ACESSO = {
  total: 'Tudo', proprio: 'Só o seu grupo', ver: 'Só ver', contagem: 'Só a contagem',
  somado: 'Só totais', financeiro: 'Só números financeiros', nomes: 'Só nomes',
};

export function nivelAcesso(perfil, modulo) {
  const p = PERMISSOES[perfil] || {};
  return p[modulo] || null;
}
export function podeVer(perfil, modulo) {
  return nivelAcesso(perfil, modulo) !== null;
}
export function temPainel(perfil) {
  return Object.keys(PERMISSOES[perfil] || {}).length > 0;
}
export function quemVe(modulo) {
  return PERFIS.filter((p) => podeVer(p.id, modulo)).map((p) => p.nome);
}

/* ---------- Pedidos de oração (vindo do wireframe) ---------- */
export const TEMAS_ORACAO = [
  { id: 'saude', rotulo: 'Saúde', frase: 'por saúde' },
  { id: 'familia', rotulo: 'Família', frase: 'por família' },
  { id: 'financas', rotulo: 'Trabalho e finanças', frase: 'por trabalho e finanças' },
  { id: 'libertacao', rotulo: 'Libertação', frase: 'por libertação' },
  { id: 'gratidao', rotulo: 'Gratidão', frase: 'de gratidão' },
  { id: 'outro', rotulo: 'Outro', frase: 'de outros temas' },
];

export function contarPorTema(pedidos) {
  const total = {};
  TEMAS_ORACAO.forEach((t) => { total[t.id] = 0; });
  (pedidos || []).forEach((p) => { if (p && p.tema in total) total[p.tema] += 1; });
  return total;
}
export function somarContagens(base, extra) {
  const total = {};
  TEMAS_ORACAO.forEach((t) => {
    total[t.id] = (Number(base[t.id]) || 0) + (Number(extra[t.id]) || 0);
  });
  return total;
}
export function fraseDoPulpito(contagens) {
  const partes = TEMAS_ORACAO
    .map((t) => ({ n: Number(contagens[t.id]) || 0, frase: t.frase }))
    .filter((p) => p.n > 0)
    .sort((a, b) => b.n - a.n)
    .map((p) => `${p.n} ${p.n === 1 ? 'pedido' : 'pedidos'} ${p.frase}`);
  if (partes.length === 0) return 'Ainda não chegaram pedidos para hoje.';
  const lista = partes.length === 1
    ? partes[0]
    : `${partes.slice(0, -1).join(', ')} e ${partes[partes.length - 1]}`;
  return `Hoje temos ${lista}.`;
}

/* ---------- WhatsApp ---------- */
export function linkWhatsApp(numero, mensagem) {
  const so = String(numero).replace(/\D/g, '');
  return `https://wa.me/${so}?text=${encodeURIComponent(mensagem)}`;
}
export function telefoneValido(texto) {
  const so = String(texto || '').replace(/\D/g, '');
  return so.length >= 10 && so.length <= 13;
}
export function formatarTelefone(texto) {
  let so = String(texto || '').replace(/\D/g, '');
  if (so.length > 11 && so.startsWith('55')) so = so.slice(2);
  if (so.length === 11) return `(${so.slice(0, 2)}) ${so.slice(2, 7)}-${so.slice(7)}`;
  if (so.length === 10) return `(${so.slice(0, 2)}) ${so.slice(2, 6)}-${so.slice(6)}`;
  return so;
}

/* ---------- Datas, presença e sequência ---------- */
export function dataISO(d) {
  const x = new Date(d);
  const m = String(x.getMonth() + 1).padStart(2, '0');
  const dia = String(x.getDate()).padStart(2, '0');
  return `${x.getFullYear()}-${m}-${dia}`;
}
function deISO(s) {
  const [a, m, d] = String(s).split('-').map(Number);
  return new Date(a, m - 1, d);
}
/* Segunda-feira da semana da data (as semanas da igreja vão de segunda a domingo). */
export function inicioDaSemana(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  const dia = (x.getDay() + 6) % 7;
  x.setDate(x.getDate() - dia);
  return x;
}
/* Semanas seguidas com pelo menos um check-in. Conta a partir desta semana ou da anterior. */
export function semanasSeguidas(datas, hoje = new Date()) {
  const semanas = new Set((datas || []).map((s) => dataISO(inicioDaSemana(deISO(s)))));
  let atual = inicioDaSemana(hoje);
  if (!semanas.has(dataISO(atual))) atual.setDate(atual.getDate() - 7);
  let n = 0;
  while (semanas.has(dataISO(atual))) {
    n += 1;
    atual.setDate(atual.getDate() - 7);
  }
  return n;
}
/* Dias seguidos (devocional). Conta a partir de hoje ou de ontem. */
export function diasSeguidos(datas, hoje = new Date()) {
  const dias = new Set(datas || []);
  const atual = new Date(hoje);
  atual.setHours(0, 0, 0, 0);
  if (!dias.has(dataISO(atual))) atual.setDate(atual.getDate() - 1);
  let n = 0;
  while (dias.has(dataISO(atual))) {
    n += 1;
    atual.setDate(atual.getDate() - 1);
  }
  return n;
}
export function proximoDiaDaSemana(diaSemana, hoje = new Date()) {
  const x = new Date(hoje);
  x.setHours(0, 0, 0, 0);
  const falta = (diaSemana - x.getDay() + 7) % 7;
  x.setDate(x.getDate() + falta);
  return x;
}
export function diasDesde(iso, hoje = new Date()) {
  const a = deISO(iso);
  const b = new Date(hoje);
  b.setHours(0, 0, 0, 0);
  return Math.round((b - a) / 86400000);
}
/* Quem está sem check-in há X dias ou mais (alerta pastoral). */
export function afastados(membros, hoje = new Date(), limite = 14) {
  return (membros || [])
    .filter((m) => m.ultimaPresenca && diasDesde(m.ultimaPresenca, hoje) >= limite)
    .map((m) => ({ ...m, dias: diasDesde(m.ultimaPresenca, hoje) }))
    .sort((a, b) => b.dias - a.dias);
}

/* ---------- Conquistas (particulares, sem ranking) ---------- */
export function conquistas({ checkins = [], devocionais = [], escalasAceitas = 0, jornadaDias = 0, pedidos = 0 }, hoje = new Date()) {
  const semanas = semanasSeguidas(checkins, hoje);
  return [
    { id: 'primeiro', nome: 'Primeiro check-in', desc: 'Marcou presença pela primeira vez.', ok: checkins.length >= 1 },
    { id: 'quatro', nome: 'Um mês firme', desc: '4 semanas seguidas no culto.', ok: semanas >= 4 },
    { id: 'dez', nome: 'Raiz profunda', desc: '10 semanas seguidas no culto.', ok: semanas >= 10 },
    { id: 'leitor', nome: 'Uma semana na Palavra', desc: 'Leu 7 devocionais.', ok: devocionais.length >= 7 },
    { id: 'servo', nome: 'Mão na obra', desc: 'Aceitou uma escala para servir.', ok: escalasAceitas >= 1 },
    { id: 'jornada', nome: 'Jornada concluída', desc: 'Terminou uma jornada devocional.', ok: jornadaDias >= 21 },
    { id: 'intercessor', nome: 'Coração que ora', desc: 'Orou por 3 pedidos do mural.', ok: pedidos >= 3 },
  ];
}

/* ---------- Escalas ---------- */
/* Conflito: mesma pessoa em duas funções no mesmo culto, ou escalada num dia em que avisou que não pode. */
export function encontrarConflitos(escala, indisponiveis = {}) {
  const conflitos = [];
  const porCulto = {};
  (escala || []).forEach((e) => {
    if (!e.pessoa) return;
    const chave = `${e.culto}|${e.pessoa}`;
    porCulto[chave] = porCulto[chave] || [];
    porCulto[chave].push(e.funcao);
    const fora = indisponiveis[e.pessoa] || [];
    if (fora.includes(e.culto)) {
      conflitos.push({ tipo: 'indisponivel', pessoa: e.pessoa, culto: e.culto, texto: `${e.pessoa} avisou que não pode em ${e.culto}.` });
    }
  });
  Object.entries(porCulto).forEach(([chave, funcoes]) => {
    if (funcoes.length > 1) {
      const [culto, pessoa] = chave.split('|');
      conflitos.push({ tipo: 'duplicado', pessoa, culto, texto: `${pessoa} está em ${funcoes.length} funções em ${culto} (${funcoes.join(' e ')}).` });
    }
  });
  return conflitos;
}

/* ---------- Agenda: arquivo .ics para "Adicionar à agenda" ---------- */
function icsData(iso, hora) {
  const [h, m] = (hora || '00:00').split(':');
  return `${iso.replace(/-/g, '')}T${h.padStart(2, '0')}${(m || '00').padStart(2, '0')}00`;
}
function icsTexto(t) {
  return String(t || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}
export function gerarICS(ev) {
  const fim = ev.horaFim || (() => {
    const [h, m] = (ev.hora || '00:00').split(':').map(Number);
    return `${String(Math.min(h + 2, 23)).padStart(2, '0')}:${String(m || 0).padStart(2, '0')}`;
  })();
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Arena prototipo//PT-BR', 'BEGIN:VEVENT',
    `UID:${ev.id}@app-arena`,
    `DTSTART:${icsData(ev.data, ev.hora)}`,
    `DTEND:${icsData(ev.data, fim)}`,
    `SUMMARY:${icsTexto(ev.titulo)}`,
    `LOCATION:${icsTexto(ev.local)}`,
    `DESCRIPTION:${icsTexto(ev.resumo)}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
}

/* ---------- Dinheiro ---------- */
export function moeda(n) {
  return Number(n || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
export function resumoFinanceiro(lancamentos) {
  const r = { entradas: 0, saidas: 0, saldo: 0, porCategoria: {} };
  (lancamentos || []).forEach((l) => {
    const v = Number(l.valor) || 0;
    if (l.tipo === 'entrada') r.entradas += v; else r.saidas += v;
    const k = l.categoria || 'Outros';
    r.porCategoria[k] = (r.porCategoria[k] || 0) + (l.tipo === 'entrada' ? v : -v);
  });
  r.saldo = r.entradas - r.saidas;
  return r;
}
/* Nome escondido para quem não pode ver de quem é o dízimo. */
export function nomeReservado(nome) {
  const partes = String(nome || '').trim().split(/\s+/).filter(Boolean);
  if (!partes.length) return '—';
  return partes.map((p) => `${p[0]}.`).join(' ');
}

/* ---------- Kids: código de segurança e desenho de QR de exemplo ---------- */
function hash(texto) {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i += 1) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
export function codigoSeguranca(texto) {
  return String(hash(String(texto)) % 10000).padStart(4, '0');
}
/* Matriz que PARECE um QR Code (não é lido por câmera). No app real, usar uma biblioteca de QR. */
export function qrMatriz(texto, n = 25) {
  let semente = hash(String(texto)) || 1;
  const aleatorio = () => {
    semente ^= semente << 13; semente >>>= 0;
    semente ^= semente >>> 17;
    semente ^= semente << 5; semente >>>= 0;
    return semente / 4294967296;
  };
  const m = Array.from({ length: n }, () => Array.from({ length: n }, () => aleatorio() > 0.5));
  const olho = (x0, y0) => {
    for (let y = -1; y <= 7; y += 1) {
      for (let x = -1; x <= 7; x += 1) {
        const yy = y0 + y; const xx = x0 + x;
        if (yy < 0 || xx < 0 || yy >= n || xx >= n) continue;
        const borda = x === 0 || x === 6 || y === 0 || y === 6;
        const miolo = x >= 2 && x <= 4 && y >= 2 && y <= 4;
        m[yy][xx] = x >= 0 && x <= 6 && y >= 0 && y <= 6 && (borda || miolo);
      }
    }
  };
  olho(0, 0); olho(n - 7, 0); olho(0, n - 7);
  return m;
}

/* ---------- Assembleia ---------- */
export function resultadoVotacao(votos) {
  const r = { sim: 0, nao: 0, abstencao: 0, total: 0 };
  (votos || []).forEach((v) => { if (v in r) { r[v] += 1; r.total += 1; } });
  const validos = r.sim + r.nao;
  r.aprovado = validos > 0 && r.sim > validos / 2;
  return r;
}
export function temQuorum(presentes, membrosAptos, percentual) {
  if (!membrosAptos) return false;
  return presentes / membrosAptos >= percentual / 100;
}

/* ---------- Mapa de funcionalidades ---------- */
export function semAcento(t) {
  return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}
export function filtrarMapa(linhas, { busca = '', proposta = 'todas', origem = 'todas' } = {}, decisoes = {}) {
  const b = semAcento(busca.trim());
  return (linhas || []).filter((l) => {
    const prop = decisoes[l.id] || l.v1;
    if (proposta !== 'todas' && prop !== proposta) return false;
    if (origem === 'eklesia' && !l.ek) return false;
    if (origem === 'churchgether' && !l.cg) return false;
    if (origem === 'arena' && !l.ar) return false;
    if (origem === 'nenhum' && (l.ek || l.cg || l.ar)) return false;
    if (b && !semAcento(`${l.area} ${l.func} ${l.porque}`).includes(b)) return false;
    return true;
  });
}
export function contarPropostas(linhas, decisoes = {}) {
  const c = { Essencial: 0, Depois: 0, 'Talvez não': 0 };
  (linhas || []).forEach((l) => { const p = decisoes[l.id] || l.v1; c[p] = (c[p] || 0) + 1; });
  return c;
}

/* ---------- Rotas ---------- */
export function lerRota(hash) {
  const limpo = String(hash || '').replace(/^#\/?/, '').split('?')[0];
  const partes = limpo.split('/').filter(Boolean).map((p) => decodeURIComponent(p));
  return { partes, base: partes[0] || 'inicio' };
}
