// Postcard Twins — a spot-the-difference trip in six postcards.
//
// Two near-identical cards sit side by side; click a difference on
// either one. Journey mode gives each card its own clock, Rush runs
// one clock for the whole trip, Zen has no clock at all. Quick finds
// build a combo, every third combo step earns a time-freeze token,
// and the magnifier (L) shows both cards zoomed at once. Finishing
// a card earns its stamp in the strip along the bottom.

import { SCENES, TOTAL_DIFFS } from './scenes.js';
import { PANEL_W, PANEL_H, seeded } from './paint.js';
import {
  setMuted, isMuted, playFound, playWrong, playHint, playFreeze,
  playStamp, playFanfare, playTick,
} from './sound.js';

const W = 1280;
const H = 720;
const LEFT = { x: 30, y: 112 };
const RIGHT = { x: 678, y: 112 };
const MODES = {
  journey: { name: 'Journey', blurb: 'A clock for every card.\nHints refill as you travel.' },
  rush: { name: 'Rush', blurb: 'One 6-minute clock for\nall six cards. Mistakes sting.' },
  zen: { name: 'Zen', blurb: 'No clock, endless hints.\nJust you and the postcards.' },
};

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const announcer = document.getElementById('announcer');

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(`postcard-twins:${key}`);
      return v === null ? fallback : JSON.parse(v);
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(`postcard-twins:${key}`, JSON.stringify(value)); } catch { /* private mode */ }
  },
};

const game = {
  screen: 'title', // title | playing | cardDone | timeUp | win | paused
  mode: 'journey',
  level: 0,
  found: new Set(),
  stamps: new Set(),
  score: 0,
  scoreAtCardStart: 0,
  cardScores: [],
  combo: 0,
  bestCombo: 0,
  lastFindAt: -99,
  mistakes: 0,
  hintsUsed: 0,
  hints: 3,
  freezes: 0,
  frozenUntil: 0,
  timeLeft: 0,
  elapsed: 0,
  now: 0,
  message: '',
  messageUntil: 0,
  hintId: null,
  hintUntil: 0,
  wrongMark: null, // {x, y, until}
  shakeUntil: 0,
  lens: false,
  mouse: { x: -99, y: -99, panel: -1 },
  reticle: { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, active: false },
  buttons: [],
  unlocked: Math.min(store.get('unlocked', 0), SCENES.length - 1),
  best: store.get('best', 0),
  lastTickSecond: -1,
};

// Offscreen renders of the two cards, repainted when the card changes.
const cardCanvas = [document.createElement('canvas'), document.createElement('canvas')];
for (const cv of cardCanvas) { cv.width = PANEL_W; cv.height = PANEL_H; }

function scene() { return SCENES[game.level]; }
function remaining() { return scene().diffs.length - game.found.size; }
function frozen() { return game.now < game.frozenUntil; }

function paintCards() {
  const s = scene();
  const all = new Set(s.diffs.map((d) => d.id));
  s.paint(cardCanvas[0].getContext('2d'), new Set());
  s.paint(cardCanvas[1].getContext('2d'), all);
}

function say(text) {
  game.message = text;
  game.messageUntil = game.now + 3.2;
  announcer.textContent = text;
}

function startTrip(mode, fromLevel = 0) {
  game.mode = mode;
  game.score = 0;
  game.cardScores = [];
  game.stamps = new Set();
  game.combo = 0;
  game.bestCombo = 0;
  game.mistakes = 0;
  game.hintsUsed = 0;
  game.freezes = 0;
  game.hints = mode === 'zen' ? Infinity : 3;
  game.frozenUntil = 0;
  game.elapsed = 0;
  if (mode === 'rush') game.timeLeft = 360;
  startCard(fromLevel);
}

function startCard(level) {
  game.level = level;
  game.found = new Set();
  game.combo = 0;
  game.lastFindAt = -99;
  game.hintId = null;
  game.wrongMark = null;
  game.scoreAtCardStart = game.score;
  if (game.mode === 'journey') game.timeLeft = scene().seconds;
  if (game.mode === 'zen') game.timeLeft = Infinity;
  game.screen = 'playing';
  paintCards();
  say(`${scene().name} — find ${scene().diffs.length} differences.`);
}

function retryCard() {
  game.score = game.scoreAtCardStart;
  if (game.mode === 'rush') game.timeLeft = Math.max(game.timeLeft, 90);
  startCard(game.level);
}

