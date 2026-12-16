// All of Lantern Lane's artwork: every scene is drawn with canvas paths at
// run time, so the game ships no image files. Each painter receives the set
// of difference ids that are "changed" in the panel being drawn; the left
// panel passes an empty set and the right panel passes every id, which is
// what makes the two pictures differ in exactly the listed places.

const TAU = Math.PI * 2;

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function circ(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = fill;
  ctx.fill();
}

function ell(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, TAU);
  ctx.fillStyle = fill;
  ctx.fill();
}

function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

function star(ctx, x, y, r, fill) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function heart(ctx, x, y, s, fill) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.85);
  ctx.bezierCurveTo(x - s * 1.3, y + s * 0.1, x - s * 0.75, y - s * 0.95, x, y - s * 0.3);
  ctx.bezierCurveTo(x + s * 0.75, y - s * 0.95, x + s * 1.3, y + s * 0.1, x, y + s * 0.85);
  ctx.fillStyle = fill;
  ctx.fill();
}

function cloud(ctx, x, y, s, fill) {
  ell(ctx, x, y, 46 * s, 22 * s, fill);
  ell(ctx, x - 30 * s, y + 6 * s, 32 * s, 17 * s, fill);
  ell(ctx, x + 32 * s, y + 6 * s, 34 * s, 18 * s, fill);
  ell(ctx, x + 2 * s, y - 14 * s, 30 * s, 20 * s, fill);
}

function pine(ctx, x, baseY, h, green) {
  rect(ctx, x - 6, baseY - 26, 12, 26, '#7a4a2b');
  const w = h * 0.42;
  tri(ctx, x - w / 2, baseY - 18, x + w / 2, baseY - 18, x, baseY - h * 0.55, green);
  tri(ctx, x - w * 0.4, baseY - h * 0.42, x + w * 0.4, baseY - h * 0.42, x, baseY - h * 0.82, green);
  tri(ctx, x - w * 0.28, baseY - h * 0.66, x + w * 0.28, baseY - h * 0.66, x, baseY - h, green);
}

function flower(ctx, x, y, petal, centre, r = 13) {
  for (let i = 0; i < 6; i++) {
    const a = (i * TAU) / 6;
    ell(ctx, x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85, r * 0.62, r * 0.42, petal, a);
  }
  circ(ctx, x, y, r * 0.45, centre);
}

function loaf(ctx, x, y, w) {
  ell(ctx, x, y, w / 2, w * 0.3, '#d99a4e');
  ell(ctx, x, y - w * 0.08, w * 0.42, w * 0.24, '#eab26a');
  line(ctx, x - w * 0.22, y - w * 0.24, x - w * 0.1, y - w * 0.1, '#b97a33', 3);
  line(ctx, x + w * 0.02, y - w * 0.26, x + w * 0.14, y - w * 0.12, '#b97a33', 3);
}

function jar(ctx, x, y, body, lid) {
  rr(ctx, x - 17, y - 26, 34, 52, 9);
  ctx.fillStyle = body;
  ctx.fill();
  rr(ctx, x - 19, y - 36, 38, 13, 5);
  ctx.fillStyle = lid;
  ctx.fill();
  ell(ctx, x - 7, y - 6, 5, 14, 'rgba(255,255,255,0.45)');
}

function hangingLamp(ctx, x, shade) {
  line(ctx, x, 0, x, 44, '#5b4636', 4);
  tri(ctx, x - 34, 78, x + 34, 78, x, 40, shade);
  ell(ctx, x, 80, 34, 7, shade);
  circ(ctx, x, 88, 10, '#ffe9a8');
  ell(ctx, x, 104, 30, 16, 'rgba(255,220,140,0.28)');
}

function cat(ctx, x, y, fur, stripe) {
  // curled-up sleeping cat: round body, head, ears, tail wrapping round
  ell(ctx, x, y + 14, 52, 30, fur);
  circ(ctx, x - 34, y - 6, 26, fur);
  tri(ctx, x - 56, y - 22, x - 44, y - 44, x - 30, y - 24, fur);
  tri(ctx, x - 28, y - 26, x - 14, y - 44, x - 8, y - 20, fur);
  tri(ctx, x - 50, y - 26, x - 43, y - 38, x - 35, y - 26, '#f6b8c1');
  ell(ctx, x - 40, y - 2, 6, 3, '#4a3428');
  ell(ctx, x - 24, y - 2, 6, 3, '#4a3428');
  circ(ctx, x - 32, y + 6, 3.5, '#e77a8b');
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x + 8 + i * 16, y + 2, 16, Math.PI * 1.15, Math.PI * 1.75);
    ctx.strokeStyle = stripe;
    ctx.lineWidth = 6;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(x + 6, y + 18, 46, Math.PI * 0.15, Math.PI * 0.75);
  ctx.strokeStyle = fur;
  ctx.lineWidth = 13;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 6, y + 18, 46, Math.PI * 0.55, Math.PI * 0.75);
  ctx.strokeStyle = stripe;
  ctx.lineWidth = 13;
  ctx.stroke();
}

