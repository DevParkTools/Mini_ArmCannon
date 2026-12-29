var QHP = 16, QTIME = 7200;
var Q = null, QC = null, QB = [], qT = 0, qtx = 0, qty = 0, qAi = null, QCOL = '#ff8a5c';
var QMAP = [[0, 230, 480, 40], [0, -40, 480, 44], [0, 0, 12, 230], [468, 0, 12, 230], [56, 178, 84, 10], [340, 178, 84, 10], [186, 130, 108, 10]];
var QST = [0, 1, 2, 5, 6];
function mkDuelist(s) {
  return {x: s ? 400 : 68, y: 210, w: 12, h: 20, vx: 0, vy: 0, pv: 0, face: s ? -1 : 1, ground: true, hp: QHP, maxhp: QHP, inv: 0, dashT: 0, dj: false, wall: 0, kick: 0, kvx: 0, hurt: 0, kb: 0, charge: 0, atk: 0, combo: 0, comboT: 0, cool: 0, shootT: 0, sid: 0, ra: 0, land: 0, healQ: 0, spin: 0};
}
function duelBar() {
  var l = Math.max(0, Math.ceil((QTIME - qT) / 60)), s = l % 60;
  Duel.set('나 ' + Math.max(0, player.hp), (Duel.ai ? 'AI ' : '상대 ') + Math.max(0, Q.hp), Math.floor(l / 60) + ':' + (s < 10 ? '0' : '') + s);
}
function foeDie() {
  deathBubbles(Q.x + 6, Q.y + 10);
  shake = 12;
}
function foeHit(d, x) {
  tone(500, 200, 0.08, 'square', 0.07);
  burst(Q.x + 6, Q.y + 10, '#fff', 6);
  if (!Duel.ai) { Duel.send({k: d, x: Math.round(x)}); Q.inv = 14; return; }
  Q.hp -= d;
  Q.inv = 50;
  Q.hurt = 14;
  Q.kb = (Q.x < x ? -1 : 1) * 1.4;
  Q.vy = -2.5;
  Q.charge = 0;
  Q.wind = 0;
  duelBar();
  if (Q.hp <= 0) { foeDie(); Duel.decide(true); }
}
function foeFire(k) {
  var s = BEAM[k];
  QB.push({x: Q.face > 0 ? Q.x + Q.w + 4 : Q.x - 4 - s[0], y: Q.y + 9 - s[1] / 2, w: s[0], h: s[1], vx: Q.face * (k === 2 ? 6.5 : 5), dmg: s[2], l: 90, c: QCOL});
  Q.shootT = 14;
  tone(k === 2 ? 180 : 520, k === 2 ? 60 : 260, k === 2 ? 0.35 : 0.08, k === 2 ? 'sawtooth' : 'square', 0.07);
}
function foeAi() {
  var p = player, lv = Duel.m.level, dx = p.x - Q.x, dy = p.y - Q.y, ad = Math.abs(dx), dir = dx > 0 ? 1 : -1, go = 0, i, b;
  if (Q.hurt > 0) { Q.hurt--; Q.vx = Q.kb; }
  else if (Q.dashT > 0) { Q.dashT--; Q.vx = Q.dd * 2.4; }
  else {
    if (Q.ground) {
      for (i = 0; i < bullets.length; i++) {
        b = bullets[i];
        if (b.seen || (Q.x - b.x) * b.vx < 0 || Math.abs(Q.x - b.x) > 90 || b.y + b.h < Q.y - 4 || b.y > Q.y + 24) continue;
        b.seen = true;
        if (qAi() < [0.2, 0.45, 0.75][lv]) { Q.vy = -5.4; Q.ground = false; break; }
      }
    }
    if (--Q.th <= 0) {
      Q.th = 30 + Math.floor(qAi() * 50);
      Q.want = [150, 130, 110][lv] + qAi() * 70;
      Q.side = qAi() < 0.2 ? -1 : 1;
      if (Q.ground && dy > 30 && Q.y < 200) Q.side = 2;
    }
    go = Q.side === 2 ? (Q.x < 240 ? 1 : -1) : ad > Q.want + 20 ? dir : ad < Q.want - 40 ? -dir * Q.side : 0;
    if ((go < 0 && Q.x < 20) || (go > 0 && Q.x > 448)) { go = 0; if (Q.ground && ad < 60) { Q.dashT = 26; Q.dd = dir; Q.vy = -5.4; Q.ground = false; } }
    if (Q.ground && dy < -30 && qAi() < [0.02, 0.035, 0.05][lv]) { Q.vy = -5.4; Q.ground = false; }
    if (Q.ground && ad > 200 && qAi() < 0.01) { Q.dashT = 26; Q.dd = dir; }
    Q.vx = go * [1.1, 1.35, 1.5][lv];
    Q.face = dir;
    if (Q.wind > 0) {
      Q.charge += 2;
      if (Q.charge >= T2 && Math.abs(dy) < 20) { foeFire(2); Q.charge = 0; Q.wind = 0; Q.cd = [80, 55, 34][lv]; }
      else if (Q.charge > 170) { foeFire(1); Q.charge = 0; Q.wind = 0; Q.cd = 30; }
    } else if (Q.cd > 0) Q.cd--;
    else if (Math.abs(dy) < 20) {
      if (qAi() < [0.15, 0.3, 0.4][lv]) { Q.wind = 1; Q.charge = 1; }
      else { foeFire(0); Q.cd = Q.n > 0 ? 14 : [75, 52, 34][lv]; Q.n = Q.n > 0 ? Q.n - 1 : 2; }
    }
  }
  Q.vy = Math.min(6, Q.vy + GR);
  moveX(Q, Q.vx);
  moveY(Q, Q.vy);
}
function stepDuel() {
  var p = player, i, q, b;
  if (!Q || !p) return;
  qT++;
  if (Duel.ai) { if (Duel.live) foeAi(); }
  else {
    Q.x += (qtx - Q.x) * 0.4;
    Q.y += (qty - Q.y) * 0.4;
    if (qT % 3 === 0) Duel.send({p: [Math.round(p.x), Math.round(p.y), Math.round(p.vx * 10) / 10, Math.round(p.vy * 10) / 10, p.face, p.ground ? 1 : 0, p.shootT, Math.min(99, p.charge), p.dashT, p.hurt, p.inv, p.wall, p.kick, p.dj ? 1 : 0, p.land], h: p.hp});
  }
  if (Q.ground && Math.abs(Q.vx) > 0.1) Q.ra += Math.abs(Q.vx) * 0.16;
  if (Q.inv > 0) Q.inv--;
  if (Q.shootT > 0) Q.shootT--;
  if (!Duel.live) return;
  for (i = bullets.length - 1; i >= 0; i--) {
    b = bullets[i];
    if (!b.sent) { b.sent = true; Duel.send({b: [Math.round(b.x), Math.round(b.y), b.vx, b.big ? 2 : b.dmg === 2 ? 1 : 0]}); }
    if (Q.inv <= 0 && rect(b, Q)) { bullets.splice(i, 1); foeHit(b.dmg, b.vx > 0 ? Q.x - 9 : Q.x + 9); if (!Duel.live) return; }
  }
  for (i = QB.length - 1; i >= 0; i--) {
    q = QB[i];
    q.x += q.vx;
    q.l--;
    if (rect(q, p) && p.inv <= 0) {
      if (Duel.ai) hurtPlayer(q.dmg, q.vx > 0 ? p.x - 9 : p.x + 9);
      q.l = 0;
    }
    if (q.l <= 0 || hit(q.x, q.y, q.w, q.h)) { burst(q.x + q.w / 2, q.y + q.h / 2, QCOL, 4); QB.splice(i, 1); }
  }
  if (qT % 15 === 0) duelBar();
  if (p.hp <= 0) {
    if (!p.gone) { p.gone = true; duelBar(); deathBubbles(p.x + 6, p.y + 10); shake = 15; Duel.send({h2: 0}); Duel.decide(false); }
    return;
  }
  if (qT >= QTIME && Duel.m.host) Duel.decide(p.hp === Q.hp ? null : p.hp > Q.hp);
}
function drawFoe() {
  var i;
  if (!Q) return;
  if (Q.hp > 0) {
    drawHeroO(Q, QC);
    drawAura(Q, QC);
    drawTextO(Duel.ai ? 'AI' : '상대', Q.x + 6, Q.y - 9, 9, '#ffb08a', 'center');
  }
  for (i = 0; i < QB.length; i++) drawOrb(QB[i]);
}
Duel.setup({
  game: 'Mini_ArmCannon', title: '때 대포 결투', desc: '목욕탕 한복판에서 때 대포로 겨룹니다. 체력 16칸을 먼저 비우면 이깁니다. 공격을 길게 누르면 큰 대포가 나갑니다.', top: 6, topTall: 56,
  theme: {accent: '#ffc93c', accentInk: '#101830', bg: '#0f4a5c', ink: '#ffffff', line: '#8ad8ec'},
  launcher: {text: '대전하기', css: 'right:calc(env(safe-area-inset-right,0px) + 14px);top:calc(env(safe-area-inset-top,0px) + 14px)', when: function () { return state === 'title'; }},
  prepare: function (m) {
    var i, k = QST[m.seed % QST.length];
    for (i in keys) keys[i] = false;
    pressed = {};
    released = {};
    stageIdx = k;
    ST = STAGES[k];
    ST.gm = k;
    SOL = [];
    for (i = 0; i < QMAP.length; i++) SOL.push(QMAP[i].slice());
    SURF = []; doors = []; mdoors = []; MR = null; AR = null; tank = null; flag = null; cks = []; cap = null; hrt = null; zones = []; enemies = []; npc = null; boss = null; midE = null; midIn = 0; items = [];
    LW = 480; LH = 270; GB = 270; FY = 230;
    upg = [false, false, false, false];
    eq = [];
    wp = [];
    cw = -1;
    ch = mkChar(0, 0);
    QC = mkChar(0, 1);
    applyUpg();
    player = mkDuelist(m.me);
    Q = mkDuelist(1 - m.me);
    Q.cd = 60; Q.th = 0; Q.want = 150; Q.side = 1; Q.wind = 0; Q.n = 0; Q.dd = 1;
    qtx = Q.x; qty = Q.y;
    qAi = DPMulti.makeRand(m.seed ^ 0x2b51);
    bullets = []; ebul = []; parts = []; trail = []; bub = []; QB.length = 0;
    cam = 0; camY = 0; csx = 0; csy = 0; cla = 0; hurtFl = 0; shake = 0; hs = 0; capT = 0; cpT = 0; warnT = 0; flashT = 0; qT = 0;
    if (ctx) {
      bgG = ctx.createLinearGradient(0, 0, 0, H);
      bgG.addColorStop(0, ST.a);
      bgG.addColorStop(1, ST.b);
    }
    state = 'play';
    TKEY = '';
    resize();
    duelBar();
  },
  start: function () { tone(500, 1200, 0.3, 'triangle', 0.12); },
  data: function (d) {
    var a;
    if (!Q || !player) return;
    if (Array.isArray(d.p) && d.p.length === 15 && d.p.every(Number.isFinite)) {
      a = d.p;
      qtx = a[0]; qty = a[1];
      if (Math.abs(qtx - Q.x) > 90 || Math.abs(qty - Q.y) > 90) { Q.x = qtx; Q.y = qty; }
      Q.vx = a[2]; Q.vy = a[3]; Q.face = a[4] < 0 ? -1 : 1; Q.ground = !!a[5]; Q.shootT = a[6]; Q.charge = a[7]; Q.dashT = a[8]; Q.hurt = a[9]; Q.inv = a[10]; Q.wall = a[11]; Q.kick = a[12]; Q.dj = !!a[13]; Q.land = a[14];
      if (Number.isFinite(d.h) && d.h !== Q.hp) { Q.hp = d.h; duelBar(); }
    } else if (d.k === 1 || d.k === 2 || d.k === 4) {
      if (Number.isFinite(d.x) && Duel.live) hurtPlayer(d.k, d.x);
    } else if (Number.isFinite(d.h2)) { Q.hp = d.h2; duelBar(); }
    else if (Array.isArray(d.b) && d.b.length === 4 && d.b.every(Number.isFinite) && BEAM[d.b[3]]) {
      a = BEAM[d.b[3]];
      QB.push({x: d.b[0], y: d.b[1], w: a[0], h: a[1], vx: d.b[2], dmg: a[2], l: 86, c: QCOL});
      tone(520, 260, 0.08, 'square', 0.06);
    }
  },
  end: function (r) {
    if (r.win) { foeDie(); fanfare(); }
    else tone(400, 30, 0.6, 'sawtooth', 0.14);
  },
  exit: function () {
    var i;
    for (i in keys) keys[i] = false;
    pressed = {};
    released = {};
    Q = null; player = null; ch = null;
    QB.length = 0; bullets = []; parts = []; trail = []; bub = [];
    stageIdx = 0;
    state = 'title';
    tm = 0;
    TKEY = '';
    resize();
  }
});
DPRotate.button({css: 'right:18px;top:72px', when: function () { return !Duel.on && !Duel.menu && (state === 'title' || state === 'option' || state === 'pause'); }});
