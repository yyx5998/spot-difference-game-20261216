// Lantern Lane game flow: scene state, clicking, timer, hints, magnifier,
// score and the win/lose overlay. Artwork lives in paint.js, the scene
// catalogue in scenes.js and the chimes in sound.js.

import { SCENES, PICTURE_W, PICTURE_H } from './scenes.js';
import { paintScene } from './paint.js';
import {
  setMuted, isMuted, soundFound, soundWrong, soundHint, soundWin, soundLose, soundTick,
} from './sound.js';

const $ = (id) => document.getElementById(id);
const leftCanvas = $('panel-left');
const rightCanvas = $('panel-right');
const lens = $('lens');

const state = {
  sceneIndex: 0,
  found: new Set(),
  hearts: 3,
  hints: 3,
  score: 0,
  combo: 0,
  secondsLeft: 0,
  playing: false,
  hintId: null,
  hintUntil: 0,
  wrongMark: null, // {x, y, at, panel} shown on the clicked panel
  sparklePanel: null,
  foundAt: new Map(),
  magnifier: false,
  cleared: new Map(), // scene id -> stars earned
  lastTickSecond: -1,
  sparkles: [], // {x, y, vx, vy, born, tone} burst on each find
};

const scene = () => SCENES[state.sceneIndex];
const remaining = () => scene().differences.length - state.found.size;

function setMessage(text) {
  $('message').textContent = text;
}

function formatTime(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function refreshHud() {
  $('scene-name').textContent = scene().name;
  $('remaining').textContent = String(remaining());
  $('found-count').textContent = `${state.found.size} / ${scene().differences.length}`;
  $('timer').textContent = formatTime(state.secondsLeft);
  $('timer').classList.toggle('low', state.secondsLeft <= 20 && state.playing);
  const fuel = Math.max(0, Math.min(1, state.secondsLeft / scene().seconds));
  $('timebar-fill').style.width = `${fuel * 100}%`;
  $('timebar-fill').classList.toggle('low', state.secondsLeft <= 20);
  $('hearts').textContent = '♥'.repeat(state.hearts) + '♡'.repeat(Math.max(0, 3 - state.hearts));
  $('score').textContent = String(state.score);
  $('hints-left').textContent = `(${state.hints})`;
  $('btn-hint').disabled = !state.playing || state.hints <= 0;
  document.querySelectorAll('.scene-button').forEach((btn, i) => {
    btn.classList.toggle('current', i === state.sceneIndex);
    const stars = state.cleared.get(SCENES[i].id) || 0;
    btn.querySelector('.stars').textContent = stars ? ' ' + '★'.repeat(stars) : '';
  });
}

// ------------------------------------------------------------- drawing
function drawMarker(ctx, diff, now) {
  const born = state.foundAt.get(diff.id) || 0;
  const age = Math.min(1, (now - born) / 320);
  const pop = 1 + 0.55 * (1 - age) * (1 - age);
  // Hit radii are generous for thumbs; the ring itself stays snug.
  const r = Math.min(48, diff.r * 0.82 + 6) * pop;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#2e9e5b';
  ctx.lineWidth = 4;
  ctx.stroke();
  // a small tick badge at the top of the ring
  const bx = diff.x + r * 0.72;
  const by = diff.y - r * 0.72;
  ctx.beginPath();
  ctx.arc(bx, by, 13, 0, Math.PI * 2);
  ctx.fillStyle = '#2e9e5b';
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 6, by);
  ctx.lineTo(bx - 1.5, by + 5);
  ctx.lineTo(bx + 7, by - 5);
  ctx.stroke();
}