// ---------------------------------------------------------------- bakery
function paintBakery(ctx, alt) {
  rect(ctx, 0, 0, 640, 480, '#f7e3c3');
  rect(ctx, 0, 356, 640, 124, '#c98d5a');
  for (let i = 0; i < 8; i++) line(ctx, i * 86, 356, i * 86 - 30, 480, '#b57a49', 4);
  // window with striped awning
  rr(ctx, 62, 108, 176, 176, 10);
  ctx.fillStyle = '#bfe3f2';
  ctx.fill();
  circ(ctx, 104, 146, 20, '#ffd94d');
  cloud(ctx, 196, 150, 0.55, '#ffffff');
  ell(ctx, 96, 268, 66, 26, '#8fce7a');
  ell(ctx, 214, 272, 60, 24, '#79bd66');
  line(ctx, 150, 108, 150, 284, '#8a5a34', 8);
  line(ctx, 62, 196, 238, 196, '#8a5a34', 8);
  rr(ctx, 54, 100, 192, 192, 12);
  ctx.strokeStyle = '#8a5a34';
  ctx.lineWidth = 9;
  ctx.stroke();
  const awnA = alt.has('awning') ? '#1f9e94' : '#e05252';
  const awnB = alt.has('awning') ? '#c9f2ec' : '#fff1e0';
  for (let i = 0; i < 6; i++) {
    const x = 46 + i * 35;
    ctx.beginPath();
    ctx.moveTo(x, 58);
    ctx.lineTo(x + 35, 58);
    ctx.lineTo(x + 30, 104);
    ctx.arc(x + 17.5, 104, 12.5, 0, Math.PI);
    ctx.lineTo(x + 5, 104);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? awnA : awnB;
    ctx.fill();
  }
  rect(ctx, 40, 48, 220, 12, '#8a5a34');
  // shelves with jars and loaves
  rect(ctx, 196, 222, 190, 10, '#9c6a3d');
  rect(ctx, 196, 138, 190, 10, '#9c6a3d');
  jar(ctx, 222, 196, '#e8b64c', '#8a5a34');
  jar(ctx, 252, 186, alt.has('jar') ? '#e563b8' : '#5da85f', '#8a5a34');
  jar(ctx, 288, 196, '#d96b4f', '#8a5a34');
  loaf(ctx, 338, 204, 74);
  loaf(ctx, 238, 122, 80);
  jar(ctx, 312, 112, '#7fb3d9', '#8a5a34');
  loaf(ctx, 356, 122, 62);
  // menu board
  rr(ctx, 436, 74, 138, 148, 10);
  ctx.fillStyle = '#3d4a42';
  ctx.fill();
  rr(ctx, 436, 74, 138, 148, 10);
  ctx.strokeStyle = '#8a5a34';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.fillStyle = '#f5efdd';
  ctx.font = 'bold 21px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('MENU', 505, 104);
  ctx.font = '16px Georgia, serif';
  ctx.fillText('sourdough', 505, 132);
  ctx.fillText('croissant', 505, 196);
  if (alt.has('board')) heart(ctx, 505, 160, 24, '#ff7d9c');
  else {
    ctx.fillText('cocoa', 505, 160);
    star(ctx, 462, 152, 8, '#ffd94d');
    star(ctx, 548, 152, 8, '#ffd94d');
  }
  // counter with cake stand
  rect(ctx, 268, 330, 372, 26, '#9c6a3d');
  rect(ctx, 284, 356, 340, 92, '#b57a49');
  for (let i = 0; i < 4; i++) {
    rr(ctx, 300 + i * 84, 370, 66, 62, 8);
    ctx.strokeStyle = '#96653a';
    ctx.lineWidth = 5;
    ctx.stroke();
  }
  line(ctx, 385, 330, 385, 312, '#7d7d8c', 7);
  ell(ctx, 385, 330, 58, 9, '#a9a9ba');
  const frost = alt.has('cake') ? '#6b4226' : '#f49ac1';
  rr(ctx, 340, 282, 90, 34, 8);
  ctx.fillStyle = '#fff3e0';
  ctx.fill();
  rr(ctx, 340, 282, 90, 17, 8);
  ctx.fillStyle = frost;
  ctx.fill();
  for (let i = 0; i < 5; i++) {
    circ(ctx, 356 + i * 15, 278, 7, '#d63b4f');
    line(ctx, 356 + i * 15, 272, 360 + i * 15, 264, '#4d7c3a', 2.5);
  }
  loaf(ctx, 492, 314, 84);
  jar(ctx, 578, 302, '#e8b64c', '#8a5a34');
  // plant in a pot
  const pot = alt.has('plant') ? '#3f7fd1' : '#c65f3d';
  tri(ctx, 48, 368, 116, 368, 104, 428, pot);
  tri(ctx, 48, 368, 104, 428, 60, 428, pot);
  rect(ctx, 42, 354, 80, 18, pot);
  for (let i = -2; i <= 2; i++) {
    ell(ctx, 82 + i * 17, 330 - Math.abs(i) * -6, 11, 26, '#4d9e57', i * 0.45);
  }
  flower(ctx, 62, 316, '#f49ac1', '#ffd94d', 12);
  flower(ctx, 104, 310, '#f6c453', '#e05252', 12);
  // rug and cat
  ell(ctx, 500, 438, 118, 30, '#d96b7a');
  ell(ctx, 500, 438, 92, 22, '#e88a97');
  cat(ctx, 522, 402, alt.has('cat') ? '#9aa3ad' : '#f09a3e', alt.has('cat') ? '#6e777f' : '#c96f1e');
  // lamps last so they hang over everything; the left one hangs clear of
  // the awning's centre so a colour change there is never hidden behind it
  hangingLamp(ctx, 92, '#e8873a');
  hangingLamp(ctx, 330, alt.has('lamp') ? '#3f7fd1' : '#e8873a');
  hangingLamp(ctx, 510, '#e8873a');
}

