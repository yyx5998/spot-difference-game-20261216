// Synthesized sound effects: small WebAudio chimes, no audio files.
// The context is created on the first user gesture, as browsers require.

let ctx = null;
let muted = false;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.16) {
  const ac = audio();
  if (!ac || muted) return;
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

/** A bright two-note chime; rises with the combo streak. */
export function soundFound(combo = 0) {
  const base = 660 * Math.pow(1.059, Math.min(combo, 8));
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.09, 0.3, 'sine', 0.16);
  tone(base * 2, 0.18, 0.34, 'triangle', 0.1);
}

/** A low, soft buzz for a wrong click. */
export function soundWrong() {
  tone(164, 0, 0.24, 'square', 0.06);
  tone(138, 0.05, 0.26, 'square', 0.05);
}

/** A sparkle arpeggio when a hint rings a difference. */
export function soundHint() {
  [880, 1174, 1568].forEach((f, i) => tone(f, i * 0.08, 0.28, 'triangle', 0.1));
}

/** A little fanfare when a scene is cleared. */
export function soundWin() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.16));
  tone(1318, 0.55, 0.6, 'sine', 0.14);
}

/** A gentle descending line when time or hearts run out. */
export function soundLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.18, 0.4, 'sine', 0.13));
}

/** A soft tick for the last ten seconds. */
export function soundTick() {
  tone(1046, 0, 0.07, 'sine', 0.07);
}
