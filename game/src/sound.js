// Tiny WebAudio synth for Postcard Twins: no audio files, every cue is
// a few oscillators. Everything is guarded so a browser that refuses
// audio (or a headless test) simply plays silently.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = Boolean(value);
  return muted;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  } catch {
    ctx = null;
  }
  return ctx;
}

function tone(freq, start, length, type = 'sine', gainPeak = 0.12) {
  const ac = ensureContext();
  if (!ac || muted) return;
  try {
    if (ac.state === 'suspended') ac.resume();
    const t0 = ac.currentTime + start;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(gainPeak, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + length);
    osc.connect(gain).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + length + 0.05);
  } catch {
    // Audio is decoration; never let it break a click.
  }
}

export function playFound(combo = 1) {
  const base = 660 + Math.min(combo, 6) * 60;
  tone(base, 0, 0.16, 'triangle', 0.14);
  tone(base * 1.5, 0.07, 0.2, 'triangle', 0.12);
}

export function playWrong() {
  tone(196, 0, 0.18, 'sawtooth', 0.05);
  tone(147, 0.09, 0.22, 'sawtooth', 0.05);
}

export function playHint() {
  tone(880, 0, 0.12, 'sine', 0.08);
  tone(1174, 0.1, 0.16, 'sine', 0.08);
}

export function playFreeze() {
  tone(1568, 0, 0.25, 'sine', 0.07);
  tone(2093, 0.08, 0.3, 'sine', 0.05);
}

export function playStamp() {
  tone(392, 0, 0.12, 'square', 0.05);
  tone(523, 0.08, 0.14, 'square', 0.05);
  tone(784, 0.16, 0.26, 'triangle', 0.12);
}

export function playFanfare() {
  [523, 659, 784, 1046, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.3, 'triangle', 0.12));
}

export function playTick() {
  tone(1046, 0, 0.05, 'sine', 0.04);
}
