// The six postcards. Each painter draws the same scene twice; the
// altered twin passes a Set holding the ids of that scene's
// differences, and the painter branches on it at exactly the spots
// listed in `diffs` (panel coordinates, 572 x 470).

import {
  PANEL_W, PANEL_H, seeded, sky, disc, ring, ellipse, box, roundBox, poly,
  line, curve, cloud, bird, tree, pine, flower, sunflower, star, heart,
  flag, bunting, windowPane, cat, butterfly, text,
} from './paint.js';

// ---------------------------------------------------------------- farm
function paintFarm(c, alt) {
  sky(c, '#7ec8e3', '#dff3e4', 320);
  // sun, optionally wearing shades on the altered card
  disc(c, 84, 72, 44, 'rgba(255,217,61,0.35)');
  disc(c, 84, 72, 34, '#ffd93d');
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    line(c, 84 + Math.cos(a) * 42, 72 + Math.sin(a) * 42,
      84 + Math.cos(a) * 54, 72 + Math.sin(a) * 54, '#ffb703', 5);
  }
  disc(c, 73, 68, 3.4, '#8a5a33');
  disc(c, 95, 68, 3.4, '#8a5a33');
  curve(c, 73, 80, 84, 89, 95, 80, '#8a5a33', 3);
  if (alt.has('shades')) {
    roundBox(c, 52, 58, 27, 17, 7, '#22223b');
    roundBox(c, 89, 58, 27, 17, 7, '#22223b');
    line(c, 79, 64, 89, 64, '#22223b', 4);
    line(c, 56, 62, 68, 62, 'rgba(255,255,255,0.55)', 3);
  }
  cloud(c, 240, 58, 1);
  cloud(c, 430, 44, 0.8);
  cloud(c, 520, 96, 0.65);
  bird(c, 330, 92, 1);
  bird(c, 368, 74, 0.8);
  if (!alt.has('bird')) bird(c, 478, 128, 1.1);
  // rolling hills
  ellipse(c, 90, 345, 260, 78, '#8fce6e');
  ellipse(c, 500, 350, 280, 86, '#7cc45f');
  box(c, 0, 330, PANEL_W, PANEL_H - 330, '#69b455');
  // windmill on the left hill
  poly(c, [[128, 330], [146, 196], [164, 196], [182, 330]], '#e8dcc8');
  poly(c, [[140, 330], [152, 240], [160, 240], [170, 330]], '#d8c8ab');
  windowPane(c, 147, 282, 16, 20, '#bfe3f0');
  disc(c, 155, 188, 9, '#8a5a33');
  const blades = alt.has('blade') ? [0.5, 2.07, 3.64] : [0.5, 2.07, 3.64, 5.21];
  for (const a of blades) {
    const tx = 155 + Math.cos(a) * 62;
    const ty = 188 + Math.sin(a) * 62;
    line(c, 155, 188, tx, ty, '#6b4226', 5);
    poly(c, [[tx, ty], [tx - Math.sin(a) * 17, ty + Math.cos(a) * 17],
      [155 + Math.cos(a) * 26 - Math.sin(a) * 17, 188 + Math.sin(a) * 26 + Math.cos(a) * 17]],
      '#f6ead2');
  }
  // red barn
  box(c, 356, 232, 148, 104, '#c0392b');
  poly(c, [[344, 234], [430, 176], [516, 234]], '#7b2d26');
  poly(c, [[380, 234], [430, 196], [480, 234]], '#96281f');
  windowPane(c, 418, 206, 24, 24, '#ffe9a8');
  box(c, 372, 258, 34, 34, '#96281f');
  windowPane(c, 377, 263, 24, 24, '#bfe3f0');
  // barn door: red with a white cross, or teal on the twin
  box(c, 424, 262, 52, 74, alt.has('door') ? '#1d7874' : '#96281f');
  line(c, 424, 262, 476, 336, '#f6ead2', 5);
  line(c, 476, 262, 424, 336, '#f6ead2', 5);
  box(c, 424, 262, 52, 74, 'rgba(0,0,0,0)');
  c.strokeStyle = '#f6ead2';
  c.lineWidth = 4;
  c.strokeRect(424, 262, 52, 74);
  // silo
  box(c, 516, 212, 38, 124, '#cfd8dc');
  ellipse(c, 535, 212, 19, 12, '#90a4ae');
  line(c, 516, 252, 554, 252, '#90a4ae', 3);
  line(c, 516, 292, 554, 292, '#90a4ae', 3);
  // fence across the middle
  for (let x = 8; x < PANEL_W; x += 46) box(c, x, 344, 7, 34, '#a9744f');
  box(c, 0, 352, PANEL_W, 6, '#bd8659');
  box(c, 0, 366, PANEL_W, 6, '#bd8659');
  // scarecrow guarding the field
  line(c, 286, 330, 286, 414, '#7a4a2b', 6);
  line(c, 248, 352, 324, 344, '#7a4a2b', 6);
  poly(c, [[262, 340], [310, 338], [318, 392], [254, 394]], '#e07a5f');
  poly(c, [[262, 340], [310, 338], [313, 362], [259, 364]], '#f2cc8f');
  disc(c, 286, 320, 17, '#f2cc8f');
  disc(c, 280, 318, 2.6, '#33313b');
  disc(c, 292, 318, 2.6, '#33313b');
  curve(c, 279, 326, 286, 331, 293, 326, '#33313b', 2.4);
  ellipse(c, 286, 306, 30, 8, alt.has('hat') ? '#6a4c93' : '#e9c46a');
  roundBox(c, 268, 284, 36, 24, 6, alt.has('hat') ? '#6a4c93' : '#e9c46a');
  bird(c, 330, 338, 0.9, '#5b4636');
  // hay bales
  for (const [hx, hy] of [[96, 402], [196, 428]]) {
    disc(c, hx, hy, 24, '#e9c46a');
    ring(c, hx, hy, 16, '#d4a94e', 4);
    ring(c, hx, hy, 8, '#d4a94e', 4);
  }
  // sunflower rows, nearer ones bigger
  const rnd = seeded(11);
  for (let row = 0; row < 3; row++) {
    const y = 398 + row * 30;
    const s = 0.55 + row * 0.22;
    for (let x = 26; x < PANEL_W; x += 58) {
      const jx = x + (rnd() - 0.5) * 16;
      if (jx > 240 && jx < 336 && row === 0) continue; // keep the scarecrow clear
      sunflower(c, jx, y + (rnd() - 0.5) * 8, s);
    }
  }
  // the hero sunflower bottom-right: golden, or pink on the twin
  sunflower(c, 498, 402, 1.25, alt.has('pink') ? '#ff8fab' : '#ffbe0b');
  tree(c, 36, 348, 0.9);
  butterfly(c, 150, 300, 0.9, '#ff8fab');
  butterfly(c, 390, 160, 0.8, '#b388eb');
}