// --------------------------------------------------------------- lakeside
function paintLakeside(ctx, alt) {
  const sky = ctx.createLinearGradient(0, 0, 0, 272);
  sky.addColorStop(0, '#8fd0f2');
  sky.addColorStop(1, '#dff4fb');
  rect(ctx, 0, 0, 640, 272, sky);
  if (alt.has('sun')) {
    circ(ctx, 112, 88, 56, 'rgba(255,150,70,0.3)');
    circ(ctx, 112, 88, 46, '#ff7b33');
  } else {
    circ(ctx, 112, 88, 44, 'rgba(255,217,77,0.3)');
    circ(ctx, 112, 88, 34, '#ffd94d');
  }
  cloud(ctx, 300, 66, 0.8, '#ffffff');
  cloud(ctx, 478, 78, 0.95, alt.has('cloud') ? '#ffb3d1' : '#ffffff');
  // mountains behind the far shore
  tri(ctx, -20, 272, 170, 128, 330, 272, '#7d9dbd');
  tri(ctx, 128, 168, 170, 128, 214, 168, '#ffffff');
  tri(ctx, 220, 272, 420, 150, 600, 272, '#93b4cc');
  tri(ctx, 382, 184, 420, 150, 460, 184, '#ffffff');
  // far treeline where the mountains meet the water
  rect(ctx, 0, 258, 640, 18, '#4e8a5c');
  for (let i = 0; i < 16; i++) circ(ctx, 18 + i * 42, 260, 15, i % 2 ? '#579763' : '#478254');
  // lake fills the left and the foreground; the cabin stands on the
  // grassy bank that takes up the whole right side
  const lake = ctx.createLinearGradient(0, 272, 0, 480);
  lake.addColorStop(0, '#5fb6d9');
  lake.addColorStop(1, '#2e7fa8');
  rect(ctx, 0, 272, 640, 208, lake);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const y = 300 + i * 22;
    const x = 36 + ((i * 113) % 260);
    ctx.beginPath();
    ctx.arc(x, y, 22, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  }
  // right bank: a broad grassy shore with a sandy waterline
  const bankPath = () => {
    ctx.beginPath();
    ctx.moveTo(640, 268);
    ctx.lineTo(486, 276);
    ctx.bezierCurveTo(428, 282, 398, 312, 384, 356);
    ctx.bezierCurveTo(372, 394, 360, 438, 348, 480);
    ctx.lineTo(640, 480);
    ctx.closePath();
  };
  bankPath();
  const grass = ctx.createLinearGradient(0, 268, 0, 480);
  grass.addColorStop(0, '#8cc96a');
  grass.addColorStop(1, '#5da24a');
  ctx.fillStyle = grass;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(486, 276);
  ctx.bezierCurveTo(428, 282, 398, 312, 384, 356);
  ctx.bezierCurveTo(372, 394, 360, 438, 348, 480);
  ctx.strokeStyle = '#e8d29a';
  ctx.lineWidth = 13;
  ctx.stroke();
  // grass tufts and stones on the bank
  ctx.strokeStyle = '#4c8a3e';
  ctx.lineWidth = 3;
  for (const [gx, gy] of [[446, 330], [596, 356], [470, 446], [612, 430], [420, 398], [556, 392]]) {
    line(ctx, gx, gy, gx - 6, gy - 13, '#4c8a3e', 3);
    line(ctx, gx + 5, gy, gx + 6, gy - 15, '#4c8a3e', 3);
    line(ctx, gx + 10, gy, gx + 16, gy - 11, '#4c8a3e', 3);
  }
  ell(ctx, 402, 452, 17, 9, '#b9b3a4');
  ell(ctx, 606, 316, 15, 8, '#b9b3a4');
  // left shore the pines stand on
  ctx.beginPath();
  ctx.moveTo(0, 296);
  ctx.bezierCurveTo(90, 288, 176, 300, 206, 330);
  ctx.bezierCurveTo(196, 368, 120, 392, 0, 402);
  ctx.closePath();
  ctx.fillStyle = '#74b85c';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, 296);
  ctx.bezierCurveTo(90, 288, 176, 300, 206, 330);
  ctx.bezierCurveTo(196, 368, 120, 392, 0, 402);
  ctx.strokeStyle = '#e8d29a';
  ctx.lineWidth = 9;
  ctx.stroke();
  pine(ctx, 72, 348, 150, '#2e7d4f');
  pine(ctx, 140, 342, 104, '#35915e');
  pine(ctx, 24, 338, 92, '#35915e');
  if (alt.has('star')) star(ctx, 72, 198, 21, '#ffd94d');
  // a pine behind the cabin
  pine(ctx, 618, 306, 116, '#2e7d4f');
  // cabin on its stone foundation, well back from the waterline
  ell(ctx, 502, 356, 104, 15, 'rgba(46,90,40,0.35)');
  rect(ctx, 420, 238, 164, 104, '#a9743f');
  for (let i = 0; i < 4; i++) line(ctx, 420, 264 + i * 26, 584, 264 + i * 26, '#8f5f30', 4);
  rect(ctx, 414, 340, 176, 15, '#9a958c');
  line(ctx, 414, 348, 590, 348, '#7e7a72', 3);
  tri(ctx, 404, 244, 600, 244, 502, 158, alt.has('roof') ? '#c93b3b' : '#6e4a2a');
  rect(ctx, 548, 168, 22, 44, '#8d8d99');
  ell(ctx, 564, 154, 12, 9, 'rgba(255,255,255,0.8)');
  ell(ctx, 576, 136, 15, 11, 'rgba(255,255,255,0.65)');
  rr(ctx, 438, 268, 44, 44, 6);
  ctx.fillStyle = '#ffe9a8';
  ctx.fill();
  line(ctx, 460, 268, 460, 312, '#8f5f30', 5);
  line(ctx, 438, 290, 482, 290, '#8f5f30', 5);
  rr(ctx, 508, 274, 48, 68, 8);
  ctx.fillStyle = alt.has('door') ? '#8b4fc9' : '#3e8e5a';
  ctx.fill();
  circ(ctx, 546, 310, 5, '#ffd94d');
  // sandy path from the cabin door down the bank to the dock
  ctx.beginPath();
  ctx.moveTo(532, 356);
  ctx.bezierCurveTo(500, 392, 440, 402, 384, 396);
  ctx.strokeStyle = '#ecd9a8';
  ctx.lineWidth = 27;
  ctx.lineCap = 'round';
  ctx.stroke();
  for (const [sx, sy] of [[518, 374], [478, 392], [434, 398]]) ell(ctx, sx, sy, 13, 7, '#d9c48c');
  flower(ctx, 428, 356, '#f49ac1', '#ffd94d', 10);
  flower(ctx, 596, 372, '#ffffff', '#f6c453', 10);
  flower(ctx, 452, 428, '#f6c453', '#e05252', 11);
  flower(ctx, 604, 458, '#f49ac1', '#ffd94d', 12);
  flower(ctx, 36, 382, '#f49ac1', '#ffd94d', 11);
  // dock reaching from the bank into the water, boat moored in front
  rect(ctx, 150, 388, 238, 12, '#9c6a3d');
  for (let i = 0; i < 6; i++) line(ctx, 176 + i * 40, 388, 176 + i * 40, 400, '#8a5a34', 3);
  rect(ctx, 168, 400, 12, 34, '#8a5a34');
  rect(ctx, 330, 400, 12, 34, '#8a5a34');
  line(ctx, 215, 398, 215, 298, '#7a4a2b', 6);
  tri(ctx, 221, 306, 221, 386, 274, 386, alt.has('sail') ? '#1f9e94' : '#ffffff');
  tri(ctx, 209, 320, 209, 386, 162, 386, '#f6c453');
  tri(ctx, 215, 298, 215, 274, 242, 286, '#e05252');
  ctx.beginPath();
  ctx.moveTo(150, 394);
  ctx.lineTo(288, 394);
  ctx.lineTo(260, 428);
  ctx.lineTo(176, 428);
  ctx.closePath();
  ctx.fillStyle = '#c65f3d';
  ctx.fill();
  rect(ctx, 150, 388, 138, 10, '#a34c2e');
  line(ctx, 252, 398, 336, 392, '#7a4a2b', 3);
  // ducks on the open water
  const duck = (x, y, s) => {
    ell(ctx, x, y, 26 * s, 16 * s, '#ffffff');
    circ(ctx, x + 22 * s, y - 14 * s, 12 * s, '#ffffff');
    tri(ctx, x + 32 * s, y - 16 * s, x + 46 * s, y - 11 * s, x + 32 * s, y - 7 * s, '#f6a83c');
    circ(ctx, x + 25 * s, y - 17 * s, 2.6 * s, '#333333');
    ell(ctx, x - 4 * s, y - 3 * s, 15 * s, 8 * s, '#e3e8ec');
    ctx.beginPath();
    ctx.arc(x, y + 14 * s, 30 * s, Math.PI * 0.15, Math.PI * 0.85);
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 3;
    ctx.stroke();
  };
  duck(88, 448, 0.9);
  if (!alt.has('duck')) duck(302, 446, 1.0);
  duck(322, 316, 0.7);
}

