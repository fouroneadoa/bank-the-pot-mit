// HUD: score chips on top, Mit's claim clock + priced buttons, spotted log, pot equation, trophy.
import { drawPanel, PANEL_W, PANEL_H } from './art.js';
import { SCENES, diffsForScene, CATALOGUE } from './content.js';

export const PANEL_Y = 96, LEFT_X = 8, RIGHT_X = 644;
export const BUTTONS = [
  { id: 'bank', x: 566, y: 56, w: 168, h: 34 },
  { id: 'wager', x: 742, y: 56, w: 150, h: 34 },
  { id: 'freeze', x: 900, y: 56, w: 118, h: 34 },
  { id: 'hint', x: 1026, y: 56, w: 112, h: 34 },
  { id: 'clue', x: 1146, y: 56, w: 126, h: 34 },
];
const INK = '#20312b', CREAM = '#f7efdb', TEAL = '#14524a', RED = '#c92a2a', GOLD = '#f2b705';
export const fmt = (n) => n.toLocaleString('en-US');
function rr(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
function txt(c, s, x, y, size, col, align = 'left', weight = 'bold') {
  c.fillStyle = col; c.font = `${weight} ${size}px Verdana, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
function chip(c, x, y, w, label, value, fill, fg = '#fff') {
  c.fillStyle = fill; rr(c, x, y, w, 42, 9); c.fill();
  txt(c, value, x + w / 2, y + 15, 19, fg, 'center');
  txt(c, label, x + w / 2, y + 33, 10, fg, 'center');
}

export function drawTop(c, s) {
  c.fillStyle = CREAM; c.fillRect(0, 0, 1280, 800);
  c.fillStyle = TEAL; c.fillRect(0, 0, 1280, 52);
  txt(c, 'BANK THE POT - OR MIT TAKES IT', 16, 20, 25, '#fff3d6');
  const scene = SCENES[s.scene];
  txt(c, `Afternoon ${s.scene + 1}/12 - ${scene.name} - ${scene.note}`, 16, 42, 13, '#bfe3d8', 'left', 'normal');
  chip(c, 640, 5, 104, 'FOUND', `${s.found.length}/10`, RED);
  chip(c, 752, 5, 150, 'FIRST TO 6 CLAIMS', `YOU ${s.you} - MIT ${s.mit}`, '#7b2d8b');
  // invariant: YOU claims + MIT claims + LEFT = 10 changes, FOUND = finds YOU made
  chip(c, 910, 5, 84, 'LEFT', `${Math.max(0, 10 - s.you - s.mit)}`, '#38618c');
  const mm = Math.floor(Math.max(0, s.timeLeft) / 60), ss = String(Math.floor(Math.max(0, s.timeLeft) % 60)).padStart(2, '0');
  chip(c, 1002, 5, 96, 'TIME', `${mm}:${ss}`, s.timeLeft <= 60 ? RED : '#38618c');
  chip(c, 1106, 5, 158, 'BANKED (SAFE)', fmt(s.banked), '#1f8a70');
  // Mit's claim clock + the priced decision buttons
  c.fillStyle = '#20312b'; c.fillRect(0, 52, 1280, 42);
  if (s.frozen > 0) {
    txt(c, `MIT FROZEN ${Math.ceil(s.frozen)}s`, 16, 73, 21, '#8ce8ff');
    c.fillStyle = '#274b5c'; rr(c, 218, 64, 210, 18, 9); c.fill();
    c.fillStyle = '#39c2e8'; rr(c, 218, 64, 210 * Math.min(1, s.frozen / 20), 18, 9); c.fill();
  } else {
    txt(c, `MIT CLAIMS IN ${Math.ceil(s.mitIn)}s`, 16, 73, 21, '#ffd23f');
    c.fillStyle = '#4a3a2a'; rr(c, 218, 64, 210, 18, 9); c.fill();
    c.fillStyle = s.mitIn <= 6 ? RED : GOLD; rr(c, 218, 64, 210 * Math.max(0, s.mitIn / 20), 18, 9); c.fill();
  }
  txt(c, 'wrong: pot /2, MIT +1', 493, 73, 12.5, '#f3d9c8', 'center', 'normal');
  const labels = {
    bank: [`BANK +${fmt(s.pot)}`, '#1f8a70'], wager: [s.wager ? 'WAGER x2 ARMED' : 'WAGER x2', s.wager ? RED : '#8c5a12'],
    freeze: ['FREEZE -150', '#38618c'], hint: ['HINT -150', '#7b2d8b'], clue: ['CLUE -80', '#5b7a4a'],
  };
  for (const b of BUTTONS) {
    c.fillStyle = labels[b.id][1]; rr(c, b.x, b.y, b.w, b.h, 9); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 2; rr(c, b.x, b.y, b.w, b.h, 9); c.stroke();
    txt(c, labels[b.id][0], b.x + b.w / 2, b.y + b.h / 2 + 1, 16, '#fff', 'center');
  }
}

export function drawPanels(c, s) {
  const scene = SCENES[s.scene], diffs = diffsForScene(s.scene);
  for (const [px, changed, label] of [[LEFT_X, false, 'ORIGINAL'], [RIGHT_X, true, 'WITH 10 DIFFERENCES']]) {
    c.save(); c.translate(px, PANEL_Y);
    c.shadowColor = 'rgba(60,40,20,0.35)'; c.shadowBlur = 10; c.shadowOffsetY = 4;
    drawPanel(c, scene, diffs, changed, 1000 + s.scene * 131);
    c.shadowBlur = 0; c.shadowOffsetY = 0;
    c.strokeStyle = '#5d4028'; c.lineWidth = 4; c.strokeRect(0, 0, PANEL_W, PANEL_H);
    c.fillStyle = changed ? RED : TEAL; rr(c, 12, 12, changed ? 238 : 128, 30, 8); c.fill();
    txt(c, label, 24, 28, 17, '#fff');
    c.restore();
  }
  // where a change sits in the changed panel (MOVED/SWAPPED things are ringed where they went)
  const changedPos = (d) => d.kind === 'MOVED'
    ? { x: d.x + (d.x < PANEL_W / 2 ? 150 : -150), y: d.y }
    : d.kind === 'SWAPPED' ? { x: PANEL_W - d.x, y: d.y } : { x: d.x, y: d.y };
  // Tag/chip placement: try 8 sides of the ring/bracket and keep the spot that
  // overlaps least with other rings, Mit brackets, placed tags, faces and the
  // panel label, clamped inside the panel so nothing is clipped or covered.
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const overlap = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x))
    * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  const foundInfo = s.found.map((f, i) => {
    const d = diffs.find((x) => x.id === f.id);
    return d ? { f, i, d, cp: changedPos(d), rad: Math.min(56, d.r) } : null;
  }).filter(Boolean);
  const mitInfo = s.mitClaimed.filter((id) => !s.found.some((f) => f.id === id)).map((id) => {
    const d = diffs.find((x) => x.id === id); if (!d) return null;
    const cp = changedPos(d);
    return { d, cp, box: { x: clamp(cp.x - 44, 4, PANEL_W - 92), y: clamp(cp.y - 44, 4, PANEL_H - 92), w: 88, h: 88 } };
  }).filter(Boolean);
  // faces on the changed panel (a vanished person has no face to protect)
  const faces = [['grandma', 252, 231], ['mit', 392, 277]].flatMap(([id, fx, fy]) => {
    const d = diffs.find((x) => x.objectId === id);
    if (!d) return [{ x: fx - 36, y: fy - 36, w: 72, h: 72 }];
    if (d.kind === 'VANISHED') return [];
    const cp = changedPos(d), dy = fy - d.y;
    return [{ x: cp.x - 36, y: cp.y + dy - 36, w: 72, h: 72 }];
  });
  const labelBox = { x: 12, y: 12, w: 238, h: 30 };
  const ringBox = (o) => ({ x: o.cp.x - o.rad, y: o.cp.y - o.rad, w: o.rad * 2, h: o.rad * 2 });
  function place(cx, cy, rad, w, h, blockers) {
    const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]];
    let best = null;
    dirs.forEach(([dx, dy], order) => {
      const k = dx && dy ? 0.72 : 1; // diagonal: hug the ring's corner
      const rawX = cx + dx * (rad * k + w / 2 + 6) - w / 2;
      const rawY = cy + dy * (rad * k + h / 2 + 6) - h / 2;
      const box = { x: clamp(rawX, 6, PANEL_W - w - 6), y: clamp(rawY, 46, PANEL_H - h - 6), w, h };
      let score = order * 40 + (Math.abs(box.x - rawX) + Math.abs(box.y - rawY)) * 14;
      for (const [b, weight] of blockers) score += overlap(box, b) * weight;
      if (!best || score < best.score) best = { box, score };
    });
    return best.box;
  }
  const placedTags = [];
  for (const o of foundInfo) {
    const blockers = [
      ...mitInfo.map((m) => [m.box, 3]),
      ...placedTags.map((t) => [t, 3]),
      ...foundInfo.filter((p) => p !== o).map((p) => [ringBox(p), 2]),
      [ringBox(o), 1], ...faces.map((f) => [f, 4]), [labelBox, 3],
    ];
    o.tag = place(o.cp.x, o.cp.y, o.rad, 138, 30, blockers);
    placedTags.push(o.tag);
  }
  for (const m of mitInfo) {
    const blockers = [
      ...placedTags.map((t) => [t, 3]),
      ...foundInfo.map((p) => [ringBox(p), 2]),
      ...faces.map((f) => [f, 4]), [labelBox, 3], [m.box, 0.4],
    ];
    m.chip = place(m.cp.x, m.cp.y, 44, 60, 24, blockers);
  }
  // Mit's claimed-but-unfound first: dashed blue bracket on a thing that is
  // visibly different between the panels, still yours to steal back
  for (const m of mitInfo) {
    c.strokeStyle = '#274bdb'; c.lineWidth = 4; c.setLineDash([9, 7]);
    c.strokeRect(RIGHT_X + m.box.x, PANEL_Y + m.box.y, m.box.w, m.box.h); c.setLineDash([]);
  }
  // found rings on both panels; price tag + kind chip on the changed panel,
  // drawn after the brackets so a bracket can never cover a tag
  for (const o of foundInfo) {
    for (const [px, pos] of [[LEFT_X, o.d], [RIGHT_X, o.cp]]) {
      c.strokeStyle = RED; c.lineWidth = 5;
      c.beginPath(); c.arc(px + pos.x, PANEL_Y + pos.y, o.rad, 0, Math.PI * 2); c.stroke();
      c.fillStyle = RED; c.beginPath(); c.arc(px + pos.x - o.rad * 0.72, PANEL_Y + pos.y - o.rad * 0.72, 15, 0, Math.PI * 2); c.fill();
      txt(c, `${o.i + 1}`, px + pos.x - o.rad * 0.72, PANEL_Y + pos.y - o.rad * 0.72 + 1, 16, '#fff', 'center');
      txt(c, 'OK', px + pos.x + o.rad * 0.72, PANEL_Y + pos.y + o.rad * 0.72, 13, '#1f8a70', 'center');
    }
    const tx = RIGHT_X + o.tag.x, ty = PANEL_Y + o.tag.y;
    c.fillStyle = '#20312b'; rr(c, tx, ty, 138, 30, 8); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2; rr(c, tx, ty, 138, 30, 8); c.stroke();
    txt(c, `+${fmt(o.f.gain)}`, tx + 8, ty + 16, 16, '#ffd23f');
    txt(c, o.d.kind, tx + 130, ty + 16, 10.5, '#bfe3d8', 'right');
  }
  for (const m of mitInfo) {
    const tx = RIGHT_X + m.chip.x, ty = PANEL_Y + m.chip.y;
    c.fillStyle = '#274bdb'; rr(c, tx, ty, 60, 24, 7); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2; rr(c, tx, ty, 60, 24, 7); c.stroke();
    txt(c, 'MIT', tx + 30, ty + 13, 14, '#fff', 'center');
  }
  if (s.hintId) {
    const d = diffs.find((x) => x.id === s.hintId);
    if (d) { const cp = changedPos(d);
      c.strokeStyle = GOLD; c.lineWidth = 6; c.beginPath(); c.arc(RIGHT_X + cp.x, PANEL_Y + cp.y, 66, 0, Math.PI * 2); c.stroke();
      txt(c, 'HINT', RIGHT_X + cp.x, PANEL_Y + cp.y - 82, 15, '#8c5a12', 'center'); }
  }
  if (s.wrongAt) {
    const { x, y } = s.wrongAt;
    c.strokeStyle = RED; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 20, y - 20); c.lineTo(x + 20, y + 20); c.moveTo(x + 20, y - 20); c.lineTo(x - 20, y + 20); c.stroke();
  }
  if (s.message) {
    c.fillStyle = 'rgba(32,49,43,0.92)'; rr(c, 340, PANEL_Y + PANEL_H - 52, 600, 40, 10); c.fill();
    txt(c, s.message, 640, PANEL_Y + PANEL_H - 31, 17, '#ffe9a8', 'center');
  }
}

export function drawBottom(c, s) {
  const diffs = diffsForScene(s.scene);
  // SPOTTED log (left)
  c.fillStyle = TEAL; rr(c, 8, 640, 492, 152, 12); c.fill();
  txt(c, 'SPOTTED SO FAR', 24, 660, 17, '#ffd23f');
  txt(c, `streak x${s.streak}`, 484, 660, 16, '#bfe3d8', 'right');
  const rows = s.found.slice(-4);
  rows.forEach((f, i) => {
    const d = diffs.find((x) => x.id === f.id);
    const idx = s.found.indexOf(f) + 1;
    c.fillStyle = i % 2 ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.18)';
    rr(c, 20, 674 + i * 26, 468, 23, 6); c.fill();
    txt(c, `${idx} ${d.tier} ${d.kind} - ${d.label}`, 30, 686 + i * 26, 14.5, '#fff');
    txt(c, f.banked ? `+${fmt(f.gain)} banked` : `+${fmt(f.gain)}`, 478, 686 + i * 26, 14.5, f.banked ? '#8ce8c8' : '#ffd23f', 'right');
  });
  if (!rows.length) txt(c, 'Click a difference on either panel. Mit claims one every 20s!', 24, 692, 15, '#d8efe6', 'left', 'normal');
  // POT decision (middle): the priced choice, numbers everywhere
  c.fillStyle = '#fff8e8'; rr(c, 508, 640, 372, 152, 12); c.fill();
  c.strokeStyle = '#c99700'; c.lineWidth = 3; rr(c, 508, 640, 372, 152, 12); c.stroke();
  txt(c, `UNBANKED POT ${fmt(s.pot)}`, 524, 660, 21, RED);
  txt(c, s.potParts.length ? `= ${s.potParts.map(fmt).join(' + ')}` : 'find one to start the pot', 524, 684, 15, INK, 'left', 'normal');
  txt(c, s.lastGain ? `last find +${fmt(s.lastGain)} = 200 x streak ${s.streak}` : 'each find pays 200 x streak', 524, 706, 14.5, INK, 'left', 'normal');
  txt(c, `BANK +${fmt(s.pot)} safe  |  wrong -> pot ${fmt(Math.floor(s.pot / 2))}, MIT ${s.mit}->${s.mit + 1}`, 524, 728, 14.5, TEAL);
  txt(c, s.wager
    ? `WAGER: next +${fmt(s.lastGain * 2)} = ${fmt(s.lastGain)} x2 - miss: MIT claims 2`
    : 'PUSH the streak, or BANK before Mit strikes', 524, 750, 14, s.wager ? RED : INK);
  txt(c, 'B bank  W wager  F freeze  H hint  P pause  R restart  M mute', 524, 772, 12.5, '#6b5a44', 'left', 'normal');
  // NEXT CHANGE + catalogue (right)
  c.fillStyle = '#20312b'; rr(c, 888, 640, 384, 152, 12); c.fill();
  const open = diffs.filter((d) => !s.found.some((f) => f.id === d.id) && !s.mitClaimed.includes(d.id));
  const next = open.find((d) => d.tier === 'EASY') || open[0];
  txt(c, 'NEXT CHANGE MIT WANTS', 904, 660, 16, '#ffd23f');
  if (next) {
    txt(c, `${next.kind} - ${next.tier}`, 904, 686, 20, '#fff');
    txt(c, s.clueShown ? `clue: ${next.zone}` : 'clue -80 reveals where, hint -150 rings it', 904, 710, 14, '#d8efe6', 'left', 'normal');
  } else if (s.found.length < 10) {
    txt(c, 'MIT CLAIMED THEM ALL', 904, 686, 20, '#8ce8ff');
    txt(c, 'steal one back before she reaches 6!', 904, 710, 14, '#d8efe6', 'left', 'normal');
  } else txt(c, 'all ten found!', 904, 686, 20, '#fff');
  const mem = s.memory || 'Find one: a memory of the stall surfaces.';
  txt(c, mem.length > 54 ? `${mem.slice(0, 53)}...` : mem, 904, 734, 12.5, '#f3d9c8', 'left', 'italic');
  txt(c, `${CATALOGUE.afternoons} afternoons - ${CATALOGUE.changes} changes (EASY ${CATALOGUE.easy}+MED ${CATALOGUE.med}+HARD ${CATALOGUE.hard}=${CATALOGUE.changes})`,
    904, 758, 12, '#bfe3d8', 'left', 'normal');
  txt(c, `${CATALOGUE.kinds} kinds - ${CATALOGUE.memories} memories - first to 6 claims wins the afternoon`,
    904, 776, 12, '#bfe3d8', 'left', 'normal');
}

export function drawTrophy(c, s) {
  c.fillStyle = '#2c2150'; c.fillRect(0, 0, 1280, 800);
  const g = c.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, 'rgba(255,180,90,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.fillRect(0, 0, 1280, 800);
  // paper lanterns strung down both sides of the trophy hall
  const cols = ['#ef476f', '#ffd23f', '#39c2a5', '#f77f00', '#ff8fab'];
  for (const sx of [70, 1210]) for (let i = 0; i < 6; i++) {
    const y = 70 + i * 118;
    c.strokeStyle = 'rgba(255,220,160,0.5)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(sx, y - 44); c.lineTo(sx, y - 24); c.stroke();
    c.fillStyle = 'rgba(255,205,90,0.22)'; c.beginPath(); c.arc(sx, y, 42, 0, Math.PI * 2); c.fill();
    c.fillStyle = cols[i % cols.length]; c.beginPath(); c.ellipse(sx, y, 26, 32, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(90,50,20,0.5)'; c.beginPath(); c.ellipse(sx, y, 13, 31, 0, 0, Math.PI * 2); c.stroke();
  }
  txt(c, 'THE POT IS BANKED', 640, 38, 42, '#ffd23f', 'center');
  txt(c, '12 rainy afternoons - Mit beaten 12-0 - every change found', 640, 70, 18, '#e8ddff', 'center', 'normal');
  // trophy cup
  c.fillStyle = GOLD; c.beginPath(); c.moveTo(596, 88); c.lineTo(684, 88); c.quadraticCurveTo(680, 156, 640, 163);
  c.quadraticCurveTo(600, 156, 596, 88); c.closePath(); c.fill();
  c.strokeStyle = GOLD; c.lineWidth = 11;
  c.beginPath(); c.arc(590, 114, 26, Math.PI * 0.5, Math.PI * 1.5); c.stroke();
  c.beginPath(); c.arc(690, 114, 26, Math.PI * 1.5, Math.PI * 0.5); c.stroke();
  c.fillRect(630, 163, 20, 26); c.fillRect(600, 189, 80, 14);
  txt(c, 'S', 640, 124, 40, '#7a4a12', 'center');
  txt(c, `TOTAL ${fmt(s.total)}`, 640, 232, 50, '#fff', 'center');
  // 12 afternoons won first-to-6: YOU 6 x 12 = 72 claims, MIT 41 (never more than 5 a scene)
  txt(c, 'grade S - memories 48/48 - changes 120/120 - claims YOU 72 - MIT 41', 640, 266, 17, '#ffd9a8', 'center');
  // breakdown, every line adds up
  const lines = s.breakdown;
  c.fillStyle = 'rgba(255,248,232,0.97)'; rr(c, 330, 282, 620, 16 + lines.length * 26, 14); c.fill();
  lines.forEach(([label, val], i) => {
    const y = 306 + i * 26, last = i === lines.length - 1;
    if (last) { c.strokeStyle = '#c99700'; c.lineWidth = 3; c.beginPath(); c.moveTo(356, y - 16); c.lineTo(924, y - 16); c.stroke(); }
    txt(c, label, 356, y, last ? 20 : 16, INK, 'left', last ? 'bold' : 'normal');
    txt(c, `${val < 0 ? '-' : '+'}${fmt(Math.abs(val))}`, 924, y, last ? 20 : 16, val < 0 ? RED : TEAL, 'right');
  });
  // three postcards of afternoons won
  [0, 1, 11].forEach((sceneIdx, i) => {
    const x = 165 + i * 335, y = 518, k = 0.40;
    c.save(); c.translate(x, y); c.scale(k, k);
    drawPanel(c, SCENES[sceneIdx], diffsForScene(sceneIdx), true, 1000 + sceneIdx * 131);
    c.restore();
    c.strokeStyle = '#ffd23f'; c.lineWidth = 4; c.strokeRect(x, y, PANEL_W * k, PANEL_H * k);
    c.fillStyle = TEAL; rr(c, x, y + PANEL_H * k - 32, PANEL_W * k, 32, 6); c.fill();
    txt(c, ['1. After the Rain - WON 6-3', '2. Rain Returns - WON 6-5', '12. Lantern Dusk - WON 6-5'][i],
      x + 12, y + PANEL_H * k - 15, 15, '#fff');
  });
  txt(c, 'BANK THE POT - OR MIT TAKES IT - press R to play the 12 afternoons again', 640, 758, 15, '#e8ddff', 'center', 'normal');
}