// ------------------------------------------------------------- balloons
function balloon(c, x, y, s, colours, basketCat) {
  // Vertical gores: clip to the envelope, then stripe it.
  c.save();
  c.beginPath();
  c.ellipse(x, y, 34 * s, 40 * s, 0, 0, Math.PI * 2);
  c.clip();
  for (let i = 0; i < 5; i++) {
    box(c, x - 34 * s + i * 13.6 * s, y - 42 * s, 13.6 * s + 1, 84 * s,
      colours[i % colours.length]);
  }
  // Gore seams curving with the envelope.
  c.strokeStyle = 'rgba(60,40,30,0.25)';
  c.lineWidth = 1.6 * s;
  for (let i = 1; i < 5; i++) {
    const gx = x - 34 * s + i * 13.6 * s;
    c.beginPath();
    c.moveTo(gx, y - 40 * s);
    c.quadraticCurveTo(gx + (gx - x) * 0.35, y, gx, y + 40 * s);
    c.stroke();
  }
  c.restore();
  c.strokeStyle = 'rgba(60,40,30,0.35)';
  c.lineWidth = 2 * s;
  c.beginPath();
  c.ellipse(x, y, 34 * s, 40 * s, 0, 0, Math.PI * 2);
  c.stroke();
  ellipse(c, x - 12 * s, y - 16 * s, 10 * s, 16 * s, 'rgba(255,255,255,0.35)', -0.3);
  line(c, x - 16 * s, y + 34 * s, x - 11 * s, y + 56 * s, '#5b4636', 2.4 * s);
  line(c, x + 16 * s, y + 34 * s, x + 11 * s, y + 56 * s, '#5b4636', 2.4 * s);
  roundBox(c, x - 14 * s, y + 56 * s, 28 * s, 20 * s, 4 * s, '#a9744f');
  line(c, x - 14 * s, y + 63 * s, x + 14 * s, y + 63 * s, '#7a4a2b', 2.4 * s);
  line(c, x - 14 * s, y + 70 * s, x + 14 * s, y + 70 * s, '#7a4a2b', 2.4 * s);
  if (basketCat) {
    disc(c, x, y + 52 * s, 8 * s, '#f4a259');
    poly(c, [[x - 7 * s, y + 47 * s], [x - 5 * s, y + 39 * s], [x - 1 * s, y + 46 * s]], '#f4a259');
    poly(c, [[x + 1 * s, y + 46 * s], [x + 5 * s, y + 39 * s], [x + 7 * s, y + 47 * s]], '#f4a259');
    disc(c, x - 3 * s, y + 51 * s, 1.4 * s, '#33313b');
    disc(c, x + 3 * s, y + 51 * s, 1.4 * s, '#33313b');
  }
}

function paintBalloons(c, alt) {
  sky(c, '#f7b267', '#f4845f', 300);
  sky(c, '#f4845f', '#f27059', 300);
  const g = c.createLinearGradient(0, 0, 0, 320);
  g.addColorStop(0, '#8ecae6');
  g.addColorStop(0.55, '#f7c59f');
  g.addColorStop(1, '#f4845f');
  c.fillStyle = g;
  c.fillRect(0, 0, PANEL_W, 320);
  disc(c, 486, 262, 40, 'rgba(255,183,3,0.4)');
  disc(c, 486, 262, 29, '#ffb703');
  cloud(c, 110, 52, 0.9, 'rgba(255,241,230,0.9)');
  cloud(c, 330, 38, 0.7, 'rgba(255,241,230,0.85)');
  bird(c, 210, 84, 0.9, '#7a4a5e');
  bird(c, 246, 66, 0.7, '#7a4a5e');
  // the fleet
  balloon(c, 150, 128, 1.25,
    alt.has('stripe') ? ['#2a9d8f', '#f6ead2', '#2a9d8f', '#f6ead2', '#2a9d8f']
      : ['#e63946', '#f6ead2', '#e63946', '#f6ead2', '#e63946'],
    !alt.has('cat'));
  balloon(c, 322, 92, 0.85, ['#4361ee', '#ffd93d', '#4361ee', '#ffd93d', '#4361ee'], false);
  if (!alt.has('gone')) {
    balloon(c, 452, 120, 0.7, ['#8338ec', '#ffbe0b', '#8338ec', '#ffbe0b', '#8338ec'], false);
  }
  balloon(c, 64, 238, 0.62, ['#06d6a0', '#f6ead2', '#06d6a0', '#f6ead2', '#06d6a0'], false);
  balloon(c, 540, 210, 0.55, ['#ef476f', '#ffd93d', '#ef476f', '#ffd93d', '#ef476f'], false);
  // vineyard hills
  ellipse(c, 60, 400, 300, 110, '#588157');
  ellipse(c, 530, 410, 320, 120, '#3a5a40');
  box(c, 0, 392, PANEL_W, PANEL_H - 392, '#386641');
  // vine rows converging
  for (let i = 0; i < 9; i++) {
    const x0 = 30 + i * 64;
    curve(c, x0, 470, x0 + (286 - x0) * 0.3, 410, 286 + (x0 - 286) * 0.45, 356,
      'rgba(163,217,119,0.55)', 7);
  }
  const rnd = seeded(23);
  for (let i = 0; i < 70; i++) {
    const x = rnd() * PANEL_W;
    const y = 372 + rnd() * 92;
    disc(c, x, y, 3 + rnd() * 4, rnd() > 0.5 ? '#6a994e' : '#a7c957');
  }
  // cottage with a smoking chimney
  box(c, 392, 330, 92, 62, '#f6ead2');
  poly(c, [[382, 332], [438, 292], [494, 332]], '#9d4edd');
  box(c, 462, 296, 14, 30, '#b08968');
  if (!alt.has('smoke')) {
    disc(c, 470, 282, 8, 'rgba(255,255,255,0.85)');
    disc(c, 480, 264, 11, 'rgba(255,255,255,0.75)');
    disc(c, 494, 244, 14, 'rgba(255,255,255,0.6)');
  } else {
    heart(c, 478, 268, 1.1, 'rgba(255,143,171,0.95)');
  }
  windowPane(c, 404, 344, 22, 22, '#ffe9a8');
  box(c, 444, 348, 24, 44, '#7a4a2b');
  disc(c, 462, 372, 2.6, '#ffd93d');
  // orchard tree: apples, or oranges on the twin
  tree(c, 108, 396, 1.15, '#386641');
  const fruit = alt.has('fruit') ? '#fb8500' : '#e63946';
  for (const [fx, fy] of [[84, 330], [112, 318], [134, 342], [96, 356], [126, 366], [108, 344]]) {
    disc(c, fx, fy, 6, fruit);
  }
  // festival flag over the vines
  flag(c, 268, 322, 34, 20, alt.has('flag') ? '#4361ee' : '#ffd93d');
  // river bend with a little boat
  curve(c, -10, 452, 160, 420, 330, 458, '#90e0ef', 15);
  curve(c, 330, 458, 450, 486, 582, 446, '#90e0ef', 15);
  if (!alt.has('boat')) {
    poly(c, [[196, 440], [240, 440], [230, 454], [206, 454]], '#9d4edd');
    line(c, 218, 440, 218, 410, '#5b4636', 3);
    poly(c, [[218, 410], [218, 438], [238, 438]], '#ffffff');
    poly(c, [[218, 416], [218, 438], [204, 438]], '#ffd93d');
  }
  flower(c, 52, 446, 7, '#ff8fab');
  flower(c, 520, 452, 7, '#ffffff');
  flower(c, 330, 452, 6, '#ffd93d');
}