// ---------------------------------------------------------------- rooftop
function paintRooftop(ctx, alt) {
  const sky = ctx.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, '#3b3f6e');
  sky.addColorStop(0.6, '#8a5a8e');
  sky.addColorStop(1, '#e88a6a');
  rect(ctx, 0, 0, 640, 480, sky);
  for (let i = 0; i < 26; i++) {
    const x = (i * 173) % 640;
    const y = (i * 67) % 190;
    circ(ctx, x, y, i % 3 === 0 ? 2.4 : 1.5, 'rgba(255,255,255,0.85)');
  }
  // moon
  if (alt.has('moon')) {
    circ(ctx, 558, 82, 34, '#ffe9a8');
    circ(ctx, 546, 72, 7, '#f2d488');
    circ(ctx, 570, 94, 5, '#f2d488');
  } else {
    circ(ctx, 558, 82, 32, '#ffe9a8');
    circ(ctx, 578, 70, 28, '#474b7d');
  }
  // city silhouette
  const building = (x, w, top, tone) => {
    rect(ctx, x, top, w, 356 - top, tone);
    for (let r = 0; r < 6; r++) {
      for (let c = 0; c < Math.floor(w / 26); c++) {
        if ((r * 7 + c * 3 + x) % 3 !== 0) {
          rect(ctx, x + 8 + c * 26, top + 14 + r * 34, 13, 18, 'rgba(255,214,120,0.9)');
        }
      }
    }
  };
  building(150, 92, 168, '#4a4470');
  building(392, 104, 140, '#55497a');
  building(520, 120, 196, '#4a4470');
  // tower with one big round window (difference)
  rect(ctx, 30, 60, 104, 296, '#3e3862');
  tri(ctx, 22, 64, 142, 64, 82, 14, '#322c52');
  circ(ctx, 82, 112, 27, alt.has('tower') ? '#2b2750' : '#ffd94d');
  circ(ctx, 82, 112, 27, 'rgba(0,0,0,0)');
  ctx.beginPath();
  ctx.arc(82, 112, 27, 0, TAU);
  ctx.strokeStyle = '#241f42';
  ctx.lineWidth = 6;
  ctx.stroke();
  line(ctx, 82, 85, 82, 139, '#241f42', 5);
  line(ctx, 55, 112, 109, 112, '#241f42', 5);
  for (let r = 0; r < 4; r++) rect(ctx, 52 + (r % 2) * 34, 176 + r * 42, 16, 22, 'rgba(255,214,120,0.85)');
  // rooftop floor and railing
  rect(ctx, 0, 356, 640, 124, '#6e5570');
  for (let i = 0; i < 8; i++) line(ctx, i * 86, 356, i * 86 - 26, 480, '#5d4760', 4);
  rect(ctx, 0, 344, 640, 12, '#4a3a52');
  for (let i = 0; i < 16; i++) rect(ctx, 12 + i * 41, 316, 7, 30, '#4a3a52');
  // string lights with one big lantern in the middle
  ctx.beginPath();
  ctx.moveTo(120, 92);
  ctx.quadraticCurveTo(322, 168, 524, 92);
  ctx.strokeStyle = '#2e2a4a';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  const bulbTones = ['#ffd94d', '#ff9d9d', '#9de2ff', '#b8ffb0', '#ffc4ec'];
  for (let i = 0; i <= 10; i++) {
    if (i === 5) continue;
    const t = i / 10;
    const x = 120 + (524 - 120) * t;
    const y = 92 + 2 * (168 - 92) * t * (1 - t) * 2 - 8;
    line(ctx, x, y, x, y + 12, '#2e2a4a', 2.5);
    circ(ctx, x, y + 20, 8, bulbTones[i % bulbTones.length]);
    circ(ctx, x, y + 20, 14, 'rgba(255,230,160,0.22)');
  }
  line(ctx, 322, 130, 322, 96, '#2e2a4a', 3);
  ell(ctx, 322, 122, 27, 31, alt.has('lantern') ? '#3f7fd1' : '#e05252');
  ell(ctx, 322, 122, 15, 31, 'rgba(255,255,255,0.18)');
  rect(ctx, 306, 88, 32, 8, '#8a5a34');
  rect(ctx, 306, 148, 32, 8, '#8a5a34');
  line(ctx, 322, 156, 322, 172, '#e8b64c', 4);
  // umbrella and table
  line(ctx, 186, 356, 186, 196, '#7a4a2b', 7);
  const umbA = alt.has('umbrella') ? '#1f9e94' : '#f2765c';
  const umbB = alt.has('umbrella') ? '#d8f5f0' : '#ffe3d3';
  for (let i = 0; i < 6; i++) {
    const a1 = Math.PI + (i * Math.PI) / 6;
    const a2 = Math.PI + ((i + 1) * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(186, 196);
    ctx.arc(186, 208, 104, a1, a2);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? umbA : umbB;
    ctx.fill();
  }
  circ(ctx, 186, 98, 8, '#8a5a34');
  ell(ctx, 186, 372, 74, 13, '#8a5a34');
  rect(ctx, 180, 372, 12, 52, '#7a4a2b');
  jar(ctx, 156, 346, '#d96b4f', '#8a5a34');
  flower(ctx, 216, 348, '#f49ac1', '#ffd94d', 11);
  // planters with sunflowers
  const planter = (x, y, w) => {
    rr(ctx, x, y, w, 40, 8);
    ctx.fillStyle = '#a35a3d';
    ctx.fill();
    rect(ctx, x, y, w, 11, '#8a4a30');
  };
  planter(36, 404, 120);
  line(ctx, 94, 404, 94, 356, '#3e7d3a', 6);
  ell(ctx, 78, 384, 16, 8, '#4d9e57', -0.6);
  ell(ctx, 110, 376, 16, 8, '#4d9e57', 0.6);
  flower(ctx, 94, 338, alt.has('sunflower') ? '#9b5de5' : '#f6c453', '#7a4a2b', 24);
  flower(ctx, 52, 392, '#f49ac1', '#ffd94d', 11);
  flower(ctx, 132, 394, '#ffffff', '#f6c453', 11);
  planter(448, 414, 150);
  flower(ctx, 478, 400, '#f2765c', '#ffd94d', 12);
  flower(ctx, 522, 394, '#f49ac1', '#ffffff', 12);
  flower(ctx, 566, 402, '#f6c453', '#e05252', 12);
  // birdhouse on a post
  rect(ctx, 466, 300, 11, 118, '#7a4a2b');
  rr(ctx, 440, 232, 64, 72, 8);
  ctx.fillStyle = alt.has('birdhouse') ? '#c93b3b' : '#3f7fd1';
  ctx.fill();
  tri(ctx, 432, 238, 512, 238, 472, 198, '#6e4a2a');
  circ(ctx, 472, 262, 14, '#2e2a4a');
  line(ctx, 456, 292, 488, 292, '#8a5a34', 6);
  ell(ctx, 472, 250, 9, 7, '#ffd94d');
  circ(ctx, 476, 242, 6, '#ffd94d');
  tri(ctx, 481, 242, 490, 245, 481, 248, '#f2765c');
  // watering can
  const can = alt.has('can') ? '#f2762e' : '#3e9e5f';
  rr(ctx, 276, 384, 64, 44, 12);
  ctx.fillStyle = can;
  ctx.fill();
  tri(ctx, 276, 396, 238, 368, 250, 356, can);
  ell(ctx, 244, 362, 12, 8, can, -0.7);
  ctx.beginPath();
  ctx.arc(308, 384, 24, Math.PI, TAU);
  ctx.strokeStyle = can;
  ctx.lineWidth = 8;
  ctx.stroke();
  circ(ctx, 308, 380, 9, 'rgba(255,255,255,0.35)');
  for (let i = 0; i < 4; i++) circ(ctx, 232 - i * 4, 380 + i * 9, 3, '#9de2ff');
}

