function P(w) { C.x += w; }
function S(dy, w) { C.g += dy; F(w); }
function B(dx, w, h) { BL(C.x + dx, C.g - h, w, h); }
function T(dx, up, w) { BL(C.x + dx, C.g - up, w, 10); }
function ROOF(dx, w, clear) { BL(C.x + dx, -600, w, C.g - clear + 600, false); }
function Z(k, dx, w, h, more) {
  var z = {x: C.x + dx, y: C.g - h, w: w, h: h, k: k}, i;
  for (i in more) z[i] = more[i];
  zones.push(z);
}
function SAW(dx, up, rng, off) { Z(4, dx, 16, up + 8, null); var z = zones[zones.length - 1]; z.h = 16; z.cx = z.x; z.rng = rng; z.off = off; }
function WEB(dx, w) { Z(0, dx, w, 40); }
function SPIKE(dx, w) { Z(1, dx, w, 8); }
function FIRE(dx, off) { Z(2, dx, 16, 50, {off: off}); }
function GAS(dx, w) { Z(3, dx, w, 40); }
function SPRING(dx) { Z(5, dx, 28, 6); }
function BELT(dx, w, dir) { Z(6, dx, w, 4, {dir: dir}); }
function LAVA(dx, w) { Z(7, dx, w, 5); }
function LASER(dx, off, clear) { Z(8, dx, 6, clear, {off: off}); }
function LIFT(rise, w) {
  var top = C.g - rise;
  zones.push({x: C.x, y: top - 24, w: w, h: rise + 90, k: 9});
  C.x += w; C.g = top;
}
function MID() { F(70); midRoom(C.x, C.g, MW, MH, 'tall'); C.x += MW; F(70); }
function CHIMNEY(dx, up) { BL(C.x + dx, C.g - up - 40, 14, up, false); BL(C.x + dx + 52, C.g - up - 40, 14, up, false); BL(C.x + dx - 6, C.g - up - 50, 78, 10); }
function L0() {
  begin(230, 270);
  F(260); B(180, 40, 24); F(120);
  ROOF(0, 340, 84); WEB(60, 70); WEB(200, 70); F(340);
  P(56); F(90); P(56);
  T(30, 40, 70); T(140, 76, 90); T(270, 40, 70); WEB(40, 280); F(380);
  S(-30, 90); S(-30, 90);
  ROOF(40, 260, 88); B(110, 30, 26); B(210, 30, 26); F(340);
  S(30, 80); S(30, 120);
  SPIKE(120, 24); T(90, 58, 90); F(280);
  MID();
  WEB(30, 60); F(130); P(60); F(70); P(60); F(70); P(60); F(100);
  S(-34, 70); S(-34, 70); S(-34, 200); CHIMNEY(60, 80);
  ROOF(20, 380, 86); WEB(70, 90); B(190, 34, 28); WEB(260, 90); F(420);
  S(34, 70); S(34, 70); S(34, 160);
  T(80, 42, 60); T(200, 80, 60); T(320, 42, 60); F(440);
  P(64); F(180);
  end();
}
function L1() {
  begin(380, 440);
  F(240); SPRING(150); T(196, 120, 90); F(200);
  S(-32, 110); S(-32, 110); S(-32, 110);
  B(60, 46, 28); B(190, 46, 28); F(300);
  P(64); SPIKE(20, 24); F(70); P(64); F(90);
  S(-32, 100); S(-32, 260); 
  SPRING(-180); T(-130, 130, 100);
  S(36, 90); S(36, 90); S(36, 90); S(36, 90);
  SPIKE(100, 48); T(80, 48, 90); F(290);
  MID();
  F(120); T(20, 40, 60); P(72); F(60); P(72); F(60); P(72); F(120);
  S(-32, 80); S(-32, 80); S(-32, 80);
  ROOF(0, 360, 90); SPIKE(90, 24); SPIKE(230, 24); F(360);
  SPRING(60); T(110, 118, 120); B(240, 40, 30); F(340);
  S(32, 90); S(32, 90); S(32, 200);
  SPIKE(80, 24); F(200); P(60); F(160);
  end();
}
function L2() {
  begin(640, 700);
  F(300); B(150, 40, 30); F(180);
  P(56); F(120); S(-34, 110); P(56); F(110);
  LIFT(110, 80); F(220); B(80, 30, 26); F(120);
  S(-34, 90); P(64); S(-34, 90); P(64); S(0, 90);
  LIFT(110, 80); F(160);
  T(40, 44, 60); T(160, 84, 60); T(280, 44, 60); F(380);
  MID();
  F(80); P(60); F(60); P(60); F(60);
  LIFT(100, 76); F(150); S(30, 90); S(30, 90);
  P(68); F(100); P(68); F(100);
  LIFT(120, 80); F(260); B(100, 40, 30); F(100);
  S(-30, 80); S(-30, 200);
  P(60); T(0, 0, 70); P(130); F(90); S(30, 80); S(30, 80); S(30, 200);
  end();
}
function L3() {
  begin(240, 540);
  F(320); FIRE(-150, 0); F(140);
  S(50, 100); S(50, 100); S(50, 100);
  LAVA(60, 44); LAVA(180, 44); F(300);
  S(50, 100); S(50, 100);
  P(60); F(80); P(60); F(80); P(60); F(100);
  FIRE(60, 0); FIRE(170, 60); FIRE(280, 120); F(360);
  ROOF(0, 300, 90); BELT(30, 240, -1); LAVA(130, 40); F(300);
  F(100);
  MID();
  F(80); BELT(20, 200, 1); F(240); P(70); F(60); P(70); F(60); P(70); F(90);
  S(-34, 90); S(-34, 90); FIRE(50, 30); S(0, 200);
  T(50, 44, 70); LAVA(40, 200); T(180, 44, 70); F(310);
  S(-34, 90); S(-34, 90); S(-34, 240); CHIMNEY(80, 80);
  FIRE(90, 90); F(200); P(60); F(160);
  end();
}
function L4() {
  begin(230, 300, 24);
  F(300); B(200, 40, 30); F(140);
  P(64); F(130); P(64); S(-30, 130); P(72); S(30, 150);
  ROOF(20, 340, 90); BELT(40, 130, -1); B(210, 36, 26); BELT(250, 100, -1); F(400);
  P(60); T(0, 0, 56); P(110); T(0, 26, 56); P(110); F(160);
  S(-34, 90); S(-34, 90); FIRE(80, 0); S(0, 220);
  S(34, 90); S(34, 140);
  MID();
  F(100); P(80); F(90); P(80); F(90); P(80); F(140);
  T(30, 44, 80); T(170, 86, 80); T(310, 44, 80); FIRE(200, 40); F(420);
  P(60); S(-30, 80); P(60); S(-30, 80); P(60); S(30, 80); P(60); S(30, 120);
  ROOF(0, 380, 90); FIRE(110, 0); FIRE(250, 90); F(380);
  P(64); F(200);
  end();
}
function L5() {
  begin(250, 310);
  F(260); GAS(130, 90); F(200); SPRING(-120); T(-60, 130, 110);
  S(-32, 90); S(-32, 90); S(0, 120);
  P(70); F(60); P(70); F(60); P(70); F(90);
  S(32, 80); S(32, 80); GAS(60, 100); F(240);
  ROOF(0, 300, 92); B(80, 30, 22); GAS(130, 70); B(220, 30, 22); F(300);
  SPRING(40); T(90, 126, 80); T(230, 126, 80); GAS(120, 110); F(320);
  MID();
  F(90); P(60); T(0, 10, 50); P(110); T(0, 30, 50); P(110); T(0, 10, 50); P(110); F(120);
  S(-32, 90); S(-32, 90); S(-32, 180); CHIMNEY(60, 80);
  GAS(60, 90); T(180, 46, 80); GAS(300, 90); F(440);
  S(32, 80); S(32, 80); S(32, 120);
  SPRING(70); T(130, 120, 100); F(260); P(60); F(160);
  end();
}
function L6() {
  begin(260, 320);
  F(280); SAW(-130, 16, 40, 0); F(200);
  P(64); F(70); SAW(30, 70, 30, 1); P(64); F(70); P(64); F(110);
  S(-34, 90); S(-34, 90); S(-34, 300); SAW(-240, 16, 50, 2); SAW(-90, 16, 50, 4);
  BELT(0, 220, 1); SPIKE(230, 24); F(320);
  S(34, 80); S(34, 80); S(34, 80);
  T(20, 40, 60); T(130, 80, 60); T(240, 40, 60); SAW(130, 16, 80, 0); F(340);
  MID();
  F(90); P(76); F(60); SAW(10, 90, 40, 3); P(76); F(60); P(76); F(100);
  ROOF(0, 420, 90); BELT(20, 180, -1); SAW(240, 16, 40, 0); BELT(300, 110, -1); F(420);
  S(-34, 80); S(-34, 80); S(0, 180); CHIMNEY(50, 80);
  S(34, 80); S(34, 100);
  SAW(90, 16, 60, 0); SAW(260, 16, 60, 3); F(380); P(64); F(180);
  end();
}
function L7() {
  begin(230, 290);
  F(420); B(300, 50, 24); F(120);
  P(64); F(120); P(64); F(120);
  S(-30, 100); S(-30, 100); SPIKE(60, 24); F(180); S(30, 100); S(30, 100);
  ROOF(0, 400, 88); B(120, 36, 24); B(270, 36, 24); F(400);
  P(58); T(0, 0, 60); P(118); T(0, 0, 60); P(118); T(0, 0, 60); P(118); F(130);
  T(60, 44, 80); T(200, 84, 80); SPIKE(160, 24); F(340);
  MID();
  F(100); P(72); F(80); P(72); F(80); P(72); F(100);
  S(-32, 80); S(-32, 80); S(-32, 80); S(0, 160); CHIMNEY(40, 80);
  S(32, 90); S(32, 90); S(32, 90);
  ROOF(0, 360, 90); SPIKE(100, 24); SPIKE(240, 24); F(360);
  P(60); T(0, 16, 50); P(110); T(0, 16, 50); P(110); F(220);
  end();
}
function L8() {
  begin(420, 480);
  F(260); LASER(-100, 0, 96); ROOF(0, 420, 96); LASER(100, 50, 96); LASER(210, 100, 96); LASER(320, 0, 96); F(420);
  P(60); F(100);
  LIFT(110, 80); F(180); P(60); F(90);
  LIFT(100, 80); F(200); BELT(-180, 150, -1);
  T(40, 44, 70); LASER(150, 40, 80); T(190, 44, 70); F(320);
  S(34, 80); S(34, 80); S(34, 80); S(34, 80);
  MID();
  F(80); P(72); F(70); P(72); F(70); P(72); F(100);
  ROOF(0, 380, 96); BELT(30, 320, 1); LASER(120, 0, 96); LASER(260, 75, 96); F(380);
  LIFT(100, 80); F(160); S(-34, 80); P(60); S(0, 80);
  S(34, 80); S(34, 80); S(34, 80); SAW(70, 16, 50, 0); F(260);
  P(64); F(90); P(64); F(90);
  ROOF(0, 480, 96); for (var i = 0; i < 4; i++) LASER(80 + i * 110, i * 37, 96); F(480);
  end();
}
function bossRoom() {
  var ax = EX + 260, e, k, dxs = [EX + 40, ax - 12];
  BL(EX, EY, ax - EX, 40, false);
  BL(EX + 20, EY - 1500, ax - 12 - (EX + 20), 1444, false);
  SOL[SOL.length - 1][4] = 1;
  BL(ax - 12, EY - 1500, 12, 1444, false);
  BL(ax, EY, 476, 40, false);
  BL(ax, EY - 230, 476, 20, false);
  BL(ax + 460, EY - 230, 16, 270, false);
  AR = {x: ax, y: EY - 210, w: 460, h: 210};
  FY = EY;
  CORR = {x: EX, fy: EY};
  doors = [];
  for (k = 0; k < 2; k++) {
    e = [dxs[k], EY - 56, 12, 56];
    SOL.push(e);
    doors.push({s: e, x: dxs[k], y: EY - 56, o: 0});
  }
  tank = {x: EX + 136, y: EY - 28, w: 20, h: 28, used: false};
  LW = ax + 476;
}
var RCH = [];
function surfGo(A, B) {
  var gap = Math.max(B.x - (A.x + A.w), A.x - (B.x + B.w), 0), rise = A.y - B.y;
  if (rise > 44) return false;
  if (rise > 40) return gap <= 52;
  if (rise > 36) return gap <= 56;
  if (rise > 30) return gap <= 62;
  if (rise > 20) return gap <= 70;
  if (rise > 0) return gap <= 78;
  if (rise >= -40) return gap <= 90;
  return gap <= 98;
}
function liftLink(A, B) {
  var k, z;
  for (k = 0; k < zones.length; k++) {
    z = zones[k];
    if (z.k !== 9) continue;
    if (A.x > z.x + z.w + 12 || A.x + A.w < z.x - 12 || B.x > z.x + z.w + 12 || B.x + B.w < z.x - 12) continue;
    if (z.y <= Math.min(A.y, B.y) && z.y + z.h >= Math.max(A.y, B.y)) return true;
  }
  return false;
}
function computeReach() {
  var n = SURF.length, k, j, q, st = -1, bd = 1e9, d, A;
  RCH = [];
  for (k = 0; k < n; k++) RCH.push(false);
  for (k = 0; k < n; k++) {
    A = SURF[k];
    d = Math.abs(A.y - (SY + 20)) * 3 + Math.max(A.x - SX, SX - (A.x + A.w), 0);
    if (d < bd) { bd = d; st = k; }
  }
  if (st < 0) return;
  RCH[st] = true;
  q = [st];
  while (q.length) {
    j = q.pop();
    for (k = 0; k < n; k++) if (!RCH[k] && (surfGo(SURF[j], SURF[k]) || liftLink(SURF[j], SURF[k]) || (MR && !MR.tower && SURF[j].x + SURF[j].w <= MR.x + 10 && SURF[k].x >= MR.x + MR.w - 10 && Math.abs(SURF[j].y - SURF[k].y) <= 12 && SURF[k].x - SURF[j].x - SURF[j].w < MR.w + 200))) { RCH[k] = true; q.push(k); }
  }
}
function farFromStart(x, y) {
  return Math.abs(x - SX) + Math.abs(y - SY) > 500;
}
function shuf(a) {
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1)), x = a[i];
    a[i] = a[j];
    a[j] = x;
  }
  return a;
}
function heartAt(x, y) {
  hrt = {x: x, y: y, w: 14, h: 14, got: false};
  return true;
}
function hShaft(s) {
  var hsz = shuf([140, 120, 100, 70]), offs = shuf([s.x + 10, s.x + Math.floor((s.w - 58) / 2), s.x + s.w - 68]), o, q, zx, hs, hy = s.y;
  if (s.w < 100) return false;
  for (o = 0; o < 3; o++) {
    zx = offs[o];
    for (q = 0; q < 4; q++) {
      hs = hsz[q];
      if (hy - hs - 30 < 0 || !farFromStart(zx, hy)) continue;
      if (hit(zx - 6, hy - hs - 30, 70, hs + 24)) continue;
      SOL.push([zx, hy - hs, 14, hs], [zx + 44, hy - hs, 14, hs]);
      return heartAt(zx + 22, hy - hs - 26);
    }
  }
  return false;
}
function hLedge(s) {
  var o, gx, ds = shuf([0, 1]), gap = 50 + Math.floor(Math.random() * 14);
  if (s.w < 40) return false;
  for (o = 0; o < 2; o++) {
    gx = ds[o] === 0 ? s.x + s.w + gap : s.x - gap - 60;
    if (!farFromStart(gx, s.y) || s.y - 70 < 0) continue;
    if (hit(ds[o] === 0 ? s.x + s.w : gx, s.y - 70, gap + 64, 70)) continue;
    if (hit(ds[o] === 0 ? s.x + s.w + 4 : gx + 60, s.y + 2, gap - 4, 30)) continue;
    if (hit(gx, s.y, 60, 10)) continue;
    SOL.push([gx, s.y, 60, 10]);
    return heartAt(gx + 23, s.y - 18);
  }
  return false;
}
function hStones(s) {
  var d = Math.random() < 0.5 ? 1 : -1, zx, j, bx, by, cnt = 4 + Math.floor(Math.random() * 2), pit = 76, rise = 32, hy = s.y, x0, ok = true, plat = [];
  if (s.w < 100) return false;
  x0 = d > 0 ? s.x + 14 : s.x + s.w - 14 - 40;
  if (hy - rise * cnt - 40 < 0 || !farFromStart(x0, hy)) return false;
  for (j = 0; j < cnt; j++) {
    bx = x0 + d * j * pit;
    by = hy - 30 - rise * j;
    if (hit(bx - 4, by - 26, 48, 30) || (j < cnt - 1 && hit(Math.min(bx, bx + d * pit) - 4, by - rise - 40, pit + 48, rise + 44))) { ok = false; break; }
    plat.push([bx, by, 40, 8]);
  }
  if (!ok) return false;
  for (j = 0; j < plat.length; j++) SOL.push(plat[j]);
  return heartAt(plat[cnt - 1][0] + 13, plat[cnt - 1][1] - 18);
}
function hMoat(s) {
  var hy = s.y, zx, side = 28 + Math.floor(Math.random() * 10), lh = 32 + Math.floor(Math.random() * 6);
  if (s.w < 170) return false;
  zx = s.x + Math.floor((s.w - 56) / 2);
  if (!farFromStart(zx, hy) || hy - lh - 40 < 0) return false;
  if (hit(zx - 90, hy - lh - 40, 236, lh + 38)) return false;
  SOL.push([zx, hy - lh, 56, lh]);
  zones.push({x: zx - 24, y: hy - 8, w: 24, h: 8, k: 1}, {x: zx + 56, y: hy - 8, w: 24, h: 8, k: 1});
  return heartAt(zx + 21, hy - lh - 18);
}
function hTunnel(s) {
  var hy = s.y, zx, len = 230, ch2 = 62, k;
  if (s.w < len + 30) return false;
  zx = Math.random() < 0.5 ? s.x + 14 : s.x + s.w - len - 14;
  if (!farFromStart(zx, hy) || hy - ch2 - 30 < 0 || hit(zx - 6, hy - ch2 - 30, len + 12, ch2 + 28)) {
    zx = zx === s.x + 14 ? s.x + s.w - len - 14 : s.x + 14;
    if (!farFromStart(zx, hy) || hy - ch2 - 30 < 0 || hit(zx - 6, hy - ch2 - 30, len + 12, ch2 + 28)) return false;
  }
  SOL.push([zx, hy - ch2 - 10, len, 10]);
  for (k = 0; k < 3; k++) zones.push({x: zx + 40 + k * 62, y: hy - 8, w: 20, h: 8, k: 1});
  return heartAt(zx + len - 26, hy - 18);
}
function hSaw(s) {
  var hy = s.y, zx = s.x + 12, a, b, c;
  if (s.w < 100 || hy - 150 < 0 || !farFromStart(zx, hy) || hit(zx - 6, hy - 150, 190, 142)) return false;
  a = [zx, hy - 40, 34, 8];
  b = [zx + 62, hy - 78, 30, 8];
  c = [zx + 128, hy - 116, 40, 8];
  if (hit(a[0] - 4, a[1] - 26, 200, 30)) return false;
  SOL.push(a, b, c);
  zones.push({x: zx + 36, y: hy - 112, w: 16, h: 16, k: 4, cx: zx + 36, rng: 24, off: Math.random() * 6});
  zones.push({x: zx + 100, y: hy - 150, w: 16, h: 16, k: 4, cx: zx + 100, rng: 20, off: Math.random() * 6});
  return heartAt(c[0] + 14, c[1] - 18);
}
function hStairs(s) {
  var zx = s.x + 20, hy = s.y;
  if (s.w < 100 || hy - 150 < 0 || !farFromStart(zx, hy) || hit(zx - 4, hy - 150, 150, 142)) return false;
  SOL.push([zx, hy - 44, 36, 10], [zx + 44, hy - 88, 36, 10], [zx + 88, hy - 132, 50, 10]);
  return heartAt(zx + 104, hy - 148);
}
function placeHeart(i) {
  var n = SURF.length, a = Math.floor(n * (0.5 + 0.05 * (i % 4))), idx = [], k, t2, s2, types = shuf([hLedge, hStones, hMoat, hTunnel, hSaw]), done = false;
  hrt = null;
  for (k = a; k < n; k++) if (RCH[k]) idx.push(k);
  for (t2 = 0; t2 < types.length && !done; t2++) {
    shuf(idx);
    for (k = 0; k < idx.length && !done; k++) done = types[t2](SURF[idx[k]]);
  }
  idx = [];
  for (k = Math.floor(n * 0.3); k < a; k++) if (RCH[k]) idx.push(k);
  for (t2 = 0; t2 < types.length && !done; t2++) {
    shuf(idx);
    for (k = 0; k < idx.length && !done; k++) done = types[t2](SURF[idx[k]]);
  }
  for (k = n - 1; k >= 0 && !done; k--) {
    s2 = SURF[k];
    if (RCH[k] && s2.w >= 40 && Math.abs(s2.x + s2.w / 2 - SX) + Math.abs(s2.y - SY) > 300 && !hit(s2.x + s2.w / 2 - 7, s2.y - 24, 14, 14)) {
      zones.push({x: s2.x + s2.w / 2 - 40, y: s2.y - 8, w: 24, h: 8, k: 1}, {x: s2.x + s2.w / 2 + 16, y: s2.y - 8, w: 24, h: 8, k: 1});
      done = heartAt(s2.x + s2.w / 2 - 7, s2.y - 24);
    }
  }
}
function placeAll(i) {
  var n = SURF.length, k, s, f, e, r, zx, hy, gk, m;
  f = Math.floor(n * 0.5);
  while (f < n - 1 && SURF[f].w < 100) f++;
  s = SURF[Math.min(f, n - 1)];
  cks = [];
  for (k = 0; k < 2; k++) {
    f = Math.floor(n * (k ? 0.68 : 0.28));
    while (f < n - 1 && SURF[f].w < 100) f++;
    s = SURF[Math.min(f, n - 1)];
    cks.push({x: s.x + s.w / 2, y: s.y, on: false});
  }
  if (!ht[i]) placeHeart(i);
  if (ch && ch.type === 'shot' && ST.p >= 0 && !upg[ST.p]) {
    for (k = Math.floor(n * 0.3); k < n + Math.floor(n * 0.3); k++) {
      s = SURF[k % n];
      zx = s.x + 8;
      if (RCH[k % n] && s.w >= 150 && s.y - 160 >= 0 && !hit(zx - 4, s.y - 160, 150, 154)) {
        SOL.push([zx, s.y - 40, 36, 10], [zx + 44, s.y - 80, 36, 10], [zx + 88, s.y - 120, 50, 10]);
        cap = {x: zx + 99, y: s.y - 120 - 36, w: 28, h: 36, got: false};
        break;
      }
    }
    if (!cap) {
      for (k = Math.floor(n * 0.35); k < n + Math.floor(n * 0.35); k++) {
        s = SURF[k % n];
        if (RCH[k % n] && s.w >= 60 && !hit(s.x + 16, s.y - 38, 28, 36)) {
          cap = {x: s.x + 16, y: s.y - 36, w: 28, h: 36, got: false};
          break;
        }
      }
    }
  }
  placeEnemies(i);
}
var ENEMY_N = 30;
function nearEnd(s) {
  return s.x + s.w > EX - 420;
}
function placeEnemies(i) {
  var n = SURF.length, cand = [], k, j, s, e, r, zx, tries, tp, placed, pr, lv;
  for (k = 1; k < n - 1; k++) {
    s = SURF[k];
    if (s.w < 70 || nearEnd(s)) continue;
    if (Math.abs(s.x + s.w / 2 - SX) + Math.abs(s.y - SY) < 220) continue;
    cand.push(s);
  }
  if (!cand.length) return;
  for (j = 0; j < ENEMY_N; j++) {
    s = cand[Math.min(cand.length - 1, Math.floor((j + 0.5) * cand.length / ENEMY_N))];
    placed = false;
    for (tries = 0; tries < 12 && !placed; tries++) {
      zx = s.x + 10 + rnd() * Math.max(4, s.w - 40);
      r = rnd();
      pr = (j + 0.5) / ENEMY_N;
      lv = pr < 0.3 ? 0 : pr < 0.65 ? 1 : 2;
      if (lv === 0) tp = r < 0.6 ? 0 : 1;
      else if (lv === 1) tp = r < 0.3 ? 0 : r < 0.55 ? 4 : r < 0.8 ? 1 : (i > 0 ? 2 : 4);
      else tp = r < 0.2 ? 0 : r < 0.45 ? 4 : r < 0.7 ? (i > 0 ? 2 : 4) : 1;
      if (tries > 5) tp = 1;
      e = tp === 0 ? mkE(0, zx, s.y - 14) : tp === 4 ? mkE(4, zx, s.y - 12) : tp === 2 ? mkE(2, zx, s.y - 12) : mkE(1, zx, s.y - 60 - rnd() * 24);
      if (tp === 0) { e.pl = s.x + 2; e.pr = s.x + s.w - 2; e.vx = -(0.35 + 0.2 * lv); }
      e.lv = lv;
      if (lv === 2) e.hp += 1;
      if (!hit(e.x, e.y, e.w, e.h)) { enemies.push(e); placed = true; }
    }
  }
  for (tries = 0; tries < 80 && enemies.length < ENEMY_N; tries++) {
    s = cand[Math.floor(rnd() * cand.length)];
    e = mkE(1, s.x + 10 + rnd() * Math.max(4, s.w - 40), s.y - 40 - rnd() * 44);
    if (!hit(e.x, e.y, e.w, e.h)) enemies.push(e);
  }
  if (MR) return;
  k = Math.floor(n * 0.6);
  while (k < n - 2 && SURF[k].w < 140) k++;
  s = SURF[Math.min(k, n - 1)];
  e = mkE(3, Math.max(s.x + 4, s.x + s.w - 60), s.y - 24);
  e.fy = s.y - 24;
  e.vk = ST ? ST.gm : 0;
  e.pl = s.x + 2;
  e.pr = s.x + s.w - 2;
  enemies.push(e);
}
function buildStage(i) {
  ST = STAGES[i] || STAGES[0];
  ST.gm = STAGES[i] ? i : 0;
  seed = 100 + i * 977;
  SOL = []; SURF = []; doors = []; mdoors = []; MR = null; tank = null; flag = null; cks = []; cap = null; hrt = null; zones = []; enemies = []; npc = null;
  [L0, L1, L2, L3, L4, L5, L6, L7, L8][ST.gm]();
  bossRoom();
  BL(-60, -600, LW + 120, 600, false);
  SOL[SOL.length - 1][4] = 1;
  BL(-60, -600, 60, LH + 1200, false);
  SOL[SOL.length - 1][4] = 1;
  computeReach();
  placeAll(i);
  if (hrt) zones = zones.filter(function (z) { return !(z.k === 0 && Math.abs(z.x + z.w / 2 - hrt.x) < 190 && z.y + z.h > hrt.y - 30 && z.y < hrt.y + 150); });
  placeNpc(i);
  enemySnap = JSON.stringify(enemies);
}
function startStage(i) {
  stageIdx = i;
  buildStage(i);
  player = {x: SX, y: SY, w: 12, h: 20, vx: 0, vy: 0, pv: 0, face: 1, ground: true, hp: ch.hp, maxhp: ch.hp, inv: 0, dashT: 0, dj: false, wall: 0, kick: 0, kvx: 0, hurt: 0, kb: 0, charge: 0, atk: 0, combo: 0, comboT: 0, cool: 0, shootT: 0, sid: 0, ra: 0, land: 0, healQ: 0};
  bullets = []; ebul = []; parts = []; trail = []; bub = [];
  csx = Math.max(0, Math.min(LW - W, SX - 200));
  csy = Math.max(0, Math.min(LH - H, SY - 150));
  cax = Math.max(0, Math.min(LW - W, AR.x - 10));
  cay = Math.max(0, Math.min(LH - H, EY - 230));
  rsp = true;
  cam = csx; camY = csy; cla = 0; hurtFl = 0; shake = 0; cpX = SX; cpY = SY; capT = 0; rdy = 100; pt = 0; stx = -999; items = [];
  player.maxhp = ch.hp + 2 * htCount();
  player.hp = player.maxhp;
  for (var wi = 0; wi < 8; wi++) we[wi] = 16;
  boss = mkBoss();
  if (ctx) {
    bgG = ctx.createLinearGradient(0, 0, 0, H);
    bgG.addColorStop(0, ST.a);
    bgG.addColorStop(1, ST.b);
  }
  state = 'ready';
}
function update() {
  if (state !== 'heart') t++;
  if (flashT > 0) flashT--;
  bgm();
  if (shake > 0) shake--;
  if (Duel.on) {
    if (Duel.live) { updatePlayer(); updateBullets(); }
    else { updParts(); updBubbles(); }
    stepDuel();
    return;
  }
  if (hs > 0 && state === 'play') { hs--; holdP = true; return; }
  if (state === 'title') {
    if (Duel.menu) return;
    if (pressed.ArrowUp || pressed.ArrowDown) tm = 1 - (tm > 0 ? 1 : 0);
    if (pressed.Enter) {
      if (tm === 0) { state = 'slots'; slSel = 0; slDel = -1; }
      else { state = 'option'; om = 0; }
    }
    return;
  }
  if (state === 'equip') {
    if (pressed.ArrowLeft) eqSel = eqSel > 0 ? eqSel - 1 : 8;
    if (pressed.ArrowRight) eqSel = eqSel < 8 ? eqSel + 1 : 0;
    if (pressed.ArrowUp || pressed.ArrowDown) eqSel = eqSel < 5 ? (eqSel + 5 <= 8 ? eqSel + 5 : eqSel) : eqSel - 5;
    if (pressed.Enter) toggleEquip(eqSel);
    if (pressed.Backspace || pressed.Escape) state = eqBack;
    return;
  }
  if (state === 'bossshow') {
    stShow++;
    if (stShow === 1) tone(180, 60, 0.5, 'sawtooth', 0.12);
    if (stShow === 30) { tone(120, 40, 0.4, 'sawtooth', 0.14); }
    if (pressed.Backspace || pressed.Escape) { state = 'stage'; return; }
    if (stShow >= 150 || (pressed.Enter && stShow > 30)) startStage(showIdx);
    return;
  }
  if (state === 'option') {
    if (rb >= 0) return;
    if (pressed.ArrowUp) { om = (om + 8) % 9; if (TCH && om > 1 && om < 7) om = 1; }
    if (pressed.ArrowDown) { om = (om + 1) % 9; if (TCH && om > 1 && om < 7) om = 7; }
    if (om === 0 && (pressed.ArrowLeft || pressed.ArrowRight)) {
      VOL = Math.max(0, Math.min(1, Math.round((VOL + (pressed.ArrowRight ? 0.1 : -0.1)) * 10) / 10));
      tone(600, 600, 0.08, 'square', 0.08);
      saveOpt();
    }
    if (om === 7 && (pressed.ArrowLeft || pressed.ArrowRight)) { DIF = (DIF + (pressed.ArrowRight ? 1 : 2)) % 3; saveOpt(); tone(600, 600, 0.08, 'square', 0.08); }
    if (pressed.Enter) {
      if (om === 7) { DIF = (DIF + 1) % 3; saveOpt(); tone(600, 600, 0.08, 'square', 0.08); }
      else if (om === 1) { muted = !muted; saveOpt(); }
      else if (om >= 2 && om <= 5) rb = om - 2;
      else if (om === 6) { OVR = {}; buildKM(); saveOpt(); }
      else if (om === 8) state = 'title';
    }
    if (pressed.Backspace) state = 'title';
    return;
  }
  if (state === 'select') {
    var na = (ARMS[sel] || ARMS[0]).length;
    if (pressed.Backspace) state = 'slots';
    if (pressed.ArrowLeft) sel = 0;
    if (pressed.ArrowRight) sel = 1;
    if (pressed.ArrowUp) { arm[sel] = (arm[sel] + na - 1) % na; tone(700, 900, 0.05, 'square', 0.05); }
    if (pressed.ArrowDown) { arm[sel] = (arm[sel] + 1) % na; tone(700, 900, 0.05, 'square', 0.05); }
    if (pressed.Enter) { newGame(sel, arm[sel]); sv = true; state = 'stage'; }
    return;
  }
  if (state === 'slots') {
    if (slDel >= 0) {
      if (pressed.Enter) { SLOTS[slDel] = null; writeSlots(); slDel = -1; tone(300, 120, 0.2, 'square', 0.08); }
      if (pressed.Backspace || pressed.Escape) slDel = -1;
      return;
    }
    if (pressed.ArrowUp) slSel = (slSel + 2) % 3;
    if (pressed.ArrowDown) slSel = (slSel + 1) % 3;
    if (pressed.Backspace || pressed.Escape) { state = 'title'; return; }
    if (pressed.KeyD && SLOTS[slSel]) slDel = slSel;
    if (pressed.Enter) {
      slot = slSel;
      if (SLOTS[slSel]) { loadSlot(slSel); state = 'stage'; }
      else state = 'select';
    }
    return;
  }
  if (state === 'stage') {
    if (sv) { saveSlot(); sv = false; }
    var cc = 0;
    for (var q = 0; q < 8; q++) if (cleared[q]) cc++;
    if (stSel > 8 || (stSel === 8 && cc < 8)) stSel = 0;
    autoFin = false;
    if (pressed.KeyE) { state = 'equip'; eqSel = 0; eqBack = 'stage'; return; }
    if (pressed.Escape) { cfBack = 'stage'; conf = 1; state = 'confirm'; return; }
    var gp = GRID.indexOf(stSel), gx = gp % 3, gy = Math.floor(gp / 3), mx = pressed.ArrowRight ? 1 : pressed.ArrowLeft ? 2 : 0, my = pressed.ArrowDown ? 1 : pressed.ArrowUp ? 2 : 0;
    if (mx || my) {
      do { gx = (gx + mx) % 3; gy = (gy + my) % 3; } while (GRID[gy * 3 + gx] === 8 && cc < 8);
      stSel = GRID[gy * 3 + gx];
    }
    if (pressed.Enter) { showIdx = stSel; stShow = 0; state = 'bossshow'; }
    if (pressed.Backspace) state = 'slots';
    return;
  }
  if (state === 'ready') {
    rdy++;
    var kk2 = rsp ? 0 : Math.pow(1 - Math.min(1, rdy / 60), 2);
    cam = csx + (cax - csx) * kk2;
    camY = csy + (cay - csy) * kk2;
    updateBullets();
    if (rdy === 122) tone(900, 200, 0.3, 'triangle', 0.1);
    if (rdy >= 150) { cam = csx; camY = csy; rsp = false; state = 'play'; }
    return;
  }
  if (state === 'heart') {
    heartTick();
    return;
  }
  if (state === 'dying') {
    dT--;
    updateBullets();
    if (dT <= 0) {
      if (lives > 0) { lives--; respawn(); }
      else { state = 'over'; ct = 0; }
    }
    return;
  }
  if (state === 'capsule') {
    if (capTalk) {
      talkTick();
      if (TKD) { capTalk = false; ctm = 46; }
      updParts();
      return;
    }
    ctm++;
    var pc = player;
    if (pc && cap && ST) {
      pc.vx = 0;
      pc.vy = 0;
      if (ctm === 12) tone(300, 600, 0.3, 'square', 0.08);
      if (ctm === 45) startCapTalk(ST.p);
      if (ctm >= 30 && ctm < 100 && ctm % 2 === 0) {
        var bx0 = cap.x + cap.w / 2 + (Math.random() - 0.5) * 44;
        parts.push({x: bx0, y: cap.y - 24, vx: (cap.x + cap.w / 2 - bx0) / 20, vy: (pc.y + 6 - cap.y + 24) / 20, l: 20, c: '#8ff', s: 2});
      }
      if (ctm === 100) { upg[ST.p] = true; applyUpg(); shake = 10; tone(400, 1800, 0.6, 'triangle', 0.14); }
    }
    updParts();
    if (ctm >= 200) {
      if (cap) cap.got = true;
      if (pc) pc.inv = 40;
      capT = 160;
      capTalk = false;
      mA = '장비 획득!';
      mB = ST ? PN[ST.p] + ' : ' + PD[ST.p] : '';
      state = 'play';
    }
    return;
  }
  if (state === 'pause') {
    if (pressed.Escape || pressed.Backspace) { state = 'play'; return; }
    if (pressed.ArrowUp) pm = (pm + 5) % 6;
    if (pressed.ArrowDown) pm = (pm + 1) % 6;
    if (pm === 3 && (pressed.ArrowLeft || pressed.ArrowRight)) {
      VOL = Math.max(0, Math.min(1, Math.round((VOL + (pressed.ArrowRight ? 0.1 : -0.1)) * 10) / 10));
      tone(600, 600, 0.08, 'square', 0.08);
      saveOpt();
    }
    if (pressed.Enter) {
      if (pm === 0) state = 'play';
      else if (pm === 1) startStage(stageIdx);
      else if (pm === 2) { state = 'stage'; sv = true; autoFin = false; ct = 0; }
      else if (pm === 4) { muted = !muted; saveOpt(); }
      else if (pm === 5) { cfBack = 'pause'; conf = 1; state = 'confirm'; }
    }
    return;
  }
  if (state === 'status') {
    var wl = [-1], wi3;
    for (wi3 = 0; wi3 < 8; wi3++) if (wp[wi3]) wl.push(wi3);
    var wk3 = wl.indexOf(cw);
    if (wk3 < 0) wk3 = 0;
    if (pressed.ArrowUp) { cw = wl[(wk3 + wl.length - 1) % wl.length]; tone(700, 900, 0.05, 'square', 0.05); }
    if (pressed.ArrowDown) { cw = wl[(wk3 + 1) % wl.length]; tone(700, 900, 0.05, 'square', 0.05); }
    if (pressed.Enter || pressed.Escape || pressed.Backspace) state = 'play';
    return;
  }
  if (state === 'confirm') {
    if (pressed.ArrowLeft || pressed.ArrowRight || pressed.ArrowUp || pressed.ArrowDown) conf = 1 - conf;
    if (pressed.Escape || pressed.Backspace) state = cfBack;
    else if (pressed.Enter) {
      if (conf === 0) { state = 'title'; tm = 0; }
      else state = cfBack;
    }
    return;
  }
  if (state === 'play' && !(boss && (boss.dead || boss.pre > 0 || boss.intro > 0))) {
    if (pressed.Enter) { state = 'status'; return; }
    if (pressed.Escape) { state = 'pause'; pm = 0; return; }
  }
  if (state !== 'play') {
    ct++;
    if (state === 'clear' && ct === 2) fanfare();
    if (pressed.Enter && ct > 40) {
      if (state === 'over') lives = 3;
      state = state === 'clear' && stageIdx === 8 ? 'ending' : 'stage';
      sv = true;
      autoFin = true;
      ct = 0;
    }
    return;
  }
  pt++;
  if (warnT > 0) warnT--;
  if (midIn > 0) { midTick(); return; }
  if (boss && boss.pre > 0) { bossPre(); return; }
  if (boss && boss.intro > 0) { introTick(); updateBullets(); return; }
  if (boss && boss.dead) freezePlayer();
  else { updateZones(); updatePlayer(); }
  updateEnemies();
  updateBullets();
  checkItems();
  if (player) {
    if (boss && boss.active) {
      cam += (cax - cam) * 0.1;
      camY += (cay - camY) * 0.1;
    } else {
      cla += (player.face * 34 - cla) * 0.04;
      cam += (Math.max(0, Math.min(LW - W, player.x - 200 + cla)) - cam) * 0.2;
      camY += (Math.max(0, Math.min(LH - H, player.y - 150)) - camY) * 0.15;
    }
    if (player.hp <= 0) {
      deathBubbles(player.x + 6, Math.min(player.y + 10, camY + H - 12));
      shake = 15;
      dT = 110;
      state = 'dying';
      tone(400, 30, 0.6, 'sawtooth', 0.14);
    }
  }
  if (boss && boss.dead) {
    boss.t++;
    if (boss.t < 40 && boss.t % 5 === 0) {
      burst(boss.x + Math.random() * boss.w, boss.y + Math.random() * boss.h, Math.random() < 0.5 ? '#fff' : '#ff6', 10, 6);
      tone(300 - boss.t * 4, 60, 0.15, 'sawtooth', 0.08);
    }
    if (boss.t > 48) { state = 'clear'; cleared[stageIdx] = true; ct = 0; if (player) { player.win = true; player.face = 1; } if (stageIdx < 8) wp[stageIdx] = true; } }
}
function P(x, y, w, h, c) {
  ctx.fillStyle = hg ? hgc : c;
  var X = hf > 0 ? hx + x : hx + 16 - x - w;
  ctx.fillRect(Math.floor(X), Math.floor(hy + y), w, h);
}
