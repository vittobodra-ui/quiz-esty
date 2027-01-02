// MONDO: vie, fiume e monumenti ricalcati da OpenStreetMap in scala 1:1 (1 unità = 1 metro).
// x = est, z = sud. Le coordinate della mappa sono in "punti mappa": P() le converte in metri.
THREE.ColorManagement.enabled = false;
const K = .967, P = (a, b) => [(a - 690) * K, (b - 440) * K];
const pts = s => s.trim().split(' ').map(t => P(...t.split(',').map(Number)));

// nome | larghezza m | tipo (c=corso alberato, p=portici, n=normale) | tracciato
const VIE = `Via Po|18|p|200,10 300,90 440,205 500,257
Piazza Vittorio Veneto|15|x|500,257 690,436 757,494
Ponte Vittorio Emanuele I|25|x|757,494 887,608
Via Montebello|10|n|301,92 385,8 440,-52
Via Principe Amedeo|11|n|60,95 300,218 400,268 462,300
Via Maria Vittoria|11|n|60,205 305,325 400,375 520,460 640,565
Via Giovanni Plana|11|n|535,340 470,410 400,490 345,565 285,700
Via della Rocca|11|n|600,398 530,460 440,560 385,660 345,740
Via Bonafous|14|n|690,436 650,485 607,535 590,580 540,655 500,725 430,863
Via Giovanni Giolitti|11|n|150,440 285,500 400,560 480,600 562,640
Via Cavour|11|n|0,570 240,660 340,710 450,765 482,775
Via dei Mille|11|n|0,655 200,750 330,815 440,863
Via San Massimo|11|n|20,740 60,650 105,560 160,430 230,280 300,90
Via Fratelli Calandra|10|n|150,840 200,750 240,660 285,500
Via delle Rosine|10|n|305,325 345,240 400,172
Lungo Po Armando Diaz|15|c|757,494 700,553 640,625 590,690 510,750 482,775 430,863
Lungo Po Cadorna|14|c|757,494 822,421 900,326 945,280
Lungo Po Machiavelli|10|c|945,280 1010,225 1110,170 1230,110 1396,35
Corso San Maurizio|28|c|900,326 860,232 810,150 740,45 690,-40
Via Giulia di Barolo|10|n|590,300 660,190 760,60 810,-20
Via Vanchiglia|11|n|645,350 720,252 790,170 870,80 940,0
Via Eusebio Bava|12|n|690,436 760,362 830,285 900,190 1000,95 1090,0
Via Matteo Pescatore|10|n|640,215 700,270 770,330 838,403
Via Giuseppe Verdi|11|n|400,8 500,55 600,100 720,160 790,205 860,232
Via Napione|11|n|945,280 1030,190 1130,80 1200,0
Via Santa Giulia|11|n|1090,0 1150,60 1230,110
Corso Casale|18|c|887,608 950,550 1010,507 1100,462 1200,415 1396,330
Corso Moncalieri|18|c|887,608 878,660 840,720 790,800 750,863
Via Villa della Regina|14|c|1030,680 1100,750 1200,830 1240,863
Via Monferrato|10|n|950,612 1080,530 1175,430
Via Umberto Cosmo|10|n|1050,697 1160,560 1262,440 1300,372
Via Santorre di Santarosa|10|n|1015,572 1100,640 1250,775 1330,850
Via Martiri della Libertà|10|n|1115,763 1220,625 1330,490
Via Felice Romani|10|n|1175,430 1240,530 1396,690
Via Lanfranchi|10|n|1000,722 1060,805 1110,863
Via Vitozzi|10|n|1000,722 940,805 900,863
Via Moncalvo|10|n|1210,740 1290,680 1390,580`
  .split('\n').map(r => { const [nome, w, tipo, l] = r.split('|'); return { nome, w: +w, tipo, p: pts(l) }; });

const RIVA_O = pts('330,1100 480,875 585,745 650,660 715,580 768,515 850,430 950,305 1085,225 1240,150 1396,80 1800,-100');
const RIVA_E = pts('440,1100 590,870 660,800 780,690 852,622 874,594 937,535 990,490 1012,450 1062,330 1130,262 1240,230 1396,165 1800,0');
const FIUME = [...RIVA_O, ...RIVA_E.slice().reverse()];
const PARCHI = ['1240,242 1396,178 1396,314 1200,398 1022,488 1068,350 1138,272', '802,806 852,744 886,790 888,863 768,863',
  '345,560 405,583 380,633 322,606', '120,535 220,538 232,632 180,672 115,630', '1085,110 1130,95 1160,130 1105,180 1078,165',
  '660,812 770,715 852,640 858,668 780,775 740,850 640,863'].map(pts);
const ASSE = [P(500, 257), P(757, 494)];
const PM = (() => { const [a, b] = ASSE, L = Math.hypot(b[0] - a[0], b[1] - a[1]); return { a, b, L, u: [(b[0] - a[0]) / L, (b[1] - a[1]) / L] }; })();
const piazzaPt = (s, o) => [PM.a[0] + PM.u[0] * s - PM.u[1] * o, PM.a[1] + PM.u[1] * s + PM.u[0] * o];
const PIAZZA = [piazzaPt(-6, -22), piazzaPt(22, -54), piazzaPt(PM.L, -54), piazzaPt(PM.L, 54), piazzaPt(22, 54), piazzaPt(-6, 22)];
const GRANMADRE = P(962, 679), MOLE = P(470, -85), PIAZZA_GM = pts('890,600 948,598 1046,690 1000,738 945,735 885,680');
const LIM = { x0: P(0, 0)[0] + 20, x1: P(1396, 0)[0] - 10, z0: P(0, -150)[1], z1: P(0, 863)[1] - 6 };

const dentro = (x, z, q) => { let r = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const [a, b] = q[i], [c, d] = q[j]; if ((b > z) !== (d > z) && x < (c - a) * (z - b) / (d - b) + a) r = !r; } return r; };
const dSeg = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); };
const dVia = (x, z, v) => { let m = 1e9; for (let i = 1; i < v.p.length; i++) m = Math.min(m, dSeg(x, z, v.p[i - 1], v.p[i])); return m; };
const PONTE = VIE[2], VIALI = [], STRATI = [];
const sulPonte = (x, z) => dVia(x, z, PONTE) < 12;
let inAcqua2 = null;
const inAcquaC = (x, z) => dentro(x, z, FIUME) && !sulPonte(x, z) && !(MOLO.on && sulMolo(x, z));
function inAcqua(x, z) { return x > 680 && inAcqua2 ? inAcqua2(x, z) : inAcquaC(x, z); }
const viaVicina = (x, z) => { if (dentro(x, z, CAST.reale)) return 'Piazzetta Reale'; if (dentro(x, z, CAST.piazza)) return 'Piazza Castello'; if (inSanCarlo(x, z)) return 'Piazza San Carlo'; { const q = x < -900 && (luogoPN(x, z) || luogoPS(x, z)); if (q) return q; } if (MOLO.on && moloQ(x, z) < -1) return 'Murazzi del Po'; if (dentro(x, z, PIAZZA)) return VIE[1].nome; if (dentro(x, z, PIAZZA_GM)) return 'Piazza Gran Madre di Dio'; let m = 40, n = ''; for (const v of VIE) { const d = dVia(x, z, v) - v.w / 2; if (d < m) { m = d; n = v.nome; } } return n || 'Torino'; };

const SEME = 1687215573; let _s = 7; const rnd = () => (_s = (_s * 16807) % 2147483647) / 2147483647;
const pick = a => a[rnd() * a.length | 0];