function drawHintRing(ctx, diff, now) {
  const phase = (now % 900) / 900;
  const base = Math.min(52, diff.r + 6);
  const r = base + 2 + phase * 26;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = `rgba(255,201,40,${0.95 * (1 - phase)})`;
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, base, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffc928';
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawWrong(ctx, mark, now) {
  const age = (now - mark.at) / 650;
  if (age >= 1) return;
  const s = 17;
  ctx.strokeStyle = `rgba(224,49,49,${1 - age})`;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(mark.x - s, mark.y - s);
  ctx.lineTo(mark.x + s, mark.y + s);
  ctx.moveTo(mark.x + s, mark.y - s);
  ctx.lineTo(mark.x - s, mark.y + s);
  ctx.stroke();
}

function drawSparkles(ctx, now) {
  state.sparkles = state.sparkles.filter((s) => now - s.born < 750);
  for (const s of state.sparkles) {
    const age = (now - s.born) / 750;
    const x = s.x + s.vx * age;
    const y = s.y + s.vy * age + 46 * age * age;
    const r = 9 * (1 - age) + 2;
    ctx.save();
    ctx.globalAlpha = 1 - age;
    ctx.translate(x, y);
    ctx.rotate(age * 2.4);
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const rad = i % 2 === 0 ? r : r * 0.38;
      const a = (i * Math.PI) / 4;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fillStyle = s.tone;
    ctx.fill();
    ctx.restore();
  }
}

function drawPanel(canvas, changed, now) {
  const ctx = canvas.getContext('2d');
  paintScene(ctx, scene().id, changed);
  for (const diff of scene().differences) {
    if (state.found.has(diff.id)) drawMarker(ctx, diff, now);
  }
  if (canvas === state.sparklePanel) drawSparkles(ctx, now);
  if (state.hintId && now < state.hintUntil) {
    const diff = scene().differences.find((d) => d.id === state.hintId);
    if (diff && !state.found.has(diff.id)) drawHintRing(ctx, diff, now);
  }
  if (state.wrongMark && canvas === state.wrongMark.panel) drawWrong(ctx, state.wrongMark, now);
}

function drawAll(now) {
  drawPanel(leftCanvas, new Set(), now);
  drawPanel(rightCanvas, new Set(scene().differences.map((d) => d.id)), now);
}

// ------------------------------------------------------------- flow
function startScene(index, keepScore = true) {
  state.sceneIndex = index;
  state.found = new Set();
  state.foundAt = new Map();
  state.hearts = 3;
  state.hints = 3;
  state.combo = 0;
  state.secondsLeft = scene().seconds;
  state.playing = true;
  state.hintId = null;
  state.wrongMark = null;
  state.lastTickSecond = -1;
  if (!keepScore) state.score = 0;
  $('overlay').hidden = true;
  setMessage(`${scene().blurb} Find all ${scene().differences.length} differences.`);
  refreshHud();
}

function endScene(won, reason) {
  state.playing = false;
  const overlay = $('overlay');
  const title = $('overlay-title');
  const text = $('overlay-text');
  const nextBtn = $('overlay-next');
  if (won) {
    const timeBonus = Math.round(state.secondsLeft) * 5;
    const heartBonus = state.hearts * 100;
    state.score += timeBonus + heartBonus;
    const stars = state.hearts === 3 && state.hints >= 2 ? 3 : state.hearts >= 2 ? 2 : 1;
    const prev = state.cleared.get(scene().id) || 0;
    state.cleared.set(scene().id, Math.max(prev, stars));
    title.textContent = `${scene().name} clear! ${'★'.repeat(stars)}`;
    text.textContent =
      `All ${scene().differences.length} differences found with ${formatTime(state.secondsLeft)} to spare. ` +
      `Time bonus +${timeBonus}, hearts bonus +${heartBonus}. Score ${state.score}.`;
    soundWin();
  } else {
    title.textContent = 'Out of luck this time';
    text.textContent = `${reason} You found ${state.found.size} of ${scene().differences.length} in ${scene().name}. ` +
      'The rings show what you caught — try the scene again.';
    soundLose();
  }
  const isLast = state.sceneIndex >= SCENES.length - 1;
  nextBtn.textContent = isLast ? 'Back to first scene' : 'Next scene';
  overlay.hidden = false;
  refreshHud();
}

function onPictureClick(event) {
  if (!state.playing) return;
  // Either panel counts: map the tap through whichever canvas was hit.
  const panel = event.currentTarget;
  const rect = panel.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * PICTURE_W;
  const y = ((event.clientY - rect.top) / rect.height) * PICTURE_H;
  // Nearest unfound difference within its radius wins, so overlapping
  // hit areas can never steal a click meant for a neighbour.
  let best = null;
  let bestDist = Infinity;
  for (const diff of scene().differences) {
    if (state.found.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  const now = performance.now();
  if (best) {
    state.sparklePanel = panel;
    state.found.add(best.id);
    state.foundAt.set(best.id, now);
    state.combo += 1;
    const tones = ['#ffd94d', '#ff9d9d', '#9de2ff', '#b8ffb0', '#ffc4ec'];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + Math.random() * 0.4;
      const speed = 60 + Math.random() * 90;
      state.sparkles.push({
        x: best.x, y: best.y,
        vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 34,
        born: now, tone: tones[i % tones.length],
      });
    }
    const gained = 100 + (state.combo - 1) * 25;
    state.score += gained;
    if (state.hintId === best.id) state.hintId = null;
    soundFound(state.combo);
    setMessage(remaining() === 0
      ? `That was the last one — ${best.label}!`
      : `Found it: ${best.label}. +${gained} points${state.combo >= 3 ? `, combo x${state.combo}!` : ''} ${remaining()} to go.`);
    if (remaining() === 0) endScene(true);
  } else {
    state.hearts -= 1;
    state.combo = 0;
    state.wrongMark = { x, y, at: now, panel };
    soundWrong();
    if (state.hearts <= 0) {
      endScene(false, 'Three wrong clicks and the lanterns went out.');
    } else {
      setMessage(`Not there — that costs a heart. ${state.hearts} ${state.hearts === 1 ? 'heart' : 'hearts'} left.`);
    }
  }
  refreshHud();
}

function useHint() {
  if (!state.playing || state.hints <= 0) return;
  const open = scene().differences.filter((d) => !state.found.has(d.id));
  if (!open.length) return;
  const pick = open[Math.floor(Math.random() * open.length)];
  state.hints -= 1;
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 2600;
  state.score = Math.max(0, state.score - 40);
  soundHint();
  setMessage('The golden ring is circling one of the differences…');
  refreshHud();
}

// ------------------------------------------------------------- magnifier
function moveLens(event) {
  if (!state.magnifier) return;
  const panel = event.currentTarget;
  const rect = panel.getBoundingClientRect();
  const inside = event.clientX >= rect.left && event.clientX <= rect.right &&
    event.clientY >= rect.top && event.clientY <= rect.bottom;
  lens.hidden = !inside;
  if (!inside) return;
  const px = ((event.clientX - rect.left) / rect.width) * PICTURE_W;
  const py = ((event.clientY - rect.top) / rect.height) * PICTURE_H;
  const zoom = 2.1;
  const view = lens.width / zoom;
  const lctx = lens.getContext('2d');
  lctx.clearRect(0, 0, lens.width, lens.height);
  lctx.drawImage(panel, px - view / 2, py - view / 2, view, view, 0, 0, lens.width, lens.height);
  lens.style.left = `${event.clientX - lens.width / 2}px`;
  lens.style.top = `${event.clientY - lens.height / 2}px`;
}

function setMagnifier(on) {
  state.magnifier = on;
  $('btn-magnifier').setAttribute('aria-pressed', String(on));
  if (!on) lens.hidden = true;
  setMessage(on ? 'Magnifier on — hover over either picture to zoom in.' : 'Magnifier off.');
}

// ------------------------------------------------------------- wiring
function buildScenePicker() {
  const picker = $('scene-picker');
  SCENES.forEach((s, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'scene-button';
    btn.innerHTML = `${i + 1}. ${s.name}<span class="stars"></span>`;
    btn.addEventListener('click', () => startScene(i));
    picker.appendChild(btn);
  });
}

for (const panel of [leftCanvas, rightCanvas]) {
  panel.addEventListener('click', onPictureClick);
  panel.addEventListener('mousemove', moveLens);
  panel.addEventListener('mouseleave', () => { lens.hidden = true; });
}
$('btn-hint').addEventListener('click', useHint);
$('btn-magnifier').addEventListener('click', () => setMagnifier(!state.magnifier));
$('btn-restart').addEventListener('click', () => startScene(state.sceneIndex));
$('btn-mute').addEventListener('click', () => {
  setMuted(!isMuted());
  $('btn-mute').textContent = isMuted() ? 'Sound off' : 'Sound on';
  $('btn-mute').setAttribute('aria-pressed', String(isMuted()));
});
$('overlay-next').addEventListener('click', () => {
  startScene((state.sceneIndex + 1) % SCENES.length);
});
$('overlay-replay').addEventListener('click', () => startScene(state.sceneIndex));

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key >= '1' && key <= String(SCENES.length)) startScene(Number(key) - 1);
  else if (key === 'h') useHint();
  else if (key === 'm') setMagnifier(!state.magnifier);
  else if (key === 'r') startScene(state.sceneIndex);
});

