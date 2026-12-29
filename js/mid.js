var MIDFLY = {4: 1};
var MIDV = [
  function (e, p, r) {
    var dx;
    if (e.og) {
      e.vx = 0;
      e.jt = (e.jt || 0) + 1;
      if (e.jt >= (r ? 90 : 130)) { e.jt = 0; e.vy = -7; e.vx = e.x + e.w / 2 < (e.pl + e.pr) / 2 ? 2.4 : -2.4; e.og = false; }
    }
    if (e.sc % (r ? 56 : 80) === 40) {
      dx = Math.max(-3.4, Math.min(3.4, (p.x - e.x) / 46));
      eb(e.x + 6, e.y + 4, 8, 8, dx, -3.4, 150, '#dff', {g: 0.14, land: {w: 34, h: 6, l: 240, c: '#cde'}});
      eb(e.x + 6, e.y + 4, 8, 8, dx * 0.5, -3.4, 150, '#dff', {g: 0.14, land: {w: 34, h: 6, l: 240, c: '#cde'}});
      tone(420, 260, 0.1, 'square', 0.07);
    }
  },
  function (e, p, r) {
    var kk;
    e.vx = 0;
    if (e.vt > 0) {
      e.vt--;
      if (e.vt % 4 === 0) for (kk = 0; kk < 3; kk++) parts.push({x: e.vxs[kk], y: e.y + e.h - 2, vx: 0, vy: -0.4, l: 6, c: '#8f8', s: 3});
      if (e.vt === 0) for (kk = 0; kk < 3; kk++) eb(e.vxs[kk] - 6, e.y + e.h - 44, 12, 44, 0, 0, 16, '#4ad86a', {dm: 2});
    } else if (e.sc % (r ? 90 : 130) === 60) {
      e.vxs = [p.x + 6, p.x + 6 - 56, p.x + 6 + 56];
      for (kk = 0; kk < 3; kk++) e.vxs[kk] = Math.max(e.pl, Math.min(e.pr, e.vxs[kk]));
      e.vt = 28;
    }
    if (e.sc % (r ? 100 : 150) === 100) for (kk = 0; kk < 8; kk++) eb(e.x + 8, e.y + 8, 6, 6, Math.cos(kk * 0.785) * 1.8, Math.sin(kk * 0.785) * 1.8, 160, '#ff8ac8');
  },
  function (e, p, r) {
    if (e.og) {
      e.vx = 0;
      e.jt = (e.jt || 0) + 1;
      if (e.jt >= (r ? 80 : 110)) { e.jt = 0; e.vy = -6.5; e.vx = p.x < e.x ? -2 : 2; e.og = false; }
    }
    if (e.zt > 0) {
      e.zt--;
      if (e.zt % 3 === 0) parts.push({x: e.zx, y: e.y - Math.random() * 80, vx: 0, vy: 0, l: 4, c: '#ffe36b', s: 2});
      if (e.zt === 0) { shake = 8; flashT = 2; tone(1500, 100, 0.3, 'sawtooth', 0.12); eb(e.zx - 7, e.y - 120, 14, 150, 0, 0, 10, '#ffe36b', {dm: 2}); }
    } else if (e.sc % (r ? 90 : 130) === 70) {
      e.zx = Math.max(e.pl, Math.min(e.pr, p.x + 6));
      e.zt = 30;
    }
  },
  function (e, p, r) {
    var kk, a;
    e.cs = e.cs || 0;
    e.ct = (e.ct || 0) + 1;
    if (e.cs === 0) {
      e.vx = 0;
      if (e.ct > (r ? 40 : 70)) { e.cs = 1; e.ct = 0; e.cd = p.x < e.x ? -1 : 1; }
    } else if (e.cs === 1) {
      e.vx = 0;
      if (e.ct > 20) { e.cs = 2; e.ct = 0; tone(300, 600, 0.2, 'sawtooth', 0.08); }
    } else if (e.cs === 2) {
      e.vx = e.cd * (r ? 4.6 : 4);
      if (e.ct % 7 === 0) eb(e.x + 4, e.y + e.h - 8, 10, 8, 0, 0, 70, '#ff5a1a', {dm: 1});
      if ((e.ct > 8 && (e.x <= e.pl + 5 || e.x + e.w >= e.pr - 5)) || e.ct > 90) { e.cs = 3; e.ct = 0; e.vx = 0; }
    } else {
      e.vx = 0;
      if (e.ct === 10) for (kk = -1; kk <= 1; kk++) { a = Math.atan2(p.y - e.y, p.x - e.x) + kk * 0.3; eb(e.x + 8, e.y + 8, 6, 6, Math.cos(a) * 2.6, Math.sin(a) * 2.6, 150, '#ffa040'); }
      if (e.ct > 40) { e.cs = 0; e.ct = 0; }
    }
  },
  function (e, p, r) {
    var kk;
    e.vx = 0;
    e.x = e.pl + (e.pr - e.pl - e.w) * (0.5 + 0.45 * Math.sin(e.sc / 70));
    e.y += (e.fy - 54 + Math.sin(e.sc / 20) * 12 - e.y) * 0.1;
    if (e.sc % (r ? 80 : 120) === 50) {
      for (kk = -1; kk <= 1; kk += 2) eb(e.x + 10, e.y + 6, 8, 5, kk * 1.3, -2.2, 200, '#fff', {hm: 170, sp: 2.2, dm: 2});
      tone(600, 900, 0.1, 'triangle', 0.07);
    }
    if (e.sc % 45 === 20) eb(e.x + 8, e.y + e.h, 5, 8, 0, 2.4, 120, '#9cf');
  },
  function (e, p, r) {
    var n = 0, k;
    if (e.og) e.vx = (p.x < e.x ? -0.55 : 0.55) * (r ? 1.5 : 1);
    if (e.sc % (r ? 80 : 120) === 60) eb(e.x + 2, e.y + 2, 16, 16, (p.x < e.x ? -1 : 1) * 0.6, 0, 300, 'rgba(160,255,90,0.85)', {dm: 1, wob: e.sc});
    if (e.sc % 200 === 150) {
      for (k = 0; k < enemies.length; k++) if (enemies[k].type === 1) n++;
      if (n < 2) { enemies.push(mkE(1, e.x, e.y - 20)); burst(e.x + 10, e.y, '#c8ff6a', 8); tone(300, 700, 0.2, 'triangle', 0.08); }
    }
  },
  function (e, p, r) {
    var d = p.x < e.x ? -1 : 1;
    e.bt = (e.bt || 0) + 1;
    if (e.og) e.vx = 0;
    if (e.og && e.sl) { e.sl = false; eb(e.fd > 0 ? e.x + e.w : e.x - 16, e.y + 8, 16, 7, e.fd * 3.8, 0, 70, '#7aff9a', {dm: 2}); tone(900, 300, 0.1, 'sawtooth', 0.07); }
    if (e.og && e.bt > (r ? 60 : 90)) {
      e.bt = 0;
      e.bm2 = !e.bm2;
      if (e.bm2) { e.fd = d; e.vy = -6.5; e.vx = d * 3.4; e.og = false; e.sl = true; }
      else { eb(e.x + 5, e.y + 6, 10, 10, d * 3.4, 0, 150, '#7aff9a', {rt: d}); tone(500, 800, 0.15, 'triangle', 0.08); }
    }
  },
  function (e, p, r) {
    var d = p.x < e.x ? -1 : 1, kk;
    e.vx = 0;
    if (e.sc % (r ? 100 : 140) === 50) { eb(d > 0 ? e.x + e.w : e.x - 18, e.y + e.h - 18, 18, 18, d * 2.2, 0, 220, '#eaf8ff', {dm: 2}); tone(180, 120, 0.2, 'triangle', 0.08); }
    if (e.it > 0) {
      e.it--;
      if (e.it % 4 === 0) for (kk = 0; kk < 3; kk++) parts.push({x: e.ix[kk], y: e.y - 60 + Math.random() * 10, vx: 0, vy: 0, l: 5, c: '#aef', s: 2});
      if (e.it === 0) for (kk = 0; kk < 3; kk++) eb(e.ix[kk] - 3, e.y - 70, 6, 16, 0, 3.2, 80, '#aef', {dm: 2});
    } else if (e.sc % (r ? 90 : 130) === 100) {
      e.ix = [p.x + 6, p.x + 6 - 40, p.x + 6 + 40];
      e.it = 26;
    }
  },
  function (e, p, r) {
    e.vx = 0;
    if (e.gt > 0) {
      e.gt--;
      if (e.gt % 5 === 0) {
        parts.push({x: e.gx, y: e.y - Math.random() * 90, vx: 0, vy: 0, l: 5, c: '#ff4ad8', s: 2});
        parts.push({x: e.pl + Math.random() * (e.pr - e.pl), y: e.gy, vx: 0, vy: 0, l: 5, c: '#ff4ad8', s: 2});
      }
      if (e.gt === 0) {
        shake = 6;
        tone(900, 200, 0.3, 'sawtooth', 0.1);
        eb(e.gx - 4, e.y - 110, 8, 150, 0, 0, 12, '#ff4ad8', {dm: 2});
        eb(e.pl, e.gy - 4, e.pr - e.pl, 8, 0, 0, 12, '#ff4ad8', {dm: 2});
      }
    } else if (e.sc % (r ? 110 : 150) === 90) {
      e.gx = p.x + 6;
      e.gy = p.y + 10;
      e.gt = 34;
    }
    if (e.sc % (r ? 120 : 170) === 20) {
      burst(e.x + 10, e.y + 12, '#9a8cff', 10, 4);
      e.x = e.pl + 10 + Math.random() * (e.pr - e.pl - e.w - 20);
      burst(e.x + 10, e.y + 12, '#9a8cff', 10, 4);
      tone(1200, 200, 0.15, 'triangle', 0.08);
    }
  }
];
function midAI(e, p) {
  if (!e || !p) return;
  if (!e.act) {
    if (Math.abs(p.x - e.x) < 230 && Math.abs(p.y - e.y) < 90) { e.act = true; warnT = 70; tone(220, 220, 0.5, 'square', 0.1); }
    return;
  }
  var ny, nx, vk = e.vk || 0, r = e.hp < (e.mx || 14) / 2;
  e.sc++;
  if (MIDFLY[vk]) {
    e.og = false;
    e.vy = 0;
  } else {
    e.vy = (e.vy || 0) + 0.3;
    ny = e.y + e.vy;
    if (hit(e.x, ny, e.w, e.h)) {
      if (e.vy > 0) e.og = true;
      e.vy = 0;
    } else {
      e.y = ny;
      e.og = false;
    }
    if (e.y >= e.fy) { e.y = e.fy; e.vy = 0; e.og = true; }
  }
  (MIDV[vk] || MIDV[0])(e, p, r);
  if (e.vx) {
    nx = e.x + e.vx;
    if (nx < e.pl || nx + e.w > e.pr || hit(nx, e.y, e.w, e.h)) e.vx = 0;
    else e.x = nx;
  }
}
function npcHurt(d) {
  if (!npc || npc.free || npc.ci > 0) return;
  npc.hp -= d;
  npc.ci = 6;
  burst(npc.x + 9, npc.y + 12, '#cfe', 4);
  tone(900, 600, 0.06, 'square', 0.06);
  if (npc.hp <= 0) {
    npc.free = true;
    npc.t = 0;
    owned[npc.stage] = true;
    saveParts();
    tone(500, 1800, 0.5, 'triangle', 0.13);
    burst(npc.x + 9, npc.y + 12, '#ffe36b', 24, 6);
    mA = '손님 구출!';
    mB = PARTS[npc.stage].n + ' 획득';
    capT = 170;
  }
}
function npcOk(k) {
  var s, c;
  if (k <= 0 || k >= SURF.length - 1) return null;
  s = SURF[k];
  if (!RCH[k] && !(MR && MR.tower && s.y < MR.y)) return null;
  if (s.w < 80) return null;
  c = {x: s.x + Math.floor(s.w / 2) - 9, y: s.y - 28, w: 18, h: 28};
  if (hit(c.x - 2, c.y - 6, c.w + 4, c.h + 6)) return null;
  if (MR && c.x > MR.x - 40 && c.x < MR.x + MR.w + 40 && Math.abs(c.y - MR.y) < 200) return null;
  if (hrt && Math.abs(c.x - hrt.x) + Math.abs(c.y - hrt.y) < 120) return null;
  if (Math.abs(c.x - SX) + Math.abs(c.y - SY) < 500) return null;
  return c;
}
function placeNpc(i) {
  var n = SURF.length, k, c = null, a = Math.floor(n * 0.72);
  npc = null;
  if (owned[i] || n < 4) return;
  for (k = a; k < n - 1 && !c; k++) c = npcOk(k);
  for (k = a - 1; k >= Math.floor(n * 0.5) && !c; k--) c = npcOk(k);
  if (!c) return;
  npc = {x: c.x, y: c.y, w: 18, h: 28, hp: 6, mx: 6, free: false, t: 0, ci: 0, sid: -1, stage: i};
}
var TKL = [], TKI = 0, TKC = 0, TKT = 0, TKD = false, TKG = null, capTalk = false, PNK = ['양머리', '가운', '장갑', '고무신'];
function loadTalkLine() {
  var r = TKL[TKI];
  TKC = 0;
  TKT = r[0].length + (r[1] ? r[1].length : 0);
}
function startCapTalk(p) {
  TKL = [
    ['…자네, 등이 보이는구먼.', '아직도 때가 남았어…'],
    ['이건 대대로 내려온 ' + PNK[p] + ' 장비일세.', PD[p] + '.'],
    ['살살 밀게. 피부는 소중하니까.', '계산은 나갈 때 하게.']
  ];
  TKI = 0;
  TKD = false;
  capTalk = true;
  loadTalkLine();
}
function talkTick() {
  if (TKC < TKT) {
    if (t % 2 === 0) {
      TKC++;
      if (TKC % 2 === 0) tone(1100, 1100, 0.02, 'square', 0.025);
    }
  }
  if (pressed.Enter) {
    if (TKC < TKT) TKC = TKT;
    else {
      TKI++;
      if (TKI >= TKL.length) TKD = true;
      else loadTalkLine();
    }
  }
}
function drawTalk() {
  var r = TKL[Math.min(TKI, TKL.length - 1)], n0 = r[0].length;
  if (!TKG) {
    TKG = ctx.createLinearGradient(0, 12, 0, 92);
    TKG.addColorStop(0, '#2a9ab8');
    TKG.addColorStop(1, '#145a70');
  }
  ctx.save();
  ctx.translate(0, player && player.y - camY < 110 ? 164 : 0);
  ctx.fillStyle = '#d8ecff';
  ctx.fillRect(22, 12, 436, 80);
  ctx.fillStyle = TKG;
  ctx.fillRect(24, 14, 432, 76);
  ctx.strokeStyle = '#8ae4f4';
  ctx.lineWidth = 1;
  ctx.strokeRect(27.5, 17.5, 425, 69);
  drawText('원조 세신 장인', 36, 36, 12, '#fff');
  drawText(r[0].substring(0, TKC), 44, 56, 12, '#fff');
  if (r[1] && TKC > n0) drawText(r[1].substring(0, TKC - n0), 44, 74, 12, '#fff');
  if (TKC >= TKT && Math.floor(t / 15) % 2 === 0) drawText('▼', 440, 84, 10, '#fff', 'center');
  ctx.restore();
  reg(0, 0, W, H, function () { pressed.Enter = true; });
}
function drawDoc(x, y, a) {
  ctx.globalAlpha = a;
  ctx.fillStyle = '#10131f';
  ctx.fillRect(x + 1, y - 1, 18, 30);
  ctx.fillStyle = '#6fd3ff';
  ctx.fillRect(x + 3, y + 14, 14, 13);
  ctx.fillStyle = '#c8f0ff';
  ctx.fillRect(x + 2, y + 17, 3, 8);
  ctx.fillRect(x + 15, y + 17, 3, 8);
  ctx.fillStyle = '#ffe0b8';
  ctx.fillRect(x + 5, y + 3, 10, 9);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x + 4, y, 12, 4);
  ctx.fillRect(x + 4, y + 9, 3, 9);
  ctx.fillRect(x + 13, y + 9, 3, 9);
  ctx.fillRect(x + 6, y + 12, 8, 7);
  ctx.fillStyle = '#10131f';
  ctx.fillRect(x + 7, y + 6, 2, 2);
  ctx.fillRect(x + 12, y + 6, 2, 2);
  ctx.globalAlpha = 1;
}
function updateNpc() {
  if (!npc) return;
  if (npc.ci > 0) npc.ci--;
  if (npc.free) {
    npc.t++;
    if (npc.t > 140) npc = null;
  }
}
var midIn = 0, midE = null;
var MN = ['먼지 뭉치', '물 뿌리는 대야', '고장 난 안마기', '뒤끝 있는 화로', '열받은 드라이어', '덜 마른 수건', '녹슨 면도기', '넘치는 얼음컵', '덜 불린 때'];
function midTick() {
  var e = midE, f, u, tx;
  midIn--;
  if (!e) { midIn = 0; return; }
  updateMid();
  tx = (player.x + 6 + e.x + 10) / 2 - W / 2;
  tx = Math.max(player.x + 6 - (W - 60), Math.min(player.x + 6 - 60, tx));
  tx = Math.max(0, Math.min(LW - W, tx));
  cam += (tx - cam) * 0.12;
  if (midIn > 110) e.vis = false;
  else {
    e.vis = true;
    if (midIn > 70) {
      u = (midIn - 70) / 40;
      e.y = e.fy - 150 * u * u;
    } else if (midIn === 70) {
      e.y = e.fy;
      shake = 14;
      tone(120, 40, 0.4, 'sawtooth', 0.14);
      burst(e.x + 10, e.y + 24, '#fff', 14, 6);
    }
  }
  if (midIn <= 70 && midIn > 20) {
    f = Math.min(e.mx, Math.floor((70 - midIn) * e.mx / 50));
    if (f > e.fill) {
      e.fill = f;
      tone(380 + f * 8, 380 + f * 8, 0.05, 'square', 0.05);
    }
  }
  if (midIn <= 0) { e.fill = e.mx; e.y = e.fy; }
}
function midDefeated(e) {
  midE = null;
  if (!MR) return;
  MR.done = true;
  MR.on = false;
  cpX = MR.tower ? MR.sx : MR.x + MR.w / 2;
  cpY = MR.y - 24;
  flashT = 6;
  shake = 14;
  tone(200, 900, 0.5, 'triangle', 0.12);
}
function updateMid() {
  var p = player, i, d, near, lockd, inside, e, o0, cx;
  if (!p || !MR) return;
  inside = MR.tower
    ? (p.x > 20 && p.x < 456 && p.y + 20 <= MR.y && p.y > MR.y - 124)
    : (p.x > MR.x + 30 && p.x + p.w < MR.x + MR.w - 30 && p.y + 20 <= MR.y + 2 && p.y > MR.y - MR.h);
  if (!MR.on && !MR.done && inside) {
    MR.on = true;
    e = mkE(3, MR.sx, MR.y - 24);
    e.hp = 30; e.mx = 30; e.fy = MR.y - 24; e.vk = ST ? ST.gm : 0;
    e.pl = MR.x + 20; e.pr = MR.x + MR.w - 20;
    e.act = true; e.sc = 0; e.vis = false; e.fill = 0;
    enemies.push(e);
    midE = e;
    midIn = 210;
    p.vx = 0;
    p.dashT = 0;
    ebul = [];
    bullets = [];
    tone(220, 220, 0.5, 'square', 0.1);
  }
  for (i = 0; i < mdoors.length; i++) {
    d = mdoors[i];
    lockd = d.kind === 'in' ? (MR.on && !MR.done) : !MR.done;
    cx = d.x + d.w / 2;
    near = d.shape === 'd'
      ? (Math.abs(p.x + 6 - cx) < 34 && p.y + 20 > d.y - 10 && p.y < d.y + d.h + 10)
      : (Math.abs(p.x + 6 - cx) < d.w / 2 + 30 && Math.abs(p.y + 10 - d.y) < 110 && (p.y + 10 > d.y + d.h || p.y + 20 > d.y + 2));
    o0 = d.o;
    if (!lockd && d.o > 0 && p.x + p.w > d.x - 6 && p.x < d.x + d.w + 6 && p.y + p.h > d.y - 30 && p.y < d.y + d.h + 30) near = true;
    if (!lockd && near) d.o = Math.min(1, d.o + (d.shape === 's' ? 0.15 : 0.05));
    else d.o = Math.max(0, d.o - 0.05);
    d.s[1] = d.o >= 1 ? -9999 : d.y;
    if (d.shape === 'd') d.s[3] = Math.ceil(d.h * (1 - d.o));
    if (o0 === 0 && d.o > 0) tone(200, 400, 0.25, 'sawtooth', 0.06);
    if (o0 > 0 && d.o === 0) tone(300, 100, 0.2, 'square', 0.07);
  }
}
function drawMid() {
  var i, d, h;
  for (i = 0; i < mdoors.length; i++) {
    d = mdoors[i];
    ctx.fillStyle = '#445';
    if (d.shape === 'd') {
      h = Math.floor(d.h * (1 - d.o));
      ctx.fillRect(d.x - 3, d.y - 4, d.w + 6, 5);
      if (h > 0) {
        drawDoorV(d.x, d.y, d.w, h);
        if (d.kind === 'out' && !MR.done) { ctx.fillStyle = 'rgba(255,90,40,0.35)'; ctx.fillRect(d.x, d.y, d.w, h); }
      }
    } else if (d.o < 1) {
      ctx.globalAlpha = 1 - d.o * 0.7;
      drawDoorH(d.x, d.y, d.w, d.h);
      if (d.kind === 'out' && !MR.done) { ctx.fillStyle = 'rgba(255,90,40,0.35)'; ctx.fillRect(d.x, d.y, d.w, d.h); }
      ctx.globalAlpha = 1;
    }
  }
}
function drawNpc() {
  var n = npc, x, y, blink;
  if (!n) return;
  x = Math.floor(n.x);
  y = Math.floor(n.y);
  if (n.free) {
    y -= Math.floor(Math.abs(Math.sin(n.t / 8)) * 10);
    spr('npc_free', x, y);
    if (n.t < 100) drawText('시원하다!', x + 9, y - 4, 9, '#ffe36b', 'center');
    return;
  }
  spr('npc_trap', x, y);
  ctx.fillStyle = '#000';
  ctx.fillRect(x - 1, y - 8, n.w + 2, 4);
  ctx.fillStyle = '#6f6';
  ctx.fillRect(x, y - 7, Math.max(0, Math.floor(n.w * n.hp / n.mx)), 2);
  if (player && Math.abs(player.x - n.x) < 280 && Math.floor(t / 14) % 2 === 0) drawText('문이 안 열려요!', x + 9, y - 12, 10, '#ff5', 'center');
}