// ---- collisioni: scatole orientate in una griglia
const BOX = [], GR = new Map(), CEL = 20, gk = (i, j) => i * 4096 + j;
function addBox(x, z, hw, hd, t) { // t = asse lungo hw
  const b = { x, z, hw, hd, tx: t[0], tz: t[1], id: BOX.length }; BOX.push(b); const r = Math.hypot(hw, hd);
  for (let i = Math.floor((x - r) / CEL); i <= Math.floor((x + r) / CEL); i++) for (let j = Math.floor((z - r) / CEL); j <= Math.floor((z + r) / CEL); j++) { const k = gk(i, j); GR.has(k) ? GR.get(k).push(b) : GR.set(k, [b]); }
  return b;
}
// pianta tonda: n rettangoli ruotati
const tondo = (x, z, r, t, n = 4) => { const a0 = Math.atan2(t[1], t[0]), p = Math.PI / n / 2; for (let i = 0; i < n; i++) { const a = a0 + i * Math.PI / n; addBox(x, z, r * Math.cos(p), r * Math.sin(p) * 1.02, [Math.cos(a), Math.sin(a)]); } };
let ALTRI_URTI = null; // tronchi dei boschi in collina, caricati a tessere
// spinge fuori un cerchio; ritorna la normale o null
function urta(o, r) {
  let hit = null;
  for (let i = Math.floor((o.x - r) / CEL); i <= Math.floor((o.x + r) / CEL); i++) for (let j = Math.floor((o.z - r) / CEL); j <= Math.floor((o.z + r) / CEL); j++) {
    const l = GR.get(gk(i, j)); if (!l) continue;
    for (const b of l) {
      const dx = o.x - b.x, dz = o.z - b.z, a = dx * b.tx + dz * b.tz, c = -dx * b.tz + dz * b.tx;
      const qa = Math.max(-b.hw, Math.min(b.hw, a)), qc = Math.max(-b.hd, Math.min(b.hd, c));
      let ea = a - qa, ec = c - qc, d = Math.hypot(ea, ec); if (d >= r) continue;
      let push;
      if (d > 1e-6) { ea /= d; ec /= d; push = r - d; }
      else { const pa = b.hw - Math.abs(a), pc = b.hd - Math.abs(c); if (pa < pc) { ea = Math.sign(a) || 1; ec = 0; push = pa + r; } else { ea = 0; ec = Math.sign(c) || 1; push = pc + r; } }
      const nx = ea * b.tx - ec * b.tz, nz = ea * b.tz + ec * b.tx; o.x += nx * push; o.z += nz * push; hit = [nx, nz];
    }
  }
  return ALTRI_URTI && ALTRI_URTI(o, r) || hit;
}
const pieno = (x, z) => { const l = GR.get(gk(Math.floor(x / CEL), Math.floor(z / CEL))); if (l) for (const b of l) { if (b.basso) continue; const dx = x - b.x, dz = z - b.z; if (Math.abs(dx * b.tx + dz * b.tz) < b.hw && Math.abs(-dx * b.tz + dz * b.tx) < b.hd) return true; } return false; };

// ---- luce "cotta" nei colori: niente luci dinamiche sulla città
const SOLE = new THREE.Vector3(-.62, .56, .55).normalize();
const luce = (c, nx, ny, nz) => { const d = Math.max(0, nx * SOLE.x + ny * SOLE.y + nz * SOLE.z); return [c[0] * (.6 + .52 * d), c[1] * (.6 + .45 * d), c[2] * (.7 + .28 * d)]; };
const hex = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];

