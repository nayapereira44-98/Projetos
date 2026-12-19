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

test('rotas: Contribuir e Primeira vez abrem sem conta', () => {
  const telas = ['entrada', 'inicio', 'contribuir', 'primeira-vez', 'agenda', 'passagens'];
  assert.deepEqual(c.destinoRota('contribuir', false, telas), { tela: 'contribuir' });
  assert.deepEqual(c.destinoRota('primeira-vez', false, telas), { tela: 'primeira-vez' });
  assert.deepEqual(c.destinoRota('entrada', false, telas), { tela: 'entrada' });
  assert.deepEqual(c.destinoRota('agenda', false, telas), { redirecionar: '#/entrada', guardar: '#/agenda' });
  assert.deepEqual(c.destinoRota('passagens', false, telas), { redirecionar: '#/entrada', guardar: '#/passagens' });
  assert.deepEqual(c.destinoRota('', false, telas), { redirecionar: '#/entrada', guardar: null });
  assert.deepEqual(c.destinoRota('qualquer', false, telas), { redirecionar: '#/entrada', guardar: null });
  // com conta: entrada e rota desconhecida vão para o início
  assert.deepEqual(c.destinoRota('entrada', true, telas), { redirecionar: '#/inicio', guardar: null });
  assert.deepEqual(c.destinoRota('xyz', true, telas), { redirecionar: '#/inicio', guardar: null });
  assert.deepEqual(c.destinoRota('contribuir', true, telas), { tela: 'contribuir' });
  assert.deepEqual(c.destinoRota('agenda', true, telas), { tela: 'agenda' });
});

test('telefone com DDD', () => {
  assert.equal(c.telefoneValido('(19) 99999-0000'), true);
  assert.equal(c.telefoneValido('99999-0000'), false);
  assert.equal(c.telefoneValido(''), false);
});

test('frase do dia: estável no dia, troca no dia seguinte', () => {
  const frases = ['A', 'B'];
  assert.equal(c.fraseDoDia(frases, '2026-12-13'), c.fraseDoDia(frases, '2026-12-13'));
  assert.notEqual(c.fraseDoDia(frases, '2026-12-13'), c.fraseDoDia(frases, '2026-12-14'));
  assert.equal(c.fraseDoDia([], '2026-12-13'), '');
  const t = c.textoFrase('Deus abriu o mar.', 'https://x.y/');
  assert.ok(t.startsWith('"Deus abriu o mar."'));
  assert.ok(t.endsWith('https://x.y/'));
});

test('mídias: tipo, limites de vídeo e foto', () => {
  const L = c.LIMITES_MIDIA;
  assert.equal(c.tipoMidia('image/jpeg'), 'foto');
  assert.equal(c.tipoMidia('video/quicktime'), 'video');
  assert.equal(c.tipoMidia('application/pdf'), null);
  assert.equal(c.validarMidia({ mime: 'application/pdf', tamanho: 10 }).ok, false);
  assert.deepEqual(c.validarMidia({ mime: 'image/png', tamanho: 5e6 }), { ok: true, tipo: 'foto' });
  assert.equal(c.validarMidia({ mime: 'image/png', tamanho: L.fotoBytes + 1 }).ok, false);
  // vídeo: 50 MB e 60 s
  assert.equal(c.validarMidia({ mime: 'video/mp4', tamanho: L.videoBytes }).ok, true);
  const grande = c.validarMidia({ mime: 'video/mp4', tamanho: 82 * 1024 * 1024 });
  assert.equal(grande.ok, false);
  assert.match(grande.erro, /82 MB.*limite é 50 MB/);
  assert.equal(c.validarMidia({ mime: 'video/mp4', tamanho: 1e6, duracao: 60.3 }).ok, true); // folga de meio segundo
  const longo = c.validarMidia({ mime: 'video/mp4', tamanho: 1e6, duracao: 92 });
  assert.equal(longo.ok, false);
  assert.match(longo.erro, /1 min 32 s.*até 60 segundos/);
  assert.equal(c.duracaoBonita(45), '45 s');
  assert.equal(c.duracaoBonita(120), '2 min');
  assert.equal(c.duracaoCurta(65), '1:05');
});

test('mídias: foto reduzida a 1600 px no lado maior', () => {
  assert.deepEqual(c.medidasReduzidas(4032, 3024, 1600), { largura: 1600, altura: 1200 });
  assert.deepEqual(c.medidasReduzidas(3024, 4032, 1600), { largura: 1200, altura: 1600 });
  assert.deepEqual(c.medidasReduzidas(800, 600, 1600), { largura: 800, altura: 600 }); // não aumenta
});

test('mídias: agrupar por culto, mais recente primeiro', () => {
  const passagens = [
    { data: '2026-12-06', culto: 'Culto de Celebração', numero: 'ARN-20261206-0002', hora: '18:00' },
    { data: '2026-11-29', culto: 'Culto da Família', numero: 'ARN-20261129-0001', hora: '10:00' },
  ];
  const midias = [
    { id: 'a', data: '2026-11-29', tipo: 'foto', criadoEm: '2026-11-29T11:00' },
    { id: 'b', data: '2026-12-06', tipo: 'video', criadoEm: '2026-12-06T19:10' },
    { id: 'c', data: '2026-12-06', tipo: 'foto', criadoEm: '2026-12-06T19:00' },
    { id: 'd', data: '2026-12-06', tipo: 'foto', criadoEm: '2026-12-06T19:05' },
    { id: 'e', data: '2026-12-09', tipo: 'foto', culto: 'Culto de Oração', numero: 'X', criadoEm: '2026-12-09T20:00' },
  ];
  const g = c.agruparPorCulto(midias, passagens);
  assert.deepEqual(g.map((x) => x.data), ['2026-12-09', '2026-12-06', '2026-11-29']);
  assert.deepEqual(g[1].itens.map((m) => m.id), ['c', 'd', 'b']); // em ordem de envio
  assert.equal(g[1].culto, 'Culto de Celebração');
  assert.equal(g[1].numero, 'ARN-20261206-0002'); // nº vem do bilhete atual
  assert.equal(g[1].resumo, '2 fotos · 1 vídeo');
  assert.equal(g[0].culto, 'Culto de Oração'); // sem passagem: usa o que foi guardado
  assert.deepEqual(c.agruparPorCulto([], passagens), []);
});

test('mídias: dias com mídia (bolinha da agenda) e resumos', () => {
  const m = [{ data: '2026-12-06', tipo: 'foto' }, { data: '2026-11-29', tipo: 'foto' }, { data: '2026-12-06', tipo: 'video' }];
  assert.deepEqual(c.diasComMidia(m), ['2026-11-29', '2026-12-06']);
  assert.deepEqual(c.diasComMidia([]), []);
  assert.equal(c.resumoMidias([{ tipo: 'foto' }]), '1 foto');
  assert.equal(c.resumoMidias([{ tipo: 'foto' }, { tipo: 'foto' }, { tipo: 'foto' }, { tipo: 'video' }]), '3 fotos · 1 vídeo');
  assert.equal(c.resumoMidias([]), '');
  assert.equal(c.fraseMidias(m), '2 fotos · 1 vídeo em 2 cultos');
  assert.equal(c.fraseMidias([]), 'Nenhuma foto ou vídeo ainda.');
});

test('rotas: Minhas mídias pede conta', () => {
  const telas = ['entrada', 'inicio', 'midias'];
  assert.deepEqual(c.destinoRota('midias', false, telas), { redirecionar: '#/entrada', guardar: '#/midias' });
  assert.deepEqual(c.destinoRota('midias', true, telas), { tela: 'midias' });
});