// ------------------------------------------------------------- main loop
let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing) {
    state.secondsLeft -= dt;
    const whole = Math.ceil(state.secondsLeft);
    if (whole <= 10 && whole >= 1 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      soundTick();
    }
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      endScene(false, 'The time ran out.');
    }
    refreshHud();
  }
  drawAll(now);
  requestAnimationFrame(frame);
}

// ------------------------------------------------------------- shot mode
// ?shot=play&scene=0&found=3&time=95&score=1250 freezes a mid-game moment
// for screenshots; ?shot=win shows the clear overlay. Real play ignores it.
function applyShotMode(params) {
  const sceneIndex = Math.min(SCENES.length - 1, Math.max(0, Number(params.get('scene') || 0)));
  startScene(sceneIndex, false);
  const foundCount = Math.min(scene().differences.length, Number(params.get('found') || 0));
  scene().differences.slice(0, foundCount).forEach((diff, i) => {
    state.found.add(diff.id);
    state.foundAt.set(diff.id, performance.now() - 2000 - i);
  });
  state.score = Number(params.get('score') || foundCount * 125);
  state.hearts = Number(params.get('hearts') || 3);
  state.hints = Number(params.get('hints') || 3);
  state.secondsLeft = Number(params.get('time') || 95);
  state.playing = false;
  if (params.get('shot') === 'win') {
    state.found = new Set(scene().differences.map((d) => d.id));
    scene().differences.forEach((diff) => state.foundAt.set(diff.id, performance.now() - 2000));
    endScene(true);
  } else {
    setMessage(`Found it. ${remaining()} differences still hiding in ${scene().name}.`);
  }
  refreshHud();
}

buildScenePicker();
const params = new URLSearchParams(location.search);
if (params.has('shot')) applyShotMode(params);
else startScene(0, false);
requestAnimationFrame(frame);