class Buf {
  constructor() { this.p = []; this.u = []; this.c = []; }
  tri(a, b, c, ua, ub, uc, k) { const o = Buf.oy; this.p.push(a[0], a[1] + o, a[2], b[0], b[1] + o, b[2], c[0], c[1] + o, c[2]); this.u.push(...ua, ...ub, ...uc); this.c.push(...k, ...k, ...k); }
  quad(a, b, c, d, u0, v0, u1, v1, k, k2) { k2 = k2 || k; const o = Buf.oy; this.p.push(a[0], a[1] + o, a[2], b[0], b[1] + o, b[2], c[0], c[1] + o, c[2], a[0], a[1] + o, a[2], c[0], c[1] + o, c[2], d[0], d[1] + o, d[2]); this.u.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1); this.c.push(...k, ...k, ...k2, ...k, ...k2, ...k2); }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); return g; }
}
Buf.oy = 0; // quota di base per i palazzi in collina
// porfido a ventaglio e pietra dei Murazzi, ridisegnati sulle foto della piazza (colori misurati, semi propri)
const _hq = (a, b = 0, c = 0, d = 0) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7 + d * 19.19) * 43758.5453; return s - Math.floor(s); };
function porfidoVero(g) { g.fillStyle = '#3a2f2b'; g.fillRect(0, 0, 1024, 1024); const R = 128, col = [[128, 111, 103], [141, 124, 114], [113, 97, 90], [151, 134, 124], [120, 103, 96], [138, 115, 102], [158, 143, 132], [106, 91, 86], [146, 116, 103]]; for (let r = -1; r < 18; r++) for (let c = -1; c < 6; c++) { const cx = c * R * 2 + (r % 2 ? R : 0), cy = r * R / 2 + R, C = (c + 4 + (r < 0 ? -0 : 0)) % 4, Q = (r + 16) % 16; g.save(); g.beginPath(); g.moveTo(cx - R, cy); g.arc(cx, cy, R, Math.PI, 0); g.lineTo(cx, cy + R); g.closePath(); g.fillStyle = '#3a2f2b'; g.fill(); g.restore(); for (let k = 11; k > 0; k--) { const rr = k * R / 11, n = Math.max(3, Math.round(rr * Math.PI / 12.6)); for (let i = 0; i < n; i++) { const h = j => _hq(C, Q, k, i + j * 40), a = Math.PI + (i + .5) / n * Math.PI, q = col[h(1) * col.length | 0], m = .84 + h(2) * .3, w = 4.7 + h(3) * .7, e = 4.5 + h(4) * .6; g.save(); g.translate(cx + Math.cos(a) * rr + (h(5) - .5) * 1.4, cy + Math.sin(a) * rr + (h(6) - .5) * 1.4); g.rotate(a + Math.PI / 2 + (h(7) - .5) * .16); const f = (z, dx, dy) => { g.beginPath(); g.moveTo(-w + 1.4 + dx, -e + dy); g.lineTo(w - 1.2 + dx, -e + h(8) + dy); g.quadraticCurveTo(w + dx, -e + dy, w + dx, -e + 1.6 + dy); g.lineTo(w - h(9) + dx, e - 1.4 + dy); g.quadraticCurveTo(w + dx, e + dy, w - 1.6 + dx, e + dy); g.lineTo(-w + 1.2 + dx, e - h(10) + dy); g.quadraticCurveTo(-w + dx, e + dy, -w + dx, e - 1.5 + dy); g.lineTo(-w + h(11) * .8 + dx, -e + 1.5 + dy); g.closePath(); g.fillStyle = `rgb(${q.map(v => v * m * z | 0)})`; g.fill(); }; f(.62, .5, .9); f(1, 0, 0); g.fillStyle = 'rgba(255,240,225,.13)'; g.fillRect(-w + 1.4, -e + .5, w * 2 - 3, 1.7); g.fillStyle = 'rgba(20,10,8,.12)'; g.fillRect(-w + 1, e - 2, w * 2 - 2, 1.6); g.restore(); } } } }
function muroVero(g) { for (let r = 0, y = 0; y < 128; r++) { const h = 6 + _hq(r, 3) * 4; for (let x = -_hq(r, 5) * 14, i = 0; x < 256; i++) { const w = 9 + _hq(r, i, 7) * 15, xm = ((x + w / 2) % 256 + 256) % 256, ym = y + h / 2, buio = [20, 148].some(a => { const dx = Math.abs(xm - a - 44); return dx < 44 + w * .3 && (ym > 66 || Math.hypot(xm - a - 44, ym - 66) < 47); }), k = _hq(r, i, 1); if (!buio) { const v = 132 + k * 50 - y * .22; g.fillStyle = `rgb(${v | 0},${v * .975 | 0},${v * (.90 + _hq(i, r) * .06) | 0})`; g.fillRect(x + .35, y + .35, w - .7, h - .7); g.fillStyle = 'rgba(255,255,245,.16)'; g.fillRect(x + .35, y + .35, w - .7, .6); g.fillStyle = 'rgba(20,18,14,.35)'; g.fillRect(x, y + h - .5, w, .6); g.fillRect(x + w - .4, y, .5, h); } x += w; } y += h; } for (let i = 0; i < 30; i++) { const x = _hq(i, 9) * 256, l = 20 + _hq(i, 8) * 70, s = g.createLinearGradient(0, 0, 0, l); s.addColorStop(0, 'rgba(40,40,34,.26)'); s.addColorStop(1, 'rgba(40,40,34,0)'); g.fillStyle = s; g.fillRect(x, 0, 2 + _hq(i, 4) * 6, l); } const s = g.createLinearGradient(0, 100, 0, 128); s.addColorStop(0, 'rgba(40,58,36,0)'); s.addColorStop(1, 'rgba(38,52,32,.55)'); g.fillStyle = s; g.fillRect(0, 100, 256, 28); }
// asfalto: inerti, macchie morbide e poche crepe sigillate (seme proprio, non tocca la città)
function asfaltoVero(g, w, h) { let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, m = [4, 9, 23].map(f => ({ f, v: Array.from({ length: f * f }, r) })), q = (o, x, y) => { const a = x / w * o.f, b = y / h * o.f, i = a | 0, j = b | 0, l = t => t * t * (3 - 2 * t), u = l(a - i), v = l(b - j), c = (i, j) => o.v[(j % o.f) * o.f + i % o.f]; return (c(i, j) * (1 - u) + c(i + 1, j) * u) * (1 - v) + (c(i, j + 1) * (1 - u) + c(i + 1, j + 1) * u) * v; }, d = g.createImageData(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = (q(m[0], x, y) - .5) * 20 + (q(m[1], x, y) - .5) * 15 + (q(m[2], x, y) - .5) * 12, e = r(), k = 228 + n + (r() - .5) * 26 + (e > .965 ? 22 : e < .05 ? -34 : 0), i = (y * w + x) * 4; d.data[i] = k * 1.005; d.data[i + 1] = k; d.data[i + 2] = k * .985; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); g.lineCap = g.lineJoin = 'round'; for (let i = 0; i < 3; i++) { let x = r() * w, y = r() * h, a = r() * 6; const p = [[x, y]]; for (let k = 0; k < 14; k++) { a += (r() - .5) * .9; x += Math.cos(a) * 11; y += Math.sin(a) * 11; p.push([x, y]); } for (const [l, c] of [[4.5, 'rgba(40,40,44,.10)'], [1.3, 'rgba(25,25,28,.30)']]) { g.lineWidth = l; g.strokeStyle = c; g.beginPath(); p.forEach((e, k) => k ? g.lineTo(...e) : g.moveTo(...e)); g.stroke(); } } }
function tex(w, h, f, rep = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; }
function grana(g, w, h, n, a) { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '0,0,0' : '255,255,255'},${rnd() * a})`; g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2); } }

const T = {
  asfalto: tex(512, 512, (g, w, h) => { g.fillStyle = '#e9e9ea'; g.fillRect(0, 0, w, h); grana(g, w, h, 9000, .16); for (let i = 0; i < 7; i++) { const x = rnd() * 400, y = rnd() * 400, a = 40 + rnd() * 90, b = 30 + rnd() * 120, k = rnd() < .5; g.fillStyle = k ? 'rgba(30,30,36,.13)' : 'rgba(255,255,255,.13)'; g.fillRect(x, y, a, b); g.strokeStyle = 'rgba(20,20,24,.35)'; g.lineWidth = 2; g.strokeRect(x, y, a, b); } g.strokeStyle = 'rgba(20,20,24,.32)'; g.lineWidth = 1.4; for (let i = 0; i < 9; i++) { let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 9; k++) { x += (rnd() - .5) * 46; y += rnd() * 30; g.lineTo(x, y); } g.stroke(); } asfaltoVero(g, w, h); }),
  // cubetti di porfido posati a ventaglio
  porfido: tex(1024, 1024, (g) => { g.fillStyle = '#5b4d45'; g.fillRect(0, 0, 1024, 1024); const R = 128, col = ['#94796a', '#8a7468', '#a08575', '#7f7069', '#9c7461', '#8d8178', '#a58d7c', '#866455']; for (let r = -1; r < 18; r++) for (let c = -1; c < 6; c++) { const cx = c * R * 2 + (r % 2 ? R : 0), cy = r * R / 2 + R; for (let k = 11; k > 0; k--) { const rr = k * R / 11, n = Math.max(3, Math.round(rr * Math.PI / 12)); for (let i = 0; i < n; i++) { const a = Math.PI + (i + .5) / n * Math.PI; g.save(); g.translate(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); g.rotate(a + Math.PI / 2); g.fillStyle = col[(Math.abs(Math.sin((c + 6) % 4 * 91 + (r + 16) % 16 * 37 + k * 13 + i * 7)) * 8) | 0]; g.fillRect(-5.2, -5, 10.4, 10); g.fillStyle = 'rgba(255,240,225,.1)'; g.fillRect(-5.2, -5, 10.4, 3); g.restore(); } } } porfidoVero(g); }),
  // lastroni di pietra di Luserna, come in via Po
  lastroni: tex(1024, 1024, (g) => { g.fillStyle = '#3f3b38'; g.fillRect(0, 0, 1024, 1024); for (let r = 0; r < 12; r++) { let x = -rnd() * 160; const x0 = x, y = r * 1024 / 12, h = 1024 / 12 - 4; while (x < 1024) { const w = 130 + rnd() * 130, l = 134 + rnd() * 44 | 0; g.fillStyle = `rgb(${l},${l - 3},${l - 8})`; g.fillRect(x + 2, y + 2, w - 4, h); g.fillStyle = 'rgba(255,255,255,.1)'; g.fillRect(x + 2, y + 2, w - 4, 5); g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(x + 2, y + h - 5, w - 4, 6); x += w; } } grana(g, 1024, 1024, 9000, .12); g.globalCompositeOperation = 'color'; g.fillStyle = 'rgba(112,112,118,.7)'; g.fillRect(0, 0, 1024, 1024); g.globalCompositeOperation = 'source-over'; }),
  lastre: tex(256, 256, (g) => { g.fillStyle = '#a59d90'; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { const l = 214 + rnd() * 36 | 0; g.fillStyle = `rgb(${l},${l - 3},${l - 8})`; g.fillRect(x * 64 + (y % 2) * 32, y * 32, 63, 31); } grana(g, 256, 256, 1500, .08); }),
  erba: tex(128, 128, (g, w, h) => { g.fillStyle = '#eee'; g.fillRect(0, 0, w, h); grana(g, w, h, 3500, .22); }),
  archi: tex(1024, 512, (g) => { g.scale(4, 4); g.fillStyle = '#b9aa92'; g.fillRect(0, 0, 256, 128); for (let y = 0; y < 128; y += 12) { g.fillStyle = 'rgba(60,45,30,.25)'; g.fillRect(0, y, 256, 1.5); } g.fillStyle = '#2b221c'; for (const x of [20, 148]) { g.beginPath(); g.moveTo(x, 128); g.lineTo(x, 66); g.arc(x + 44, 66, 44, Math.PI, 0); g.lineTo(x + 88, 128); g.fill(); } muroVero(g); })
};

// materiali veri al posto delle piastrelle disegnate: il rilievo sta nell'alfa, lo legge cinema.js
const RILIEVO = { lastroni: .010, lastre: .007, porfido: .014, asfalto: .006 }; if (typeof MATERIALI != 'undefined') for (const k in MATERIALI) { const im = MATERIALI[k].map(s => { const i = new Image(); i.src = 'data:image/jpeg;base64,' + s; return i; }), t = T[k]; t.userData = { ril: RILIEVO[k] }; Promise.all(im.map(i => i.decode())).then(() => { const n = im[0].width, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d', { willReadFrequently: true }), leggi = i => { g.drawImage(i, 0, 0); return g.getImageData(0, 0, n, n).data; }, a = new Uint8Array(leggi(im[0])), h = leggi(im[1]); for (let i = 0; i < a.length; i += 4) a[i + 3] = h[i]; t.dispose(); t.isDataTexture = true; t.image = { data: a, width: n, height: n }; t.flipY = false; t.premultiplyAlpha = false; t.anisotropy = LEGGERO ? 4 : 8; t.needsUpdate = true; }).catch(() => { }); }

// fonde un gruppo di pezzi in un'unica mesh a colori di vertice (una draw call per monumento)
function fondi(g) {
  g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), P = [], C = [], TR = [], v = new THREE.Vector3(), m4 = new THREE.Matrix4(); g.traverse(o => { if (!o.isMesh) return; const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry, a = q.attributes.position, c = o.material.color; m4.multiplyMatrices(inv, o.matrixWorld); for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(m4); P.push(v.x, v.y, v.z); C.push(c.r, c.g, c.b); TR.push(o.material.userData.trama || 0); } });
  g.clear(); const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); b.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); b.setAttribute('trama', new THREE.Float32BufferAttribute(TR, 1)); b.computeVertexNormals(); if (!fondi.m) { const m = fondi.m = foschia(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })), p = m.onBeforeCompile; m.onBeforeCompile = s => { p(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float trama;varying float vTr;varying vec3 vPo,vNo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTr=trama;vPo=position;vNo=normal;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTr;varying vec3 vPo,vNo;').replace('#include <color_fragment>', `#include <color_fragment>
