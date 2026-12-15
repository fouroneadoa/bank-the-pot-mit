// Hand-drawn market art: one consistent after-rain world, directed gold light, three depth layers,
// grain + jitter strokes, long shadows one way, atmospheric perspective on the far rooftops.
import { OBJECTS, objectById } from './content.js';

export const PANEL_W = 628, PANEL_H = 536;
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function ell(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); }
function line(c, x1, y1, x2, y2, w, col) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
function text(c, s, x, y, size, col, align = 'center', weight = 'bold') {
  c.fillStyle = col; c.font = `${weight} ${size}px Verdana, sans-serif`; c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
function shadow(c, x, y, w) { // every shadow falls right, away from the low sun at left
  c.fillStyle = 'rgba(60,35,20,0.28)'; c.beginPath();
  c.moveTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.lineTo(x + w / 2 + 46, y + 16); c.lineTo(x - w / 2 + 46, y + 16); c.closePath(); c.fill();
}
function grain(c, seed, n, w, h, alpha) {
  const r = rng(seed); c.fillStyle = `rgba(70,45,25,${alpha})`;
  for (let i = 0; i < n; i++) c.fillRect(r() * w, r() * h, 1.6, 1.6);
  c.fillStyle = `rgba(255,250,235,${alpha})`;
  for (let i = 0; i < n / 2; i++) c.fillRect(r() * w, r() * h, 1.4, 1.4);
}

// ---- far layer: sky, rooftops, bell tower silhouette (pale = atmospheric perspective) ----
function drawBackdrop(c, scene, seed) {
  const g = c.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, scene.sky[0]); g.addColorStop(0.55, scene.sky[1]); g.addColorStop(0.56, scene.ground); g.addColorStop(1, scene.wet);
  c.fillStyle = g; c.fillRect(0, 0, PANEL_W, PANEL_H);
  const r = rng(seed);
  c.fillStyle = 'rgba(255,255,255,0.5)';
  for (const [x, y, s] of [[150, 52, 1], [430, 40, 0.8], [560, 96, 0.6]]) {
    ell(c, x, y, 52 * s, 16 * s); c.fill(); ell(c, x + 34 * s, y + 4, 38 * s, 13 * s); c.fill(); ell(c, x - 36 * s, y + 5, 34 * s, 12 * s); c.fill();
  }
  // far houses + market roofs, washed pale
  const roofs = ['rgba(150,110,90,0.55)', 'rgba(120,130,150,0.5)', 'rgba(170,120,80,0.5)'];
  for (let i = 0; i < 7; i++) {
    const x = i * 96 - 10, h = 66 + r() * 44;
    c.fillStyle = 'rgba(235,220,195,0.65)'; c.fillRect(x, 300 - h, 88, h);
    c.fillStyle = roofs[i % 3]; c.beginPath(); c.moveTo(x - 6, 300 - h); c.lineTo(x + 44, 300 - h - 30); c.lineTo(x + 94, 300 - h); c.closePath(); c.fill();
    c.fillStyle = 'rgba(90,70,60,0.5)'; c.fillRect(x + 14, 300 - h + 18, 16, 22); c.fillRect(x + 52, 300 - h + 18, 16, 22);
  }
  // wet ground: puddles reflecting sky + stall colours
  c.fillStyle = scene.ground; c.fillRect(0, 420, PANEL_W, 116);
  for (const [x, y, w] of [[130, 512, 150], [400, 522, 190], [560, 500, 110], [250, 492, 90]]) {
    c.fillStyle = 'rgba(190,220,235,0.75)'; ell(c, x, y, w / 2, 11); c.fill();
    c.fillStyle = 'rgba(255,180,80,0.55)'; ell(c, x - w / 5, y, w / 4, 5); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 1.6; ell(c, x, y, w / 2 - 8, 7); c.stroke();
  }
  // stall counter + posts (mid layer furniture, same in both panels)
  c.fillStyle = '#6e4a2f'; c.fillRect(120, 398, 388, 18);
  c.fillStyle = '#59391f'; c.fillRect(132, 416, 16, 62); c.fillRect(480, 416, 16, 62);
  c.fillStyle = '#7d5736'; c.fillRect(120, 388, 388, 12);
  line(c, 140, 398, 140, 168, 7, '#5d4028'); line(c, 488, 398, 488, 168, 7, '#5d4028');
  grain(c, seed + 9, 260, PANEL_W, PANEL_H, 0.10);
}
function drawWeather(c, scene, seed) {
  if (scene.weather === 'rain') {
    const r = rng(seed + 31); c.strokeStyle = 'rgba(220,240,255,0.75)'; c.lineWidth = 2;
    c.beginPath();
    for (let i = 0; i < 130; i++) { const x = r() * PANEL_W, y = r() * PANEL_H; c.moveTo(x, y); c.lineTo(x - 9, y + 26); }
    c.stroke();
    c.fillStyle = 'rgba(255,255,255,0.8)';
    for (let i = 0; i < 26; i++) { const x = r() * PANEL_W, y = 440 + r() * 84; ell(c, x, y, 7, 2.4); c.fill(); }
  }
  if (scene.weather === 'dusk') {
    const r = rng(seed + 47); c.fillStyle = 'rgba(255,240,200,0.9)';
    for (let i = 0; i < 60; i++) c.fillRect(r() * PANEL_W, r() * 210, 2.2, 2.2);
    c.fillStyle = '#f7ead1'; ell(c, 556, 52, 24, 24); c.fill();
    c.fillStyle = scene.sky[0]; ell(c, 566, 46, 20, 20); c.fill();
  }
  if (scene.weather === 'gold') { // sun rays slanting right through wet air
    c.fillStyle = 'rgba(255,205,90,0.16)';
    for (const y of [30, 90, 150]) { c.beginPath(); c.moveTo(60, y); c.lineTo(PANEL_W, y + 130); c.lineTo(PANEL_W, y + 176); c.lineTo(60, y + 46); c.closePath(); c.fill(); }
  }
}

