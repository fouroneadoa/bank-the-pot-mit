// BANK THE POT - OR MIT TAKES IT: race Mit to 6 claims in each of 12 rainy afternoons.
// Mit claims the easiest change every 20s. Each find grows an unbanked pot (200 x streak);
// bank it safe, or push the streak and risk a wrong click halving it while Mit claims again.
import { SCENES, diffsForScene } from './content.js';
import { drawTop, drawPanels, drawBottom, drawTrophy, BUTTONS, PANEL_Y, LEFT_X, RIGHT_X, fmt } from './hud.js';
import { PANEL_W, PANEL_H } from './art.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
let audio = null, muted = false;
function beep(freq, dur = 0.12, type = 'sine', gain = 0.06) {
  if (muted) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.value = freq; g.gain.value = gain;
    o.connect(g).connect(audio.destination); o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur); o.stop(audio.currentTime + dur);
  } catch { /* sound is decoration */ }
}
const jingle = (notes) => notes.forEach((f, i) => setTimeout(() => beep(f, 0.16, 'triangle', 0.07), i * 95));

function freshState(scene = 0) {
  return {
    scene, found: [], mitClaimed: [], you: 0, mit: 0, streak: 0, pot: 0, potParts: [],
    banked: 0, lastGain: 0, wager: false, frozen: 0, mitIn: 20, timeLeft: 180,
    hintId: null, clueShown: false, memory: '', message: '', wrongAt: null,
    paused: false, over: false, won: false, spent: { hint: 0, freeze: 0, clue: 0 },
    bankedScenes: 0, scenesWon: 0, shot: null,
  };
}
let s = freshState(Math.min(11, Math.max(0, parseInt(params.get('scene') || '0', 10) || 0)));
try { s.banked = 0; } catch { /* fresh purse */ }