if(vTr>.5){vec3 an=abs(vNo);float u=an.x>an.z?vPo.z:vPo.x;vec2 di=vTr<1.5?vec2(.5,.16):vec2(1.7,.62);float ri=floor(vPo.y/di.y);vec2 q=vec2(u/di.x+mod(ri,2.)*.5,vPo.y/di.y),fw=fwidth(q),f=abs(fract(q)-.5);float vi=1.-smoothstep(.3,.9,max(fw.x,fw.y)),gi=max(smoothstep(.5-.05-fw.x,.5,f.x),smoothstep(.5-.1-fw.y,.5,f.y));float ca=fract(sin(dot(floor(q),vec2(12.98,78.2)))*43758.5);if(an.y<.7)diffuseColor.rgb*=1.+vi*((ca-.5)*(vTr<1.5?.3:.1)-gi*(vTr<1.5?-.16:.14));}`); }; m.customProgramCacheKey = () => 'monumenti'; } g.add(new THREE.Mesh(b, fondi.m)); return g;
}
function creaMondo(scene) { let castelloAPosto;
  _s = SEME;
  const M = (map, o = {}) => new THREE.MeshBasicMaterial({ map, vertexColors: true, ...o });
  // ---- terreno: strati dipinti in ordine, senza profondità (zero sfarfallio, costo minimo)
  let ordine = -100;
  const strato = (buf, map) => { const m = new THREE.Mesh(buf.geo(), M(map, { depthWrite: false, depthTest: false, side: THREE.DoubleSide })); m.renderOrder = ordine++; m.frustumCulled = false; scene.add(m); STRATI.push(m); return m; };
  const poli = (buf, q, col, t) => { const f = THREE.ShapeUtils.triangulateShape(q.map(p => new THREE.Vector2(...p)), []); for (const [a, b, c] of f) buf.tri([q[a][0], 0, q[a][1]], [q[b][0], 0, q[b][1]], [q[c][0], 0, q[c][1]], [q[a][0] / t, q[a][1] / t], [q[b][0] / t, q[b][1] / t], [q[c][0] / t, q[c][1] / t], col); };
  const nastro = (buf, p, w, col, t) => {
    for (let i = 1; i < p.length; i++) { const [a, b] = [p[i - 1], p[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L * w / 2, nz = (b[0] - a[0]) / L * w / 2; poli(buf, [[a[0] + nx, a[1] + nz], [b[0] + nx, b[1] + nz], [b[0] - nx, b[1] - nz], [a[0] - nx, a[1] - nz]], col, t); }
    for (const c of p) poli(buf, Array.from({ length: 12 }, (_, i) => [c[0] + Math.cos(i * Math.PI / 6) * w / 2, c[1] + Math.sin(i * Math.PI / 6) * w / 2]), col, t);
  };
  // acqua e muraglioni (Murazzi)
  const acqua = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), new THREE.MeshBasicMaterial({ color: 0x4f7467, map: tex(256, 256, (g) => { const s = g.createLinearGradient(0, 0, 256, 256); s.addColorStop(0, '#dfe8d8'); s.addColorStop(.5, '#fff1cf'); s.addColorStop(1, '#dfe8d8'); g.fillStyle = s; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(${rnd() < .5 ? '30,60,60' : '255,255,240'},${rnd() * .22})`; g.fillRect(rnd() * 256, rnd() * 256, 14 + rnd() * 40, 1.5); } }) }));
  acqua.material.map.repeat.set(310, 310); acqua.position.set(1500, 0, -1500); acqua.rotation.x = -Math.PI / 2; acqua.position.y = -7; acqua.renderOrder = ordine++; scene.add(acqua);
  const muriE = new Buf(), muri = new Buf(), parap = new Buf(), pc = hex(0xcdbfa6);
  for (const [riva, s] of [[RIVA_O, 1], [RIVA_E, -1]]) for (let i = 1; i < riva.length; i++) {
    const a = riva[i - 1], b = riva[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = luce(hex(0xd8c8ac), s * (b[1] - a[1]) / -L, 0, s * (b[0] - a[0]) / L);
    if (s < 0) muriE.quad([a[0], -7, a[1]], [b[0], -7, b[1]], [b[0], 0, b[1]], [a[0], 0, a[1]], 0, 0, L / 4, 1.75, k.map(v => v * .88)); else muri.quad([a[0], -7, a[1]], [b[0], -7, b[1]], [b[0], 0, b[1]], [a[0], 0, a[1]], 0, 0, Math.round(L / 13), 1, k);
    const n = Math.ceil(L / 5); for (let j = 0; j < n; j++) { const A = [a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n], B = [a[0] + (b[0] - a[0]) * (j + 1) / n, a[1] + (b[1] - a[1]) * (j + 1) / n]; if (dVia((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, PONTE) > 14 && !(s > 0 && sulMolo((A[0] + B[0]) / 2 + (B[1] - A[1]) * 0 + PM.u[0] * 1.5, (A[1] + B[1]) / 2 + PM.u[1] * 1.5))) { parap.quad([...[A[0], 0, A[1]]], [B[0], 0, B[1]], [B[0], .95, B[1]], [A[0], .95, A[1]], 0, 0, 1, 1, pc.map(v => v * .8), pc); } }
  }
  const [pa, pb] = PONTE.p, pL = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]), pu = [(pb[0] - pa[0]) / pL, (pb[1] - pa[1]) / pL];
  const mm = new THREE.Mesh(muri.geo(), M(T.archi, { side: THREE.DoubleSide })); mm.renderOrder = ordine++; mm.frustumCulled = false; scene.add(mm); { const me = new THREE.Mesh(muriE.geo(), M(T.lastre, { side: THREE.DoubleSide })); me.renderOrder = mm.renderOrder; me.frustumCulled = false; scene.add(me); } ponteVero(scene, pa, pb, mm.renderOrder); creaMurazzi(scene, mm.renderOrder);
  const mp = new THREE.Mesh(parap.geo(), M(null, { side: THREE.DoubleSide })); mp.frustumCulled = false; scene.add(mp);

  let b = new Buf(); const lastr = hex(0xb3a995);
  poli(b, [...RIVA_O, P(1800, -900), P(-900, -900), P(-900, 1100)], lastr, 6); poli(b, [...RIVA_E, P(2200, 0), P(2200, 1500), P(440, 1500)], lastr, 6); strato(b, T.lastre);
  b = new Buf(); for (const q of PARCHI) poli(b, q, hex(0x748b45), 7); strato(b, T.erba);
  b = new Buf(); for (const v of VIE) if (v.tipo != 'x') nastro(b, v.p, v.w + 5, hex(0xbdb3a1), 5); for (const v of VIE) if (v.tipo != 'x') nastro(b, v.p, v.w + .1, hex(0xe2dbcd), 5); for (const v of VIE) if (v.tipo != 'x') nastro(b, v.p, v.w - .55, hex(0x575352), 5); strato(b, T.lastre);
  // piazze: porfido con fasce di pietra chiara allineate all'asse
  const asse = (x, z) => [(x - PM.a[0]) * PM.u[0] + (z - PM.a[1]) * PM.u[1], -(x - PM.a[0]) * PM.u[1] + (z - PM.a[1]) * PM.u[0]], orienta = (B, da, t) => { for (let i = da; i < B.p.length / 3; i++) { const [a, c] = asse(B.p[i * 3], B.p[i * 3 + 2]); B.u[i * 2] = c / t; B.u[i * 2 + 1] = a / t; } };
  b = new Buf(); poli(b, PIAZZA, hex(0xfff2e6), 7); poli(b, PIAZZA_GM, hex(0xf3e8dc), 7); orienta(b, 0, 6.4); strato(b, T.porfido);
  b = new Buf(); const fascia = hex(0xd8d0c0), str = (q0, o0, q1, o1, w) => { const A = piazzaPt(q0, o0), Z = piazzaPt(q1, o1), L = Math.hypot(Z[0] - A[0], Z[1] - A[1]), nx = -(Z[1] - A[1]) / L * w / 2, nz = (Z[0] - A[0]) / L * w / 2; b.quad([A[0] + nx, 0, A[1] + nz], [Z[0] + nx, 0, Z[1] + nz], [Z[0] - nx, 0, Z[1] - nz], [A[0] - nx, 0, A[1] - nz], 0, 0, L / 3, .3, fascia); }; for (const o of [-9, 9, -30, 30, -50, 50]) str(24, o, PM.L, o, .9); for (let q = 34; q < PM.L; q += 21) for (const s of [-1, 1]) str(q, s * 9, q, s * 50, .7); strato(b, T.lastre);
  b = new Buf(); for (const v of VIE) if (v.tipo != 'p' && v.tipo != 'x') nastro(b, v.p, v.w - .8, hex(0x74757c), 9); strato(b, T.asfalto);
  b = new Buf(); { let s = 4711; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, bu = new Buf(); for (const v of VIE) { if (v.tipo == 'p' || v.tipo == 'x') continue; for (let i = 1; i < v.p.length; i++) { const [a, c] = [v.p[i - 1], v.p[i]], L = Math.hypot(c[0] - a[0], c[1] - a[1]), u = [(c[0] - a[0]) / L, (c[1] - a[1]) / L], at = (q, o) => [a[0] + u[0] * q - u[1] * o, 0, a[1] + u[1] * q + u[0] * o], R = (B, q, o, l, w, k, t) => B.quad(at(q, o), at(q + l, o), at(q + l, o + w), at(q, o + w), 0, 0, l / t, w / t, k), W = v.w / 2 - .8;
    for (let q = 6; q < L - 12; q += 9 + r() * 17) { const l = 1.4 + r() * 5.5, w = .8 + r() * 1.7, o = -W + r() * Math.max(.1, 2 * W - w), g = r() < .6 ? .29 + r() * .06 : .52 + r() * .07; R(b, q - .06, o - .06, l + .12, w + .12, [.17, .17, .18], 3); R(b, q, o, l, w, [g, g, g * 1.04], 7); }
    if (r() < .75) { const o = (r() - .5) * W, l = L * (.3 + r() * .5), q = r() * (L - l); R(b, q, o, l, .62, [.36, .36, .38], 7); } for (let q = 18; q < L - 14; q += 19 + r() * 16) R(bu, q, -W, .07, W * 2, [.19, .19, .20], 3); if (v.tipo != 'p') for (let q = 21; q < L - 24; q += 5.4) if (r() < .5) for (const e of [-1, 1]) { const O = e * (W - 1.0), P0 = at(q + 2.6 + r(), O), z = .25 + r() * .4; for (let j = 0; j < 7; j++) { const A = j * .898, B = A + .898; bu.tri(P0, [P0[0] + Math.cos(A) * z * 1.6, 0, P0[2] + Math.sin(A) * z], [P0[0] + Math.cos(B) * z * 1.6, 0, P0[2] + Math.sin(B) * z], [0, 0], [.1, 0], [0, .1], [.24, .235, .23]); } } } } strato(b, T.asfalto); strato(bu, null); }
  b = new Buf(); for (const v of VIE.slice(0, 3)) nastro(b, v.p, v.w - .8, hex(0xf2ede4), 7); orienta(b, 0, 7); strato(b, T.lastroni);
  // viali con i controviali: due aiuole alberate separano la carreggiata centrale dalle corsie laterali
  { const bo = new Buf(), er = new Buf(), pz = (B, p, k, t) => B.quad(...p.map(q => [q[0], 0, q[1]]), 0, 0, t[0], t[1], k); VIALI.length = 0; for (const v of VIE) if (v.tipo == 'c' && v.w >= 24) for (let i = 1; i < v.p.length; i++) { const [a, c] = [v.p[i - 1], v.p[i]], L = Math.hypot(c[0] - a[0], c[1] - a[1]), u = [(c[0] - a[0]) / L, (c[1] - a[1]) / L], at = (q, o) => [a[0] + u[0] * q - u[1] * o, a[1] + u[1] * q + u[0] * o]; for (const s of [-1, 1]) for (let q = 22; q < L - 26; q += 5) { const libero = q => !VIE.some(o => o != v && dVia(...at(q, s * 8), o) < o.w / 2 + 4) && !(i == 2 && s > 0 && Math.abs(q - L / 2) < 24); if (!libero(q) || !libero(q + 5)) continue; const [o0, o1] = [6.9, 9], R = (B, m, k, t) => pz(B, [at(q - .01, s * (o0 + m)), at(q + 5.01, s * (o0 + m)), at(q + 5.01, s * (o1 - m)), at(q - .01, s * (o1 - m))], k, t); R(bo, 0, hex(0xd9d3c4), [2.5, 1]); R(er, .28, hex(0x7d8a4c), [2, .7]); if ((q - 22) % 10 == 0) VIALI.push([...at(q + 2.5, s * 7.95), Math.atan2(u[0], u[1])]); } } strato(bo, T.lastre); strato(er, T.erba); }
  // strisce, rotaie, strisce pedonali
  b = new Buf(); const lin = (a, c, w, col) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, nx = -(c[1] - a[1]) / L * w / 2, nz = (c[0] - a[0]) / L * w / 2; b.quad([a[0] + nx, 0, a[1] + nz], [c[0] + nx, 0, c[1] + nz], [c[0] - nx, 0, c[1] - nz], [a[0] - nx, 0, a[1] - nz], 0, 0, 1, 1, col); };
  const bianco = hex(0xc9c6bd), ferro = hex(0x4c4a4b);
  for (const v of VIE) for (let i = 1; i < v.p.length; i++) {
    const [a, c] = [v.p[i - 1], v.p[i]], L = Math.hypot(c[0] - a[0], c[1] - a[1]), u = [(c[0] - a[0]) / L, (c[1] - a[1]) / L], at = (s, o) => [a[0] + u[0] * s - u[1] * o, a[1] + u[1] * s + u[0] * o];
    if (/^(Via Po|Piazza V|Ponte)/.test(v.nome)) for (const o of [-3.2, -1.7, 1.7, 3.2]) { lin(at(0, o), at(L, o), .30, hex(0x4a4844)); lin(at(0, o - .035), at(L, o - .035), .075, hex(0xa3a5a6)); lin(at(0, o + .035), at(L, o + .035), .045, hex(0x17171a)); lin(at(0, o + .08), at(L, o + .08), .03, hex(0x8a8b8b)); }
    else if (v.w >= 13) { for (let s = 14; s < L - 14; s += 8) lin(at(s, 0), at(s + 4, 0), .18, bianco); if (L > 70) for (const [s, d] of [[L - 30, 1], [30, -1]]) { const o = d * v.w * .2, P3 = (k, z) => { const p = at(s + d * k, o + z); return [p[0], 0, p[1]]; }; if (VIE.some(w => w != v && dVia(...at(s, o), w) < w.w / 2 + 3)) continue; lin(at(s, o), at(s + d * 2.4, o), .2, bianco); b.tri(P3(2.3, -.5), P3(2.3, .5), P3(4, 0), [0, 0], [1, 0], [0, 1], bianco); } }
    if (L > 45 && v.tipo != 'x') for (const s of [15, L - 18]) if (!VIE.some(o => o != v && dVia(...at(s, 0), o) < o.w / 2 + 2)) for (let o = -v.w / 2 + 1; o < v.w / 2 - 1; o += 1.1) lin(at(s, o), at(s + 3, o), .55, bianco);
  }
  castelloAPosto = () => { castelloSuolo({ poli, nastro, strato, orienta }); sanCarloSuolo({ poli, nastro, strato }); portaNuovaSuolo({ poli, nastro, strato }); portaSusaSuolo({ poli, nastro, strato }); };
  // strisce blu dei parcheggi, stop, tombini e caditoie
  const blu = hex(0x4f7fb5), gh = hex(0x3c3a39), gh2 = hex(0x63605c); let kt = 0; for (const v of VIE) { if (v.tipo == 'x') continue; for (let i = 1; i < v.p.length; i++) { const [a, c] = [v.p[i - 1], v.p[i]], L = Math.hypot(c[0] - a[0], c[1] - a[1]), u = [(c[0] - a[0]) / L, (c[1] - a[1]) / L], at = (s, o) => [a[0] + u[0] * s - u[1] * o, a[1] + u[1] * s + u[0] * o], incr = p => VIE.some(o => o != v && dVia(...p, o) < o.w / 2 + 5); if (v.tipo != 'p' && v.tipo != 'x' && !/^Ponte/.test(v.nome)) for (const s of [-1, 1]) { const o = s * (v.w / 2 - 2.05); for (let q = 20; q < L - 24; q += 5.4) { if (incr(at(q, o)) || incr(at(q + 5.4, o))) continue; lin(at(q, o), at(q + 5.4, o), .1, blu); lin(at(q, o), at(q, s * (v.w / 2 - .5)), .1, blu); } } for (let q = 13; q < L - 8; q += 24) { const o = ((kt++ * 7) % 5 - 2) * v.w * .09, [x, z] = at(q, o), g = (r, k) => { for (let j = 1; j < 9; j++) b.tri([x, 0, z], [x + Math.cos(j * Math.PI / 4) * r, 0, z + Math.sin(j * Math.PI / 4) * r], [x + Math.cos((j - 1) * Math.PI / 4) * r, 0, z + Math.sin((j - 1) * Math.PI / 4) * r], [0, 0], [0, 0], [0, 0], k); }; g(.44, gh); if (!LEGGERO) { g(.36, gh2); g(.2, gh); } for (const s of [-1, 1]) { const e = s * (v.w / 2 - .75); lin(at(q + 6, e), at(q + 6.7, e), .4, gh); } } } }
  strato(b, null); castelloAPosto();

  // ---- palazzi: file continue lungo le vie, come gli isolati torinesi
  const chunk = new Map(), C = 180;
  const cb = (x, z, m) => { const k = Math.floor(x / C) + ',' + Math.floor(z / C); if (!chunk.has(k)) chunk.set(k, {}); return chunk.get(k)[m] ||= new Buf(); };
  const ombre = new Buf(), okx = SOLE.x / SOLE.y, okz = SOLE.z / SOLE.y;
  const ombra = (q, h) => { const all = [...q, ...q.map(p => [p[0] - okx * h, p[1] - okz * h])].sort((a, c) => a[0] - c[0] || a[1] - c[1]); const cr = (o, a, c) => (a[0] - o[0]) * (c[1] - o[1]) - (a[1] - o[1]) * (c[0] - o[0]); const half = l => { const r = []; for (const p of l) { while (r.length > 1 && cr(r[r.length - 2], r[r.length - 1], p) <= 0) r.pop(); r.push(p); } r.pop(); return r; }; const hu = [...half(all), ...half(all.slice().reverse())]; for (let i = 2; i < hu.length; i++) ombre.tri([hu[0][0], .02, hu[0][1]], [hu[i - 1][0], .02, hu[i - 1][1]], [hu[i][0], .02, hu[i][1]], [0, 0], [0, 0], [0, 0], [0, 0, 0]); };
  const { palazzo, fine: finePalazzi } = creaPalazzi(scene, (q, h) => ombra(q, h));
  const TETTI = [0xa85a3c, 0xb56a45, 0x9a5038, 0xa3644a].map(hex), COL = [0xf0d9a4, 0xe8c787, 0xf2e3c0, 0xe3b98a, 0xdfcfae, 0xe9b57d, 0xd9a07a, 0xeadfc8, 0xcfc4a2].map(hex);
  const posti = []; // rettangoli già occupati
  const libero = (cx, cz, n, w, d) => {
    const r = [n[1], -n[0]];
    for (let i = 0; i <= 4; i++) for (let j = 0; j <= 3; j++) {
      const a = (i / 4 - .5) * w, e = (j / 3 - .5) * d, x = cx + r[0] * a + n[0] * e, z = cz + r[1] * a + n[1] * e;
      if (dentro(x, z, FIUME) || dentro(x, z, PIAZZA_GM) || Math.hypot(x - MOLE[0], z - MOLE[1]) < 40 || PARCHI.some(q => dentro(x, z, q))) return false;
      if (dentro(x, z, PIAZZA)) return false;
      for (const v of VIE) if (dVia(x, z, v) < v.w / 2 + 2.2) return false;
    }
    for (const o of posti) { if (Math.hypot(o.cx - cx, o.cz - cz) > 45) continue; const ax = [n, r, o.n, o.r]; let sep = false; for (const u of ax) { const D = Math.abs((o.cx - cx) * u[0] + (o.cz - cz) * u[1]), e = (q, qr, ww, dd) => Math.abs(q[0] * u[0] + q[1] * u[1]) * dd / 2 + Math.abs(qr[0] * u[0] + qr[1] * u[1]) * ww / 2; if (D > e(n, r, w, d) + e(o.n, o.r, o.w, o.d) - .25) { sep = true; break; } } if (!sep) return false; }
    return true;
  };
  const prova = (x, z, n, w, d, piani, col, por) => { const cx = x - n[0] * d / 2, cz = z - n[1] * d / 2; if (!libero(cx, cz, n, w, d)) return false; posti.push({ cx, cz, n, r: [n[1], -n[0]], w, d }); palazzo(cx, cz, n, w, d, piani, col, por); return true; };
  const crema = hex(0xf2dfb4);
  for (const s of [-1, 1]) for (const w of [18.4, 9.2]) for (let q = 24; q < PM.L - 4; q += w) { const p = piazzaPt(q + w / 2, s * 54.3); prova(p[0], p[1], [PM.u[1] * s, -PM.u[0] * s], w, 16, 4, crema, true); }
  for (const giro of [[18.4, 15], [9.2, 13], [6, 9]]) for (const v of VIE) {
    if (v.tipo == 'x') continue; const por = v.tipo == 'p';
    for (let i = 1; i < v.p.length; i++) { const a = v.p[i - 1], c = v.p[i], L = Math.hypot(c[0] - a[0], c[1] - a[1]), u = [(c[0] - a[0]) / L, (c[1] - a[1]) / L]; for (const s of [-1, 1]) for (let q = 0; q < L;) { const w = giro[0], o = s * (v.w / 2 + 2.6), x = a[0] + u[0] * (q + w / 2) - u[1] * o, z = a[1] + u[1] * (q + w / 2) + u[0] * o; const est = x > P(900, 0)[0] && z > P(0, 500)[1]; if (prova(x, z, [u[1] * s, -u[0] * s], w, giro[1], por ? 4 : (est ? 2 : 3) + (rnd() * 3 | 0), por ? crema : pick(COL), por)) q += w; else q += 3; } }
  }
  if (typeof costruisciColli == 'function') costruisciColli({ palazzo, cb, COL, TETTI, crema, scene, posti });
  const lamC = []; castelloPalazzi({ palazzo, posti, crema, COL, lam2: lamC }); sanCarloPalazzi({ palazzo, posti, prova, crema, COL, lam2: lamC }); const blocchi = finePalazzi();
  const mo = new THREE.Mesh(ombre.geo(), new THREE.MeshBasicMaterial({ color: 0x1d2548, transparent: true, opacity: .36, depthWrite: false, side: THREE.DoubleSide, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.NotEqualStencilFunc, stencilZPass: THREE.ReplaceStencilOp })); mo.renderOrder = -1; mo.frustumCulled = false; scene.add(mo);

  // ---- monumenti
  const lam = c => new THREE.MeshLambertMaterial({ color: c, flatShading: true, side: THREE.DoubleSide });
  const pezzo = (g, geo, m, x, y, z) => { const e = new THREE.Mesh(geo, m); e.position.set(x, y, z); g.add(e); return e; };
  const gm = new THREE.Group(), tr = (m, t) => { m.userData.trama = t; return m; }; granMadre(gm);
  gm.position.set(GRANMADRE[0], 0, GRANMADRE[1]); gm.rotation.y = Math.atan2(-PM.u[0], -PM.u[1]); scene.add(gm); fondi(gm); gm.add(scrittaGM()); addBox(GRANMADRE[0], GRANMADRE[1], 13, 16, [PM.u[1], -PM.u[0]]); { const o = [GRANMADRE[0] - PM.u[0] * 17, GRANMADRE[1] - PM.u[1] * 17]; addBox(o[0], o[1], 10, 5, [PM.u[1], -PM.u[0]]); const o2 = [GRANMADRE[0] - PM.u[0] * 28, GRANMADRE[1] - PM.u[1] * 28]; addBox(o2[0], o2[1], 14, 6, [PM.u[1], -PM.u[0]]); const o3 = [GRANMADRE[0] - PM.u[0] * 35.2, GRANMADRE[1] - PM.u[1] * 35.2]; addBox(o3[0], o3[1], 2, 2, [PM.u[1], -PM.u[0]]); }
  ombra(Array.from({ length: 10 }, (_, i) => [GRANMADRE[0] + Math.cos(i * .628) * 15, GRANMADRE[1] + Math.sin(i * .628) * 15]), 26);

  const mole = new THREE.Group(), q4 = (r0, r1, h) => { const g = new THREE.CylinderGeometry(r1 * Math.SQRT2, r0 * Math.SQRT2, h, 4, 1); g.rotateY(Math.PI / 4); return g; }, mc = tr(lam(0xd9c3a0), 2), mg = lam(0x8d949a), mb = lam(0xefe6d3); // Mole: 167,5 m
  pezzo(mole, q4(19, 19, 30), mc, 0, 15, 0); pezzo(mole, q4(20, 20, 1.6), mb, 0, 30, 0); pezzo(mole, q4(17.5, 17.5, 14), mc, 0, 38, 0); pezzo(mole, q4(18.4, 18.4, 1.5), mb, 0, 45.5, 0);
  for (let s = 0; s < 4; s++) for (let i = 0; i < 9; i++) { const g = new THREE.Group(); g.rotation.y = s * Math.PI / 2; mole.add(g); pezzo(g, new THREE.CylinderGeometry(.7, .7, 12, 6), mb, -16 + i * 4, 38, 18); if (i % 2 == 0) pezzo(g, new THREE.BoxGeometry(2.6, 16, .5), lam(0x4a4038), -16 + i * 4, 14, 19); }
  const prof = []; for (let i = 0; i <= 14; i++) { const t = i / 14; prof.push(new THREE.Vector2((17.2 * Math.pow(1 - t, .62) + 3.6) * Math.SQRT2 * (1 - t * .12), t * 41)); } const cu = new THREE.LatheGeometry(prof, 4); cu.rotateY(Math.PI / 4); pezzo(mole, cu, mg, 0, 46, 0);
  pezzo(mole, q4(5, 5, 1.5), mb, 0, 87.5, 0); pezzo(mole, q4(3.4, 3.4, 9), mb, 0, 92, 0); pezzo(mole, q4(4.6, 4.6, 1.2), mb, 0, 97, 0); pezzo(mole, new THREE.CylinderGeometry(2.4, 2.8, 12, 10), mb, 0, 103, 0); pezzo(mole, new THREE.CylinderGeometry(3.1, 3.1, 1, 10), mg, 0, 109.5, 0); pezzo(mole, new THREE.CylinderGeometry(1.5, 2.1, 16, 10), mb, 0, 118, 0); pezzo(mole, new THREE.CylinderGeometry(2, 2, .8, 10), mg, 0, 126, 0); pezzo(mole, new THREE.ConeGeometry(1.5, 38, 8), mg, 0, 145, 0); const st = pezzo(mole, new THREE.OctahedronGeometry(1.9), new THREE.MeshBasicMaterial({ color: 0xffe08a }), 0, 165.6, 0); st.scale.z = .3;
  { const sc2 = lam(0x4a4038); for (let s = 0; s < 4; s++) { const g = new THREE.Group(); g.rotation.y = s * Math.PI / 2; mole.add(g); for (let i = 0; i < 8; i++) { pezzo(g, new THREE.BoxGeometry(1.7, 7, .4), sc2, -14 + i * 4, 37.5, 17.4); pezzo(g, new THREE.BoxGeometry(2.2, 3.4, .4), sc2, -14 + i * 4, 25.6, 19); } for (let i = 0; i < 10; i++) pezzo(g, new THREE.CylinderGeometry(.55, .65, 13, 7), mb, -18 + i * 4, 8, 20.6); pezzo(g, new THREE.BoxGeometry(41, 1.6, 3.4), mb, 0, 15.2, 20); for (let i = 0; i < 11; i++) pezzo(g, new THREE.BoxGeometry(.5, .5, .2), mb, -15 + i * 3, 47.2, 18.2); for (let j = 0; j < 8; j++) { const t = j / 8, w = (17.2 * Math.pow(1 - t, .62) + 3.6) * (1 - t * .12); for (const x of [-.55, 0, .55]) pezzo(g, new THREE.BoxGeometry(.22, 5.4, .3), mb, x * w, 46 + t * 41 + 2.6, w * .985).rotation.x = -.16 - t * .4; } for (let i = 0; i < 5; i++) pezzo(g, new THREE.CylinderGeometry(.3, .3, 8, 6), mb, -4 + i * 2, 92, 4); } }
  mole.position.set(MOLE[0], 0, MOLE[1]); mole.rotation.y = Math.atan2(PM.u[0], PM.u[1]); scene.add(mole); addBox(MOLE[0], MOLE[1], 19.5, 19.5, [PM.u[1], -PM.u[0]]);
  fondi(mole);

  const col = new THREE.Group(), vm = lam(0x5f7a3c), vm2 = lam(0x7d9163), vm3 = lam(0x8a9b72); vm2.fog = vm3.fog = false; // collina e Monte dei Cappuccini
  const cupola = (x, z, r, h, m) => { const e = pezzo(col, new THREE.SphereGeometry(1, 18, 7, 0, 7, 0, Math.PI / 2), m, x, -1, z); e.scale.set(r, h, r); };
  const cp = P(850, 1010); cupola(cp[0], cp[1], 125, 48, vm); cappuccini(col, cp);
  scene.add(col); fondi(col);

  // ---- alberi, lampioni, toret (istanze: una sola draw call ciascuno)
  const unisci = l => { const b = new Buf(), k = new THREE.Color(); for (const [g0, c, x, y, z] of l) { const g = g0.index ? g0.toNonIndexed() : g0; g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal, h = hex(c); for (let i = 0; i < p.count; i++) { b.p.push(p.getX(i) + x, p.getY(i) + y, p.getZ(i) + z); b.u.push(0, 0); b.c.push(...luce(h, n.getX(i), n.getY(i), n.getZ(i))); } } return b.geo(); };
  const ist = (geo, l) => { const m = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true }), l.length), d = new THREE.Object3D(); l.forEach(([x, z, s, a], i) => { d.position.set(x, 0, z); d.scale.setScalar(s || 1); d.rotation.y = a || 0; d.updateMatrix(); m.setMatrixAt(i, d.matrix); }); m.frustumCulled = false; scene.add(m); arredo.push(m); return m; }, arredo = [];
  const alb = [], lam2 = [], ok = (x, z) => !dentro(x, z, FIUME) && !pieno(x, z) && !dentro(x, z, PIAZZA) && !dentro(x, z, PIAZZA_GM) && VIE.every(v => dVia(x, z, v) > v.w / 2 - .2);
  for (const v of VIE) for (let i = 1; i < v.p.length; i++) { const a = v.p[i - 1], c = v.p[i], L = Math.hypot(c[0] - a[0], c[1] - a[1]), u = [(c[0] - a[0]) / L, (c[1] - a[1]) / L]; for (const s of [-1, 1]) { if (v.tipo == 'c') for (let q = 6; q < L; q += 13) { const o = s * (v.w / 2 + 1), x = a[0] + u[0] * q - u[1] * o, z = a[1] + u[1] * q + u[0] * o; if (ok(x, z)) alb.push([x, z, .8 + rnd() * .4, rnd() * 6]); } if (v.tipo != 'x') for (let q = 16 + (s + 1) * 9; q < L; q += 38) { const o = s * (v.w / 2 + .7), x = a[0] + u[0] * q - u[1] * o, z = a[1] + u[1] * q + u[0] * o; if (ok(x, z)) lam2.push([x, z]); } } }
  for (const q of PARCHI) { const xs = q.map(p => p[0]), zs = q.map(p => p[1]), x0 = Math.min(...xs), z0 = Math.min(...zs), W = Math.max(...xs) - x0, H = Math.max(...zs) - z0; for (let i = 0; i < W * H / 330; i++) { const x = x0 + rnd() * W, z = z0 + rnd() * H; if (dentro(x, z, q) && ok(x, z)) alb.push([x, z, .85 + rnd() * .6, rnd() * 6]); } }
  for (const s of [-1, 1]) for (let q = 30; q < PM.L; q += 28) lam2.push(piazzaPt(q, s * 17)); for (const s of [-1, 1]) for (let q = 12; q < pL; q += 24) lam2.push([pa[0] + pu[0] * q - pu[1] * s * 11.6, pa[1] + pu[1] * q + pu[0] * s * 11.6]);
  for (const [x, z, s] of alb) ombra(Array.from({ length: 8 }, (_, i) => [x - okx * 3.4 * s + Math.cos(i * .785) * 2.3 * s, z - okz * 3.4 * s + Math.sin(i * .785) * 2.3 * s]), 4.6 * s);
  lam2.push(...lamC); castelloMonumenti(scene, ombra); sanCarloMonumenti(scene, ombra); portaNuovaMonumenti(scene, ombra); portaSusaMonumenti(scene, ombra); mo.geometry.dispose(); mo.geometry = ombre.geo();
  const TORET = [piazzaPt(150, -36), piazzaPt(300, 36), P(910, 640), P(739, 295.4), P(442.7, 574.6), P(1120, 480), P(1105, 145), P(395, 185)];
  ist(unisci([[new THREE.BoxGeometry(.6, 1.15, .45), 0x1f6b45, 0, .57, 0], [new THREE.CylinderGeometry(.32, .36, .2, 10), 0x1a5a3a, 0, 1.22, 0], [new THREE.BoxGeometry(.3, .32, .4), 0x2a8156, 0, .88, .34], [new THREE.BoxGeometry(.55, .08, .1), 0x2a8156, 0, 1.03, .32], [new THREE.CylinderGeometry(.34, .28, .22, 10), 0x1a5a3a, 0, .11, .6]]), TORET.map(p => [...p, 1.25, 0]));

  // ---- cielo, Alpi e collina dipinte
  const cielo = new THREE.Mesh(new THREE.CylinderGeometry(1500, 1500, 1500, 40, 1, true), new THREE.MeshBasicMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, depthTest: false, map: tex(4096, 512, (g, W, H) => {
    const s = g.createLinearGradient(0, 0, 0, H * .75); s.addColorStop(0, '#4f86bd'); s.addColorStop(.55, '#a9c3cf'); s.addColorStop(.85, '#f3d6a4'); s.addColorStop(1, '#f1cf9d'); g.fillStyle = s; g.fillRect(0, 0, W, H); const y0 = 384;
    const sx = (az) => { let u = az / 360; return ((u % 1) + 1) % 1 * W; }; // az: gradi da nord, senso orario
    const so = sx(228), r = g.createRadialGradient(so, 235, 8, so, 235, 420); r.addColorStop(0, 'rgba(255,250,225,1)'); r.addColorStop(.09, 'rgba(255,232,170,.8)'); r.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = r; g.fillRect(so - 500, 0, 1000, H);
    for (let i = 0; i < 46; i++) { const x = rnd() * W, y = 60 + rnd() * 210; for (let j = 0; j < 7; j++) { g.fillStyle = `rgba(255,${238 + rnd() * 14 | 0},${220 + rnd() * 25 | 0},.11)`; g.beginPath(); g.ellipse(x + (j - 3) * 26, y + rnd() * 9, 40 + rnd() * 34, 5 + rnd() * 8, 0, 0, 7); g.fill(); } }
    const cr = (a0, a1, base, amp, col, neve) => { const x0 = sx(a0), n = 110, w = (a1 - a0) / 360 * W, p = []; for (let i = 0; i <= n; i++) p.push([x0 + w * i / n, y0 - (base + amp * (Math.abs(Math.sin(i * .37)) * .5 + Math.abs(Math.sin(i * .91 + 2)) * .3 + rnd() * .22)) * Math.sin(Math.PI * Math.min(1, Math.min(i, n - i) / 22 + .05) / 2)]); for (const o of [0, -W]) { g.fillStyle = col; g.beginPath(); g.moveTo(p[0][0] + o, y0 + 9); p.forEach(q => g.lineTo(q[0] + o, q[1])); g.lineTo(p[n][0] + o, y0 + 9); g.fill(); if (neve) { g.fillStyle = 'rgba(255,246,232,.9)'; for (let i = 1; i < n; i++) { const q = p[i]; if (q[1] < p[i - 1][1] && q[1] < p[i + 1][1]) { g.beginPath(); g.moveTo(q[0] + o, q[1]); g.lineTo(p[i + 1][0] + o + 3, p[i + 1][1] + 9); g.lineTo(q[0] + o + 7, q[1] + 17); g.lineTo(q[0] + o, q[1] + 11); g.lineTo(q[0] + o - 9, q[1] + 19); g.lineTo(p[i - 1][0] + o - 3, p[i - 1][1] + 8); g.fill(); } } } } };
    cr(205, 372, 26, 48, '#93a6bd', true); cr(200, 380, 10, 24, '#8396a5', false);
    g.fillStyle = '#d9c8a4'; g.fillRect(0, y0 + 8, W, H);
  }, false) }));
  // CylinderGeometry: u=0 a +z (sud) e cresce verso est; visto da dentro va specchiato
  cielo.material.map.wrapS = THREE.RepeatWrapping; cielo.material.map.repeat.x = -1; cielo.material.map.offset.x = .5; cielo.scale.setScalar(1); cielo.renderOrder = -200; cielo.frustumCulled = false; scene.add(cielo);
  return { acqua, cielo, blocchi, arredo, alb, lam2, posti, TORET, palazzi: posti.length, alberi: alb.length };
}