// --------------------------------------------------------------- bakery
function loaf(c, x, y, s, fill = '#e0a458') {
  ellipse(c, x, y, 22 * s, 13 * s, fill);
  for (let i = -1; i <= 1; i++) {
    curve(c, x + i * 11 * s - 4 * s, y - 8 * s, x + i * 11 * s, y - 12 * s,
      x + i * 11 * s + 4 * s, y - 8 * s, '#b97e3c', 2.4 * s);
  }
}

function croissant(c, x, y, s) {
  ellipse(c, x, y, 15 * s, 9 * s, '#d98e4a');
  ellipse(c, x - 14 * s, y + 3 * s, 8 * s, 6 * s, '#c97e3a', 0.5);
  ellipse(c, x + 14 * s, y + 3 * s, 8 * s, 6 * s, '#c97e3a', -0.5);
  curve(c, x - 6 * s, y - 7 * s, x, y - 2 * s, x - 6 * s, y + 4 * s, '#a9662a', 2 * s);
  curve(c, x + 6 * s, y - 7 * s, x, y - 2 * s, x + 6 * s, y + 4 * s, '#a9662a', 2 * s);
}

function paintBakery(c, alt) {
  // warm interior wall and floorboards
  box(c, 0, 0, PANEL_W, 386, '#f3e2c7');
  box(c, 0, 0, PANEL_W, 54, '#e8cfa8');
  box(c, 0, 386, PANEL_W, PANEL_H - 386, '#b08968');
  for (let x = 0; x < PANEL_W; x += 64) line(c, x, 386, x - 18, PANEL_H, '#97714f', 3);
  // rainy window on the left
  roundBox(c, 26, 66, 150, 196, 10, '#6b4f35');
  roundBox(c, 36, 76, 130, 176, 8, '#a8c5d6');
  ellipse(c, 101, 252, 90, 34, '#7d9db3');
  box(c, 44, 196, 34, 56, '#8fa9bd');
  box(c, 122, 182, 38, 70, '#7d9db3');
  windowPane(c, 52, 206, 14, 14, '#ffe9a8');
  windowPane(c, 132, 196, 14, 14, '#ffe9a8');
  const rnd = seeded(37);
  c.strokeStyle = 'rgba(255,255,255,0.75)';
  c.lineWidth = 2;
  for (let i = 0; i < 46; i++) {
    const x = 42 + rnd() * 118;
    const y = 82 + rnd() * 160;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x - 4, y + 13);
    c.stroke();
  }
  line(c, 101, 76, 101, 252, '#6b4f35', 6);
  line(c, 36, 164, 166, 164, '#6b4f35', 6);
  // striped awning valance over the window
  for (let i = 0; i < 6; i++) {
    box(c, 24 + i * 26, 52, 26, 22, i % 2 ? '#f6ead2' : '#c0392b');
    ellipse(c, 37 + i * 26, 74, 13, 7, i % 2 ? '#f6ead2' : '#c0392b');
  }
  // hanging lamps: the middle one changes colour
  const lampCols = ['#e07a5f', alt.has('lamp') ? '#2a9d8f' : '#e07a5f', '#e07a5f'];
  [250, 356, 462].forEach((x, i) => {
    line(c, x, 0, x, 58, '#5b4636', 3);
    disc(c, x, 84, 30, 'rgba(255,214,130,0.35)');
    poly(c, [[x - 26, 82], [x + 26, 82], [x + 12, 54], [x - 12, 54]], lampCols[i]);
    disc(c, x, 86, 8, '#ffe9a8');
  });
  // menu board with a chalk star that vanishes
  roundBox(c, 452, 96, 96, 118, 8, '#33544d');
  roundBox(c, 452, 96, 96, 118, 8, 'rgba(0,0,0,0)');
  c.strokeStyle = '#8a5a33';
  c.lineWidth = 6;
  c.strokeRect(452, 96, 96, 118);
  text(c, 'MENU', 500, 116, 17, '#f6ead2', 'center', 700, 'Georgia, serif');
  for (let i = 0; i < 4; i++) {
    line(c, 468, 140 + i * 18, 514, 140 + i * 18, 'rgba(246,234,210,0.75)', 3);
    disc(c, 530, 140 + i * 18, 3, '#ffd93d');
  }
  if (!alt.has('star')) star(c, 478, 196, 10, '#ffd93d');
  text(c, 'soup', 512, 197, 14, '#f6ead2', 'center', 400, 'Georgia, serif');
  // wall clock: hands jump on the twin
  disc(c, 216, 118, 30, '#f6ead2');
  ring(c, 216, 118, 30, '#8a5a33', 5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(c, 216 + Math.cos(a) * 23, 118 + Math.sin(a) * 23, 1.8, '#5b4636');
  }
  const hourA = alt.has('clock') ? -0.6 : 2.4;
  const minA = alt.has('clock') ? 1.8 : -1.2;
  line(c, 216, 118, 216 + Math.cos(hourA) * 14, 118 + Math.sin(hourA) * 14, '#33313b', 4);
  line(c, 216, 118, 216 + Math.cos(minA) * 20, 118 + Math.sin(minA) * 20, '#33313b', 3);
  disc(c, 216, 118, 3.4, '#c0392b');
  // bread shelves
  for (const shelfY of [196, 262]) {
    box(c, 206, shelfY + 22, 226, 9, '#8a5a33');
    box(c, 214, shelfY + 31, 8, 14, '#6b4f35');
    box(c, 416, shelfY + 31, 8, 14, '#6b4f35');
  }
  loaf(c, 238, 208, 1);
  loaf(c, 292, 208, 0.9, '#c97e3a');
  loaf(c, 346, 208, 1.05);
  loaf(c, 402, 208, 0.9, '#e8b36a');
  croissant(c, 240, 274, 1);
  if (!alt.has('croissant')) croissant(c, 300, 274, 1);
  croissant(c, 360, 274, 1);
  // jam jars on the lower shelf end
  for (const [jx, col] of [[404, '#c0392b'], [426, '#8338ec']]) {
    roundBox(c, jx, 252, 18, 32, 5, col);
    box(c, jx, 246, 18, 8, '#ffd93d');
  }
  // counter with cake stand
  box(c, 150, 348, 398, 66, '#7a4a2b');
  box(c, 142, 338, 414, 14, '#a9744f');
  for (let x = 176; x < 540; x += 52) box(c, x, 362, 34, 40, '#8a5a33');
  ellipse(c, 250, 338, 52, 9, '#e8dcc8');
  line(c, 250, 338, 250, 322, '#b08968', 6);
  ellipse(c, 250, 320, 58, 10, '#f6ead2');
  roundBox(c, 206, 282, 88, 40, 8, '#ff8fab');
  roundBox(c, 206, 282, 88, 14, 7, '#ffffff');
  for (const dx of [222, 246, 270]) ellipse(c, dx, 300, 6, 9, '#ffffff');
  if (!alt.has('cherry')) {
    disc(c, 250, 272, 10, '#c9184a');
    curve(c, 250, 264, 258, 252, 266, 254, '#386641', 3);
    disc(c, 246, 268, 3, 'rgba(255,255,255,0.7)');
  }
  disc(c, 222, 278, 6, '#c9184a');
  disc(c, 278, 278, 6, '#c9184a');
  // teapot and cups
  ellipse(c, 372, 322, 30, 20, '#2a9d8f');
  poly(c, [[398, 314], [420, 304], [402, 326]], '#2a9d8f');
  curve(c, 344, 310, 328, 322, 344, 334, '#2a9d8f', 6);
  disc(c, 372, 300, 7, '#1d7874');
  curve(c, 362, 292, 358, 282, 364, 274, 'rgba(120,120,120,0.55)', 3);
  curve(c, 380, 292, 376, 282, 382, 274, 'rgba(120,120,120,0.55)', 3);
  roundBox(c, 440, 322, 30, 18, 5, '#ffffff');
  curve(c, 470, 326, 482, 331, 470, 338, '#ffffff', 4);
  // the bakery cat, bow recoloured on the twin
  cat(c, 500, 326, 1.05, '#8d99ae', alt.has('bow') ? '#4361ee' : '#e63946');
  // potted plant by the window, flower recoloured
  poly(c, [[52, 348], [104, 348], [96, 396], [60, 396]], '#c1662e');
  box(c, 48, 336, 60, 14, '#a95524');
  for (const [lx, ly, a] of [[62, 316, -0.7], [78, 302, -0.2], [94, 314, 0.5], [70, 330, -1.1], [90, 330, 0.9]]) {
    ellipse(c, lx, ly, 20, 9, '#57a773', a);
  }
  flower(c, 78, 300, 10, alt.has('bloom') ? '#8338ec' : '#ff8fab');
  bunting(c, 196, 36, 440, 36, 26, ['#e63946', '#ffd93d', '#2a9d8f', '#ff8fab']);
}

