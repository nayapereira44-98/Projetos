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