// ---- grafo stradale per il traffico
function creaGrafo() {
  const N = [], E = [], nodo = (x, z) => { for (let i = 0; i < N.length; i++) if (Math.hypot(N[i].x - x, N[i].z - z) < 13) return i; N.push({ x, z, e: [] }); return N.length - 1; };
  const seg = []; VIE.forEach(v => { for (let i = 1; i < v.p.length; i++) seg.push({ v, a: v.p[i - 1], b: v.p[i] }); });
  for (const s of seg) {
    const dx = s.b[0] - s.a[0], dz = s.b[1] - s.a[1], L2 = dx * dx + dz * dz, ts = [0, 1];
    for (const o of seg) { if (o.v == s.v) continue; const ex = o.b[0] - o.a[0], ez = o.b[1] - o.a[1], D = dx * ez - dz * ex; if (Math.abs(D) > 1e-6) { const wx = o.a[0] - s.a[0], wz = o.a[1] - s.a[1], t = (wx * ez - wz * ex) / D, q = (wx * dz - wz * dx) / D; if (t > 0 && t < 1 && q >= 0 && q <= 1) ts.push(t); } for (const p of [o.a, o.b]) if (dSeg(p[0], p[1], s.a, s.b) < 13) { const t = ((p[0] - s.a[0]) * dx + (p[1] - s.a[1]) * dz) / L2; if (t > 0 && t < 1) ts.push(t); } }
    ts.sort((a, b) => a - b); let pr = null; for (const t of ts) { const n = nodo(s.a[0] + dx * t, s.a[1] + dz * t); if (pr !== null && n != pr && !N[pr].e.some(e => e.b == n)) { N[pr].e.push({ a: pr, b: n, w: s.v.w }); N[n].e.push({ a: n, b: pr, w: s.v.w }); E.push(N[pr].e[N[pr].e.length - 1]); } pr = n; }
  }
  return { N, E };
}
// dove due incroci vicini sono stati fusi il percorso può tagliare un palazzo: lo si riporta sulla mezzeria della via
function mezzeria(G, vie) {
  const cam = v => { const s = [0]; for (let i = 1; i < v.p.length; i++) s.push(s[i - 1] + Math.hypot(v.p[i][0] - v.p[i - 1][0], v.p[i][1] - v.p[i - 1][1])); return s; };
  const proj = (v, s, x, z) => { let b = [1e9, 0]; for (let i = 1; i < v.p.length; i++) { const a = v.p[i - 1], c = v.p[i], dx = c[0] - a[0], dz = c[1] - a[1], L2 = dx * dx + dz * dz || 1, t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / L2)), d = Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); if (d < b[0]) b = [d, s[i - 1] + Math.sqrt(L2) * t]; } return b; };
  const su = (v, s, q) => { let i = 1; while (i < s.length - 1 && s[i] < q) i++; const t = (q - s[i - 1]) / (s[i] - s[i - 1] || 1); return [v.p[i - 1][0] + (v.p[i][0] - v.p[i - 1][0]) * t, v.p[i - 1][1] + (v.p[i][1] - v.p[i - 1][1]) * t]; };
  const male = (A, B, w) => { const L = Math.hypot(B.x - A.x, B.z - A.z), ux = (B.x - A.x) / L, uz = (B.z - A.z) / L, o = w * .2; let n = 0; for (let q = 0; q < L; q++) { const x = A.x + ux * q - uz * o, z = A.z + uz * q + ux * o; if (pieno(x - uz * .9, z + ux * .9) || pieno(x + uz * .9, z - ux * .9)) return true; if (vie.every(v => dVia(x, z, v) > v.w / 2 + .6)) n++; } return n > 6; };
  const n0 = G.N.length; for (let i = 0; i < n0; i++) for (const e of [...G.N[i].e]) { if (e.b < i || e.b >= n0) continue; const A = G.N[i], B = G.N[e.b]; if (!vie.some(v => dVia(A.x, A.z, v) < 30) || !(male(A, B, e.w) || male(B, A, e.w))) continue;
    let m = null; for (const v of vie) { const s = cam(v), a = proj(v, s, A.x, A.z), b = proj(v, s, B.x, B.z), d = a[0] + b[0]; if (Math.abs(a[1] - b[1]) > 20 && (!m || d < m.d)) m = { v, s, a: a[1], b: b[1], d }; } if (!m || m.d > 40) continue;
    const g = Math.sign(m.b - m.a), D = Math.abs(m.b - m.a), t = [Math.min(14, D / 3), D - Math.min(14, D / 3)]; for (const q of m.s) { const k = (q - m.a) * g; if (k > t[0] + 8 && k < t[1] - 8) t.push(k); } t.sort((a, b) => a - b);
    G.N[i].e = G.N[i].e.filter(q => q.b != e.b); G.N[e.b].e = G.N[e.b].e.filter(q => q.b != i); G.E = G.E.filter(q => !(q.a == i && q.b == e.b || q.a == e.b && q.b == i)); let pr = i; const lega = n => { const k = { a: pr, b: n, w: e.w }; G.N[pr].e.push(k); G.N[n].e.push({ a: n, b: pr, w: e.w }); G.E.push(k); pr = n; }; for (const k of t) { const p = su(m.v, m.s, m.a + g * k); G.N.push({ x: p[0], z: p[1], e: [] }); lega(G.N.length - 1); } lega(e.b); }
  return G;
}
// ---- campo di flusso: porta polizia e navigatore a destinazione aggirando i palazzi
const FC = 5; let FW = 0, FH = 0;
let LIBERO; const cella = (x, z) => { const i = Math.round((x - LIM.x0) / FC), j = Math.round((z - LIM.z0) / FC); return i < 0 || j < 0 || i >= FW || j >= FH ? -1 : j * FW + i; };
function creaLibero() { FW = Math.ceil((LIM.x1 - LIM.x0) / FC) + 1; FH = Math.ceil((LIM.z1 - LIM.z0) / FC) + 1; LIBERO = new Uint8Array(FW * FH); for (let j = 0; j < FH; j++) for (let i = 0; i < FW; i++) { const x = LIM.x0 + i * FC, z = LIM.z0 + j * FC, o = { x, z }; LIBERO[j * FW + i] = !inAcqua(x, z) && !urta(o, 1.9) ? 1 : 0; } }
function flusso(x, z, D) {
  D = D || new Uint16Array(FW * FH); D.fill(65535); let c = cella(x, z); if (c < 0) return D;
  // distanze vere anche in diagonale (2 dritto, 3 obliquo): prima il percorso faceva il giro dell'isolato
  const B = [[c], [], [], []]; D[c] = 0; for (let d = 0, vuoti = 0; vuoti < 4; d++) { const l = B[d & 3]; if (!l.length) { vuoti++; continue; } vuoti = 0; B[d & 3] = []; for (const c of l) { if (D[c] != d) continue; const i = c % FW, e = i < FW - 1, w = i > 0; const va = (n, k) => { if (n < 0 || n >= D.length || !LIBERO[n] || D[n] <= d + k) return; D[n] = d + k; B[(d + k) & 3].push(n); }; if (e) va(c + 1, 2); if (w) va(c - 1, 2); va(c + FW, 2); va(c - FW, 2); const E = e && LIBERO[c + 1], O = w && LIBERO[c - 1], S = LIBERO[c + FW], N = LIBERO[c - FW]; if (E && S) va(c + FW + 1, 3); if (E && N) va(c - FW + 1, 3); if (O && S) va(c + FW - 1, 3); if (O && N) va(c - FW - 1, 3); } }
  return D;
}
function segui(D, x, z, passi = 4) { // punto da raggiungere, qualche cella avanti
  let c = cella(x, z), b = c; if (c < 0) return null;
  if (D[c] == 65535) { for (let r = 1; r < 4 && D[b] == 65535; r++) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const n = c + j * FW + i; if (n >= 0 && n < D.length && D[n] < D[b]) b = n; } if (D[b] == 65535) return null; c = b; }
  for (let k = 0; k < passi; k++) { let m = c; const i = c % FW; for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { if (i + di < 0 || i + di >= FW) continue; const n = c + dj * FW + di; if (n < 0 || n >= D.length) continue; if (di && dj && (!LIBERO[c + di] || !LIBERO[c + dj * FW])) continue; if (D[n] < D[m]) m = n; } if (m == c) break; c = m; }
  return [LIM.x0 + (c % FW) * FC, LIM.z0 + (c / FW | 0) * FC, D[c] / 2];
}
