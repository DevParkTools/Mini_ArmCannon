function rnd() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
function mkE(type, x, y) {
  return {x: x, y: y, w: type === 3 ? 20 : 14, h: type === 3 ? 24 : type === 2 ? 12 : type === 1 ? 10 : type === 4 ? 12 : 14, hp: type === 3 ? 14 : type === 2 ? 4 : type === 1 ? 2 : 3, vx: -0.5, type: type, ox: x, oy: y, pl: x - 60, pr: x + 74, fy: y, inv: 0, sc: 0, sid: -1};
}
function applyUpg() {
  T1 = 30;
  T2 = 70;
  DS = (ch ? ch.dash : 2) * (hasP(2) ? 1.1 : 1);
  EFF = (upg[0] ? 0.5 : 1) * (hasP(6) ? 0.75 : 1);
  SPD = (upg[3] ? 1.25 : 1) * (hasP(2) ? 1.1 : 1);
  AD = (upg[2] ? 1 : 0) + (ch ? ch.atkB || 0 : 0) + (hasP(5) ? 1 : 0);
  BR = (upg[1] ? 1 : 0) + (hasP(3) ? 1 : 0);
  if (hasP(8)) { T1 = 22; T2 = 52; }
}
var SURF = [], doors = [], tank = null, AR = null, CORR = null, FY = 230, SX = 40, SY = 210, EX = 0, EY = 230, LH = 270;
var csx = 0, csy = 0, cax = 0, cay = 0, camY = 0, cpY = 210, ctm = 0;
var ICON = [
  [[0,2,12,8,'#ffe36b'],[2,0,8,3,'#fff'],[3,4,6,3,'#223']],
  [[0,0,12,10,'#ffe36b'],[3,2,6,4,'#fff']],
  [[0,3,12,5,'#ffe36b'],[8,1,4,9,'#fff']],
  [[2,0,5,9,'#ffe36b'],[0,7,10,3,'#fff']]
];
var BOS = [
  {w: 34, h: 28, parts: [[2,8,12,12,0],[10,6,16,14,0],[22,4,10,10,1],[26,7,3,3,2],[30,7,3,3,2],[4,18,3,10,1],[12,20,3,8,1],[21,20,3,8,1],[28,18,3,10,1],[0,2,3,12,1],[5,10,4,4,4],[14,9,6,4,3]]},
  {w: 34, h: 42, parts: [[0,6,3,30,1],[3,2,3,34,0],[6,0,3,36,4],[9,4,3,32,0],[12,8,12,22,0],[14,26,8,6,4],[14,0,10,12,0],[22,4,6,4,4],[18,4,3,3,2],[14,30,3,12,1],[20,30,3,12,1],[26,12,4,14,1]]},
  {w: 36, h: 32, parts: [[0,8,10,16,1],[26,8,10,16,1],[10,6,16,22,0],[11,0,14,10,0],[12,3,5,5,3],[19,3,5,5,3],[14,5,2,2,2],[21,5,2,2,2],[16,8,4,4,4],[13,16,10,10,4],[12,28,5,4,4],[20,28,5,4,4],[11,0,3,3,1],[22,0,3,3,1]]},
  {w: 46, h: 38, parts: [[0,18,10,6,1],[0,22,4,6,1],[8,10,28,18,0],[30,4,14,12,0],[34,14,10,4,1],[38,7,3,3,2],[30,0,3,5,4],[36,0,3,5,4],[12,28,6,10,1],[26,28,6,10,1],[14,18,16,9,4],[12,6,3,5,4],[18,4,3,7,4],[24,6,3,5,4],[14,0,10,10,1]]},
  {w: 46, h: 26, parts: [[6,6,32,14,0],[0,10,10,7,1],[36,10,10,7,1],[34,6,10,10,0],[0,13,8,3,1],[39,9,3,3,2],[10,16,24,6,4],[14,2,16,4,1],[18,20,4,6,1]]},
  {w: 38, h: 40, parts: [[2,0,34,14,0],[8,3,6,6,3],[22,5,7,6,3],[16,1,4,4,3],[30,3,4,4,3],[10,14,18,18,1],[13,18,3,5,2],[22,18,3,5,2],[15,26,8,3,3],[8,32,9,8,1],[21,32,9,8,1]]},
  {w: 42, h: 40, parts: [[8,8,22,22,0],[24,0,14,12,0],[26,0,3,4,1],[34,0,3,4,1],[31,4,3,3,2],[6,2,6,12,4],[0,12,10,3,3],[32,18,10,3,3],[12,30,7,10,1],[24,30,7,10,1],[14,14,12,8,4]]},
  {w: 44, h: 38, parts: [[4,10,34,24,0],[28,6,14,16,0],[38,18,3,9,3],[33,18,3,9,3],[34,10,3,3,2],[8,26,8,10,1],[24,28,8,10,1],[10,18,20,14,4],[4,6,12,6,1]]},
  {w: 38, h: 50, parts: [[0,10,8,36,1],[8,14,22,24,0],[10,2,18,14,0],[10,0,18,3,4],[19,6,6,3,2],[4,12,8,8,4],[26,12,8,8,4],[30,20,8,6,1],[11,38,7,12,1],[22,38,7,12,1],[16,24,6,6,2],[12,16,14,3,4]]}
];
function BL(x, y, w, h, walk) {
  SOL.push([x, y, w, h]);
  if (walk !== false) SURF.push({x: x, y: y, w: w});
}
var MR = null, mdoors = [], TWR = [];
function midRoom(fx, fy, w, h, roof) {
  var dl = [fx, fy - 56, 14, 56], dr = [fx + w - 14, fy - 56, 14, 56];
  MR = {x: fx, y: fy, w: w, h: h, lock: false, done: false, cleared: false, cp: false, tower: false, sx: fx + w / 2 - 10};
  SOL.push([fx, fy, w, roof === 'none' ? 16 : 120]);
  SOL.push([fx, fy - h, 14, h - 56, 1], [fx + w - 14, fy - h, 14, h - 56, 1]);
  if (roof === 'tall') SOL.push([fx, -600, w, fy - h + 600, 1]);
  SOL.push(dl, dr);
  mdoors.push({s: dl, x: fx, y: fy - 56, w: 14, h: 56, o: 0, kind: 'in', shape: 'd'});
  mdoors.push({s: dr, x: fx + w - 14, y: fy - 56, w: 14, h: 56, o: 0, kind: 'out', shape: 'd'});
}
var GT = 0, GB = 270, MW = 560, MH = 150, C = {x: 0, g: 230};
function BG(x, y, w) {
  BL(x, y, w, GT > 0 ? GT : Math.max(24, GB - y));
}
function begin(g, lh, thick) {
  LH = lh; GB = lh; GT = thick || 0; SX = 40; SY = g - 20;
  C.x = 0; C.g = g;
}
function end() { F(100); EX = C.x; EY = C.g; }
function F(w) { BG(C.x, C.g, w); C.x += w; }