function diffs() { return diffsForScene(s.scene); }
function unfound() { return diffs().filter((d) => !s.found.some((f) => f.id === d.id)); }
function say(msg) { s.message = msg; }
function spend(kind, price) {
  if (s.banked < price) { say(`Need ${price} banked first - BANK the pot!`); beep(160, 0.15, 'square'); return false; }
  s.banked -= price; s.spent[kind] += price; return true;
}
function mitClaims(count = 1) {
  for (let i = 0; i < count; i++) {
    const target = unfound().filter((d) => !s.mitClaimed.includes(d.id))
      .sort((a, b) => ({ EASY: 0, MED: 1, HARD: 2 }[a.tier] - { EASY: 0, MED: 1, HARD: 2 }[b.tier]))[0];
    if (!target) return;
    s.mitClaimed.push(target.id); s.mit++;
    say(`Mit claimed the ${target.name}! Steal it back by finding it.`);
    beep(220, 0.18, 'sawtooth', 0.04);
    if (s.mit >= 6) endScene(false);
  }
}
function endScene(won) {
  if (s.over) return;
  s.over = true; s.won = won;
  if (won) { s.banked += s.pot; s.bankedScenes += s.pot; s.scenesWon++; s.pot = 0; s.potParts = []; jingle([523, 659, 784, 1046]); }
  say(won ? `You win ${SCENES[s.scene].name} ${s.you}-${s.mit}! Press N for the next afternoon.`
    : `Mit takes ${SCENES[s.scene].name} ${s.mit}-${s.you}. Press R to retry it.`);
}
function findDiff(d) {
  const stolen = s.mitClaimed.includes(d.id);
  s.streak++;
  const gain = s.wager ? s.lastGain * 2 : 200 * s.streak;
  s.wager = false; s.lastGain = gain; s.pot += gain; s.potParts.push(gain);
  s.found.push({ id: d.id, gain });
  // a claim transfers: YOU + MIT + LEFT stays 10 even when stealing one back
  if (stolen) { s.mitClaimed = s.mitClaimed.filter((id) => id !== d.id); s.mit--; }
  s.you++;
  s.hintId = null; s.clueShown = false; s.memory = d.memory;
  say(stolen ? `Stolen back! +${fmt(gain)} - ${d.label}.` : `+${fmt(gain)} - ${d.label}. Bank it or push?`);
  beep(520 + s.streak * 70, 0.14, 'triangle', 0.08);
  if (s.you >= 6 || s.found.length >= 10) endScene(s.you >= 6 || s.you > s.mit);
}
function wrongClick(x, y) {
  s.wrongAt = { x, y };
  const halved = Math.floor(s.pot / 2);
  say(`Wrong! Pot ${fmt(s.pot)} -> ${fmt(halved)}, streak lost, Mit claims one.`);
  s.pot = halved; s.potParts = halved ? [halved] : []; s.streak = 0;
  const claims = s.wager ? 2 : 1; s.wager = false;
  beep(140, 0.22, 'square', 0.06);
  mitClaims(claims);
}
function clickPanel(px, py) {
  if (s.over || s.paused) return;
  // a MOVED/SWAPPED thing can be clicked where it was or where it went, on either panel
  const hit = unfound().find((d) => {
    const cx = d.kind === 'MOVED' ? d.x + (d.x < 314 ? 150 : -150) : d.kind === 'SWAPPED' ? 628 - d.x : d.x;
    return Math.hypot(px - d.x, py - d.y) <= d.r || Math.hypot(px - cx, py - d.y) <= d.r;
  });
  if (hit) findDiff(hit);
  else wrongClick(px + (px < PANEL_W ? LEFT_X : RIGHT_X), py + PANEL_Y);
}
const ACTIONS = {
  bank() { if (s.pot > 0) { s.banked += s.pot; s.bankedScenes += s.pot; say(`Banked +${fmt(s.pot)}. Safe from Mit now.`); s.found.forEach((f) => { f.banked = true; }); s.pot = 0; s.potParts = []; s.streak = 0; jingle([659, 880]); } },
  wager() { if (s.lastGain > 0 && !s.wager) { s.wager = true; say(`Wager armed: next find +${fmt(s.lastGain * 2)}, a miss lets Mit claim 2.`); beep(880, 0.12, 'triangle'); } },
  freeze() { if (s.frozen <= 0 && spend('freeze', 150)) { s.frozen = 20; say('Mit frozen for 20s. Hunt in peace.'); beep(1180, 0.2, 'sine'); } },
  hint() { const t = unfound()[0]; if (t && spend('hint', 150)) { s.hintId = t.id; say('Hint ringed in gold on the changed panel.'); beep(990, 0.14); } },
  clue() { if (spend('clue', 80)) { s.clueShown = true; beep(760, 0.12); } },
};
function onClick(e) {
  const rect = canvas.getBoundingClientRect();
  const x = (e.clientX - rect.left) * 1280 / rect.width, y = (e.clientY - rect.top) * 800 / rect.height;
  const b = BUTTONS.find((bb) => x >= bb.x && x <= bb.x + bb.w && y >= bb.y && y <= bb.y + bb.h);
  if (b) { if (!s.over && !s.paused) ACTIONS[b.id](); return; }
  if (y >= PANEL_Y && y <= PANEL_Y + PANEL_H) {
    if (x >= LEFT_X && x <= LEFT_X + PANEL_W) clickPanel(x - LEFT_X, y - PANEL_Y);
    else if (x >= RIGHT_X && x <= RIGHT_X + PANEL_W) clickPanel(x - RIGHT_X, y - PANEL_Y);
  }
}
canvas.addEventListener('click', onClick);
addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'b') ACTIONS.bank(); else if (k === 'w') ACTIONS.wager();
  else if (k === 'f') ACTIONS.freeze(); else if (k === 'h') ACTIONS.hint();
  else if (k === 'c') ACTIONS.clue();
  else if (k === 'p') { s.paused = !s.paused; say(s.paused ? 'Paused - press P to hunt on.' : ''); }
  else if (k === 'm') { muted = !muted; say(muted ? 'Muted.' : 'Sound on.'); }
  else if (k === 'r') { const keep = s.banked; s = freshState(s.scene); s.banked = keep; }
  else if (k === 'n' && s.over && s.won && s.scene < 11) { const keep = s; s = freshState(keep.scene + 1); s.banked = keep.banked; s.bankedScenes = keep.bankedScenes; s.scenesWon = keep.scenesWon; s.spent = keep.spent; }
});