// ---------------------------------------------------------- clock square
function paintSquare(c, alt) {
  const g = c.createLinearGradient(0, 0, 0, 330);
  g.addColorStop(0, '#3b3f6b');
  g.addColorStop(0.7, '#8e6ba8');
  g.addColorStop(1, '#f2a65a');
  c.fillStyle = g;
  c.fillRect(0, 0, PANEL_W, 340);
  // early stars
  const rnd = seeded(41);
  for (let i = 0; i < 40; i++) {
    disc(c, rnd() * PANEL_W, rnd() * 150, 1.4, 'rgba(255,255,255,0.8)');
  }
  // moon: crescent, or full on the twin
  disc(c, 500, 62, 24, '#f6ead2');
  if (!alt.has('moon')) disc(c, 512, 54, 21, '#454a75');
  // rooftops behind
  poly(c, [[0, 300], [0, 210], [70, 178], [140, 210], [140, 300]], '#5d4a72');
  poly(c, [[432, 300], [432, 216], [502, 186], [572, 216], [572, 300]], '#54436b');
  for (const [wx, wy] of [[30, 232], [78, 224], [462, 238], [516, 230]]) {
    windowPane(c, wx, wy, 18, 24, '#ffd93d', '#3b2f4a');
  }
  // the clock tower
  box(c, 238, 150, 96, 196, '#c9a37e');
  box(c, 238, 150, 20, 196, '#b78f66');
  poly(c, [[228, 152], [286, 62], [344, 152]], '#33544d');
  line(c, 286, 62, 286, 38, '#33544d', 4);
  flag(c, 286, 16, 30, 16, '#e63946', '#33544d');
  disc(c, 286, 196, 36, '#f6ead2');
  ring(c, 286, 196, 36, '#8a5a33', 6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(c, 286 + Math.cos(a) * 28, 196 + Math.sin(a) * 28, 2.2, '#5b4636');
  }
  const hA = alt.has('hands') ? 0.9 : -2.2;
  const mA = alt.has('hands') ? -1.9 : 0.5;
  line(c, 286, 196, 286 + Math.cos(hA) * 18, 196 + Math.sin(hA) * 18, '#33313b', 5);
  line(c, 286, 196, 286 + Math.cos(mA) * 26, 196 + Math.sin(mA) * 26, '#33313b', 4);
  disc(c, 286, 196, 4, '#c0392b');
  windowPane(c, 272, 258, 28, 40, alt.has('darkwin') ? '#3b3f6b' : '#ffe9a8');
  box(c, 266, 316, 40, 30, '#6b4f35');
  ellipse(c, 286, 316, 20, 10, '#6b4f35');
  // colourful houses either side
  const houses = [
    [16, 236, 92, 110, '#e07a5f', '#9d3b2e'],
    [116, 256, 84, 90, '#f2cc8f', '#b5651d'],
    [372, 256, 84, 90, '#81b29a', '#386641'],
    [464, 236, 92, 110, '#f4a6b7', '#9d4edd'],
  ];
  for (const [hx, hy, hw, hh, wall, roof] of houses) {
    box(c, hx, hy, hw, hh, wall);
    poly(c, [[hx - 6, hy], [hx + hw / 2, hy - 38], [hx + hw + 6, hy]], roof);
    windowPane(c, hx + 14, hy + 18, 20, 26, '#ffe9a8');
    windowPane(c, hx + hw - 34, hy + 18, 20, 26, '#ffe9a8');
    box(c, hx + hw / 2 - 13, hy + hh - 42, 26, 42, '#6b4f35');
  }
  // string lights across the square
  bunting(c, 20, 196, 238, 168, 34, ['#ffd93d', '#ff8fab', '#90e0ef', '#ffd93d']);
  bunting(c, 334, 168, 552, 196, 34, ['#ff8fab', '#ffd93d', '#90e0ef', '#ffd93d']);
  // plaza
  box(c, 0, 346, PANEL_W, PANEL_H - 346, '#8d7d9b');
  for (let i = 0; i < 6; i++) line(c, 0, 364 + i * 20, PANEL_W, 364 + i * 20, 'rgba(60,48,80,0.35)', 3);
  for (let x = 30; x < PANEL_W; x += 72) line(c, x, 346, x - 26, PANEL_H, 'rgba(60,48,80,0.3)', 3);
  // fountain centre-front
  ellipse(c, 286, 428, 96, 26, '#6d5a85');
  ellipse(c, 286, 420, 96, 26, '#a8dadc');
  ellipse(c, 286, 418, 78, 19, alt.has('fountain') ? '#ff8fab' : '#90e0ef');
  box(c, 278, 372, 16, 44, '#6d5a85');
  ellipse(c, 286, 374, 34, 10, '#a8dadc');
  for (const dx of [-26, -12, 0, 12, 26]) {
    curve(c, 286, 356, 286 + dx, 380, 286 + dx * 1.7, 414,
      alt.has('fountain') ? 'rgba(255,143,171,0.85)' : 'rgba(144,224,239,0.9)', 3);
  }
  disc(c, 286, 350, 9, '#f6ead2');
  if (!alt.has('hat')) {
    ellipse(c, 286, 343, 14, 4.5, '#e63946');
    roundBox(c, 277, 330, 18, 13, 4, '#e63946');
  }
  // tram rolling through on the left
  const tramCol = alt.has('tram') ? '#4361ee' : '#e63946';
  roundBox(c, 22, 356, 148, 56, 12, tramCol);
  box(c, 22, 388, 148, 10, '#f6ead2');
  for (let i = 0; i < 4; i++) windowPane(c, 34 + i * 36, 364, 26, 22, '#ffe9a8', '#5b2a2a');
  disc(c, 52, 418, 11, '#33313b');
  disc(c, 140, 418, 11, '#33313b');
  line(c, 60, 356, 96, 332, '#33313b', 3);
  line(c, 132, 356, 96, 332, '#33313b', 3);
  line(c, 0, 330, 200, 330, 'rgba(40,36,60,0.7)', 2.4);
  // cafe umbrellas right
  for (const [ux, col] of [[452, alt.has('umbrella') ? '#2a9d8f' : '#e63946'], [524, '#ffd93d']]) {
    line(c, ux, 372, ux, 430, '#5b4636', 4);
    poly(c, [[ux - 44, 376], [ux, 338], [ux + 44, 376]], col);
    poly(c, [[ux - 22, 360], [ux, 338], [ux + 22, 360], [ux, 376]], 'rgba(255,255,255,0.75)');
    ellipse(c, ux, 430, 26, 7, '#f6ead2');
    disc(c, ux - 12, 422, 5, '#ffffff');
    disc(c, ux + 14, 422, 5, '#ffffff');
  }
  // pigeons pecking
  const pigeon = (x, y) => {
    ellipse(c, x, y, 13, 9, '#9aa5b1');
    disc(c, x + 11, y - 7, 6, '#6c7a89');
    poly(c, [[x + 16, y - 7], [x + 23, y - 5], [x + 16, y - 3]], '#fb8500');
    poly(c, [[x - 12, y - 2], [x - 24, y - 8], [x - 20, y + 3]], '#6c7a89');
    disc(c, x + 12, y - 8, 1.6, '#22223b');
  };
  pigeon(196, 446);
  pigeon(232, 456);
  if (!alt.has('pigeon')) pigeon(392, 450);
  tree(c, 206, 372, 0.75, '#386641');
  tree(c, 368, 372, 0.75, '#386641');
}