function finishCard() {
  const timeBonus = game.mode === 'zen' ? 0 : Math.max(0, Math.round(game.timeLeft)) * 4;
  if (game.mode === 'journey') game.score += timeBonus;
  game.cardScores[game.level] = game.score - game.scoreAtCardStart;
  game.stamps.add(game.level);
  game.unlocked = Math.max(game.unlocked, Math.min(game.level + 1, SCENES.length - 1));
  store.set('unlocked', game.unlocked);
  if (game.mode === 'journey' && game.hints < 5) game.hints += 1;
  playStamp();
  if (game.level === SCENES.length - 1) {
    game.screen = 'win';
    if (game.score > game.best) { game.best = game.score; store.set('best', game.best); }
    playFanfare();
    say(`Trip complete! Final score ${game.score}.`);
  } else {
    game.screen = 'cardDone';
    say(`${scene().name} stamped! ${timeBonus ? `Time bonus +${timeBonus}.` : ''}`);
  }
}

function clickPanel(panel, x, y) {
  if (game.screen !== 'playing') return 'ignored';
  const s = scene();
  let best = null;
  let bestDist = Infinity;
  for (const d of s.diffs) {
    if (game.found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best) {
    game.found.add(best.id);
    const quick = game.now - game.lastFindAt <= 7;
    game.combo = quick ? game.combo + 1 : 1;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    game.lastFindAt = game.now;
    const points = 120 + (game.combo - 1) * 30;
    game.score += points;
    if (game.combo > 0 && game.combo % 3 === 0 && game.freezes < 2) {
      game.freezes += 1;
      say(`${best.label}  +${points} — combo x${game.combo} earns a freeze token!`);
    } else {
      say(`${best.label}  +${points}${game.combo > 1 ? `  (combo x${game.combo})` : ''}`);
    }
    if (game.hintId === best.id) game.hintId = null;
    playFound(game.combo);
    if (remaining() === 0) finishCard();
    return 'found';
  }
  // A tap on an already-found difference is a gentle no-op.
  for (const d of s.diffs) {
    if (game.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r) {
      say('Already stamped — keep looking.');
      return 'again';
    }
  }
  game.mistakes += 1;
  game.combo = 0;
  game.score = Math.max(0, game.score - 60);
  if (game.mode !== 'zen' && !frozen()) game.timeLeft = Math.max(0, game.timeLeft - 4);
  game.wrongMark = { x, y, until: game.now + 0.9 };
  game.shakeUntil = game.now + 0.32;
  say(game.mode === 'zen' ? 'Not there. −60 points.' : 'Not there. −60 points, −4 seconds.');
  playWrong();
  if (game.mode !== 'zen' && game.timeLeft <= 0) timeUp();
  return 'wrong';
}

function useHint() {
  if (game.screen !== 'playing') return false;
  if (game.hints <= 0) { say('No hints left — trust your eyes.'); return false; }
  const open = scene().diffs.filter((d) => !game.found.has(d.id));
  if (!open.length) return false;
  // Deterministic pick: same card state, same hint, every run.
  const pick = open[(game.level * 7 + game.hintsUsed * 3 + game.found.size) % open.length];
  game.hintId = pick.id;
  game.hintUntil = game.now + 2.6;
  game.hintsUsed += 1;
  if (game.hints !== Infinity) game.hints -= 1;
  game.score = Math.max(0, game.score - 40);
  say('The postmark circles one difference…');
  playHint();
  return true;
}

function useFreeze() {
  if (game.screen !== 'playing' || game.mode === 'zen') return false;
  if (game.freezes <= 0) { say('No freeze tokens — chain a x3 combo to earn one.'); return false; }
  if (frozen()) return false;
  game.freezes -= 1;
  game.frozenUntil = game.now + 6;
  say('Time frozen for 6 seconds.');
  playFreeze();
  return true;
}

function timeUp() {
  game.screen = 'timeUp';
  say('The post office closed — time is up on this card.');
}

function tick(dt) {
  if (shot) return; // screenshot scenes hold a frozen, composed moment
  game.now += dt;
  if (game.screen !== 'playing') return;
  game.elapsed += dt;
  if (game.mode !== 'zen' && !frozen()) {
    game.timeLeft -= dt;
    const whole = Math.ceil(game.timeLeft);
    if (whole <= 10 && whole >= 1 && whole !== game.lastTickSecond) {
      game.lastTickSecond = whole;
      playTick();
    }
    if (game.timeLeft <= 0) { game.timeLeft = 0; timeUp(); }
  }
}

// ------------------------------------------------------------- drawing
const INK = '#22223b';
const PAPER = '#f6ead2';
const RED = '#c9184a';
const TEAL = '#1d7874';
const GOLD = '#ffb703';

function rr(x, y, w, h, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function label(str, x, y, size, fill = INK, align = 'left', weight = 700, font = 'Georgia, serif') {
  ctx.fillStyle = fill;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function button(id, x, y, w, h, text, opts = {}) {
  const hover = game.mouse.x >= x && game.mouse.x <= x + w && game.mouse.y >= y && game.mouse.y <= y + h;
  rr(x, y, w, h, 12, opts.fill || (hover ? '#ffe9a8' : PAPER));
  ctx.strokeStyle = opts.stroke || INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.stroke();
  label(text, x + w / 2, y + h / 2 + 1, opts.size || 19, opts.ink || INK, 'center', 700, 'Verdana, sans-serif');
  game.buttons.push({ id, x, y, w, h });
}

function backdrop() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#232946');
  g.addColorStop(1, '#161a33');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const rnd = seeded(99);
  ctx.fillStyle = 'rgba(246,234,210,0.14)';
  for (let i = 0; i < 90; i++) {
    ctx.beginPath();
    ctx.arc(rnd() * W, rnd() * H, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawCard(panel, origin) {
  const shake = game.now < game.shakeUntil ? Math.sin(game.now * 90) * 4 : 0;
  const x = origin.x + shake;
  const y = origin.y;
  // postcard paper with perforated stamp edge
  rr(x - 10, y - 10, PANEL_W + 20, PANEL_H + 20, 14, PAPER);
  ctx.fillStyle = '#232946';
  for (let px = x - 4; px < x + PANEL_W + 8; px += 18) {
    ctx.beginPath(); ctx.arc(px, y - 10, 4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(px, y + PANEL_H + 10, 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, PANEL_W, PANEL_H, 8);
  ctx.clip();
  ctx.drawImage(cardCanvas[panel], x, y);
  // found markers: numbered rings on both cards
  let n = 0;
  for (const d of scene().diffs) {
    if (!game.found.has(d.id)) continue;
    n += 1;
    const pop = 1 + 0.12 * Math.sin(game.now * 3 + n);
    ctx.strokeStyle = RED;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(x + d.x, y + d.y, Math.min(d.r, 40) * pop, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(x + d.x, y + d.y, Math.min(d.r, 40) * pop + 4, 0, Math.PI * 2);
    ctx.stroke();
    const bx = x + d.x + Math.min(d.r, 40) * 0.72;
    const by = y + d.y - Math.min(d.r, 40) * 0.72;
    ctx.fillStyle = RED;
    ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2); ctx.fill();
    label(String(n), bx, by + 1, 15, '#ffffff', 'center', 800, 'Verdana, sans-serif');
  }
  // hint postmark: shrinking double ring
  if (game.hintId && game.now < game.hintUntil) {
    const d = scene().diffs.find((v) => v.id === game.hintId);
    if (d) {
      const phase = (game.hintUntil - game.now) / 2.6;
      for (const [rad, col] of [[30 + phase * 46, GOLD], [22 + phase * 34, RED]]) {
        ctx.strokeStyle = col;
        ctx.lineWidth = 4;
        ctx.setLineDash([9, 7]);
        ctx.beginPath();
        ctx.arc(x + d.x, y + d.y, rad, game.now * 2, game.now * 2 + Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  }
  // wrong-tap cross on both cards
  if (game.wrongMark && game.now < game.wrongMark.until) {
    const { x: wx, y: wy } = game.wrongMark;
    ctx.strokeStyle = RED;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + wx - 16, y + wy - 16); ctx.lineTo(x + wx + 16, y + wy + 16);
    ctx.moveTo(x + wx + 16, y + wy - 16); ctx.lineTo(x + wx - 16, y + wy + 16);
    ctx.stroke();
  }
  // mirrored hover dot on the twin card
  if (game.mouse.panel >= 0 && game.mouse.panel !== panel && game.screen === 'playing') {
    ctx.strokeStyle = 'rgba(34,34,59,0.65)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(x + game.mouse.px, y + game.mouse.py, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(34,34,59,0.65)';
    ctx.beginPath(); ctx.arc(x + game.mouse.px, y + game.mouse.py, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  // keyboard reticle
  if (game.reticle.active && game.reticle.panel === panel && game.screen === 'playing') {
    const rx = x + game.reticle.x;
    const ry = y + game.reticle.y;
    ctx.strokeStyle = TEAL;
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(rx, ry, 20, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(rx - 28, ry); ctx.lineTo(rx - 12, ry);
    ctx.moveTo(rx + 12, ry); ctx.lineTo(rx + 28, ry);
    ctx.moveTo(rx, ry - 28); ctx.lineTo(rx, ry - 12);
    ctx.moveTo(rx, ry + 12); ctx.lineTo(rx, ry + 28);
    ctx.stroke();
  }
  ctx.restore();
  // card caption pill
  rr(x + 10, y + PANEL_H - 34, panel === 0 ? 104 : 62, 24, 12, 'rgba(246,234,210,0.88)');
  label(panel === 0 ? 'ORIGINAL' : 'TWIN', x + 22, y + PANEL_H - 21, 14,
    INK, 'left', 800, 'Verdana, sans-serif');
}

function drawLens() {
  if (!game.lens || game.mouse.panel < 0 || game.screen !== 'playing') return;
  const zoom = 1.75;
  const R = 84;
  for (const [panel, origin] of [[0, LEFT], [1, RIGHT]]) {
    const cx = origin.x + game.mouse.px;
    const cy = origin.y + game.mouse.py;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(cardCanvas[panel],
      game.mouse.px - R / zoom, game.mouse.py - R / zoom, (R * 2) / zoom, (R * 2) / zoom,
      cx - R, cy - R, R * 2, R * 2);
    ctx.restore();
    ctx.strokeStyle = panel === game.mouse.panel ? GOLD : 'rgba(246,234,210,0.85)';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(34,34,59,0.5)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy); ctx.lineTo(cx + 12, cy);
    ctx.moveTo(cx, cy - 12); ctx.lineTo(cx, cy + 12);
    ctx.stroke();
  }
}

function fmtTime(sec) {
  if (!Number.isFinite(sec)) return '∞';
  const s = Math.max(0, Math.ceil(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function drawHud() {
  const s = scene();
  label('POSTCARD TWINS', 34, 34, 27, PAPER, 'left', 800, 'Georgia, serif');
  label(`${s.name} · ${s.place}`, 34, 68, 19, '#ffd93d', 'left', 400, 'Georgia, serif');
  label(`Card ${game.level + 1} of ${SCENES.length} · ${MODES[game.mode].name}`, 34, 92, 15,
    'rgba(246,234,210,0.75)', 'left', 400, 'Verdana, sans-serif');
  // score and combo, top right
  label(`SCORE ${game.score}`, W - 34, 34, 27, PAPER, 'right', 800, 'Verdana, sans-serif');
  const comboText = game.combo > 1 ? `COMBO x${game.combo}` : (game.best ? `BEST ${game.best}` : 'find them fast for combos');
  label(comboText, W - 34, 68, 17, game.combo > 1 ? GOLD : 'rgba(246,234,210,0.75)',
    'right', 700, 'Verdana, sans-serif');
  // clock centre-top with a bar under it
  const danger = game.mode !== 'zen' && game.timeLeft <= 20 && !frozen();
  label(frozen() ? `❄ ${fmtTime(game.timeLeft)}` : fmtTime(game.timeLeft), W / 2, 36, 34,
    danger ? '#ff8fab' : PAPER, 'center', 800, 'Verdana, sans-serif');
  const total = game.mode === 'rush' ? 360 : s.seconds;
  const frac = game.mode === 'zen' ? 1 : Math.max(0, Math.min(1, game.timeLeft / total));
  rr(W / 2 - 150, 62, 300, 13, 7, 'rgba(246,234,210,0.22)');
  rr(W / 2 - 150, 62, 300 * frac, 13, 7, frozen() ? '#90e0ef' : danger ? RED : TEAL);
  label(frozen() ? 'TIME FROZEN' : game.mode === 'zen' ? 'no clock in Zen' : 'time left',
    W / 2, 90, 13, 'rgba(246,234,210,0.7)', 'center', 400, 'Verdana, sans-serif');
  // centre spine: big remaining counter between the cards
  const cx = W / 2;
  ctx.fillStyle = PAPER;
  ctx.beginPath(); ctx.arc(cx, 300, 52, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = RED;
  ctx.lineWidth = 4;
  ctx.setLineDash([7, 6]);
  ctx.beginPath(); ctx.arc(cx, 300, 44, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  label(String(remaining()), cx, 288, 46, INK, 'center', 800, 'Verdana, sans-serif');
  label('LEFT', cx, 322, 15, RED, 'center', 800, 'Verdana, sans-serif');
  label(`${game.found.size}/${s.diffs.length}`, cx, 374, 17, PAPER, 'center', 800, 'Verdana, sans-serif');
  // found pips down the spine
  s.diffs.forEach((d, i) => {
    ctx.fillStyle = game.found.has(d.id) ? GOLD : 'rgba(246,234,210,0.3)';
    ctx.beginPath();
    ctx.arc(cx, 404 + i * 19, 6.5, 0, Math.PI * 2);
    ctx.fill();
  });
}

const SHORT_NAMES = ['Farm', 'Balloons', 'Bakery', 'Square', 'Jungle', 'Fair'];

function drawBottom() {
  // stamp strip: one perforated stamp per card
  SCENES.forEach((s, i) => {
    const x = 34 + i * 86;
    const y = 612;
    const earned = game.stamps.has(i) || i < game.level;
    const current = i === game.level && game.screen !== 'title';
    rr(x, y, 74, 76, 6, earned ? s.stamp : 'rgba(246,234,210,0.16)');
    ctx.strokeStyle = current ? GOLD : 'rgba(246,234,210,0.5)';
    ctx.lineWidth = current ? 3.4 : 1.8;
    ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.roundRect(x + 4, y + 4, 66, 68, 5); ctx.stroke();
    ctx.setLineDash([]);
    label(earned ? '★' : String(i + 1), x + 37, y + 30, 27, earned ? INK : 'rgba(246,234,210,0.7)',
      'center', 800, 'Verdana, sans-serif');
    label(SHORT_NAMES[i], x + 37, y + 60, 13.5, earned ? INK : 'rgba(246,234,210,0.7)',
      'center', 700, 'Verdana, sans-serif');
  });
  // message toast
  if (game.message && game.now < game.messageUntil) {
    rr(566, 612, 430, 76, 12, 'rgba(246,234,210,0.96)');
    const words = game.message.split(' ');
    const lines = [''];
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 38) lines.push(w);
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim();
    }
    lines.slice(0, 3).forEach((ln, i) => {
      label(ln, 781, 638 + i * 22 - (lines.length - 1) * 10, 17.5, INK, 'center', 600, 'Georgia, serif');
    });
  } else {
    label('Click a difference on either card · L magnifier · H hint · F freeze',
      781, 650, 16, 'rgba(246,234,210,0.75)', 'center', 400, 'Verdana, sans-serif');
  }
  // action buttons
  const hintLabel = `Hint ${game.hints === Infinity ? '∞' : game.hints}`;
  button('hint', 1018, 612, 108, 44, hintLabel, { size: 18 });
  button('freeze', 1138, 612, 108, 44, `Freeze ${game.freezes}`, { size: 18 });
  button('lens', 1018, 664, 108, 40, game.lens ? 'Lens on' : 'Lens', { size: 17 });
  button('menu', 1138, 664, 108, 40, 'Menu', { size: 17 });
}

function overlayCard(w, h) {
  ctx.fillStyle = 'rgba(18,20,42,0.72)';
  ctx.fillRect(0, 0, W, H);
  const x = (W - w) / 2;
  const y = (H - h) / 2;
  rr(x, y, w, h, 20, PAPER);
  ctx.strokeStyle = RED;
  ctx.lineWidth = 3;
  ctx.setLineDash([9, 7]);
  ctx.beginPath(); ctx.roundRect(x + 9, y + 9, w - 18, h - 18, 15); ctx.stroke();
  ctx.setLineDash([]);
  return { x, y };
}

function drawTitle() {
  backdrop();
  drawCard(0, LEFT);
  drawCard(1, RIGHT);
  ctx.fillStyle = 'rgba(18,20,42,0.55)';
  ctx.fillRect(0, 0, W, H);
  label('POSTCARD TWINS', W / 2, 92, 72, PAPER, 'center', 800, 'Georgia, serif');
  label('Spot the difference on a six-postcard trip', W / 2, 142, 26, '#ffd93d', 'center', 400, 'Georgia, serif');
  label(`${TOTAL_DIFFS} differences · magnifier lens · combo freezes · collect every stamp`,
    W / 2, 178, 18, 'rgba(246,234,210,0.9)', 'center', 400, 'Verdana, sans-serif');
  const modes = Object.keys(MODES);
  modes.forEach((mode, i) => {
    const x = 250 + i * 270;
    const y = 226;
    const hover = game.mouse.x >= x && game.mouse.x <= x + 240 && game.mouse.y >= y && game.mouse.y <= y + 168;
    rr(x, y, 240, 168, 18, hover ? '#ffe9a8' : PAPER);
    ctx.strokeStyle = i === 0 ? RED : INK;
    ctx.lineWidth = i === 0 ? 4 : 2.4;
    ctx.beginPath(); ctx.roundRect(x, y, 240, 168, 18); ctx.stroke();
    label(MODES[mode].name, x + 120, y + 42, 34, INK, 'center', 800, 'Georgia, serif');
    MODES[mode].blurb.split('\n').forEach((ln, j) => {
      label(ln, x + 120, y + 88 + j * 26, 16.5, '#4a4a68', 'center', 400, 'Verdana, sans-serif');
    });
    label(i === 0 ? '▶ start here' : '▶ play', x + 120, y + 144, 17, RED, 'center', 800, 'Verdana, sans-serif');
    game.buttons.push({ id: `mode:${mode}`, x, y, w: 240, h: 168 });
  });
  label('How to play: click a difference on either card. Wrong taps cost points and seconds.',
    W / 2, 442, 19, PAPER, 'center', 400, 'Verdana, sans-serif');
  label('Keyboard: arrows move the ring, Tab swaps card, Enter marks, H hint, F freeze, L lens, M mute.',
    W / 2, 472, 17, 'rgba(246,234,210,0.85)', 'center', 400, 'Verdana, sans-serif');
  // itinerary stamps, unlocked ones start Journey there
  SCENES.forEach((s, i) => {
    const x = 262 + i * 128;
    const y = 512;
    const open = i <= game.unlocked;
    rr(x, y, 112, 104, 8, open ? s.stamp : 'rgba(246,234,210,0.18)');
    ctx.strokeStyle = 'rgba(246,234,210,0.6)';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(x + 5, y + 5, 102, 94, 6); ctx.stroke();
    ctx.setLineDash([]);
    label(open ? '★' : '🔒', x + 56, y + 36, 28, open ? INK : 'rgba(246,234,210,0.8)',
      'center', 800, 'Verdana, sans-serif');
    label(SHORT_NAMES[i], x + 56, y + 74, 17, open ? INK : 'rgba(246,234,210,0.8)',
      'center', 700, 'Verdana, sans-serif');
    label(`${s.diffs.length} to find`, x + 56, y + 92, 13, open ? INK : 'rgba(246,234,210,0.8)',
      'center', 400, 'Verdana, sans-serif');
    if (open) game.buttons.push({ id: `card:${i}`, x, y, w: 112, h: 104 });
  });
  if (game.best) label(`Best trip score: ${game.best}`, W / 2, 656, 18, '#ffd93d', 'center', 700, 'Verdana, sans-serif');
}

function drawPlay() {
  backdrop();
  drawCard(0, LEFT);
  drawCard(1, RIGHT);
  drawLens();
  drawHud();
  drawBottom();
  if (game.screen === 'cardDone') {
    const { x, y } = overlayCard(560, 330);
    label('★ STAMPED ★', W / 2, y + 66, 42, RED, 'center', 800, 'Georgia, serif');
    label(`${scene().name} complete`, W / 2, y + 118, 26, INK, 'center', 700, 'Georgia, serif');
    label(`Card score ${game.cardScores[game.level]} · trip score ${game.score}`,
      W / 2, y + 160, 20, '#4a4a68', 'center', 400, 'Verdana, sans-serif');
    label(`Next stop: ${SCENES[game.level + 1].name} — ${SCENES[game.level + 1].diffs.length} differences`,
      W / 2, y + 196, 19, TEAL, 'center', 700, 'Verdana, sans-serif');
    button('next', W / 2 - 130, y + 232, 260, 58, 'Next postcard ▶', { fill: '#ffe9a8', size: 22 });
  } else if (game.screen === 'timeUp') {
    const { x, y } = overlayCard(560, 330);
    label('TIME UP', W / 2, y + 66, 44, RED, 'center', 800, 'Georgia, serif');
    label(`${remaining()} difference${remaining() === 1 ? '' : 's'} still hiding on ${scene().name}.`,
      W / 2, y + 122, 21, INK, 'center', 400, 'Verdana, sans-serif');
    label('Retry the card — your trip score rolls back to the card start.',
      W / 2, y + 158, 17, '#4a4a68', 'center', 400, 'Verdana, sans-serif');
    button('retry', W / 2 - 250, y + 208, 230, 58, '↻ Retry card', { fill: '#ffe9a8', size: 21 });
    button('menu', W / 2 + 20, y + 208, 230, 58, 'Menu', { size: 21 });
  } else if (game.screen === 'paused') {
    const { y } = overlayCard(480, 300);
    label('PAUSED', W / 2, y + 70, 42, INK, 'center', 800, 'Georgia, serif');
    label('The postcards wait patiently.', W / 2, y + 118, 19, '#4a4a68', 'center', 400, 'Verdana, sans-serif');
    button('resume', W / 2 - 120, y + 160, 240, 56, 'Resume ▶', { fill: '#ffe9a8', size: 21 });
    button('menu', W / 2 - 120, y + 228, 240, 48, 'Menu', { size: 19 });
  } else if (game.screen === 'win') {
    const { y } = overlayCard(680, 470);
    const grade = game.mistakes === 0 && game.hintsUsed <= 2 ? 'S'
      : game.score >= 5200 ? 'A' : game.score >= 4200 ? 'B' : 'C';
    label('TRIP COMPLETE!', W / 2, y + 58, 44, RED, 'center', 800, 'Georgia, serif');
    label(`Grade ${grade} · score ${game.score} · best combo x${game.bestCombo}`,
      W / 2, y + 108, 23, INK, 'center', 700, 'Verdana, sans-serif');
    label(`${TOTAL_DIFFS} differences found · ${game.mistakes} wrong taps · ${game.hintsUsed} hints · ${fmtTime(game.elapsed)}`,
      W / 2, y + 142, 18, '#4a4a68', 'center', 400, 'Verdana, sans-serif');
    SCENES.forEach((s, i) => {
      const x = W / 2 - 318 + i * 108;
      rr(x, y + 172, 96, 92, 8, s.stamp);
      label('★', x + 48, y + 202, 30, INK, 'center', 800, 'Verdana, sans-serif');
      label(String(game.cardScores[i] ?? 0), x + 48, y + 240, 19, INK, 'center', 800, 'Verdana, sans-serif');
    });
    button('again', W / 2 - 260, y + 300, 240, 58, '↻ Travel again', { fill: '#ffe9a8', size: 21 });
    button('menu', W / 2 + 20, y + 300, 240, 58, 'Menu', { size: 21 });
    label('Every stamp collected. Send someone a postcard!', W / 2, y + 408, 18, TEAL,
      'center', 400, 'Georgia, serif');
  }
}

function draw() {
  game.buttons = [];
  if (game.screen === 'title') drawTitle();
  else drawPlay();
}

// ---------------------------------------------------------------- input
function toStage(event) {
  const rect = canvas.getBoundingClientRect();
  const scale = Math.min(rect.width / W, rect.height / H);
  const ox = (rect.width - W * scale) / 2;
  const oy = (rect.height - H * scale) / 2;
  return {
    x: (event.clientX - rect.left - ox) / scale,
    y: (event.clientY - rect.top - oy) / scale,
  };
}

function panelAt(x, y) {
  for (const [panel, origin] of [[0, LEFT], [1, RIGHT]]) {
    const px = x - origin.x;
    const py = y - origin.y;
    if (px >= 0 && px <= PANEL_W && py >= 0 && py <= PANEL_H) return { panel, px, py };
  }
  return { panel: -1, px: 0, py: 0 };
}

canvas.addEventListener('pointermove', (event) => {
  const p = toStage(event);
  const hit = panelAt(p.x, p.y);
  game.mouse = { x: p.x, y: p.y, panel: hit.panel, px: hit.px, py: hit.py };
});

canvas.addEventListener('pointerdown', (event) => {
  const p = toStage(event);
  const hit = panelAt(p.x, p.y);
  game.mouse = { x: p.x, y: p.y, panel: hit.panel, px: hit.px, py: hit.py };
  // Buttons win over the cards (they never overlap, but overlays do).
  for (let i = game.buttons.length - 1; i >= 0; i--) {
    const b = game.buttons[i];
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      press(b.id);
      return;
    }
  }
  if (hit.panel >= 0) clickPanel(hit.panel, hit.px, hit.py);
});

function press(id) {
  if (id.startsWith('mode:')) startTrip(id.slice(5));
  else if (id.startsWith('card:')) startTrip('journey', Number(id.slice(5)));
  else if (id === 'hint') useHint();
  else if (id === 'freeze') useFreeze();
  else if (id === 'lens') { game.lens = !game.lens; say(game.lens ? 'Magnifier on — both cards zoom together.' : 'Magnifier off.'); }
  else if (id === 'next') startCard(game.level + 1);
  else if (id === 'retry') retryCard();
  else if (id === 'again') startTrip(game.mode);
  else if (id === 'resume') game.screen = 'playing';
  else if (id === 'menu') { game.screen = 'title'; paintCards(); }
}

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'm') { say(setMuted(!isMuted()) ? 'Sound off.' : 'Sound on.'); return; }
  if (game.screen === 'title') {
    if (key === 'enter' || key === ' ') { event.preventDefault(); startTrip('journey'); }
    return;
  }
  if (key === 'escape' || key === 'p') {
    if (game.screen === 'playing') game.screen = 'paused';
    else if (game.screen === 'paused') game.screen = 'playing';
    return;
  }
  if (game.screen === 'cardDone' && (key === 'enter' || key === ' ')) { startCard(game.level + 1); return; }
  if (game.screen === 'timeUp' && key === 'r') { retryCard(); return; }
  if (game.screen !== 'playing') return;
  const step = event.shiftKey ? 42 : 18;
  const r = game.reticle;
  if (key === 'arrowleft' || key === 'a') { r.x = Math.max(0, r.x - step); r.active = true; }
  else if (key === 'arrowright' || key === 'd') { r.x = Math.min(PANEL_W, r.x + step); r.active = true; }
  else if (key === 'arrowup' || key === 'w') { r.y = Math.max(0, r.y - step); r.active = true; }
  else if (key === 'arrowdown' || key === 's') { r.y = Math.min(PANEL_H, r.y + step); r.active = true; }
  else if (key === 'tab') { event.preventDefault(); r.panel = 1 - r.panel; r.active = true; }
  else if (key === 'enter' || key === ' ') { event.preventDefault(); clickPanel(r.panel, r.x, r.y); }
  else if (key === 'h') useHint();
  else if (key === 'f') useFreeze();
  else if (key === 'l') press('lens');
  else if (key === 'r') retryCard();
  if (key.startsWith('arrow')) event.preventDefault();
});

// ------------------------------------------------------- screenshot set
// ?shot=farm|balloons|bakery|fair composes a frozen mid-game moment:
// real state, real markers, the clock held still for the camera.
function composeShot(name) {
  const setups = {
    farm: { level: 0, found: 2, score: 410, combo: 2, time: 82, hints: 3, freezes: 0 },
    balloons: { level: 1, foundIds: ['gone', 'fruit', 'boat'], score: 1280, combo: 3, time: 96, hints: 3, freezes: 1, lensAt: [150, 140] },
    bakery: { level: 2, found: 3, score: 2140, combo: 2, time: 88, hints: 2, freezes: 1, hint: 'cherry' },
    fair: { level: 5, foundIds: ['moon', 'firework', 'horse', 'stallstar'], score: 4980, combo: 4, time: 104, hints: 2, freezes: 2 },
  };
  const setup = setups[name] || setups.farm;
  game.mode = 'journey';
  game.level = setup.level;
  game.stamps = new Set(Array.from({ length: setup.level }, (_, i) => i));
  const foundIds = setup.foundIds || scene().diffs.slice(0, setup.found).map((d) => d.id);
  game.found = new Set(foundIds);
  game.score = setup.score;
  game.combo = setup.combo;
  game.bestCombo = setup.combo;
  game.timeLeft = setup.time;
  game.hints = setup.hints;
  game.freezes = setup.freezes;
  game.now = 12;
  game.screen = 'playing';
  paintCards();
  const last = scene().diffs.find((d) => d.id === foundIds[foundIds.length - 1]);
  say(`${last.label}  +${120 + (setup.combo - 1) * 30}  (combo x${setup.combo})`);
  game.messageUntil = Infinity;
  if (setup.hint) {
    game.hintId = setup.hint;
    game.hintUntil = game.now + 1.3; // mid-pulse, frozen for the camera
    say('The postmark circles one difference…');
    game.messageUntil = Infinity;
  }
  if (setup.lensAt) {
    game.lens = true;
    game.mouse = {
      x: LEFT.x + setup.lensAt[0], y: LEFT.y + setup.lensAt[1],
      panel: 0, px: setup.lensAt[0], py: setup.lensAt[1],
    };
    say('Magnifier on — both cards zoom together.');
    game.messageUntil = Infinity;
  }
}

function fitCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
}

function frame(timestamp) {
  const dt = Math.min(0.05, (timestamp - (frame.last || timestamp)) / 1000);
  frame.last = timestamp;
  tick(dt);
  const scale = Math.min(canvas.width / W, canvas.height / H);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = '#161a33';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(scale, 0, 0, scale, (canvas.width - W * scale) / 2, (canvas.height - H * scale) / 2);
  draw();
  requestAnimationFrame(frame);
}

window.addEventListener('resize', fitCanvas);
fitCanvas();
if (shot) composeShot(shot);
else paintCards();

// A small handle for headless playtests; harmless in the browser.
window.__postcard = {
  game, SCENES, startTrip, startCard, clickPanel, useHint, useFreeze, press,
  snapshot: () => ({
    screen: game.screen, mode: game.mode, level: game.level,
    found: [...game.found], remaining: remaining(), score: game.score,
    combo: game.combo, hints: game.hints, freezes: game.freezes,
    timeLeft: game.timeLeft, mistakes: game.mistakes, stamps: [...game.stamps],
  }),
};

requestAnimationFrame(frame);
