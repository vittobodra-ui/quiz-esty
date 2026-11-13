// Test della logica pura (punteggio, mescolamento, tempo) estratta dalla pagina generata.
const fs = require('fs');
const path = require('path');
const assert = require('assert');

const file = process.argv[2] || path.join(__dirname, '..', 'build', 'demo.html');
const html = fs.readFileSync(file, 'utf8');
const m = html.match(/<script id="logica">([\s\S]*?)<\/script>/);
assert(m, 'blocco logica non trovato');
global.window = {};
eval(m[1]);
const L = global.window.Logic;

// Punteggio comune: 30 domande, 21 giuste -> 21/30 idoneo
let p = L.punteggio(Array(21).fill('c').concat(Array(9).fill('w')), 'comune');
assert.strictEqual(p.su30, 21); assert.strictEqual(p.idoneo, true); assert.strictEqual(p.giuste, 21);
// 20 giuste su 30 -> 20/30 non idoneo
p = L.punteggio(Array(20).fill('c').concat(Array(10).fill('o')), 'comune');
assert.strictEqual(p.su30, 20); assert.strictEqual(p.idoneo, false); assert.strictEqual(p.omesse, 10);
// RIPAM: 40 domande, 32 giuste, 6 errate, 2 omesse -> 24 - 1.5 = 22.5
p = L.punteggio(Array(32).fill('c').concat(Array(6).fill('w'), Array(2).fill('o')), 'ripam');
assert.strictEqual(p.grezzo, 22.5); assert.strictEqual(p.massimo, 30); assert.strictEqual(p.su30, 22.5); assert.strictEqual(p.idoneo, true);
// RIPAM negativo -> 0
p = L.punteggio(['w', 'w', 'w', 'o'], 'ripam');
assert.strictEqual(p.su30, 0); assert.strictEqual(p.grezzo, -0.75);
// RIPAM 20 domande tutte giuste -> 30
p = L.punteggio(Array(20).fill('c'), 'ripam');
assert.strictEqual(p.su30, 30);
// vuoto
p = L.punteggio([], 'comune');
assert.strictEqual(p.su30, 0);

// shuffle: permutazione, deterministico con seed
const r1 = L.rng(42), r2 = L.rng(42);
const a = [...Array(50).keys()];
const s1 = L.shuffle(a, r1), s2 = L.shuffle(a, r2);
assert.deepStrictEqual(s1, s2);
assert.deepStrictEqual([...s1].sort((x, y) => x - y), a);
assert.notDeepStrictEqual(s1, a);
// distribuzione grossolana della prima posizione su 3 opzioni
const rr = L.rng(7); const cnt = [0, 0, 0];
for (let i = 0; i < 30000; i++) cnt[L.shuffle([0, 1, 2], rr).indexOf(0)]++;
cnt.forEach(c => assert(c > 9000 && c < 11000, 'distribuzione sbilanciata ' + cnt));
// sample
assert.strictEqual(L.sample(a, 10, L.rng(1)).length, 10);
assert.strictEqual(L.sample(a, 100, L.rng(1)).length, 50);

// tempo
assert.strictEqual(L.mmss(0), '00:00');
assert.strictEqual(L.mmss(61), '01:01');
assert.strictEqual(L.mmss(3600), '60:00');
assert.strictEqual(L.mmss(-5), '00:00');
// normalizza
assert.strictEqual(L.normalizza('Città ÈPOCA'), 'citta epoca');
assert.strictEqual(L.virgola(22.5), '22,5');
console.log('logica OK');