// ------------------------------------------------------- jungle railway
function paintJungle(c, alt) {
  sky(c, '#a8dadc', '#e9f5db', 260);
  disc(c, 64, 58, 27, '#ffd93d');
  cloud(c, 200, 48, 0.85);
  cloud(c, 470, 40, 0.7);
  // rainbow over the falls; one band fades out on the twin
  const bands = ['#e63946', '#fb8500', '#ffd93d', '#57a773', '#4361ee'];
  bands.forEach((col, i) => {
    if (alt.has('rainbow') && i === 3) return;
    c.strokeStyle = col;
    c.lineWidth = 11;
    c.beginPath();
    c.arc(430, 300, 168 - i * 12, Math.PI * 1.02, Math.PI * 1.72);
    c.stroke();
  });
  // cliffs and waterfall
  poly(c, [[330, 470], [352, 150], [430, 108], [520, 140], [572, 190], [572, 470]], '#6d8f6a');
  poly(c, [[352, 150], [430, 108], [470, 130], [420, 200], [380, 210]], '#7fa877');
  const fall = c.createLinearGradient(0, 130, 0, 420);
  fall.addColorStop(0, '#caf0f8');
  fall.addColorStop(1, '#48cae4');
  c.fillStyle = fall;
  c.beginPath();
  c.moveTo(438, 128);
  c.quadraticCurveTo(452, 280, 442, 418);
  c.lineTo(502, 418);
  c.quadraticCurveTo(492, 280, 486, 132);
  c.closePath();
  c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.75)';
  c.lineWidth = 4;
  for (const fx of [456, 472, 488]) {
    c.beginPath();
    c.moveTo(fx, 150);
    c.quadraticCurveTo(fx - 4, 290, fx - 2, 404);
    c.stroke();
  }
  ellipse(c, 472, 428, 74, 20, 'rgba(255,255,255,0.85)');
  ellipse(c, 472, 436, 96, 22, '#48cae4');
  // left jungle wall
  poly(c, [[0, 470], [0, 120], [90, 84], [190, 130], [220, 470]], '#2d6a4f');
  poly(c, [[0, 470], [0, 210], [120, 170], [180, 470]], '#1b4332');
  const rnd = seeded(53);
  for (let i = 0; i < 60; i++) {
    const x = rnd() * 230;
    const y = 110 + rnd() * 330;
    ellipse(c, x, y, 16 + rnd() * 14, 7 + rnd() * 5,
      ['#40916c', '#52b788', '#74c69d'][i % 3], rnd() * 3);
  }
  for (let i = 0; i < 26; i++) {
    const x = 520 + rnd() * 52;
    const y = 170 + rnd() * 280;
    ellipse(c, x, y, 15, 7, '#40916c', rnd() * 3);
  }
  // river along the bottom
  box(c, 0, 424, PANEL_W, 46, '#0096c7');
  for (let i = 0; i < 8; i++) {
    curve(c, 20 + i * 70, 444 + (i % 2) * 12, 44 + i * 70, 438 + (i % 2) * 12,
      68 + i * 70, 444 + (i % 2) * 12, 'rgba(202,240,248,0.8)', 3);
  }
  ellipse(c, 120, 438, 34, 13, '#8d99ae');
  ellipse(c, 300, 452, 42, 14, '#7d8a99');
  // a fish leaps — or doesn't
  if (!alt.has('fish')) {
    ellipse(c, 222, 408, 20, 9, '#fb8500', -0.5);
    poly(c, [[204, 416], [190, 404], [192, 424]], '#e36414');
    disc(c, 234, 402, 2.6, '#22223b');
    curve(c, 196, 428, 222, 418, 248, 428, 'rgba(255,255,255,0.9)', 3);
  }
  // railway bridge and train
  box(c, 0, 316, PANEL_W, 10, '#7a4a2b');
  for (let x = 14; x < PANEL_W; x += 44) {
    line(c, x, 326, x + 22, 386, '#6b4226', 6);
    line(c, x + 22, 326, x, 386, '#6b4226', 6);
  }
  box(c, 0, 384, PANEL_W, 8, '#7a4a2b');
  flag(c, 36, 262, 30, 18, alt.has('flag') ? '#e63946' : '#ffd93d');
  // locomotive
  roundBox(c, 84, 262, 96, 44, 9, '#c0392b');
  roundBox(c, 140, 232, 40, 40, 7, '#96281f');
  windowPane(c, 148, 240, 24, 20, '#caf0f8', '#5b2a2a');
  box(c, 92, 238, 16, 26, '#33313b');
  disc(c, 100, 228, 10, 'rgba(255,255,255,0.85)');
  disc(c, 88, 212, 13, 'rgba(255,255,255,0.7)');
  disc(c, 72, 196, 16, 'rgba(255,255,255,0.55)');
  disc(c, 104, 312, 13, '#33313b');
  disc(c, 152, 312, 13, '#33313b');
  disc(c, 104, 312, 5, '#ffd93d');
  disc(c, 152, 312, 5, '#ffd93d');
  // two carriages; the second changes colour
  const carriage = (x, col) => {
    roundBox(c, x, 258, 104, 48, 9, col);
    box(c, x, 248, 104, 12, '#5b4636');
    for (let i = 0; i < 3; i++) windowPane(c, x + 12 + i * 32, 268, 24, 22, '#ffe9a8', '#5b4636');
    disc(c, x + 24, 312, 12, '#33313b');
    disc(c, x + 80, 312, 12, '#33313b');
  };
  carriage(192, '#2a9d8f');
  carriage(308, alt.has('carriage') ? '#8338ec' : '#e9c46a');
  // toucan on a branch; beak recoloured
  curve(c, 452, 210, 500, 196, 552, 206, '#5b4636', 7);
  ellipse(c, 492, 178, 17, 24, '#22223b', 0.25);
  disc(c, 502, 152, 13, '#22223b');
  ellipse(c, 496, 176, 10, 16, '#ffffff', 0.25);
  poly(c, [[512, 144], [552, 156], [514, 164]], alt.has('beak') ? '#4361ee' : '#fb8500');
  disc(c, 505, 149, 2.6, '#ffffff');
  poly(c, [[480, 198], [468, 238], [486, 240]], '#22223b');
  // monkey with a banana that gets eaten
  disc(c, 128, 150, 16, '#8a5a33');
  disc(c, 112, 146, 7, '#8a5a33');
  disc(c, 144, 146, 7, '#8a5a33');
  ellipse(c, 128, 156, 11, 9, '#e8c39e');
  disc(c, 122, 148, 2.4, '#22223b');
  disc(c, 134, 148, 2.4, '#22223b');
  ellipse(c, 128, 186, 17, 21, '#8a5a33');
  ellipse(c, 128, 190, 10, 14, '#e8c39e');
  curve(c, 112, 176, 84, 160, 88, 132, '#8a5a33', 6);
  curve(c, 144, 180, 168, 196, 178, 188, '#8a5a33', 6);
  if (!alt.has('banana')) {
    curve(c, 178, 188, 192, 206, 208, 198, '#ffd93d', 7);
    curve(c, 178, 188, 190, 198, 202, 188, '#f4d35e', 6);
  }
  // giant leaves and orchids framing the shot
  ellipse(c, 30, 420, 54, 20, '#2d6a4f', -0.7);
  ellipse(c, 548, 120, 46, 17, '#40916c', 0.8);
  flower(c, 66, 250, 11, '#ff8fab');
  flower(c, 540, 330, 10, alt.has('orchid') ? '#ffd93d' : '#ff8fab');
  flower(c, 250, 120, 9, '#ffffff');
  if (!alt.has('butterfly')) butterfly(c, 286, 176, 1.05, '#4361ee');
  butterfly(c, 168, 96, 0.85, '#ff8fab');
  bird(c, 340, 70, 0.9, '#1b4332');
}

