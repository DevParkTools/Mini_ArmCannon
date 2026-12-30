var TCH = false, ROT = false, stageEl = null, uiEl = null, probeEl = null, LM = 'off';
var CL = 0, CT = 0, CWD = 480, CHT = 270, SWD = 480, SHT = 270, TU = 60, TMODE = '', TKEY = '', lastMute = null;
var CTL = [], TCT = {}, PTR = {}, PX0 = 0, PY0 = 0, INS = [0, 0, 0, 0], needDraw = true, holdP = false;
var TKN = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyA', 'KeyF', 'Enter', 'Escape', 'Backspace'];
var TKI = {ArrowLeft: 0, ArrowRight: 1, ArrowUp: 2, ArrowDown: 3, KeyZ: 4, KeyX: 5, KeyC: 6, KeyV: 7, KeyA: 8, KeyF: 9, Enter: 10, Escape: 11, Backspace: 12};
var TWANT = new Uint8Array(13), TDOWN = new Uint8Array(13);
function hint(a, b) { return TCH ? b : a; }
function stopEv(e) { e.stopPropagation(); }
function actClick(e) {
  e.stopPropagation();
  var c = this._c;
  if (c.fn) c.fn();
}
function ptrXY(e) {
  if (ROT) { PX0 = window.innerHeight - e.clientY; PY0 = e.clientX; }
  else { PX0 = e.clientX; PY0 = e.clientY; }
}
function padMask(c) {
  var dx = PX0 - c.x - c.w / 2, dy = PY0 - c.y - c.h / 2, ax, ay, th = TU * 0.18;
  if (TMODE === 'menu') {
    ax = Math.abs(dx);
    ay = Math.abs(dy);
    if (ax < TU * 0.35 && ay < TU * 0.35) return 0;
    if (ax >= ay) return dx < 0 ? 1 : 2;
    return dy < 0 ? 4 : 8;
  }
  if (dx < -th) return 1;
  if (dx > th) return 2;
  return 0;
}
function inCtl(c, x, y, k) {
  var r = c.w * 0.5 * k, dx = x - c.x - c.w * 0.5, dy = y - c.y - c.h * 0.5;
  return dx * dx + dy * dy <= r * r;
}
function ctlAt(x, y, k) {
  var i, c, dx, dy, d, r, best = null, bd = 1e9;
  for (i = 0; i < CTL.length; i++) {
    c = CTL[i];
    if (!c.vis || c.kind !== 'btn') continue;
    r = c.w * 0.5 * k;
    dx = x - c.x - c.w * 0.5;
    dy = y - c.y - c.h * 0.5;
    d = dx * dx + dy * dy;
    if (d <= r * r && d < bd) { bd = d; best = c; }
  }
  return best;
}
function paintCtl(c) {
  var on, i;
  if (c.kind === 'pad') {
    for (i = 0; i < 4; i++) {
      on = TWANT[i] === 1 && c.vis;
      if (c.ard[i] !== on) { c.ard[i] = on; c.ar[i].classList.toggle('on', on); }
    }
    return;
  }
  if (c.kind !== 'btn') return;
  on = TWANT[c.ki] === 1;
  if (c.on !== on) { c.on = on; c.el.classList.toggle('on', on); }
}
function touchSync() {
  var i, k, p, c, m;
  TWANT.fill(0);
  for (k in PTR) {
    p = PTR[k];
    c = p.c;
    if (!c) continue;
    if (c.kind === 'pad') {
      m = p.m;
      if (m & 1) TWANT[0] = 1;
      if (m & 2) TWANT[1] = 1;
      if (m & 4) TWANT[2] = 1;
      if (m & 8) TWANT[3] = 1;
    } else TWANT[c.ki] = 1;
  }
  for (i = 0; i < 13; i++) {
    if (TWANT[i] === TDOWN[i]) continue;
    TDOWN[i] = TWANT[i];
    setKey(TKN[i], TWANT[i] === 1);
    if (TWANT[i] === 1 && i > 3 && navigator.vibrate) navigator.vibrate(8);
  }
  for (i = 0; i < CTL.length; i++) paintCtl(CTL[i]);
}
function releaseAll() {
  PTR = {};
  touchSync();
}
function ctlDown(e) {
  var c = this._c;
  e.stopPropagation();
  if (e.cancelable) e.preventDefault();
  if (!c.vis) return;
  try { this.setPointerCapture(e.pointerId); } catch (er) {}
  ptrXY(e);
  PTR[e.pointerId] = {c: c, m: c.kind === 'pad' ? padMask(c) : 0};
  touchSync();
}
function ctlMove(e) {
  var r = PTR[e.pointerId], c, m;
  if (!r) return;
  ptrXY(e);
  c = r.c;
  if (c && c.kind === 'pad') {
    m = padMask(c);
    if (m !== r.m) { r.m = m; touchSync(); }
    return;
  }
  if (c && inCtl(c, PX0, PY0, 1.5)) return;
  c = ctlAt(PX0, PY0, 1.05);
  if (c !== r.c) { r.c = c; touchSync(); }
}
function ctlUp(e) {
  if (!PTR[e.pointerId]) return;
  delete PTR[e.pointerId];
  touchSync();
}
function mkCtl(id, label, code, kind) {
  var el = document.createElement('div'), c = {id: id, ki: code ? TKI[code] : -1, kind: kind, el: el, x: 0, y: 0, w: 0, h: 0, vis: false, on: false, fn: null, ar: null, ard: null};
  el.className = 'tb ' + kind + ' k' + id;
  el.textContent = label;
  el.style.display = 'none';
  el._c = c;
  if (kind === 'act') {
    el.addEventListener('click', actClick);
    el.addEventListener('pointerdown', stopEv);
  } else {
    el.addEventListener('pointerdown', ctlDown);
    el.addEventListener('pointermove', ctlMove);
    el.addEventListener('pointerup', ctlUp);
    el.addEventListener('pointercancel', ctlUp);
    el.addEventListener('lostpointercapture', ctlUp);
  }
  uiEl.appendChild(el);
  TCT[id] = c;
  CTL.push(c);
  return c;
}
function toggleFs() {
  var d = document, el = d.documentElement, p;
  if (d.fullscreenElement) p = d.exitFullscreen();
  else if (el.requestFullscreen) p = el.requestFullscreen();
  if (p && p.catch) p.catch(function () {});
}
function buildControls() {
  var pc, i, a, glyph = ['◀', '▶', '▲', '▼'];
  pc = mkCtl('pad', '', null, 'pad');
  pc.ar = [];
  pc.ard = [false, false, false, false];
  for (i = 0; i < 4; i++) {
    a = document.createElement('div');
    a.className = 'pa';
    a.textContent = glyph[i];
    pc.el.appendChild(a);
    pc.ar.push(a);
  }
  mkCtl('z', '대시', 'KeyZ', 'btn');
  mkCtl('x', '점프', 'KeyX', 'btn');
  mkCtl('c', '공격', 'KeyC', 'btn');
  mkCtl('v', '특수', 'KeyV', 'btn');
  mkCtl('a', '전환', 'KeyA', 'btn');
  mkCtl('f', '기가', 'KeyF', 'btn');
  mkCtl('ok', '확인', 'Enter', 'btn');
  mkCtl('bk', '뒤로', 'Backspace', 'btn');
  mkCtl('info', '정보', 'Enter', 'btn');
  mkCtl('menu', '메뉴', 'Escape', 'btn');
  mkCtl('fs', '⛶', null, 'act').fn = toggleFs;
  mkCtl('mute', '♪', null, 'act').fn = function () {
    muted = !muted;
    saveOpt();
    lastMute = null;
  };
}
function ctlSet(c, x, y, w, h, v) {
  var s = c.el.style;
  if (v) {
    c.x = x; c.y = y; c.w = w; c.h = h;
    s.left = Math.round(x) + 'px';
    s.top = Math.round(y) + 'px';
    s.width = Math.round(w) + 'px';
    s.height = Math.round(h) + 'px';
    s.fontSize = Math.round(Math.min(w, h) * 0.25) + 'px';
  }
  if (c.vis !== v) { c.vis = v; s.display = v ? 'flex' : 'none'; }
}
function layPad(c, menu) {
  var u = TU, cx = c.w / 2, cy = c.h / 2, d = menu ? u * 0.9 : u * 1.2, o = menu ? u * 0.85 : u * 0.72, i, s;
  for (i = 0; i < 4; i++) {
    s = c.ar[i].style;
    if (!menu && i > 1) { s.display = 'none'; continue; }
    s.display = 'flex';
    s.width = s.height = Math.round(d) + 'px';
    s.left = Math.round((i === 0 ? cx - o : i === 1 ? cx + o : cx) - d / 2) + 'px';
    s.top = Math.round((i === 2 ? cy - o : i === 3 ? cy + o : cy) - d / 2) + 'px';
    s.fontSize = Math.round(d * 0.4) + 'px';
  }
}
function placeControls() {
  var u = TU, sw = SWD, sh = SHT, st = INS[0], sr = INS[1], sb = INS[2], sl = INS[3], m = TMODE, pl = m === 'play';
  var xr = sw - sr - Math.max(12, u * 0.25), xl = sl + Math.max(12, u * 0.25), yb = sh - sb - Math.max(12, u * 0.2), sz, i, n, x, y, ss, tot, row, gp = 6, show = TCH;
  var shot = show && pl, nova = shot && ch && ch.nova, pad = shot;
  var pw = u * 2.8, ph = u * 1.6;
  ctlSet(TCT.pad, xl, yb - ph, pw, ph, pad);
  if (pad) layPad(TCT.pad, false);
  ctlSet(TCT.c, xr - u * 1.2, yb - u * 0.15 - u * 1.2, u * 1.2, u * 1.2, shot);
  ctlSet(TCT.x, xr - u * 1.32 - u, yb - u * 0.5 - u, u, u, shot);
  ctlSet(TCT.z, xr - u * 2.44 - u, yb - u, u, u, shot);
  ctlSet(TCT.v, xr - u * 0.25 - u * 0.74, yb - u * 1.5 - u * 0.74, u * 0.74, u * 0.74, shot && !Duel.on);
  ctlSet(TCT.a, xr - u * 1.4 - u * 0.74, yb - u * 1.65 - u * 0.74, u * 0.74, u * 0.74, shot && !Duel.on);
  ctlSet(TCT.f, xr - u * 2.55 - u * 0.74, yb - u * 1.3 - u * 0.74, u * 0.74, u * 0.74, nova);
  ctlSet(TCT.ok, xr - u * 1.25, yb - u * 0.4 - u * 1.25, u * 1.25, u * 1.25, false);
  ctlSet(TCT.bk, xr - u * 1.45 - u, yb - u * 0.15 - u, u, u, false);
  for (i = 0; i < CTL.length; i++) {
    x = CTL[i];
    if (x.kind === 'pad' || x.kind === 'btn') {
      if (LFT && x.vis) ctlSet(x, sw - x.x - x.w, x.y, x.w, x.h, true);
      if (x.id !== 'info' && x.id !== 'menu') x.el.style.opacity = PAL;
    }
  }
  ss = Math.max(34, Math.min(44, Math.round(TU / PSZ * 0.6)));
  row = [];
  if (show && document.fullscreenEnabled) row.push(TCT.fs);
  if (show) row.push(TCT.mute);
  n = row.length;
  if (show && pl && !Duel.on) { row.push(TCT.info, TCT.menu); }
  tot = row.length * ss + (row.length - 1) * gp;
  if (!show || LM === 'off' || (Duel.on && LM === 'land')) {
    for (i = 0; i < CTL.length; i++) if (CTL[i].id === 'fs' || CTL[i].id === 'mute' || CTL[i].id === 'info' || CTL[i].id === 'menu') ctlSet(CTL[i], 0, 0, 0, 0, false);
    return;
  }
  ctlSet(TCT.fs, 0, 0, 0, 0, false);
  ctlSet(TCT.mute, 0, 0, 0, 0, false);
  ctlSet(TCT.info, 0, 0, 0, 0, false);
  ctlSet(TCT.menu, 0, 0, 0, 0, false);
  if (LM === 'port') {
    y = st + 5;
    x = sl + 8;
    for (i = 0; i < n; i++) { ctlSet(row[i], x, y, ss, ss, true); row[i].el.style.fontSize = Math.round(ss * 0.4) + 'px'; x += ss + gp; }
    x = sw - sr - 8 - ss;
    for (i = row.length - 1; i >= n; i--) { ctlSet(row[i], x, y, ss, ss, true); row[i].el.style.fontSize = Math.round(ss * 0.34) + 'px'; x -= ss + gp; }
  } else {
    y = CT + 4;
    x = CL + CWD / 2 - tot / 2;
    for (i = 0; i < row.length; i++) { ctlSet(row[i], x, y, ss, ss, true); row[i].el.style.fontSize = Math.round(ss * (i < n ? 0.4 : 0.34)) + 'px'; x += ss + gp; }
  }
}
function readIns() {
  var cs, t0, r0, b0, l0;
  if (!probeEl) {
    probeEl = document.createElement('div');
    probeEl.style.cssText = 'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';
    document.body.appendChild(probeEl);
  }
  cs = getComputedStyle(probeEl);
  t0 = parseFloat(cs.paddingTop) || 0;
  r0 = parseFloat(cs.paddingRight) || 0;
  b0 = parseFloat(cs.paddingBottom) || 0;
  l0 = parseFloat(cs.paddingLeft) || 0;
  if (ROT) { INS[0] = l0; INS[1] = t0; INS[2] = r0; INS[3] = b0; }
  else { INS[0] = t0; INS[1] = r0; INS[2] = b0; INS[3] = l0; }
}
function setView(sw, sh, st, sb) {
  PV = true;
  PVW = wideView();
  W = Math.round(Math.max(PVW ? 420 : 288, Math.min(480, 560 * sw / sh)) / 2) * 2;
  H = Math.round(W * sh / sw);
  VSC = sw / W;
  VBY = Math.max(270, Math.round(Math.min(H * 0.74, H - (TU * 2.5 + sb) / VSC + 34)));
  VHY = Math.round((st + 50) / VSC);
}
var PVW = false;
function layout() {
  PV = false; W = 480; H = 270; VBY = 270; VHY = 0;
  var iw = window.innerWidth, ih = window.innerHeight, sw, sh, st, sr, sb, sl, aw, ah, cw, s = cv.style;
  ROT = false;
  sw = ROT ? ih : iw;
  sh = ROT ? iw : ih;
  SWD = sw;
  SHT = sh;
  readIns();
  st = INS[0]; sr = INS[1]; sb = INS[2]; sl = INS[3];
  stageEl.style.width = sw + 'px';
  stageEl.style.height = sh + 'px';
  stageEl.style.transform = ROT ? 'translateY(' + ih + 'px) rotate(-90deg)' : 'none';
  aw = sw - sl - sr;
  if (!TCH) {
    LM = 'off';
    cw = Math.min(sw, sh * 16 / 9);
    CL = (sw - cw) / 2;
    CHT = Math.round(cw * 9 / 16);
    CT = Math.round((sh - CHT) / 2);
  } else if (sw >= sh) {
    LM = 'land';
    ah = sh - st - sb;
    cw = Math.min(aw, ah * 16 / 9, Math.max(ah * 1.55, aw - 250));
    CL = sl + (aw - cw) / 2;
    CHT = Math.round(cw * 9 / 16);
    CT = Math.round(st + (ah - CHT) * 0.2);
    TU = Math.max(44, Math.min(80, Math.round(Math.min(ah * 0.158, aw / 7)))) * PSZ;
  } else {
    LM = 'port';
    cw = sw;
    CL = 0;
    CHT = sh;
    CT = 0;
    TU = Math.max(40, Math.min(84, Math.floor(sw / 6.9))) * Math.min(1.04, PSZ);
    setView(sw, sh, st, sb);
  }
  CWD = Math.round(cw);
  CL = Math.round(CL);
  s.left = CL + 'px';
  s.top = CT + 'px';
  s.width = CWD + 'px';
  s.height = CHT + 'px';
  stageEl.className = LM === 'port' ? 'p' : '';
  placeControls();
}
function touchVis() {
  var m, k;
  if (!TCH) return;
  if (PV && PVW !== wideView()) resize();
  m = (state === 'play' || state === 'ready' || state === 'dying' || state === 'heart' || state === 'capsule') ? 'play' : (state === 'clear' || state === 'over' || state === 'ending') ? 'ok' : 'menu';
  k = m + (ch && ch.nova ? 'n' : '') + (state === 'title' ? 't' : '') + (state === 'bossshow' ? 'b' : '');
  if (k !== TKEY) {
    TKEY = k;
    TMODE = m;
    releaseAll();
    placeControls();
  }
  if (muted !== lastMute) {
    lastMute = muted;
    TCT.mute.el.classList.toggle('off', muted);
  }
}
function showTip(s) {
  var d = document.createElement('div');
  d.className = 'tip';
  d.textContent = s;
  d.style.top = (CT + CHT + 14) + 'px';
  uiEl.appendChild(d);
  setTimeout(function () { d.remove(); }, 4200);
}
function unlockAudio() {
  var AX = window.AudioContext || window.webkitAudioContext;
  if (!AC && AX) AC = new AX();
  if (AC && AC.state === 'suspended') AC.resume();
}
function lostFocus() {
  var k;
  for (k in keys) keys[k] = false;
  releaseAll();
  if (state === 'play') pressed.Escape = true;
}
function initTouch() {
  var coarse = window.matchMedia && (window.matchMedia('(any-pointer: coarse)').matches || (navigator.maxTouchPoints > 0 && !window.matchMedia('(hover: hover)').matches));
  stageEl = document.getElementById('stage');
  uiEl = document.getElementById('ui');
  TCH = !!coarse;
  buildControls();
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('orientationchange', function () { setTimeout(resize, 250); });
  if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);
  window.addEventListener('pointerdown', function (e) {
    if (!TCH && e.pointerType === 'touch') { TCH = true; resize(); }
  }, true);
  window.addEventListener('blur', lostFocus);
  document.addEventListener('visibilitychange', function () { if (document.hidden) lostFocus(); });
  document.addEventListener('touchend', unlockAudio, {passive: true});
  document.addEventListener('click', unlockAudio);
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  document.addEventListener('gesturestart', function (e) { e.preventDefault(); });
  stageEl.addEventListener('pointerdown', function (ev) {
    var x, y;
    unlockAudio();
    ptrXY(ev);
    x = (PX0 - CL) * W / CWD;
    y = (PY0 - CT) * H / CHT;
    if (tapAt(x, y, x < 0 || y < 0 || x > W || y > H)) ev.preventDefault();
  });
}