// ---- the named things; mode recolours / greys them for the changed panel ----
function fruitPile(c, x, y, col, n, rad) {
  const r = rng(x * 7 + y);
  for (let i = 0; i < n; i++) {
    const fx = x + (r() - 0.5) * 74, fy = y - Math.abs(fx - x) * 0.32 + (r() - 0.5) * 12;
    c.fillStyle = col; ell(c, fx, fy, rad, rad * 0.92); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.45)'; ell(c, fx - rad * 0.35, fy - rad * 0.35, rad * 0.3, rad * 0.2); c.fill();
    line(c, fx, fy - rad * 0.9, fx + 3, fy - rad * 1.25, 2.4, '#3d6b35');
  }
}
function person(c, x, y, s, skin, cloth, accent, opts) {
  shadow(c, x, y + 86 * s, 74 * s);
  c.fillStyle = opts.trousers; rr(c, x - 24 * s, y + 34 * s, 20 * s, 52 * s, 7 * s); c.fill(); rr(c, x + 5 * s, y + 34 * s, 20 * s, 52 * s, 7 * s); c.fill();
  c.fillStyle = cloth; rr(c, x - 34 * s, y - 26 * s, 68 * s, 68 * s, 16 * s); c.fill(); // torso
  line(c, x - 30 * s, y - 12 * s, x - 52 * s, y + 30 * s, 13 * s, cloth); // arms
  line(c, x + 30 * s, y - 12 * s, x + (opts.reach ? 58 : 50) * s, y + (opts.reach ? -6 : 30) * s, 13 * s, cloth);
  ell(c, x - 53 * s, y + 34 * s, 8 * s, 8 * s); c.fillStyle = skin; c.fill();
  ell(c, x + (opts.reach ? 60 : 51) * s, y + (opts.reach ? -8 : 34) * s, 8 * s, 8 * s); c.fill();
  c.fillStyle = skin; ell(c, x, y - 52 * s, 27 * s, 30 * s); c.fill(); // face
  c.fillStyle = '#2b2118'; ell(c, x - 10 * s, y - 54 * s, 3.2 * s, 4 * s); c.fill(); ell(c, x + 10 * s, y - 54 * s, 3.2 * s, 4 * s); c.fill();
  c.strokeStyle = '#8a4b2a'; c.lineWidth = 2.6 * s; c.beginPath(); c.arc(x, y - 42 * s, 10 * s, 0.25, Math.PI - 0.25); c.stroke();
  c.fillStyle = 'rgba(240,130,110,0.55)'; ell(c, x - 18 * s, y - 42 * s, 6 * s, 4 * s); c.fill(); ell(c, x + 18 * s, y - 42 * s, 6 * s, 4 * s); c.fill();
  if (opts.bun) { // Grandma Sau: grey bun + scarf in the diff colour
    c.fillStyle = '#cfd4d8'; ell(c, x, y - 84 * s, 15 * s, 13 * s); c.fill();
    c.beginPath(); c.arc(x, y - 58 * s, 28 * s, Math.PI * 1.02, Math.PI * 1.98); c.lineTo(x + 28 * s, y - 66 * s); c.lineTo(x - 28 * s, y - 66 * s); c.closePath(); c.fill();
    c.fillStyle = accent; c.beginPath(); c.moveTo(x - 20 * s, y - 28 * s); c.lineTo(x + 20 * s, y - 28 * s); c.lineTo(x, y + 16 * s); c.closePath(); c.fill();
    c.strokeStyle = '#5b4a3a'; c.lineWidth = 2 * s; ell(c, x - 11 * s, y - 54 * s, 9 * s, 8 * s); c.stroke(); ell(c, x + 11 * s, y - 54 * s, 9 * s, 8 * s); c.stroke();
  }
  if (opts.cap) { // Mit: cap in the diff colour, hair tuft, big grin
    c.fillStyle = '#241a12'; c.beginPath(); c.arc(x, y - 62 * s, 27 * s, Math.PI, Math.PI * 2); c.closePath(); c.fill();
    c.fillStyle = accent; c.beginPath(); c.arc(x, y - 66 * s, 28 * s, Math.PI, Math.PI * 2); c.closePath(); c.fill();
    rr(c, x - 4 * s, y - 70 * s, 44 * s, 9 * s, 4 * s); c.fill();
    c.strokeStyle = '#8a4b2a'; c.lineWidth = 3 * s; c.beginPath(); c.arc(x, y - 44 * s, 13 * s, 0.15, Math.PI - 0.15); c.stroke();
  }
}
const DRAW = {
  sun(c, o, m) { const col = m === 'dark' ? '#8b93a1' : o.main;
    if (m !== 'dark') { const g = c.createRadialGradient(o.x, o.y, 8, o.x, o.y, 92); g.addColorStop(0, 'rgba(255,190,60,0.75)'); g.addColorStop(1, 'rgba(255,190,60,0)'); c.fillStyle = g; ell(c, o.x, o.y, 92, 92); c.fill(); }
    c.strokeStyle = col; c.lineWidth = 6; c.lineCap = 'round';
    for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; c.beginPath(); c.moveTo(o.x + Math.cos(a) * 44, o.y + Math.sin(a) * 44); c.lineTo(o.x + Math.cos(a) * 60, o.y + Math.sin(a) * 60); c.stroke(); }
    c.fillStyle = col; ell(c, o.x, o.y, 38, 38); c.fill();
    c.fillStyle = '#7a4a12'; ell(c, o.x - 12, o.y - 6, 4, 5); c.fill(); ell(c, o.x + 12, o.y - 6, 4, 5); c.fill();
    c.strokeStyle = '#7a4a12'; c.lineWidth = 3.4; c.beginPath(); c.arc(o.x, o.y + 4, 15, 0.3, Math.PI - 0.3); c.stroke(); },
  kite(c, o) { shadow(c, o.x - 30, 470, 60);
    c.fillStyle = o.main; c.beginPath(); c.moveTo(o.x, o.y - 52); c.lineTo(o.x + 40, o.y); c.lineTo(o.x, o.y + 62); c.lineTo(o.x - 40, o.y); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.moveTo(o.x, o.y - 52); c.lineTo(o.x + 40, o.y); c.lineTo(o.x, o.y); c.closePath(); c.fill();
    line(c, o.x - 40, o.y, o.x + 40, o.y, 3, '#5b4028'); line(c, o.x, o.y - 52, o.x, o.y + 62, 3, '#5b4028');
    c.strokeStyle = '#5b4028'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(o.x, o.y + 62); c.quadraticCurveTo(o.x - 26, o.y + 104, o.x - 8, o.y + 140); c.stroke();
    for (let i = 0; i < 3; i++) { c.fillStyle = ['#ffd23f', '#39c2a5', '#ef476f'][i]; const bx = o.x - 12 - i * 2, by = o.y + 86 + i * 24; c.beginPath(); c.moveTo(bx - 10, by); c.lineTo(bx + 10, by); c.lineTo(bx, by + 13); c.closePath(); c.fill(); } },
  lanterns(c, o, m) { const cols = m === 'dark' ? ['#6b7280', '#6b7280', '#6b7280', '#6b7280', '#6b7280', '#6b7280', '#6b7280']
      : [o.main, '#ef476f', '#39c2a5', o.main, '#f77f00', '#7b2d8b', '#ffd23f'];
    c.strokeStyle = '#5b4028'; c.lineWidth = 3; c.beginPath(); c.moveTo(20, 26); c.quadraticCurveTo(314, 92, 608, 26); c.stroke();
    for (let i = 0; i < 7; i++) { const t = i / 6, x = 52 + t * 524, y = 34 + Math.sin(t * Math.PI) * 44;
      if (m !== 'dark') { c.fillStyle = 'rgba(255,210,90,0.30)'; ell(c, x, y + 20, 34, 34); c.fill(); }
      line(c, x, y, x, y + 8, 2.4, '#5b4028');
      c.fillStyle = cols[i]; ell(c, x, y + 26, 19, 23); c.fill();
      c.strokeStyle = 'rgba(90,50,20,0.5)'; c.lineWidth = 1.8; ell(c, x, y + 26, 10, 22); c.stroke();
      c.fillStyle = '#7a4a21'; c.fillRect(x - 7, y + 2, 14, 6); c.fillRect(x - 7, y + 46, 14, 6); } },
  tower(c, o, m) { const col = m === 'dark' ? '#5c6470' : o.main;
    c.fillStyle = 'rgba(240,225,200,0.92)'; c.fillRect(o.x - 34, o.y - 20, 68, 150);
    c.fillStyle = col; c.beginPath(); c.moveTo(o.x - 44, o.y - 20); c.lineTo(o.x, o.y - 96); c.lineTo(o.x + 44, o.y - 20); c.closePath(); c.fill();
    line(c, o.x, o.y - 96, o.x, o.y - 118, 4, '#5b4028'); ell(c, o.x, o.y - 122, 6, 6); c.fillStyle = '#c99700'; c.fill();
    c.fillStyle = m === 'dark' ? '#3f454f' : '#ffe9a8'; ell(c, o.x, o.y + 26, 21, 21); c.fill();
    c.strokeStyle = '#5b4028'; c.lineWidth = 3; ell(c, o.x, o.y + 26, 21, 21); c.stroke();
    line(c, o.x, o.y + 26, o.x, o.y + 12, 3.4, '#5b4028'); line(c, o.x, o.y + 26, o.x + 11, o.y + 32, 3.4, '#5b4028');
    c.fillStyle = '#4a3423'; rr(c, o.x - 13, o.y + 62, 26, 40, 12); c.fill(); },
  awning(c, o) { shadow(c, o.x, 486, 330);
    for (let i = 0; i < 8; i++) { const x = o.x - 196 + i * 49;
      c.fillStyle = i % 2 ? '#f6ead2' : o.main;
      c.beginPath(); c.moveTo(x, o.y - 34); c.lineTo(x + 49, o.y - 34); c.lineTo(x + 58, o.y + 26); c.lineTo(x - 9, o.y + 26); c.closePath(); c.fill(); }
    c.fillStyle = o.main; rr(c, o.x - 205, o.y + 22, 410, 20, 9); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)';
    for (let i = 0; i < 9; i++) { ell(c, o.x - 182 + i * 46, o.y + 44, 5, 8); c.fill(); } // drips off wet canvas
    const r = rng(77); c.strokeStyle = 'rgba(60,40,25,0.25)'; c.lineWidth = 1.6;
    for (let i = 0; i < 14; i++) { const x = o.x - 190 + r() * 380; c.beginPath(); c.moveTo(x, o.y - 28 + r() * 12); c.lineTo(x + 8, o.y + 18); c.stroke(); } },
  sign(c, o) { c.fillStyle = o.main; rr(c, o.x - 104, o.y - 24, 208, 48, 9); c.fill();
    c.strokeStyle = '#ffd23f'; c.lineWidth = 3; rr(c, o.x - 96, o.y - 17, 192, 34, 7); c.stroke();
    // plain ASCII lettering, drawn last (see drawPanel) so nothing strokes over it
    text(c, 'SAU - CAM NGOT', o.x, o.y + 1, 23, '#fff3d6'); },
  chili(c, o) { line(c, o.x, o.y - 64, o.x, o.y + 66, 3, '#5b4028');
    for (let i = 0; i < 9; i++) { const y = o.y - 52 + i * 15, side = i % 2 ? 1 : -1;
      c.fillStyle = o.main; c.beginPath(); c.moveTo(o.x, y); c.quadraticCurveTo(o.x + side * 30, y + 4, o.x + side * 24, y + 24);
      c.quadraticCurveTo(o.x + side * 10, y + 16, o.x, y + 10); c.closePath(); c.fill();
      line(c, o.x, y, o.x + side * 8, y - 6, 3, '#2e6b34'); } },
  banana(c, o) { line(c, o.x, o.y - 66, o.x, o.y - 34, 5, '#5d7a35');
    for (let i = -2; i <= 2; i++) { c.strokeStyle = o.main; c.lineWidth = 15; c.lineCap = 'round';
      c.beginPath(); c.moveTo(o.x + i * 7, o.y - 36); c.quadraticCurveTo(o.x + i * 26, o.y + 18, o.x + i * 20, o.y + 58); c.stroke();
      c.strokeStyle = 'rgba(120,80,20,0.45)'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(o.x + i * 7, o.y - 32); c.quadraticCurveTo(o.x + i * 26, o.y + 18, o.x + i * 20, o.y + 54); c.stroke(); } },
  lamp(c, o, m) { line(c, o.x, o.y - 78, o.x, o.y - 30, 3, '#5b4028');
    if (m !== 'dark') { const g = c.createRadialGradient(o.x, o.y, 4, o.x, o.y, 76); g.addColorStop(0, 'rgba(255,180,70,0.8)'); g.addColorStop(1, 'rgba(255,180,70,0)'); c.fillStyle = g; ell(c, o.x, o.y, 76, 76); c.fill(); }
    c.fillStyle = m === 'dark' ? '#4b5563' : '#7a4a21'; c.beginPath(); c.moveTo(o.x - 24, o.y - 28); c.lineTo(o.x + 24, o.y - 28); c.lineTo(o.x + 14, o.y - 44); c.lineTo(o.x - 14, o.y - 44); c.closePath(); c.fill();
    c.fillStyle = m === 'dark' ? '#9aa3ad' : '#ffe3a3'; rr(c, o.x - 19, o.y - 28, 38, 52, 10); c.fill();
    c.fillStyle = m === 'dark' ? '#5c6470' : o.main; ell(c, o.x, o.y - 2, 9, 16); c.fill();
    c.fillStyle = m === 'dark' ? '#4b5563' : '#7a4a21'; rr(c, o.x - 23, o.y + 24, 46, 12, 5); c.fill(); },
  umbrella(c, o) { shadow(c, o.x, o.y + 150, 120);
    line(c, o.x, o.y - 6, o.x + 6, o.y + 148, 6, '#5b4028');
    for (let i = 0; i < 6; i++) { const a0 = Math.PI + i * Math.PI / 6, a1 = Math.PI + (i + 1) * Math.PI / 6;
      c.fillStyle = i % 2 ? '#f6ead2' : o.main; c.beginPath(); c.moveTo(o.x, o.y - 58);
      c.lineTo(o.x + Math.cos(a0) * 96, o.y + Math.sin(a0) * 62 + 26); c.lineTo(o.x + Math.cos(a1) * 96, o.y + Math.sin(a1) * 62 + 26); c.closePath(); c.fill(); }
    line(c, o.x, o.y - 58, o.x, o.y - 78, 5, '#5b4028');
    c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2.4;
    for (let i = 0; i < 6; i++) { const x = o.x - 80 + i * 32; c.beginPath(); c.moveTo(x, o.y - 18); c.lineTo(x - 4, o.y + 2); c.stroke(); } },
  grandma(c, o) { person(c, o.x, o.y, 1.06, '#f2c29b', '#5b3a8a', o.main, { bun: true, trousers: '#33302e' }); },
  mit(c, o) { person(c, o.x, o.y, 0.86, '#e8a97e', '#0e7c86', o.main, { cap: true, reach: true, trousers: '#274156' }); },
  price(c, o, m) { shadow(c, o.x, o.y + 96, 96);
    line(c, o.x - 30, o.y + 96, o.x - 12, o.y + 30, 7, '#5b4028'); line(c, o.x + 30, o.y + 96, o.x + 12, o.y + 30, 7, '#5b4028');
    c.fillStyle = m === 'dark' ? '#aeb6bf' : o.main; rr(c, o.x - 62, o.y - 52, 124, 96, 8); c.fill();
    c.strokeStyle = '#c99700'; c.lineWidth = 4; rr(c, o.x - 62, o.y - 52, 124, 96, 8); c.stroke();
    text(c, 'CAM', o.x, o.y - 26, 30, m === 'dark' ? '#4b5563' : '#fff3d6');
    text(c, '20K', o.x, o.y + 8, 38, m === 'dark' ? '#4b5563' : '#ffd23f');
    text(c, 'ngot lam!', o.x, o.y + 32, 15, '#d8e8d8', 'center', 'italic'); },
  scale(c, o) { line(c, o.x, o.y + 34, o.x, o.y - 44, 6, '#6e563e');
    line(c, o.x - 58, o.y - 40, o.x + 58, o.y - 48, 5, o.main);
    for (const [dx, dy] of [[-58, -40], [58, -48]]) {
      line(c, o.x + dx, o.y + dy, o.x + dx - 22, o.y + dy + 34, 2.2, '#6e563e');
      line(c, o.x + dx, o.y + dy, o.x + dx + 22, o.y + dy + 34, 2.2, '#6e563e');
      c.fillStyle = o.main; c.beginPath(); c.arc(o.x + dx, o.y + dy + 34, 26, 0.12, Math.PI - 0.12); c.closePath(); c.fill(); }
    fruitPile(c, o.x - 58, o.y - 2, '#f77f00', 4, 11);
    c.fillStyle = '#4a4a4a'; rr(c, o.x + 44, o.y - 26, 26, 20, 4); c.fill(); text(c, '1kg', o.x + 57, o.y - 16, 12, '#fff');
    c.fillStyle = '#6e563e'; rr(c, o.x - 30, o.y + 30, 60, 12, 5); c.fill(); },
  teapot(c, o) { c.fillStyle = o.main; ell(c, o.x, o.y + 12, 36, 28); c.fill();
    c.beginPath(); c.moveTo(o.x + 30, o.y + 4); c.lineTo(o.x + 58, o.y - 14); c.lineTo(o.x + 34, o.y + 20); c.closePath(); c.fill();
    c.strokeStyle = o.main; c.lineWidth = 8; c.beginPath(); c.arc(o.x - 38, o.y + 8, 17, Math.PI * 0.5, Math.PI * 1.55); c.stroke();
    c.fillStyle = '#20312b'; ell(c, o.x, o.y - 18, 15, 8); c.fill(); ell(c, o.x, o.y - 26, 7, 7); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 3;
    for (const dx of [-8, 8]) { c.beginPath(); c.moveTo(o.x + dx, o.y - 34); c.quadraticCurveTo(o.x + dx - 8, o.y - 52, o.x + dx, o.y - 68); c.stroke(); }
    c.fillStyle = '#f6ead2'; ell(c, o.x + 44, o.y + 34, 13, 9); c.fill(); ell(c, o.x - 46, o.y + 34, 13, 9); c.fill(); },
  mango(c, o) { shadow(c, o.x, o.y + 44, 130);
    c.fillStyle = '#8a5a33'; rr(c, o.x - 66, o.y + 8, 132, 38, 6); c.fill();
    c.strokeStyle = 'rgba(60,35,18,0.55)'; c.lineWidth = 3; line(c, o.x - 66, o.y + 26, o.x + 66, o.y + 26, 3, 'rgba(60,35,18,0.55)');
    fruitPile(c, o.x, o.y + 6, o.main, 11, 17); },
  flowers(c, o) { shadow(c, o.x, o.y + 66, 84);
    c.fillStyle = '#38618c'; c.beginPath(); c.moveTo(o.x - 34, o.y + 6); c.lineTo(o.x + 34, o.y + 6); c.lineTo(o.x + 26, o.y + 64); c.lineTo(o.x - 26, o.y + 64); c.closePath(); c.fill();
    c.fillStyle = '#2c4f73'; rr(c, o.x - 37, o.y - 2, 74, 13, 5); c.fill();
    const cols = [o.main, '#ffd23f', '#ef476f', o.main, '#ff8fab', '#ffd23f', o.main];
    for (let i = 0; i < 7; i++) { const x = o.x - 36 + i * 12, y = o.y - 26 - (i % 3) * 13;
      line(c, x, o.y + 4, x, y + 8, 3.4, '#2e6b34');
      for (let p = 0; p < 5; p++) { const a = p / 5 * Math.PI * 2; c.fillStyle = cols[i]; ell(c, x + Math.cos(a) * 9, y + Math.sin(a) * 9, 8, 8); c.fill(); }
      c.fillStyle = '#fff3d6'; ell(c, x, y, 6, 6); c.fill(); } },
  oranges(c, o) { shadow(c, o.x, o.y + 58, 190);
    c.fillStyle = '#9a6838'; rr(c, o.x - 92, o.y - 6, 184, 66, 7); c.fill();
    c.strokeStyle = 'rgba(60,35,18,0.6)'; c.lineWidth = 4;
    for (const dy of [14, 36]) line(c, o.x - 92, o.y + dy, o.x + 92, o.y + dy, 4, 'rgba(60,35,18,0.6)');
    for (const dx of [-60, 0, 60]) line(c, o.x + dx, o.y - 6, o.x + dx, o.y + 60, 4, 'rgba(60,35,18,0.45)');
    text(c, 'CAM', o.x, o.y + 38, 26, '#5d3a1a');
    fruitPile(c, o.x, o.y - 8, o.main, 15, 20); },
  cat(c, o) { shadow(c, o.x, o.y + 52, 96);
    c.strokeStyle = o.main; c.lineWidth = 13; c.lineCap = 'round';
    c.beginPath(); c.moveTo(o.x + 34, o.y + 38); c.quadraticCurveTo(o.x + 74, o.y + 30, o.x + 66, o.y - 22); c.stroke();
    c.fillStyle = o.main; ell(c, o.x, o.y + 22, 40, 32); c.fill(); ell(c, o.x - 8, o.y - 22, 27, 24); c.fill();
    for (const dx of [-24, 8]) { c.beginPath(); c.moveTo(o.x + dx, o.y - 40); c.lineTo(o.x + dx + 8, o.y - 62); c.lineTo(o.x + dx + 18, o.y - 38); c.closePath(); c.fill(); }
    c.fillStyle = 'rgba(255,245,225,0.9)'; ell(c, o.x - 8, o.y + 30, 20, 20); c.fill();
    c.strokeStyle = 'rgba(90,45,15,0.65)'; c.lineWidth = 4;
    for (const dx of [-18, 2, 22]) { c.beginPath(); c.moveTo(o.x + dx, o.y + 2); c.lineTo(o.x + dx - 4, o.y + 26); c.stroke(); }
    c.fillStyle = '#2b2118'; ell(c, o.x - 18, o.y - 24, 3.4, 4.6); c.fill(); ell(c, o.x + 2, o.y - 24, 3.4, 4.6); c.fill();
    c.fillStyle = '#e56b8a'; ell(c, o.x - 8, o.y - 14, 4.4, 3.2); c.fill();
    c.strokeStyle = 'rgba(60,40,25,0.7)'; c.lineWidth = 1.8;
    for (const s of [-1, 1]) for (const dy of [-12, -7]) line(c, o.x - 8 + s * 12, o.y + dy, o.x - 8 + s * 32, o.y + dy - 3, 1.8, 'rgba(60,40,25,0.7)'); },
  basket(c, o) { shadow(c, o.x, o.y + 52, 130);
    c.strokeStyle = '#7d5736'; c.lineWidth = 7; c.beginPath(); c.arc(o.x, o.y - 6, 52, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    c.fillStyle = o.main; c.beginPath(); c.moveTo(o.x - 66, o.y - 8); c.lineTo(o.x + 66, o.y - 8); c.lineTo(o.x + 50, o.y + 50); c.lineTo(o.x - 50, o.y + 50); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(80,50,22,0.55)'; c.lineWidth = 3;
    for (let i = 0; i < 4; i++) line(c, o.x - 62 + i * 4, o.y + 6 + i * 13, o.x + 62 - i * 4, o.y + 6 + i * 13, 3, 'rgba(80,50,22,0.55)');
    for (let i = -3; i <= 3; i++) line(c, o.x + i * 18, o.y - 8, o.x + i * 14, o.y + 50, 3, 'rgba(80,50,22,0.4)');
    fruitPile(c, o.x, o.y - 10, '#f77f00', 7, 15); },
  jar(c, o) { shadow(c, o.x, o.y + 62, 92);
    c.fillStyle = o.main; c.beginPath(); c.moveTo(o.x - 20, o.y - 52); c.lineTo(o.x + 20, o.y - 52);
    c.quadraticCurveTo(o.x + 46, o.y - 6, o.x + 38, o.y + 34); c.quadraticCurveTo(o.x + 30, o.y + 62, o.x, o.y + 62);
    c.quadraticCurveTo(o.x - 30, o.y + 62, o.x - 38, o.y + 34); c.quadraticCurveTo(o.x - 46, o.y - 6, o.x - 20, o.y - 52); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255,255,255,0.4)'; ell(c, o.x - 18, o.y + 2, 9, 30); c.fill();
    c.fillStyle = '#3d2c4a'; ell(c, o.x, o.y - 52, 22, 8); c.fill();
    c.strokeStyle = '#ffd23f'; c.lineWidth = 4; c.beginPath(); c.moveTo(o.x - 40, o.y + 16); c.quadraticCurveTo(o.x, o.y + 30, o.x + 40, o.y + 16); c.stroke(); },
  bicycle(c, o) { shadow(c, o.x, o.y + 74, 130);
    c.strokeStyle = '#2f2a26'; c.lineWidth = 5;
    ell(c, o.x - 44, o.y + 44, 30, 30); c.stroke(); ell(c, o.x + 46, o.y + 44, 30, 30); c.stroke();
    c.lineWidth = 2; for (const wx of [-44, 46]) for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; line(c, o.x + wx - Math.cos(a) * 28, o.y + 44 - Math.sin(a) * 28, o.x + wx + Math.cos(a) * 28, o.y + 44 + Math.sin(a) * 28, 1.6, 'rgba(60,55,50,0.7)'); }
    c.strokeStyle = o.main; c.lineWidth = 6; c.lineCap = 'round';
    line(c, o.x - 44, o.y + 44, o.x - 6, o.y - 8, 6, o.main); line(c, o.x - 6, o.y - 8, o.x + 34, o.y - 4, 6, o.main);
    line(c, o.x + 34, o.y - 4, o.x + 46, o.y + 44, 6, o.main); line(c, o.x - 6, o.y - 8, o.x + 8, o.y + 44, 6, o.main);
    line(c, o.x + 8, o.y + 44, o.x - 44, o.y + 44, 5, o.main); line(c, o.x + 34, o.y - 4, o.x + 40, o.y - 34, 5, o.main);
    line(c, o.x + 26, o.y - 38, o.x + 54, o.y - 32, 6, '#2f2a26'); line(c, o.x - 20, o.y - 18, o.x + 4, o.y - 18, 8, '#5d3a1a');
    c.fillStyle = '#b07d3c'; rr(c, o.x + 34, o.y - 16, 40, 30, 5); c.fill(); fruitPile(c, o.x + 54, o.y - 16, '#f77f00', 4, 10); },
};