// ------------------------------------------------------------ fairground
function firework(c, x, y, r, col, col2) {
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    line(c, x + Math.cos(a) * r * 0.25, y + Math.sin(a) * r * 0.25,
      x + Math.cos(a) * r, y + Math.sin(a) * r, i % 2 ? col : col2, 3.4);
    disc(c, x + Math.cos(a) * r, y + Math.sin(a) * r, 3.4, i % 2 ? col2 : col);
  }
  disc(c, x, y, 5, '#ffffff');
}

function paintFair(c, alt) {
  const g = c.createLinearGradient(0, 0, 0, 360);
  g.addColorStop(0, '#141b3d');
  g.addColorStop(0.75, '#2b2d5c');
  g.addColorStop(1, '#4a3a6b');
  c.fillStyle = g;
  c.fillRect(0, 0, PANEL_W, 372);
  const rnd = seeded(67);
  for (let i = 0; i < 90; i++) {
    disc(c, rnd() * PANEL_W, rnd() * 240, rnd() * 1.6 + 0.6, 'rgba(255,255,255,0.85)');
  }
  disc(c, 52, 52, 21, '#f6ead2');
  if (!alt.has('moon')) disc(c, 63, 45, 18, '#1a2148');
  firework(c, 150, 92, 56, alt.has('firework') ? '#06d6a0' : '#ef476f', '#ffd93d');
  firework(c, 420, 70, 44, '#90e0ef', '#ffffff');
  firework(c, 516, 150, 34, '#ffd93d', '#fb8500');
  // roller coaster silhouette behind
  c.strokeStyle = '#0d1230';
  c.lineWidth = 7;
  c.beginPath();
  c.moveTo(-6, 330);
  c.quadraticCurveTo(70, 210, 140, 300);
  c.quadraticCurveTo(196, 372, 262, 262);
  c.quadraticCurveTo(330, 160, 404, 292);
  c.quadraticCurveTo(470, 398, 578, 250);
  c.stroke();
  c.lineWidth = 4;
  for (const x of [40, 120, 220, 320, 430, 520]) line(c, x, 372, x, 292 + (x % 3) * 22, '#0d1230', 5);
  flag(c, 332, 176, 30, 17, alt.has('coasterflag') ? '#06d6a0' : '#e63946', '#0d1230');
  // ferris wheel, centre-left
  const wx = 196;
  const wy = 238;
  const wr = 118;
  ring(c, wx, wy, wr, '#ffd93d', 5);
  ring(c, wx, wy, wr * 0.72, 'rgba(255,217,61,0.55)', 3);
  const cabinCols = ['#ef476f', '#06d6a0', '#4361ee', '#fb8500', '#8338ec', '#ffd93d', '#90e0ef', '#ff8fab'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.39;
    const cx = wx + Math.cos(a) * wr;
    const cy = wy + Math.sin(a) * wr;
    line(c, wx, wy, cx, cy, 'rgba(246,234,210,0.8)', 3);
    disc(c, cx, cy, 4, '#ffffff');
    const col = alt.has('cabin') && i === 7 ? '#ffffff' : cabinCols[i];
    roundBox(c, cx - 17, cy + 4, 34, 26, 8, col);
    box(c, cx - 17, cy + 4, 34, 8, 'rgba(255,255,255,0.55)');
    windowPane(c, cx - 9, cy + 13, 18, 13, '#ffe9a8', '#33313b');
  }
  disc(c, wx, wy, 15, '#ef476f');
  star(c, wx, wy, 10, '#ffd93d');
  line(c, wx, wy, wx - 62, 402, '#f6ead2', 7);
  line(c, wx, wy, wx + 62, 402, '#f6ead2', 7);
  // carousel right
  const carX = 452;
  poly(c, [[carX - 92, 252], [carX, 168], [carX + 92, 252]], '#c9184a');
  for (let i = 0; i < 6; i++) {
    poly(c, [[carX - 92 + i * 31, 252], [carX, 168], [carX - 61 + i * 31, 252]],
      i % 2 ? '#f6ead2' : '#c9184a');
  }
  disc(c, carX, 164, 9, '#ffd93d');
  flag(c, carX, 128, 26, 15, alt.has('carflag') ? '#06d6a0' : '#ffd93d', '#8a5a33');
  box(c, carX - 92, 252, 184, 14, '#ffd93d');
  for (let i = 0; i < 8; i++) disc(c, carX - 80 + i * 23, 259, 5, i % 2 ? '#ef476f' : '#90e0ef');
  box(c, carX - 80, 266, 160, 96, '#3a2b5c');
  const horse = (x, y, col) => {
    ellipse(c, x, y, 24, 13, col);
    poly(c, [[x + 16, y - 8], [x + 30, y - 24], [x + 36, y - 12], [x + 24, y + 2]], col);
    line(c, x - 14, y + 10, x - 20, y + 28, col, 6);
    line(c, x + 14, y + 10, x + 22, y + 26, col, 6);
    curve(c, x - 23, y - 6, x - 34, y + 6, x - 30, y + 20, '#33313b', 5);
    disc(c, x + 29, y - 17, 2.2, '#22223b');
    box(c, x - 9, y - 14, 20, 10, '#c9184a');
  };
  line(c, carX - 48, 266, carX - 48, 362, '#ffd93d', 4);
  line(c, carX + 44, 266, carX + 44, 362, '#ffd93d', 4);
  horse(carX - 48, 318, alt.has('horse') ? '#06d6a0' : '#f6ead2');
  horse(carX + 44, 306, '#90e0ef');
  ellipse(c, carX, 368, 98, 14, '#2b2d5c');
  // ground and stalls
  box(c, 0, 392, PANEL_W, PANEL_H - 392, '#241a45');
  ellipse(c, 286, 486, 360, 70, '#2e2157');
  // prize stall bottom-left; its star sign can vanish
  box(c, 18, 388, 118, 62, '#5c3a21');
  for (let i = 0; i < 5; i++) {
    box(c, 14 + i * 25, 366, 25, 24, i % 2 ? '#f6ead2' : '#2a9d8f');
  }
  box(c, 26, 402, 102, 10, '#ffd93d');
  for (const [px, col] of [[44, '#ef476f'], [74, '#90e0ef'], [104, '#ffd93d']]) {
    disc(c, px, 430, 13, col);
    disc(c, px - 9, 418, 6, col);
    disc(c, px + 9, 418, 6, col);
    disc(c, px - 4, 428, 2, '#22223b');
    disc(c, px + 4, 428, 2, '#22223b');
  }
  if (!alt.has('stallstar')) star(c, 77, 348, 15, '#ffd93d');
  // balloon seller's bunch bottom-right; one balloon pops
  const bunch = [[516, 384, '#ef476f'], [540, 372, '#ffd93d'], [528, 402, '#06d6a0'], [502, 404, '#4361ee']];
  bunch.forEach(([bx, by, col], i) => {
    if (alt.has('balloon') && i === 1) return;
    line(c, 524, 448, bx, by + 20, 'rgba(246,234,210,0.7)', 2);
    ellipse(c, bx, by, 17, 21, col);
    ellipse(c, bx - 6, by - 7, 5, 8, 'rgba(255,255,255,0.5)', -0.3);
  });
  disc(c, 524, 452, 10, '#f2cc8f');
  poly(c, [[510, 446], [524, 430], [538, 446]], '#4361ee');
  // string lights swooping over the midway; one bulb changes colour
  curve(c, 0, 330, 286, 396, PANEL_W, 322, 'rgba(246,234,210,0.5)', 2.4);
  for (let i = 0; i < 13; i++) {
    const t = (i + 0.5) / 13;
    const x = (1 - t) * (1 - t) * 0 + 2 * (1 - t) * t * 286 + t * t * PANEL_W;
    const y = (1 - t) * (1 - t) * 330 + 2 * (1 - t) * t * 396 + t * t * 322;
    const col = alt.has('bulb') && i === 6 ? '#e63946' : ['#ffd93d', '#ff8fab', '#90e0ef'][i % 3];
    disc(c, x, y + 7, 6.5, col);
    disc(c, x, y + 7, 11, 'rgba(255,217,61,0.18)');
  }
  // striped tent peeking at the far left
  poly(c, [[-8, 392], [34, 300], [76, 392]], '#c9184a');
  poly(c, [[14, 346], [34, 300], [54, 346], [34, 392]], '#f6ead2');
}

