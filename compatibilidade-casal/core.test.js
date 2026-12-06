// Testes da lógica: node core.test.js
const assert = require('assert');
const C = require('./core.js');
const count = {};
C.Q.forEach((q) => { count[q.s] = (count[q.s] || 0) + 1; });
console.log('Perguntas por seção:', count, 'total', C.N);
assert.deepStrictEqual(count, { big5: 20, apego: 12, comun: 14, amor: 10, valores: 14, fe: 14 });
C.Q.forEach((q) => {
  if (q.s === 'valores') assert.ok(C.VALUES[q.k], q.k);
  if (q.s === 'fe') assert.ok(C.FAITH[q.k], q.k);
});
const rnd = () => C.Q.map((q) => (q.type === 'choice' ? 1 + Math.floor(Math.random() * 2) : 1 + Math.floor(Math.random() * 5)));
for (let i = 0; i < 300; i++) {
  const a = rnd(); const b = rnd();
  const p = C.encode({ a: 'Ana Júlia', b: 'João 💙', ra: a, rb: b });
  assert.ok(/^[A-Za-z0-9_-]+$/.test(p));
  const d = C.decode(p);
  assert.deepStrictEqual(d.ra, a); assert.deepStrictEqual(d.rb, b);
  assert.strictEqual(d.a, 'Ana Júlia');
  const r = C.computeResult(a, b);
  assert.ok(r.overall >= 0 && r.overall <= 100);
  assert.ok(r.attach.text, r.attach.pair);
  assert.ok(r.strengths.length >= 1 && r.talks.length <= 5);
  r.big5.forEach((t) => assert.ok(C.TRAITS[t.k][t.band]));
}
// ---------- porcentagem ----------
assert.strictEqual(C.PARTS.reduce((acc, p) => acc + p.weight, 0), 100, 'pesos somam 100');
const W = { comun: 20, valores: 20, fe: 20, apego: 15, big5: 15, amor: 10 };
C.PARTS.forEach((p) => assert.strictEqual(p.weight, W[p.id], p.id));
let reachedCount = 0;
let actionsTotal = 0;
// casais variados: 1/3 totalmente aleatórios, 1/3 parecidos e 1/3 muito parecidos e com bons hábitos
const healthy = () => C.Q.map((q) => {
  if (q.type === 'choice') return 1 + Math.floor(Math.random() * 2);
  const good = q.s === 'comun' ? (q.r ? 1 : 5) : q.s === 'apego' ? (q.r ? 5 : 1) : 4;
  return Math.random() < 0.8 ? good : 1 + Math.floor(Math.random() * 5);
});
const near = (base, p) => base.map((v, i) => (Math.random() < p ? (C.Q[i].type === 'choice' ? 3 - v : Math.max(1, Math.min(5, v + (Math.random() < 0.5 ? -1 : 1)))) : v));
const couple = (i) => {
  if (i % 3 === 0) return [rnd(), rnd()];
  const a = i % 3 === 1 ? rnd() : healthy();
  return [a, near(a, i % 3 === 1 ? 0.4 : 0.1)];
};
for (let i = 0; i < 300; i++) {
  const [ca, cb] = couple(i);
  const r = C.computeResult(ca, cb);
  // a porcentagem geral é a média ponderada das seis partes
  const manual = r.parts.reduce((acc, p) => acc + (p.weight * p.score) / 100, 0);
  assert.strictEqual(r.overall, Math.round(manual));
  r.parts.forEach((p) => assert.ok(Number.isInteger(p.score) && p.score >= 0 && p.score <= 100, p.id + ' ' + p.score));
  // ---------- plano ----------
  const plan = C.buildPlan(r, { a: 'Ana', b: 'João' });
  assert.ok(plan.actions.length >= 1);
  plan.actions.forEach((a) => {
    assert.ok(a.title && a.why && a.freq, a.part);
    assert.strictEqual(a.steps.length, 4, a.part);
    a.steps.forEach((t) => assert.ok(typeof t === 'string' && t.length > 20 && t.indexOf('undefined') < 0, a.part + ': ' + t));
    assert.ok(a.why.indexOf('undefined') < 0);
  });
  if (r.overall >= 90) {
    assert.ok(plan.reached && plan.missing === 0);
    reachedCount += 1;
    continue;
  }
  assert.ok(!plan.reached);
  assert.strictEqual(plan.missing, 90 - r.overall);
  // ordenadas do maior ganho para o menor
  for (let j = 1; j < plan.actions.length; j++) assert.ok(plan.actions[j - 1].gain >= plan.actions[j].gain);
  const sum = plan.actions.reduce((acc, a) => acc + a.gain, 0);
  assert.ok(r.overall + sum >= 90, 'soma das ações: ' + r.overall + ' + ' + sum);
  assert.ok(plan.projected >= 90);
  // conferência independente: subindo cada parte pelo ganho da ação, a média ponderada chega a 90%
  const after = r.parts.reduce((acc, p) => {
    const a = plan.actions.find((x) => x.part === p.id);
    const score = a ? Math.min(100, p.score + (a.gain * 100) / p.weight) : p.score;
    assert.ok(!a || a.gain >= 1);
    return acc + (p.weight * score) / 100;
  }, 0);
  assert.ok(Math.round(after + 1e-9) >= 90, 'depois do plano: ' + after);
  // personalidade muda pouco: nunca é a ação de maior ganho se houver espaço em comunicação, valores ou fé
  const b5 = plan.actions.find((a) => a.part === 'big5');
  const top3 = plan.actions.filter((a) => ['comun', 'valores', 'fe'].includes(a.part));
  if (b5 && top3.length) assert.ok(b5.gain <= Math.max(...top3.map((a) => a.gain)));
  assert.ok(C.shareText(r).indexOf(r.overall + '%') >= 0);
  actionsTotal += plan.actions.length;
}
console.log('300 casais: plano chega a 90% em todos;', reachedCount, 'já passavam de 90%; média de', (actionsTotal / Math.max(1, 300 - reachedCount)).toFixed(1), 'ações por plano');
// casal muito parecido: deve passar de 90% e mostrar o plano de manutenção
const twin = C.Q.map((q) => (q.type === 'choice' ? 1 : (q.s === 'comun' ? (q.r ? 1 : 5) : (q.s === 'apego' ? (q.r ? 5 : 1) : 4))));
const rt = C.computeResult(twin, twin);
const pt = C.buildPlan(rt, { a: 'Ana', b: 'João' });
console.log('Casal muito parecido:', rt.overall + '%', pt.reached ? '(plano de manutenção)' : '');
assert.ok(rt.overall >= 90 && pt.reached && pt.actions.length === 3);
assert.ok(/já passamos de 90%/i.test(C.shareText(rt)));

// iguais = sintonia máxima nas partes de distância
const same = rnd();
const rs = C.computeResult(same, same);
assert.strictEqual(rs.valuesScore, 100); assert.strictEqual(rs.faithScore, 100);
// links inválidos
assert.strictEqual(C.decode('lixo'), null);
assert.strictEqual(C.decode(C.encode({ a: 'A', b: 'B', ra: same }).slice(0, 20)), null);
assert.strictEqual(C.cleanName('<script>x'), 'scriptx');
console.log('Tamanho do link de convite:', C.encode({ a: 'Naya', b: 'Pedro', ra: same }).length, 'caracteres; resultado:', C.encode({ a: 'Naya', b: 'Pedro', ra: same, rb: same }).length);
console.log('OK');