// ------------------------------------------------------------------- reef
function paintReef(ctx, alt) {
  const water = ctx.createLinearGradient(0, 0, 0, 480);
  water.addColorStop(0, '#3fb6c9');
  water.addColorStop(1, '#1668a8');
  rect(ctx, 0, 0, 640, 480, water);
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(90 + i * 150, 0);
    ctx.lineTo(150 + i * 150, 0);
    ctx.lineTo(110 + i * 150, 300);
    ctx.lineTo(40 + i * 150, 300);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.fill();
  }
  // sandy floor
  ctx.beginPath();
  ctx.moveTo(0, 428);
  ctx.quadraticCurveTo(180, 398, 340, 424);
  ctx.quadraticCurveTo(500, 448, 640, 420);
  ctx.lineTo(640, 480);
  ctx.lineTo(0, 480);
  ctx.closePath();
  ctx.fillStyle = '#f2d492';
  ctx.fill();
  // rocks
  ell(ctx, 60, 430, 74, 34, '#7d8a99');
  ell(ctx, 596, 436, 80, 38, '#7d8a99');
  ell(ctx, 470, 452, 60, 26, '#93a2b1');
  // seaweed
  const weed = (x, h, tone) => {
    ctx.beginPath();
    ctx.moveTo(x, 448);
    ctx.bezierCurveTo(x - 16, 448 - h * 0.4, x + 16, 448 - h * 0.7, x - 4, 448 - h);
    ctx.strokeStyle = tone;
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.stroke();
  };
  weed(36, 150, '#2e9e6b');
  weed(64, 110, '#37b57d');
  weed(606, 140, '#2e9e6b');
  weed(428, 92, '#37b57d');
  // coral fans and branches
  const branchCoral = (x, y, s, tone) => {
    ctx.strokeStyle = tone;
    ctx.lineCap = 'round';
    const limb = (x1, y1, x2, y2, w) => line(ctx, x1, y1, x2, y2, tone, w);
    limb(x, y, x, y - 52 * s, 13 * s);
    limb(x, y - 30 * s, x - 30 * s, y - 62 * s, 10 * s);
    limb(x, y - 38 * s, x + 30 * s, y - 72 * s, 10 * s);
    limb(x - 30 * s, y - 62 * s, x - 44 * s, y - 88 * s, 8 * s);
    limb(x + 30 * s, y - 72 * s, x + 46 * s, y - 96 * s, 8 * s);
    limb(x, y - 52 * s, x + 4 * s, y - 92 * s, 9 * s);
    circ(ctx, x - 44 * s, y - 90 * s, 7 * s, tone);
    circ(ctx, x + 46 * s, y - 98 * s, 7 * s, tone);
    circ(ctx, x + 4 * s, y - 94 * s, 7 * s, tone);
  };
  branchCoral(556, 442, 0.95, alt.has('coral') ? '#1f9e94' : '#f2765c');
  branchCoral(96, 452, 0.7, '#f49ac1');
  ell(ctx, 250, 452, 44, 20, '#e88a97');
  ell(ctx, 250, 444, 30, 15, '#f2a7b3');
  // jellyfish
  const jelly = alt.has('jelly') ? '#4f8ff7' : '#f49ac1';
  ctx.beginPath();
  ctx.arc(122, 122, 38, Math.PI, TAU);
  ctx.closePath();
  ctx.fillStyle = jelly;
  ctx.fill();
  ell(ctx, 108, 104, 12, 8, 'rgba(255,255,255,0.5)', -0.5);
  circ(ctx, 110, 116, 3.4, '#33334d');
  circ(ctx, 134, 116, 3.4, '#33334d');
  ctx.beginPath();
  ctx.arc(122, 122, 8, Math.PI * 0.15, Math.PI * 0.85);
  ctx.strokeStyle = '#33334d';
  ctx.lineWidth = 3;
  ctx.stroke();
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(122 + i * 15, 124);
    ctx.bezierCurveTo(112 + i * 15, 152, 132 + i * 15, 172, 120 + i * 15, 198);
    ctx.strokeStyle = jelly;
    ctx.lineWidth = 6;
    ctx.stroke();
  }
  // small fish school
  const smallFish = (x, y, s, tone, flip = 1) => {
    ell(ctx, x, y, 20 * s, 11 * s, tone);
    tri(ctx, x - 18 * s * flip, y, x - 34 * s * flip, y - 11 * s, x - 34 * s * flip, y + 11 * s, tone);
    circ(ctx, x + 11 * s * flip, y - 3 * s, 3 * s, '#22304a');
  };
  smallFish(180, 84, 0.8, '#ffd94d');
  smallFish(226, 110, 0.65, '#ffb35c');
  smallFish(150, 300, 0.75, '#9de2ff', -1);
  smallFish(540, 300, 0.7, '#ffd94d', -1);
  smallFish(496, 336, 0.55, '#ffb35c', -1);
  // big fish (difference)
  const bigTone = alt.has('fish') ? '#e05252' : '#f6c453';
  ell(ctx, 248, 228, 52, 30, bigTone);
  tri(ctx, 200, 228, 158, 198, 158, 258, bigTone);
  tri(ctx, 240, 202, 268, 178, 282, 206, bigTone);
  ell(ctx, 262, 240, 18, 11, 'rgba(255,255,255,0.35)', 0.5);
  circ(ctx, 282, 218, 6, '#22304a');
  circ(ctx, 284, 216, 2, '#ffffff');
  ctx.beginPath();
  ctx.arc(296, 232, 9, Math.PI * 0.1, Math.PI * 0.7);
  ctx.strokeStyle = '#22304a';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  line(ctx, 236, 204, 236, 252, 'rgba(0,0,0,0.14)', 8);
  line(ctx, 216, 208, 216, 248, 'rgba(0,0,0,0.14)', 8);
  // turtle (difference: shell colour)
  const shell = alt.has('turtle') ? '#9b5de5' : '#3e9e5f';
  ell(ctx, 404, 224, 30, 13, '#7fc98a', 0.7);
  ell(ctx, 520, 232, 30, 13, '#7fc98a', -0.6);
  ell(ctx, 462, 196, 58, 42, shell);
  ell(ctx, 462, 190, 44, 31, 'rgba(255,255,255,0.18)');
  ctx.beginPath();
  ctx.arc(462, 196, 30, 0, TAU);
  ctx.strokeStyle = 'rgba(0,0,0,0.2)';
  ctx.lineWidth = 4;
  ctx.stroke();
  line(ctx, 432, 196, 492, 196, 'rgba(0,0,0,0.2)', 4);
  circ(ctx, 528, 186, 19, '#7fc98a');
  circ(ctx, 534, 180, 3.4, '#22304a');
  ell(ctx, 540, 192, 6, 4, '#f49ac1');
  // seahorse appears in the changed picture: curled tail, round belly,
  // coronet on its head and a little dorsal fin
  if (alt.has('seahorse')) {
    const body = '#ffb35c';
    ctx.beginPath();
    ctx.arc(344, 138, 17, Math.PI * 0.2, Math.PI * 1.85);
    ctx.strokeStyle = body;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.stroke();
    ell(ctx, 356, 112, 19, 27, body, 0.25);
    ell(ctx, 362, 118, 11, 19, '#ffd9a0', 0.25);
    circ(ctx, 372, 84, 14, body);
    rect(ctx, 382, 80, 22, 8, body);
    ell(ctx, 404, 84, 5, 6, '#f2765c');
    circ(ctx, 374, 80, 3.4, '#22304a');
    star(ctx, 364, 66, 9, '#f2765c');
    tri(ctx, 340, 104, 314, 92, 322, 122, '#f2765c');
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(356, 100 + i * 13, 15, Math.PI * 0.25, Math.PI * 0.8);
      ctx.strokeStyle = 'rgba(180,100,30,0.45)';
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }
  }
  // treasure chest (difference: open with gold)
  rr(ctx, 92, 392, 100, 54, 8);
  ctx.fillStyle = '#8a5a34';
  ctx.fill();
  line(ctx, 92, 410, 192, 410, '#6e4525', 5);
  line(ctx, 92, 428, 192, 428, '#6e4525', 5);
  if (alt.has('chest')) {
    ell(ctx, 142, 392, 48, 17, '#ffd94d');
    circ(ctx, 118, 384, 10, '#f6c453');
    circ(ctx, 146, 378, 11, '#ffd94d');
    circ(ctx, 168, 386, 9, '#f6c453');
    star(ctx, 142, 372, 9, '#fff3b0');
    ctx.save();
    ctx.translate(94, 394);
    ctx.rotate(-1.15);
    ctx.beginPath();
    ctx.arc(48, 0, 50, Math.PI, TAU);
    ctx.closePath();
    ctx.fillStyle = '#a9743f';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(48, 0, 50, Math.PI, TAU);
    ctx.strokeStyle = '#8a5a34';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.restore();
  } else {
    ctx.beginPath();
    ctx.arc(142, 392, 50, Math.PI, TAU);
    ctx.closePath();
    ctx.fillStyle = '#a9743f';
    ctx.fill();
  }
  rect(ctx, 132, 398, 20, 26, '#e8b64c');
  circ(ctx, 142, 410, 5, '#8a5a34');
  // starfish (difference: colour)
  star(ctx, 336, 428, 30, alt.has('starfish') ? '#f563b8' : '#f2762e');
  circ(ctx, 336, 428, 5, 'rgba(255,255,255,0.55)');
  circ(ctx, 322, 418, 3.4, 'rgba(255,255,255,0.55)');
  circ(ctx, 350, 418, 3.4, 'rgba(255,255,255,0.55)');
  // shells and bubbles
  ell(ctx, 448, 434, 20, 13, '#f6e3ec');
  line(ctx, 448, 422, 448, 446, '#e3b7cc', 3);
  line(ctx, 436, 426, 440, 444, '#e3b7cc', 3);
  line(ctx, 460, 426, 456, 444, '#e3b7cc', 3);
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 2.5;
  const bubbles = [[306, 150, 9], [326, 116, 7], [300, 84, 6], [580, 140, 8], [560, 104, 6], [70, 240, 7], [92, 206, 5]];
  for (const [x, y, r] of bubbles) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.stroke();
    circ(ctx, x - r * 0.35, y - r * 0.35, r * 0.22, 'rgba(255,255,255,0.8)');
  }
}

const PAINTERS = {
  bakery: paintBakery,
  lakeside: paintLakeside,
  rooftop: paintRooftop,
  reef: paintReef,
};

/** Draw one scene picture. `changed` is a Set of difference ids to flip. */
export function paintScene(ctx, sceneId, changed) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, 640, 480);
  ctx.clip();
  PAINTERS[sceneId](ctx, changed);
  ctx.restore();
}