// ------------------------------------------------------------------ set
export const SCENES = [
  {
    id: 'farm', name: 'Sunflower Farm', place: 'Provence, noon', seconds: 110, stamp: '#e9c46a',
    diffs: [
      { id: 'shades', x: 84, y: 68, r: 40, kind: 'added', label: 'The sun put on shades' },
      { id: 'bird', x: 478, y: 128, r: 30, kind: 'missing', label: 'A bird flew off' },
      { id: 'blade', x: 155, y: 188, r: 58, kind: 'missing', label: 'The windmill lost a blade' },
      { id: 'door', x: 450, y: 299, r: 42, kind: 'colour', label: 'The barn door turned teal' },
      { id: 'hat', x: 286, y: 300, r: 38, kind: 'colour', label: 'The scarecrow changed hats' },
      { id: 'pink', x: 498, y: 402, r: 42, kind: 'colour', label: 'One sunflower blushed pink' },
    ],
    paint: paintFarm,
  },
  {
    id: 'balloons', name: 'Balloon Vineyard', place: 'Dawn over the vines', seconds: 120, stamp: '#ef476f',
    diffs: [
      { id: 'stripe', x: 150, y: 128, r: 52, kind: 'colour', label: 'The big balloon changed stripes' },
      { id: 'cat', x: 150, y: 196, r: 30, kind: 'missing', label: 'The basket cat ducked down' },
      { id: 'gone', x: 452, y: 120, r: 40, kind: 'missing', label: 'A whole balloon drifted away' },
      { id: 'smoke', x: 482, y: 262, r: 36, kind: 'changed', label: 'Chimney smoke became a heart' },
      { id: 'fruit', x: 108, y: 340, r: 42, kind: 'colour', label: 'Apples turned into oranges' },
      { id: 'flag', x: 284, y: 332, r: 32, kind: 'colour', label: 'The festival flag changed colour' },
      { id: 'boat', x: 218, y: 430, r: 38, kind: 'missing', label: 'The little boat sailed off' },
    ],
    paint: paintBalloons,
  },
  {
    id: 'bakery', name: 'Rainy-Day Bakery', place: 'Lisbon, teatime', seconds: 120, stamp: '#e07a5f',
    diffs: [
      { id: 'lamp', x: 356, y: 72, r: 36, kind: 'colour', label: 'The middle lamp turned green' },
      { id: 'clock', x: 216, y: 118, r: 36, kind: 'changed', label: 'The clock tells another time' },
      { id: 'star', x: 478, y: 196, r: 28, kind: 'missing', label: 'The chalk star was wiped off' },
      { id: 'croissant', x: 300, y: 274, r: 34, kind: 'missing', label: 'A croissant was eaten' },
      { id: 'cherry', x: 254, y: 266, r: 30, kind: 'missing', label: 'The top cherry vanished' },
      { id: 'bow', x: 514, y: 302, r: 30, kind: 'colour', label: 'The cat swapped its bow' },
      { id: 'bloom', x: 78, y: 300, r: 30, kind: 'colour', label: 'The plant flowered purple' },
    ],
    paint: paintBakery,
  },
  {
    id: 'square', name: 'Clock Tower Square', place: 'Dusk in the old town', seconds: 130, stamp: '#8338ec',
    diffs: [
      { id: 'moon', x: 500, y: 62, r: 34, kind: 'changed', label: 'The crescent moon filled in' },
      { id: 'hands', x: 286, y: 196, r: 44, kind: 'changed', label: 'The tower clock jumped ahead' },
      { id: 'darkwin', x: 286, y: 278, r: 32, kind: 'changed', label: 'A tower window went dark' },
      { id: 'tram', x: 96, y: 384, r: 52, kind: 'colour', label: 'The tram was repainted blue' },
      { id: 'fountain', x: 286, y: 404, r: 52, kind: 'colour', label: 'The fountain ran pink' },
      { id: 'hat', x: 286, y: 340, r: 28, kind: 'missing', label: 'The statue lost its hat' },
      { id: 'umbrella', x: 452, y: 356, r: 44, kind: 'colour', label: 'A cafe umbrella turned teal' },
      { id: 'pigeon', x: 392, y: 450, r: 32, kind: 'missing', label: 'A pigeon strutted away' },
    ],
    paint: paintSquare,
  },
  {
    id: 'jungle', name: 'Jungle Waterfall Line', place: 'The slow train south', seconds: 140, stamp: '#2a9d8f',
    diffs: [
      { id: 'rainbow', x: 356, y: 196, r: 44, kind: 'missing', label: 'The rainbow lost its green band' },
      { id: 'banana', x: 192, y: 196, r: 34, kind: 'missing', label: 'The monkey ate its banana' },
      { id: 'butterfly', x: 286, y: 176, r: 32, kind: 'missing', label: 'A blue butterfly fluttered off' },
      { id: 'beak', x: 530, y: 154, r: 36, kind: 'colour', label: 'The toucan beak turned blue' },
      { id: 'flag', x: 50, y: 272, r: 32, kind: 'colour', label: 'The signal flag turned red' },
      { id: 'carriage', x: 360, y: 282, r: 52, kind: 'colour', label: 'A carriage was repainted purple' },
      { id: 'orchid', x: 540, y: 330, r: 30, kind: 'colour', label: 'An orchid turned golden' },
      { id: 'fish', x: 222, y: 408, r: 38, kind: 'missing', label: 'The leaping fish stayed under' },
    ],
    paint: paintJungle,
  },
  {
    id: 'fair', name: 'Fireworks Fairground', place: 'Last night of the fair', seconds: 150, stamp: '#ffd93d',
    diffs: [
      { id: 'moon', x: 52, y: 52, r: 32, kind: 'changed', label: 'The crescent moon filled in' },
      { id: 'firework', x: 150, y: 92, r: 58, kind: 'colour', label: 'A firework burst green' },
      { id: 'coasterflag', x: 346, y: 186, r: 30, kind: 'colour', label: 'The coaster flag turned green' },
      { id: 'cabin', x: 305, y: 200, r: 36, kind: 'colour', label: 'A wheel cabin turned white' },
      { id: 'horse', x: 404, y: 314, r: 44, kind: 'colour', label: 'A carousel horse turned green' },
      { id: 'carflag', x: 464, y: 136, r: 30, kind: 'colour', label: 'The carousel pennant turned green' },
      { id: 'stallstar', x: 77, y: 348, r: 30, kind: 'missing', label: 'The prize stall lost its star' },
      { id: 'bulb', x: 286, y: 368, r: 30, kind: 'colour', label: 'One string bulb turned red' },
      { id: 'balloon', x: 540, y: 372, r: 34, kind: 'missing', label: 'A balloon popped' },
    ],
    paint: paintFair,
  },
];

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);