function camX(x) { return Math.max(0, Math.min(LW - W, x - (PV ? W * 0.42 : 200))); }
function camYAt(y) { return PV ? Math.max(0, Math.min(LH - 270, y)) - (VBY - 270) : Math.max(0, Math.min(LH - H, y)); }
function camPair(a, b, lo, hi) {
  var x = (a + b) / 2 - W / 2;
  x = Math.max(a - (W - 60), Math.min(a - 60, x));
  return Math.max(lo, Math.min(hi, x));
}
function wideView() { return Duel.on || !!(boss && (boss.active || boss.pre > 0) && state !== 'title' && state !== 'stage'); }
function bgGrad() {
  if (!ctx || !ST) return;
  bgG = ctx.createLinearGradient(0, 0, 0, H);
  bgG.addColorStop(0, ST.a);
  bgG.addColorStop(1, ST.b);
}
function fillAll() {
  if (BOXK) ctx.fillRect(-BOXX / BOXK, -BOXY / BOXK, BOXW / BOXK, BOXH / BOXK);
  else ctx.fillRect(0, 0, W, H);
}
var BOXW = 480, BOXH = 270, BOXR = null;
function boxAt(fn, k, x, y, r) {
  BOXW = W; BOXH = H;
  BOXK = k; BOXX = x; BOXY = y; BOXR = r;
  W = 480; H = 270;
  ctx.save();
  if (r) {
    ctx.beginPath();
    ctx.rect(x + r[0] * k, y + r[1] * k, r[2] * k, r[3] * k);
    ctx.clip();
  }
  ctx.translate(x, y);
  ctx.scale(k, k);
  fn();
  ctx.restore();
  W = BOXW; H = BOXH;
  BOXK = 0; BOXR = null;
}
function box(fn, cy, vw) {
  if (!PV || BOXK) { fn(); return; }
  var k = W / (vw || 480);
  boxAt(fn, k, W / 2 - 240 * k, Math.round(H * cy - 135 * k), null);
}
var PVR = {
  slots: [[[0, 0, 250, 31]], [[54, 42, 372, 196]], [[6, 246, 74, 24]]],
  stage: [[[0, 0, 250, 31]], [[6, 32, 316, 218]], [[320, 32, 154, 220]], [[8, 250, 140, 20], [366, 250, 108, 20]]],
  select: [[[0, 0, 250, 31], [400, 0, 80, 31]], [[4, 33, 238, 210]], [[238, 33, 238, 210]], [[140, 242, 200, 26]]],
  status: [[[0, 0, 250, 31], [400, 0, 80, 31]], [[4, 33, 172, 218]], [[176, 33, 300, 218]]],
  equip: [[[192, 6, 282, 60]], [[4, 4, 188, 154]], [[2, 156, 162, 106]], [[192, 70, 282, 192]]]
};
function split(fn, rows) {
  var i, j, r, tw, th = 0, ks = [], av = H - VHY - 16, f = 1, y, x, mw = W - 12;
  for (i = 0; i < rows.length; i++) {
    tw = 0;
    for (j = 0; j < rows[i].length; j++) tw += rows[i][j][2];
    ks[i] = Math.min(1.35, mw / tw);
    th += rows[i][0][3] * ks[i] + 6;
  }
  if (th > av) f = av / th;
  y = VHY + Math.max(0, (av - th * f) * 0.4);
  for (i = 0; i < rows.length; i++) {
    tw = 0;
    for (j = 0; j < rows[i].length; j++) tw += rows[i][j][2] * ks[i] * f;
    x = (W - tw) / 2;
    for (j = 0; j < rows[i].length; j++) {
      r = rows[i][j];
      boxAt(fn, ks[i] * f, x - r[0] * ks[i] * f, y - r[1] * ks[i] * f, r);
      x += r[2] * ks[i] * f;
    }
    y += (rows[i][0][3] * ks[i] + 6) * f;
  }
}
