// Shared painting helpers for the six postcard scenes.
// Every scene is drawn into a 572 x 470 panel with plain canvas paths:
// no images, no fonts beyond the system stack, no network anything.

export const PANEL_W = 572;
export const PANEL_H = 470;

// Deterministic little random source so decoration (stars, petals,
// raindrops) lands in exactly the same place on both postcards and
// in every screenshot.
export function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(c, top, bottom, h = PANEL_H) {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(0, 0, PANEL_W, h);
}

export function disc(c, x, y, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

export function ring(c, x, y, r, stroke, width = 3) {
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.stroke();
}

export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.fillStyle = fill;
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fill();
}

export function box(c, x, y, w, h, fill) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}

export function roundBox(c, x, y, w, h, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}

export function poly(c, points, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
  c.closePath();
  c.fill();
}

export function line(c, x1, y1, x2, y2, stroke, width = 3, cap = 'round') {
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.lineCap = cap;
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}

export function curve(c, x1, y1, cx, cy, x2, y2, stroke, width = 3) {
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo(cx, cy, x2, y2);
  c.stroke();
}

export function cloud(c, x, y, s, fill = 'rgba(255,255,255,0.92)') {
  ellipse(c, x, y, 34 * s, 15 * s, fill);
  ellipse(c, x - 24 * s, y + 5 * s, 24 * s, 12 * s, fill);
  ellipse(c, x + 26 * s, y + 5 * s, 26 * s, 13 * s, fill);
  ellipse(c, x + 2 * s, y - 10 * s, 24 * s, 14 * s, fill);
}

export function bird(c, x, y, s = 1, stroke = '#33506e') {
  curve(c, x - 11 * s, y, x - 5 * s, y - 7 * s, x, y, stroke, 2.6 * s);
  curve(c, x, y, x + 5 * s, y - 7 * s, x + 11 * s, y, stroke, 2.6 * s);
}

export function tree(c, x, y, s, leaf = '#3e8e4f', trunk = '#7a4a2b') {
  box(c, x - 4 * s, y - 34 * s, 8 * s, 36 * s, trunk);
  disc(c, x, y - 58 * s, 27 * s, leaf);
  disc(c, x - 22 * s, y - 42 * s, 19 * s, leaf);
  disc(c, x + 22 * s, y - 42 * s, 19 * s, leaf);
  disc(c, x - 8 * s, y - 68 * s, 7 * s, 'rgba(255,255,255,0.18)');
}

export function pine(c, x, y, s, fill = '#2c6e49') {
  box(c, x - 3 * s, y - 12 * s, 6 * s, 14 * s, '#6b4226');
  poly(c, [[x, y - 78 * s], [x - 24 * s, y - 30 * s], [x + 24 * s, y - 30 * s]], fill);
  poly(c, [[x, y - 62 * s], [x - 28 * s, y - 8 * s], [x + 28 * s, y - 8 * s]], fill);
}

export function flower(c, x, y, r, petal, centre = '#ffd93d') {
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ellipse(c, x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95, r * 0.62, r * 0.4, petal, a);
  }
  disc(c, x, y, r * 0.55, centre);
}

export function sunflower(c, x, y, s, petal = '#ffbe0b') {
  line(c, x, y + 44 * s, x, y + 8 * s, '#3e8e4f', 4 * s);
  ellipse(c, x - 12 * s, y + 30 * s, 13 * s, 6 * s, '#57a773', -0.5);
  ellipse(c, x + 12 * s, y + 36 * s, 13 * s, 6 * s, '#57a773', 0.5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ellipse(c, x + Math.cos(a) * 15 * s, y + Math.sin(a) * 15 * s, 10 * s, 5.5 * s, petal, a);
  }
  disc(c, x, y, 12 * s, '#6b4226');
  disc(c, x - 4 * s, y - 3 * s, 2 * s, '#8a5a33');
  disc(c, x + 4 * s, y + 3 * s, 2 * s, '#8a5a33');
  disc(c, x + 1 * s, y - 5 * s, 2 * s, '#8a5a33');
}

