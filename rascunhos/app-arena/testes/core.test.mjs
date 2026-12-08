/* Testes da lógica pura. Rodar na pasta app-arena: node --test testes/core.test.mjs */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as c from '../js/core.js';

test('permissões por cargo', () => {
  assert.equal(c.podeVer('membro', 'membros'), false);
  assert.equal(c.temPainel('membro'), false);
  assert.equal(c.podeVer('tesouraria', 'oracao'), false);
  assert.equal(c.nivelAcesso('secretaria', 'oracao'), 'contagem');
  assert.equal(c.nivelAcesso('pastor', 'financeiro'), 'somado');
  assert.equal(c.nivelAcesso('lider-celula', 'celulas'), 'proprio');
  assert.ok(c.quemVe('financeiro').includes('Tesouraria'));
});

test('semanas seguidas de check-in', () => {
  const hoje = new Date(2026, 11, 8); // terça
  assert.equal(c.semanasSeguidas(['2026-12-06', '2026-11-29', '2026-11-22'], hoje), 3);
  assert.equal(c.semanasSeguidas(['2026-12-08', '2026-12-06'], hoje), 2);
  assert.equal(c.semanasSeguidas(['2026-11-22'], hoje), 0);
  assert.equal(c.semanasSeguidas([], hoje), 0);
});

test('dias seguidos de devocional', () => {
  const hoje = new Date(2026, 11, 8);
  assert.equal(c.diasSeguidos(['2026-12-08', '2026-12-07', '2026-12-06'], hoje), 3);
  assert.equal(c.diasSeguidos(['2026-12-07', '2026-12-06'], hoje), 2);
  assert.equal(c.diasSeguidos(['2026-12-05'], hoje), 0);
});

test('afastados há 14 dias ou mais', () => {
  const hoje = new Date(2026, 11, 8);
  const r = c.afastados([{ nome: 'A', ultimaPresenca: '2026-12-06' }, { nome: 'B', ultimaPresenca: '2026-11-20' }, { nome: 'C', ultimaPresenca: '2026-11-24' }], hoje);
  assert.deepEqual(r.map((x) => x.nome), ['B', 'C']);
  assert.equal(r[0].dias, 18);
});

test('frase do púlpito', () => {
  assert.equal(c.fraseDoPulpito({}), 'Ainda não chegaram pedidos para hoje.');
  assert.equal(c.fraseDoPulpito({ familia: 2, saude: 1 }), 'Hoje temos 2 pedidos por família e 1 pedido por saúde.');
  const cont = c.contarPorTema([{ tema: 'saude' }, { tema: 'saude' }, { tema: 'xx' }]);
  assert.equal(cont.saude, 2);
});

test('conflitos de escala', () => {
  const esc = [
    { culto: 'Dom 10h', funcao: 'Porta', pessoa: 'Ana' },
    { culto: 'Dom 10h', funcao: 'Estacionamento', pessoa: 'Ana' },
    { culto: 'Qua 20h', funcao: 'Porta', pessoa: 'Rafa' },
    { culto: 'Qua 20h', funcao: 'Estacionamento', pessoa: '' },
  ];
  const r = c.encontrarConflitos(esc, { Rafa: ['Qua 20h'] });
  assert.equal(r.length, 2);
  assert.ok(r.some((x) => x.tipo === 'duplicado' && x.pessoa === 'Ana'));
  assert.ok(r.some((x) => x.tipo === 'indisponivel' && x.pessoa === 'Rafa'));
});

test('arquivo de agenda (.ics)', () => {
  const ics = c.gerarICS({ id: 'x', titulo: 'Culto, especial', data: '2026-12-20', hora: '19:00', local: 'Templo', resumo: 'a;b' });
  assert.match(ics, /DTSTART:20261220T190000/);
  assert.match(ics, /DTEND:20261220T210000/);
  assert.match(ics, /SUMMARY:Culto\\, especial/);
  assert.match(ics, /DESCRIPTION:a\\;b/);
});

test('financeiro e privacidade', () => {
  const r = c.resumoFinanceiro([{ tipo: 'entrada', valor: 100, categoria: 'Dízimos' }, { tipo: 'saida', valor: 30, categoria: 'Luz' }]);
  assert.equal(r.saldo, 70);
  assert.equal(r.porCategoria.Luz, -30);
  assert.equal(c.nomeReservado('Ana Maria Souza'), 'A. M. S.');
});

test('assembleia', () => {
  const r = c.resultadoVotacao(['sim', 'sim', 'nao', 'abstencao', 'outro']);
  assert.equal(r.total, 4);
  assert.equal(r.aprovado, true);
  assert.equal(c.resultadoVotacao(['sim', 'nao']).aprovado, false);
  assert.equal(c.temQuorum(30, 100, 30), true);
  assert.equal(c.temQuorum(29, 100, 30), false);
});

test('Kids: código e QR são sempre iguais para o mesmo texto', () => {
  assert.equal(c.codigoSeguranca('abc'), c.codigoSeguranca('abc'));
  assert.match(c.codigoSeguranca('abc'), /^\d{4}$/);
  const m = c.qrMatriz('x', 25);
  assert.equal(m.length, 25);
  assert.equal(m[0][0], true);
  assert.equal(m[1][1], false);
});

test('mapa de funcionalidades: filtros e contagem', () => {
  const linhas = [
    { id: 'a', area: 'Ofertar', func: 'Pix', ek: 0, cg: 0, ar: 1, v1: 'Essencial', porque: '' },
    { id: 'b', area: 'Kids', func: 'Check-in', ek: 1, cg: 1, ar: 0, v1: 'Depois', porque: '' },
    { id: 'c', area: 'Acesso', func: 'Letra maior', ek: 0, cg: 0, ar: 0, v1: 'Essencial', porque: '' },
  ];
  assert.equal(c.filtrarMapa(linhas, { proposta: 'Essencial' }).length, 2);
  assert.equal(c.filtrarMapa(linhas, { origem: 'nenhum' }).length, 1);
  assert.equal(c.filtrarMapa(linhas, { busca: 'CHECK' }).length, 1);
  assert.equal(c.filtrarMapa(linhas, { proposta: 'Depois' }, { a: 'Depois' }).length, 2);
  assert.deepEqual(c.contarPropostas(linhas, { c: 'Talvez não' }), { Essencial: 1, Depois: 1, 'Talvez não': 1 });
});

test('telefone e rotas', () => {
  assert.equal(c.telefoneValido('(11) 98765-4321'), true);
  assert.equal(c.telefoneValido('123'), false);
  assert.equal(c.formatarTelefone('5511987654321'), '(11) 98765-4321');
  assert.deepEqual(c.lerRota('#/gestao/membros/m3'), { partes: ['gestao', 'membros', 'm3'], base: 'gestao' });
  assert.equal(c.lerRota('').base, 'inicio');
});
