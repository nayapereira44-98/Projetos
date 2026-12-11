/* Testes da lógica pura. Rodar na pasta igreja-arena-v2: node --test testes/core.test.cjs */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const c = require('../core.js');

test('datas', () => {
  assert.equal(c.somarDias('2026-12-30', 3), '2027-01-02');
  assert.equal(c.diasEntre('2026-12-01', '2026-12-11'), 10);
  assert.equal(c.dataCurta('2026-12-13'), 'Dom, 13 dez');
  assert.equal(c.dataLonga('2026-12-16'), 'quarta, 16 de dezembro');
  assert.equal(c.horaBonita('19:30'), '19h30');
  assert.equal(c.horaBonita('10:00'), '10h');
});

test('grade do mês começa no domingo e cobre o mês', () => {
  const g = c.gradeDoMes(2026, 11); // dezembro 2026 começa numa terça
  assert.equal(g[0][0].data, '2026-11-29');
  assert.equal(g[0][2].data, '2026-12-01');
  assert.ok(g.every((s) => s.length === 7));
  const dias = g.flat().filter((d) => d.doMes);
  assert.equal(dias.length, 31);
});

test('eventos do mês: cultos fixos + especiais do mês', () => {
  const ev = c.eventosDoMes(2026, 11, [
    { data: '2026-12-20', hora: '20:00', titulo: 'Noite de Louvor', local: 'Sede Sumaré', tag: 'Especial' },
    { data: '2027-01-03', hora: '20:00', titulo: 'Fora do mês', local: 'x' },
  ]);
  const domingo13 = ev.filter((e) => e.data === '2026-12-13').map((e) => e.titulo);
  assert.deepEqual(domingo13, ['Culto da Família', 'Culto de Celebração']);
  assert.ok(ev.some((e) => e.titulo === 'Noite de Louvor' && e.especial));
  assert.ok(!ev.some((e) => e.titulo === 'Fora do mês'));
  assert.equal(new Set(ev.map((e) => e.id)).size, ev.length);
});

test('arquivo de agenda (.ics)', () => {
  const ics = c.gerarICS({ id: 'x1', titulo: 'Culto, Família', data: '2026-12-13', hora: '10:00', local: 'Sede Sumaré', duracaoMin: 120 },
    new Date(Date.UTC(2026, 11, 11, 15, 0)));
  assert.match(ics, /DTSTART:20261213T100000/);
  assert.match(ics, /DTEND:20261213T120000/);
  assert.match(ics, /SUMMARY:Culto\\, Família/);
  assert.match(ics, /DTSTAMP:20261211T150000Z/);
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'));
});

test('link do Google Agenda', () => {
  const l = c.linkGoogleAgenda({ titulo: 'Culto de Oração', data: '2026-12-16', hora: '20:00', local: 'Sede' });
  assert.ok(l.startsWith('https://calendar.google.com/calendar/render?action=TEMPLATE'));
  assert.ok(l.includes('dates=20261216T200000%2F20261216T220000'));
});

test('recado do pastor e convite', () => {
  const ev = { titulo: 'Culto de Celebração', data: '2026-12-13', hora: '18:00', local: 'Sede Sumaré' };
  assert.equal(c.mensagemLembrete('Fulana de Tal', ev),
    'Fulana, hoje vai ser bênção! Vi que você disse que vai no Culto de Celebração, às 18h. O Senhor te espera, até mais! Pr. Leandro');
  assert.match(c.textoConvite(ev, 'https://x'), /domingo, 13 de dezembro, às 18h/);
});

test('Pix copia e cola tem CRC válido', () => {
  assert.equal(c.crc16('123456789'), '29B1');
  const p = c.pixCopiaECola({ chave: 'pix@exemplo.com', nome: 'Igreja de Cristo Arena', cidade: 'Sumaré', identificador: 'dizimo' });
  assert.ok(p.startsWith('000201'));
  assert.ok(p.includes('0014br.gov.bcb.pix0115pix@exemplo.com'));
  assert.ok(p.includes('6006SUMARE'));
  assert.ok(p.includes('62100506DIZIMO'));
  assert.equal(p.slice(-4), c.crc16(p.slice(0, -4)));
});

test('domingos seguidos e selos', () => {
  const hoje = '2026-12-16'; // quarta
  assert.equal(c.domingosSeguidos(['2026-12-13', '2026-12-06', '2026-11-29'], hoje), 3);
  assert.equal(c.domingosSeguidos(['2026-12-06'], hoje), 0);
  assert.equal(c.domingosSeguidos(['2026-12-06'], '2026-12-13'), 1); // domingo de hoje ainda sem check-in
  const s = c.selos([{ data: '2026-12-13' }, { data: '2026-12-09' }], { levouAlguem: 0 }, hoje);
  const por = Object.fromEntries(s.map((x) => [x.id, x]));
  assert.equal(por.primeira.conquistado, true);
  assert.equal(por.quarta.conquistado, true);
  assert.equal(por.dez.atual, 2);
  assert.equal(por.levou.conquistado, false);
  assert.equal(c.fraseEmbarques(7), 'Você já embarcou 7 vezes.');
});

test('bilhete e código de barras', () => {
  assert.equal(c.numeroBilhete('2026-12-13', 7), 'ARN-20261213-0007');
  const b = c.barras('ARN-1');
  assert.ok(b.every((x) => x >= 1 && x <= 3));
  assert.deepEqual(b, c.barras('ARN-1'));
});

test('status do visitante', () => {
  const hoje = '2026-12-13';
  assert.equal(c.statusVisitante(['2026-12-13'], hoje).status, 'novo');
  const v = c.statusVisitante(['2026-11-29', '2026-12-06', '2026-12-13'], hoje);
  assert.equal(v.status, 'voltou');
  assert.equal(v.rotulo, 'Voltou 2 vezes');
  assert.equal(v.primeira, '2026-11-29');
  const s = c.statusVisitante(['2026-11-01'], hoje);
  assert.equal(s.status, 'sumiu');
  assert.equal(s.rotulo, 'Sumiu há 42 dias');
});

test('culto do momento', () => {
  assert.equal(c.cultoDoMomento(new Date(2026, 11, 13, 10)), 'Culto da Família');
  assert.equal(c.cultoDoMomento(new Date(2026, 11, 13, 19)), 'Culto de Celebração');
  assert.equal(c.cultoDoMomento(new Date(2026, 11, 16, 20)), 'Culto de Oração');
});

test('validar cadastro', () => {
  const e = c.validarCadastro({ nome: '', email: 'x', senha: '1', perfil: '', termos: false });
  assert.deepEqual(Object.keys(e).sort(), ['email', 'nome', 'perfil', 'senha', 'sobrenome', 'termos']);
  assert.deepEqual(c.validarCadastro({ nome: 'Ana', sobrenome: 'Lima', email: 'ana@x.com', senha: '123456', perfil: 'visitante', termos: true }), {});
  assert.deepEqual(c.validarCadastro({ nome: 'Ana', sobrenome: 'Lima', email: 'ana@x.com', google: true, perfil: 'membro', termos: true }), {});
});

test('pedido de oração (v1)', () => {
  assert.equal(c.fraseDoPulpito({ familia: 2, saude: 1 }), 'Hoje temos 2 pedidos por família e 1 pedido por enfermidade.');
});