// Draw one panel. changed=true applies each diff's transformation to its object.
export function drawPanel(c, scene, diffs, changed, seed) {
  c.save(); c.beginPath(); c.rect(0, 0, PANEL_W, PANEL_H); c.clip();
  drawBackdrop(c, scene, seed);
  const byObject = new Map(diffs.map((d) => [d.objectId, d]));
  // back-to-front by height, except the SAU sign: it hangs in front of the
  // awning, so it is painted last and its lettering stays clean ASCII
  const order = [...OBJECTS].sort((a, b) => a.y - b.y)
    .sort((a, b) => (a.id === 'sign' ? 1 : 0) - (b.id === 'sign' ? 1 : 0));
  for (const base of order) {
    const d = changed ? byObject.get(base.id) : null;
    if (d && d.kind === 'VANISHED') continue;
    const o = { ...base };
    let mode = 'normal';
    c.save();
    if (d) {
      if (d.kind === 'RECOLOUR') o.main = base.alt;
      if (d.kind === 'LIT-OUT') { mode = 'dark'; o.main = '#6b7280'; }
      if (d.kind === 'MOVED') c.translate(base.x < PANEL_W / 2 ? 150 : -150, 0);
      if (d.kind === 'SWAPPED') c.translate(PANEL_W - 2 * base.x, 0);
      if (d.kind === 'GROWN') { const k = (base.id === 'mit' || base.id === 'grandma') ? 1.24 : 1.38;
        c.translate(base.x, base.y); c.scale(k, k); c.translate(-base.x, -base.y); }
    }
    DRAW[base.id](c, o, mode);
    c.restore();
  }
  drawWeather(c, scene, seed);
  grain(c, seed + 5, 200, PANEL_W, PANEL_H, 0.07);
  // repaint the sign over weather/grain: no rain stroke or grain speck may
  // land on the lettering and fake an accent on the plain-ASCII SAU
  const signBase = objectById.sign, signDiff = changed ? byObject.get('sign') : null;
  if (!signDiff || signDiff.kind !== 'VANISHED') {
    const o = { ...signBase };
    c.save();
    if (signDiff) {
      if (signDiff.kind === 'RECOLOUR') o.main = signBase.alt;
      if (signDiff.kind === 'LIT-OUT') o.main = '#6b7280';
      if (signDiff.kind === 'MOVED') c.translate(signBase.x < PANEL_W / 2 ? 150 : -150, 0);
      if (signDiff.kind === 'SWAPPED') c.translate(PANEL_W - 2 * signBase.x, 0);
      if (signDiff.kind === 'GROWN') { c.translate(signBase.x, signBase.y); c.scale(1.38, 1.38); c.translate(-signBase.x, -signBase.y); }
    }
    DRAW.sign(c, o, 'normal');
    c.restore();
  }
  c.restore();
}
export { objectById };