// ---- screenshot presets: exact mid-game states, every number audited ----
// Invariant per frame: YOU + MIT + LEFT = 10, FOUND = YOU, pot = sum of the
// current streak's gains (200 x streak step), log rows = YOU's finds in order.
//  shot 0: YOU 4 + MIT 3 + LEFT 3, pot 200+400+600+800 = 2,000, streak x4
//  shot 1: YOU 4 + MIT 5 + LEFT 1, find 1 banked earlier (+200), then a fresh
//          streak x3 pot 200+400+600 = 1,200; wrong -> pot 600, MIT 5->6
//  shot 2: YOU 5 + MIT 4 + LEFT 1, pot 200+400+600+800+1,000 = 3,000, streak
//          x5, wager next +2,000; wrong -> pot 1,500, MIT 4->5
//  shot 3: claims YOU 72 (6 x 12 scenes won) - MIT 41, TOTAL 19,130 adds up
// Mit's brackets only ever sit on things visibly different between the panels
// (vanished / lit-out / grown / swapped / recoloured / clearly moved).
const PRESETS = [
  { scene: 0,
    found: [['umbrella', 200], ['lamp', 400], ['kite', 600], ['awning', 800]],
    mit: ['lanterns', 'price', 'banana'], banked: 4740, timeLeft: 102, mitIn: 14 },
  { scene: 1,
    found: [['bicycle', 200, true], ['teapot', 200], ['tower', 400], ['jar', 600]],
    mit: ['mango', 'flowers', 'oranges', 'grandma', 'basket'], banked: 6340, timeLeft: 47, mitIn: 20 },
  { scene: 11,
    found: [['flowers', 200], ['teapot', 400], ['tower', 600], ['jar', 800], ['cat', 1000]],
    mit: ['mit', 'bicycle', 'grandma', 'mango'], banked: 15420, timeLeft: 31, mitIn: 9 },
];
function preset(shot) {
  if (shot === 3) {
    s = freshState(11); s.shot = 3;
    s.breakdown = [
      ['Banked in 11 afternoons', 15420], ['Final afternoon pot (200+400+600+800+1000)', 3000],
      ['Wager win bonus (last find 1000 x2)', 1000], ['Hints 3 x 150', -450],
      ['Freezes 2 x 150', -300], ['Clues 2 x 80', -160], ['Time bonus 62s x 10', 620],
      ['TOTAL', 19130],
    ];
    s.total = 19130; return;
  }
  const p = PRESETS[shot];
  s = freshState(p.scene); s.shot = shot;
  const byObject = Object.fromEntries(diffs().map((d) => [d.objectId, d]));
  s.found = p.found.map(([id, gain, banked]) => ({ id: byObject[id].id, gain, banked: !!banked }));
  s.mitClaimed = p.mit.map((id) => byObject[id].id);
  s.you = s.found.length; s.mit = s.mitClaimed.length;
  s.potParts = p.found.filter(([, , banked]) => !banked).map(([, gain]) => gain);
  s.pot = s.potParts.reduce((a, b) => a + b, 0);
  s.streak = s.potParts.length; s.lastGain = s.potParts[s.potParts.length - 1];
  s.banked = p.banked; s.timeLeft = p.timeLeft; s.mitIn = p.mitIn;
  s.frozen = shot === 1 ? 12 : 0;
  s.wager = shot !== 1;
  s.memory = byObject[p.found[p.found.length - 1][0]].memory;
  s.clueShown = shot === 1;
}
if (params.has('shot')) preset(Math.min(3, Math.max(0, parseInt(params.get('shot'), 10) || 0)));

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!s.paused && !s.over && s.shot === null) {
    s.timeLeft -= dt;
    if (s.frozen > 0) s.frozen -= dt;
    else { s.mitIn -= dt; if (s.mitIn <= 0) { s.mitIn = 20; mitClaims(1); } }
    if (s.timeLeft <= 0) { s.timeLeft = 0; endScene(s.you > s.mit); }
  }
  if (s.shot === 3) drawTrophy(ctx, s);
  else { drawTop(ctx, s); drawPanels(ctx, s); drawBottom(ctx, s); }
  if (s.shot === null) requestAnimationFrame(frame); // shot presets are one exact frozen frame
}
requestAnimationFrame(frame);

// Headless self-test: drives the real click/action handlers, result lands in the DOM.
if (params.has('selftest')) {
  const ds = diffs();
  const clickAt = (x, y) => onClick({ clientX: x, clientY: y });
  const rect = canvas.getBoundingClientRect();
  const sx = rect.width / 1280, sy = rect.height / 800;
  const clickCanvas = (x, y) => clickAt(rect.left + x * sx, rect.top + y * sy);
  clickCanvas(RIGHT_X + ds[0].x, PANEL_Y + ds[0].y);           // find 1 on changed panel
  clickCanvas(LEFT_X + ds[1].x, PANEL_Y + ds[1].y);            // find 2 on original panel
  const potBeforeBank = s.pot;
  ACTIONS.bank();
  s.banked += 1000; ACTIONS.hint(); ACTIONS.freeze(); ACTIONS.clue();
  clickCanvas(RIGHT_X + 560, PANEL_Y + 180);                   // a wrong click somewhere empty
  s.shot = 99; // freeze the frame so headless dump-dom can finish
  const result = { found: s.found.length, potBeforeBank, banked: s.banked, hint: !!s.hintId, frozen: s.frozen > 0, mit: s.mit, you: s.you };
  document.body.dataset.selftest = JSON.stringify(result);
  document.title = `SELFTEST ${JSON.stringify(result)}`;
}
window.__bankThePot = () => ({ scene: s.scene, found: s.found.length, you: s.you, mit: s.mit, pot: s.pot, banked: s.banked });