export function star(c, x, y, r, fill, points = 5) {
  c.fillStyle = fill;
  c.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fill();
}

export function heart(c, x, y, s, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(x, y + 10 * s);
  c.bezierCurveTo(x - 16 * s, y - 4 * s, x - 9 * s, y - 16 * s, x, y - 6 * s);
  c.bezierCurveTo(x + 9 * s, y - 16 * s, x + 16 * s, y - 4 * s, x, y + 10 * s);
  c.fill();
}

export function flag(c, x, y, w, h, fill, pole = '#5b4636') {
  line(c, x, y, x, y + h + 26, pole, 3);
  poly(c, [[x, y], [x + w, y + h / 2], [x, y + h]], fill);
}

export function bunting(c, x1, y1, x2, y2, sag, colours) {
  curve(c, x1, y1, (x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2, 'rgba(60,45,35,0.65)', 2);
  const n = 9;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    poly(c, [[x - 9, y], [x + 9, y], [x, y + 20]], colours[i % colours.length]);
  }
}

export function windowPane(c, x, y, w, h, lit = '#ffe9a8', frame = '#5b4636') {
  box(c, x - 3, y - 3, w + 6, h + 6, frame);
  box(c, x, y, w, h, lit);
  line(c, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(c, x, y + h / 2, x + w, y + h / 2, frame, 3);
}

export function cat(c, x, y, s, fur = '#f4a259', bow = '#e63946') {
  ellipse(c, x, y, 20 * s, 13 * s, fur); // body
  disc(c, x + 17 * s, y - 11 * s, 11 * s, fur); // head
  poly(c, [[x + 9 * s, y - 18 * s], [x + 12 * s, y - 27 * s], [x + 16 * s, y - 19 * s]], fur);
  poly(c, [[x + 19 * s, y - 20 * s], [x + 24 * s, y - 27 * s], [x + 26 * s, y - 17 * s]], fur);
  curve(c, x - 18 * s, y - 2 * s, x - 32 * s, y - 14 * s, x - 27 * s, y - 24 * s, fur, 5 * s);
  disc(c, x + 20 * s, y - 12 * s, 1.8 * s, '#2b2b2b');
  disc(c, x + 26 * s, y - 8 * s, 1.6 * s, '#c95d63');
  // bow on the ear
  poly(c, [[x + 13 * s, y - 23 * s], [x + 5 * s, y - 27 * s], [x + 6 * s, y - 18 * s]], bow);
  poly(c, [[x + 13 * s, y - 23 * s], [x + 20 * s, y - 28 * s], [x + 20 * s, y - 18 * s]], bow);
  disc(c, x + 13 * s, y - 23 * s, 2.4 * s, bow);
}

export function butterfly(c, x, y, s, wing = '#b388eb') {
  ellipse(c, x - 9 * s, y - 5 * s, 9 * s, 6 * s, wing, -0.6);
  ellipse(c, x + 9 * s, y - 5 * s, 9 * s, 6 * s, wing, 0.6);
  ellipse(c, x - 8 * s, y + 5 * s, 7 * s, 5 * s, wing, 0.6);
  ellipse(c, x + 8 * s, y + 5 * s, 7 * s, 5 * s, wing, -0.6);
  ellipse(c, x, y, 2.6 * s, 9 * s, '#33313b');
  curve(c, x, y - 8 * s, x - 6 * s, y - 15 * s, x - 9 * s, y - 16 * s, '#33313b', 1.6 * s);
  curve(c, x, y - 8 * s, x + 6 * s, y - 15 * s, x + 9 * s, y - 16 * s, '#33313b', 1.6 * s);
}

export function text(c, str, x, y, size, fill, align = 'center', weight = 700, font = 'Georgia, serif') {
  c.fillStyle = fill;
  c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(str, x, y);
}
