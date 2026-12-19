/* Confere os ajustes de texto pedidos para a v3. Rodar na pasta igreja-arena-v3: node --test testes/ */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');

test('entrada: sem o separador e com "Quero contribuir"', () => {
  assert.ok(!html.includes('ou entre sem conta'));
  assert.ok(html.includes('Quero contribuir</a>'));
  assert.ok(!html.includes('Só quero contribuir') && !js.includes('Só quero contribuir'));
});

test('cadastro: frase nova, visitante antes de membro e "Já tenho conta?"', () => {
  assert.ok(html.includes('Bem-vindo ao Canal oficial da Igreja de Cristo Arena.'));
  const vis = html.indexOf('value="visitante"');
  const mem = html.indexOf('value="membro"');
  assert.ok(vis > 0 && mem > vis);
  assert.ok(html.includes('<b>Já sou membro</b>'));
  assert.ok(!html.includes('Sou membro</b>'));
  assert.ok(html.includes('Já tenho conta? <a'));
});

test('login: guarda o histórico', () => {
  assert.ok(html.includes('Entre sempre com a mesma conta para guardar seu histórico.'));
});

test('início: vídeo de fundo com capa, mudo, em loop e sem notas de wireframe', () => {
  assert.match(html, /<video[^>]*autoplay[^>]*muted[^>]*loop[^>]*playsinline[^>]*poster="marca\/video-inicio-capa.jpg"/);
  assert.ok(html.includes('src="marca/video-inicio.mp4"'));
  assert.ok(!html.includes('btn-notas') && !html.includes('class="nota'));
  assert.ok(!html.includes('faixa-wireframe'));
});

test('todo arquivo da marca usado existe', () => {
  const usados = new Set([...(html + js + fs.readFileSync(path.join(__dirname, '..', 'style.css'), 'utf8')).matchAll(/marca\/([\w-]+\.(?:webp|jpg|mp4))/g)].map((m) => m[1]));
  // nomes montados no app.js (selos e estandartes dos ministérios)
  [...js.matchAll(/\['([\w-]+)', \d+, \d+\]/g)].forEach((m) => usados.add(`${m[1]}.webp`));
  if (js.includes("marca/estandarte-${")) ['estandarte-preto.webp', 'estandarte-vermelho.webp'].forEach((f) => usados.add(f));
  usados.forEach((f) => assert.ok(fs.existsSync(path.join(__dirname, '..', 'marca', f)), f));
  const naPasta = fs.readdirSync(path.join(__dirname, '..', 'marca'));
  naPasta.forEach((f) => assert.ok(usados.has(f), `sobrando na pasta: ${f}`));
});
