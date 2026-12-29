var flashT = 0;
function ease(u) {
  return u < 0.5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
}
function introCharge() {
  var p = player;
  if (!p || !ch || ch.type !== 'shot') return;
  if (pressed.KeyC) p.charge = 1;
  if (keys.KeyC && p.charge > 0) p.charge++;
  if (p.charge === T1) tone(500, 900, 0.12, 'triangle', 0.07);
  if (p.charge === T2) tone(700, 1400, 0.2, 'triangle', 0.09);
  if (released.KeyC && p.charge > 0) {
    if (p.charge >= T2) fire(2);
    else if (p.charge >= T1) fire(1);
    p.charge = 0;
  }
  if (!keys.KeyC) p.charge = 0;
}
function heartTick() {
  var p = player, a;
  hgt++;
  if (!p) { state = 'play'; return; }
  if (hgt < 30 && hgt % 2 === 0) {
    a = Math.random() * 6.28;
    parts.push({x: p.x + 6 + Math.cos(a) * 14, y: p.y + 10 + Math.sin(a) * 14, vx: -Math.cos(a) * 0.5, vy: -0.6, l: 16, c: hgt % 4 === 0 ? '#fff' : '#ff6a8a', s: 2});
  }
  if (hgt === 30) {
    p.maxhp += 2;
    shake = 6;
    tone(700, 1800, 0.35, 'triangle', 0.12);
    burst(p.x + 6, p.y + 10, '#ff6a8a', 16, 5);
  }
  if (hgt >= 46 && p.hp < p.hpT && hgt % 2 === 0) {
    p.hp++;
    tone(500 + p.hp * 25, 500 + p.hp * 25, 0.05, 'triangle', 0.06);
  }
  if (hgt >= 46 && p.hp >= p.hpT && hgt >= 70) { p.inv = 60; state = 'play'; }
  updParts();
}
function bossPre() {
  var b = boss, e;
  b.pre--;
  freezePlayer();
  introCharge();
  e = ease(Math.min(1, (70 - b.pre) / 70));
  cam = b.cs + (cax - b.cs) * e;
  camY = b.cys + (cay - b.cys) * e;
  if (b.pre <= 0) {
    cam = cax;
    camY = cay;
    b.intro = 190;
    b.fill = 0;
    b.vis = false;
    b.x = AR.x + AR.w - b.w - 30;
    b.y = FY - b.h;
    tone(220, 220, 0.5, 'square', 0.1);
  }
  updateBullets();
}
function bossEnter(b, u) {
  var st = b.id, p = (120 - u) / 50, fx = AR.x + AR.w - b.w - 30, fy = FY - b.h, cx = fx + b.w / 2, e, q;
  b.thr = 0; b.bolt = 0; b.ice = 0; b.beam = 0; b.clipB = undefined; b.reveal = undefined;
  b.x = fx;
  b.y = fy;
  b.vis = true;
  if (st === 0 || st === 6) {
    e = st === 0 ? p * p : p * p * p;
    b.y = fy - (1 - e) * (fy - (AR.y - b.h - 6));
    if (st === 0) b.thr = 1;
    else if (u === 108 || u === 98 || u === 88) { b.slT = 7; flashT = 3; tone(1200, 300, 0.12, 'sawtooth', 0.08); }
  } else if (st === 1 || st === 3) {
    b.y = fy + (1 - ease(p)) * b.h;
    b.clipB = FY;
    if (u % 2 === 0) burst(fx + Math.random() * b.w, FY, st === 1 ? '#ff9ae0' : '#ff7a3a', 3, 4);
    if (u % 8 === 0) shake = 4;
  } else if (st === 2) {
    b.vis = p >= 0.5;
    if (p < 0.5) b.bolt = Math.floor(t / 2) % 2 ? 1 : 0;
    if (u === 95) { flashT = 10; shake = 16; b.boltT = 7; tone(80, 30, 0.5, 'sawtooth', 0.16); burst(cx, FY, '#ffe36b', 22, 7); }
  } else if (st === 4) {
    q = ease(p);
    b.x = fx + (1 - q) * (AR.x + AR.w + 30 - fx);
    b.y = fy - Math.sin(Math.min(1, p) * Math.PI) * 40;
    if (u % 3 === 0) burst(b.x + b.w, b.y + b.h / 2, '#fff', 3, 3);
  } else if (st === 5) {
    b.vis = p >= 0.45;
    if (p < 0.45 && u % 2 === 0) burst(cx, fy + b.h / 2, '#9aff5a', 4, 3);
    if (u === 98) { flashT = 4; shake = 8; burst(cx, fy + b.h / 2, '#c8ff6a', 30, 7); tone(200, 60, 0.4, 'sawtooth', 0.1); }
  } else if (st === 7) {
    b.vis = p >= 0.6;
    b.ice = p < 0.6 ? Math.max(0.05, p / 0.6) : 0;
    if (u === 90) { shake = 10; burst(cx, fy + b.h / 2, '#cfefff', 30, 7); tone(1500, 400, 0.25, 'triangle', 0.1); }
  } else {
    b.vis = p > 0.05;
    b.beam = p < 0.75 ? 1 : 0;
    b.reveal = Math.min(1, p / 0.75);
    if (u === 83) { flashT = 8; shake = 8; tone(300, 900, 0.3, 'triangle', 0.1); }
  }
  if (b.boltT > 0) { b.bolt = 2; b.boltT--; }
}
function introTick() {
  var b = boss, f;
  if (!b) return;
  introCharge();
  b.intro--;
  if (b.slT > 0) b.slT--;
  if (b.intro > 120) {
    b.vis = false;
    b.x = AR.x + AR.w - b.w - 30;
    b.y = FY - b.h;
  } else if (b.intro > 70) {
    bossEnter(b, b.intro);
  } else {
    b.vis = true;
    b.thr = 0; b.bolt = 0; b.ice = 0; b.beam = 0; b.clipB = undefined; b.reveal = undefined;
    b.x = AR.x + AR.w - b.w - 30;
    b.y = FY - b.h;
    if (b.intro === 70) {
      shake = 14;
      tone(120, 40, 0.4, 'sawtooth', 0.14);
      burst(b.x + b.w / 2, FY, '#fff', 14, 6);
    }
  }
  if (b.intro <= 70 && b.intro > 20) {
    f = Math.min(b.maxhp, Math.floor((70 - b.intro) * b.maxhp / 50));
    if (f > b.fill) {
      b.fill = f;
      tone(380 + f * 12, 380 + f * 12, 0.05, 'square', 0.05);
    }
  }
  if (b.intro <= 0) { b.fill = b.maxhp; b.t = 0; b.inv = 0; }
}
function mkBoss() {
  var d = BOS[stageIdx] || BOS[0], h = stageIdx === 8 ? 52 : 20 + stageIdx * 2;
  return {x: AR.x + AR.w - d.w - 30, y: FY - d.h, w: d.w, h: d.h, hp: h, maxhp: h, vx: 0, vy: 0, t: 0, inv: 0, active: false, dead: false, sid: -1, id: stageIdx, mode: 0, on: true, fill: 0, pre: 0, vis: false};
}
function aim(b, p, sp, off) {
  var a = Math.atan2(p.y + 10 - b.y - b.h / 2, p.x + 6 - b.x - b.w / 2) + (off || 0);
  ebul.push({x: b.x + b.w / 2, y: b.y + b.h / 2, w: 6, h: 6, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, l: 240});
}
function bground(b) {
  b.vy += 0.3;
  b.y += b.vy;
  b.x += b.vx;
  if (b.y + b.h >= FY) { b.y = FY - b.h; b.vy = 0; b.on = true; }
  else b.on = false;
}
var GRB = {0: 1, 3: 1, 5: 1, 6: 1, 7: 1, 8: 1};
var BPAT = {
  0: [['web', {n: 3}], ['pounce', {}], ['fan', {n: 3, k: 1, s: 2.6}], ['web', {n: 4}]],
  1: [['petal', {n: 34, i: 3, dir: 1}], ['vines', {n: 6}], ['pollen', {n: 3}], ['petal', {n: 34, i: 3, dir: -1}]],
  2: [['thunder', {n: 4, fly: 1}], ['swoop', {}], ['floorzap', {}], ['fan', {n: 2, k: 2, s: 2.8, fly: 1}]],
  3: [['breath', {len: 54}], ['meteor', {n: 6}], ['dash', {s: 3.4, len: 46, trail: 1}], ['breath', {len: 40}]],
  4: [['missile', {n: 4}], ['sweep', {}], ['strafe', {s: 3.8}], ['missile', {n: 6}]],
  5: [['cloud', {n: 4}], ['stomp', {}], ['summon', {}], ['cloud', {n: 5}]],
  6: [['slashdash', {n: 3}], ['boom', {}], ['skyslash', {}], ['slashdash', {n: 4}]],
  7: [['snowball', {}], ['icecage', {}], ['lob', {n: 3}], ['snowball', {}]],
  8: [['satellite', {}], ['cascade', {}], ['warp', {}], ['ring', {n: 12, s: 2.2, t: 3}]]
};
function eb(x, y, w, h, vx, vy, l, c, o) {
  var q = {x: x, y: y, w: w, h: h, vx: vx, vy: vy, l: l, c: c}, k;
  if (o) for (k in o) q[k] = o[k];
  ebul.push(q);
  return q;
}
function bHover(b, p, k) {
  b.x += (Math.max(AR.x + 10, Math.min(AR.x + AR.w - b.w - 10, p.x - b.w / 2)) - b.x) * (k || 0.02);
  b.y += (AR.y + 46 + Math.sin(b.t / 18) * 8 - b.y) * 0.08;
}
function bSide(b, p) {
  return p.x + 6 < b.x + b.w / 2 ? -1 : 1;
}
function bWave(b) {
  shake = 8;
  tone(120, 50, 0.25, 'sawtooth', 0.1);
  ebul.push({x: b.x + b.w, y: FY - 8, w: 10, h: 8, vx: 2.8, vy: 0, l: 90, c: '#fa3'});
  ebul.push({x: b.x - 10, y: FY - 8, w: 10, h: 8, vx: -2.8, vy: 0, l: 90, c: '#fa3'});
}
var BMV = {
  fan: function (b, p, m, o, sp) {
    var iv = Math.floor(32 / sp), kk;
    if (o.fly) bHover(b, p, 0.015); else b.vx = 0;
    if (m > 0 && m % iv === 0 && m <= iv * o.n) {
      for (kk = -o.k; kk <= o.k; kk++) aim(b, p, o.s * (sp > 1 ? 1.15 : 1), kk * 0.24);
      tone(500, 300, 0.08, 'square', 0.06);
    }
    return m > iv * o.n + 16;
  },
  ring: function (b, p, m, o, sp) {
    var kk, a, base, v = o.s * (sp > 1 ? 1.15 : 1);
    if (o.fly) bHover(b, p, 0.015); else b.vx = 0;
    if (m > 0 && m % 36 === 0 && m <= 36 * o.t) {
      base = (m / 36) * 0.3;
      for (kk = 0; kk < o.n; kk++) {
        a = base + kk * 6.283 / o.n;
        ebul.push({x: b.x + b.w / 2 - 3, y: b.y + b.h / 2 - 3, w: 6, h: 6, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 200, c: '#f8f'});
      }
      tone(700, 200, 0.15, 'triangle', 0.08);
    }
    return m > 36 * o.t + 20;
  },
  rain: function (b, p, m, o, sp) {
    var kk;
    if (o.fly) bHover(b, p, 0.015); else b.vx = 0;
    if (m === 0) {
      b.rx = [p.x + 6];
      for (kk = 1; kk < o.n; kk++) b.rx.push(AR.x + 30 + ((kk + Math.random() * 0.8) / o.n) * (AR.w - 60));
    }
    if (m < 34 && m % 3 === 0) for (kk = 0; kk < b.rx.length; kk++) parts.push({x: b.rx[kk], y: AR.y + 6 + Math.random() * 14, vx: 0, vy: 0, l: 5, c: '#f88', s: 2});
    if (m === 34) {
      for (kk = 0; kk < b.rx.length; kk++) ebul.push({x: b.rx[kk] - 3, y: AR.y + 4, w: 6, h: 10, vx: 0, vy: o.s * (sp > 1 ? 1.15 : 1), l: 160, c: '#8cf'});
      tone(900, 200, 0.2, 'sawtooth', 0.07);
    }
    return m > 60;
  },
  thunder: function (b, p, m, o, sp) {
    var kk, xs;
    bHover(b, p, 0.015);
    if (m === 0) {
      b.rx = [p.x + 6];
      for (kk = 1; kk < o.n; kk++) b.rx.push(Math.max(AR.x + 20, Math.min(AR.x + AR.w - 20, p.x + 6 + (kk % 2 ? 1 : -1) * 60 * Math.ceil(kk / 2))));
    }
    if (m < 30 && m % 2 === 0) for (kk = 0; kk < b.rx.length; kk++) parts.push({x: b.rx[kk], y: AR.y + Math.random() * AR.h, vx: 0, vy: 0, l: 4, c: '#ffe36b', s: 2});
    if (m === 30) {
      shake = 10; flashT = 3;
      tone(1500, 100, 0.3, 'sawtooth', 0.12);
      for (kk = 0; kk < b.rx.length; kk++) ebul.push({x: b.rx[kk] - 7, y: AR.y, w: 14, h: AR.h, vx: 0, vy: 0, l: 12, c: '#ffe36b'});
    }
    return m > 54;
  },
  dash: function (b, p, m, o, sp) {
    if (m === 0) b.dd = bSide(b, p);
    b.vx = m < o.len ? b.dd * o.s * sp : 0;
    if (o.trail && m % 7 === 0 && b.on) ebul.push({x: b.x + b.w / 2 - 4, y: FY - 8, w: 8, h: 8, vx: 0, vy: 0, l: 70, c: '#fa3'});
    return m >= o.len + 10 || (m > 6 && (b.x <= AR.x + 6 || b.x >= AR.x + AR.w - b.w - 6));
  },
  hop: function (b, p, m, o, sp) {
    if (m === 0) { b.vy = -7.5; b.vx = bSide(b, p) * o.vx * sp; }
    if (m > 8 && b.on) { b.vx = 0; bWave(b); return true; }
    return m > 140;
  },
  lob: function (b, p, m, o, sp) {
    var iv = Math.floor(22 / sp), dx;
    if (b.on !== undefined && !b.fly) b.vx = 0;
    if (m > 0 && m % iv === 0 && m <= iv * o.n) {
      dx = (p.x + 6 - (b.x + b.w / 2)) / 50;
      ebul.push({x: b.x + b.w / 2 - 4, y: b.y + 6, w: 8, h: 8, vx: Math.max(-3.4, Math.min(3.4, dx)), vy: -3.5, g: 0.14, l: 140, c: '#fa6'});
      tone(400, 250, 0.1, 'square', 0.07);
    }
    return m > iv * o.n + 30;
  },
  beam: function (b, p, m, o, sp) {
    var kk, x0;
    b.vx = 0;
    if (m === 0) { b.bdir = bSide(b, p); b.byy = Math.max(AR.y + 10, Math.min(FY - 10, p.y + 8)); }
    if (m < 38 && m % 3 === 0) for (kk = 0; kk < 12; kk++) parts.push({x: b.bdir > 0 ? b.x + b.w + kk * 38 : b.x - kk * 38, y: b.byy, vx: 0, vy: 0, l: 4, c: '#f66', s: 2});
    if (m === 38) {
      shake = 8; tone(200, 800, 0.5, 'sawtooth', 0.12);
      for (kk = 0; kk < 20; kk++) {
        x0 = b.bdir > 0 ? b.x + b.w + kk * 24 : b.x - (kk + 1) * 24;
        ebul.push({x: x0, y: b.byy - 3, w: 24, h: 7, vx: 0, vy: 0, l: 14, c: '#fff'});
      }
    }
    return m > 56;
  },
  dive: function (b, p, m, o, sp) {
    if (m < 40) { b.x += (p.x + 6 - b.w / 2 - b.x) * 0.06; b.y += (AR.y + 10 - b.y) * 0.1; }
    else if (m === 40) { b.tx = p.x + 6 - b.w / 2; b.vy = 0; }
    else if (m < 52) b.x += m % 2 ? 1.5 : -1.5;
    else {
      b.x += (b.tx - b.x) * 0.12;
      b.vy += 0.5 * sp;
      b.y += b.vy;
      if (b.y + b.h >= FY - 2) { b.y = FY - b.h - 2; b.vy = 0; bWave(b); return true; }
    }
    return m > 150;
  },
  strafe: function (b, p, m, o, sp) {
    if (m === 0) b.sd = b.x + b.w / 2 < AR.x + AR.w / 2 ? 1 : -1;
    if (m < 26) { b.y += (AR.y + 28 - b.y) * 0.12; return false; }
    b.x += b.sd * o.s * sp;
    if (m % 11 === 0) ebul.push({x: b.x + b.w / 2 - 3, y: b.y + b.h, w: 6, h: 8, vx: 0, vy: 2.6, l: 120, c: '#8cf'});
    return m > 240 || (b.sd > 0 ? b.x >= AR.x + AR.w - b.w - 8 : b.x <= AR.x + 8);
  },
  boom: function (b, p, m, o, sp) {
    b.vx = 0;
    if (m === 8 || m === 40) {
      var dd = bSide(b, p);
      ebul.push({x: b.x + b.w / 2, y: b.y + 16, w: 10, h: 10, vx: dd * 3.6, vy: 0, rt: dd, l: 150, c: '#7aff9a'});
      tone(500, 800, 0.15, 'triangle', 0.08);
    }
    return m > 80;
  },
  web: function (b, p, m, o, sp) {
    var iv = Math.floor(30 / sp), dx;
    b.vx = 0;
    if (m > 0 && m % iv === 0 && m <= iv * o.n) {
      dx = (p.x + 6 - (b.x + b.w / 2)) / 46 + (m / iv - (o.n + 1) / 2) * 0.9;
      eb(b.x + b.w / 2 - 4, b.y + 4, 8, 8, Math.max(-3.6, Math.min(3.6, dx)), -3.8, 160, '#dff', {g: 0.14, land: {w: 34, h: 6, l: 260, c: '#cde'}});
      tone(420, 260, 0.1, 'square', 0.07);
    }
    return m > iv * o.n + 28;
  },
  pounce: function (b, p, m, o, sp) {
    var kk;
    if (m === 0) { b.vy = -9; b.vx = Math.max(-4.2, Math.min(4.2, (p.x + 6 - b.x - b.w / 2) / 40)) * sp; }
    if (m > 10 && b.on) {
      b.vx = 0;
      bWave(b);
      for (kk = 0; kk < 3; kk++) eb(b.x + b.w / 2 - 3 + (kk - 1) * 6, FY - 14, 6, 6, (kk - 1) * 1.2, -3.4, 60, '#cde', {g: 0.14});
      return true;
    }
    return m > 160;
  },
  petal: function (b, p, m, o, sp) {
    var a, v = 2.1 * (sp > 1 ? 1.15 : 1);
    bHover(b, p, 0.012);
    if (m > 0 && m % o.i === 0 && m <= o.i * o.n) {
      a = m * 0.42 * o.dir;
      eb(b.x + b.w / 2 - 3, b.y + b.h / 2 - 3, 6, 6, Math.cos(a) * v, Math.sin(a) * v, 200, '#ff8ac8');
      if (m % 12 === 0) tone(800, 500, 0.06, 'triangle', 0.05);
    }
    return m > o.i * o.n + 20;
  },
  vines: function (b, p, m, o, sp) {
    var kk, x0;
    bHover(b, p, 0.012);
    if (m === 0) { b.vx0 = p.x + 6; b.vd = p.x + 6 < AR.x + AR.w / 2 ? 1 : -1; }
    for (kk = 0; kk < o.n; kk++) {
      x0 = Math.max(AR.x + 12, Math.min(AR.x + AR.w - 12, b.vx0 + b.vd * kk * 40));
      if (m >= kk * 10 && m < kk * 10 + 24 && m % 4 === 0) parts.push({x: x0, y: FY - 3, vx: 0, vy: -0.4, l: 6, c: '#8f8', s: 3});
      if (m === kk * 10 + 24) { eb(x0 - 6, FY - 44, 12, 44, 0, 0, 16, '#4ad86a', {dm: 2}); tone(300, 600, 0.1, 'triangle', 0.06); }
    }
    return m > o.n * 10 + 44;
  },
  pollen: function (b, p, m, o, sp) {
    bHover(b, p, 0.015);
    if (m > 0 && m % 26 === 0 && m <= 26 * o.n) {
      eb(b.x + b.w / 2 - 5, b.y + b.h - 6, 10, 10, (m % 52 === 0 ? 1 : -1) * 0.6, 1.4, 260, '#ffe36b', {hm: 260, sp: 1.5 * (sp > 1 ? 1.15 : 1), dm: 1});
      tone(500, 700, 0.1, 'triangle', 0.05);
    }
    return m > 26 * o.n + 40;
  },
  swoop: function (b, p, m, o, sp) {
    var lowY = FY - b.h - 6, topY = AR.y + 8, u;
    if (m === 0) { b.sdir = b.x + b.w / 2 < AR.x + AR.w / 2 ? 1 : -1; }
    if (m < 26) {
      b.x += ((b.sdir > 0 ? AR.x + 8 : AR.x + AR.w - b.w - 8) - b.x) * 0.15;
      b.y += (topY - b.y) * 0.15;
      if (m === 25) b.sx0 = b.x;
    } else if (m < 26 + 54) {
      u = (m - 26) / 54;
      b.x = b.sx0 + b.sdir * u * (AR.w - b.w - 16);
      b.y = lowY - (lowY - topY) * Math.abs(Math.cos(u * Math.PI));
      if (m % 8 === 0) eb(b.x + b.w / 2 - 2, b.y + b.h, 4, 8, 0, 2.8, 90, '#ffe36b');
    } else {
      bHover(b, p, 0.04);
    }
    return m > 26 + 54 + 14;
  },
  floorzap: function (b, p, m, o, sp) {
    var kk;
    bHover(b, p, 0.015);
    if (m < 36 && m % 4 === 0) for (kk = 0; kk < 10; kk++) parts.push({x: AR.x + 20 + kk * 44, y: FY - 4, vx: 0, vy: 0, l: 4, c: '#ffe36b', s: 3});
    if (m === 36) {
      shake = 6;
      flashT = 2;
      tone(900, 200, 0.3, 'sawtooth', 0.1);
      eb(AR.x + 4, FY - 14, AR.w - 8, 14, 0, 0, 14, '#ffe36b', {dm: 2});
    }
    return m > 56;
  },
  breath: function (b, p, m, o, sp) {
    b.vx = 0;
    if (m === 0) b.bdir = bSide(b, p);
    if (m > 6 && m < 6 + o.len && m % 3 === 0) {
      eb(b.bdir > 0 ? b.x + b.w : b.x - 8, b.y + 10, 8, 8, b.bdir * 3.2 * (sp > 1 ? 1.1 : 1), (Math.random() - 0.5) * 1.4, 36, Math.floor(m / 3) % 2 ? '#ffd24a' : '#ff5a1a');
      if (m % 9 === 0) tone(150, 90, 0.1, 'sawtooth', 0.06);
    }
    return m > 6 + o.len + 18;
  },
  meteor: function (b, p, m, o, sp) {
    var iv = Math.floor(12 / sp);
    b.vx = 0;
    if (m > 0 && m % iv === 0 && m <= iv * o.n) {
      eb(m === iv ? p.x + 2 : AR.x + 20 + Math.random() * (AR.w - 40), AR.y + 4, 9, 9, (Math.random() - 0.5) * 1.6, 2.6, 160, '#ff7a2a', {g: 0.06, land: {w: 22, h: 8, l: 110, c: '#ff5a1a'}});
      if (m % (iv * 2) === 0) tone(300, 100, 0.2, 'sawtooth', 0.07);
    }
    return m > iv * o.n + 40;
  },
  missile: function (b, p, m, o, sp) {
    bHover(b, p, 0.012);
    if (m > 0 && m % 14 === 0 && m <= 14 * o.n) {
      eb(b.x + b.w / 2 - 4, b.y + 4, 8, 5, (m % 28 === 0 ? 1 : -1) * 1.2, -2.6, 220, '#fff', {hm: 190, sp: 2.4 * (sp > 1 ? 1.15 : 1), dm: 2});
      tone(600, 900, 0.1, 'triangle', 0.07);
    }
    return m > 14 * o.n + 40;
  },
  sweep: function (b, p, m, o, sp) {
    var ty = FY - b.h - 4, sx, kk;
    if (m === 0) b.sdir = b.x + b.w / 2 < AR.x + AR.w / 2 ? 1 : -1;
    sx = b.sdir > 0 ? AR.x + 6 : AR.x + AR.w - b.w - 6;
    if (m < 34) {
      b.x += (sx - b.x) * 0.14;
      b.y += (ty - b.y) * 0.14;
      if (m % 4 === 0) for (kk = 0; kk < 6; kk++) parts.push({x: AR.x + 30 + kk * 70, y: ty + b.h / 2, vx: 0, vy: 0, l: 4, c: '#9cf', s: 2});
    } else if (m < 34 + 70) {
      b.x += b.sdir * 6 * sp;
      b.y = ty;
      if (m % 6 === 0) eb(b.x + b.w / 2 - 3, b.y + b.h - 6, 6, 6, 0, 0, 24, '#9cf', {dm: 1});
      if (b.sdir > 0 ? b.x >= AR.x + AR.w - b.w - 7 : b.x <= AR.x + 7) return true;
    } else return true;
    return false;
  },
  cloud: function (b, p, m, o, sp) {
    b.vx = 0;
    if (m > 0 && m % 22 === 0 && m <= 22 * o.n) {
      eb(b.x + b.w / 2 - 8, b.y + 4, 16, 16, bSide(b, p) * (0.5 + Math.random() * 0.5), 0, 320, 'rgba(160,255,90,0.85)', {dm: 1, wob: m});
      tone(200, 140, 0.2, 'triangle', 0.06);
    }
    return m > 22 * o.n + 24;
  },
  stomp: function (b, p, m, o, sp) {
    var kk, a;
    if (m === 0) { b.vy = -10.5; b.vx = Math.max(-3, Math.min(3, (p.x + 6 - b.x - b.w / 2) / 50)); }
    if (m > 10 && b.on) {
      b.vx = 0;
      bWave(b);
      shake = 12;
      for (kk = 0; kk < 6; kk++) {
        a = -0.4 - kk * 0.46;
        eb(b.x + b.w / 2 - 3, FY - 20, 6, 6, Math.cos(a) * 2.2, Math.sin(a) * 2.2, 90, '#c8ff6a', {g: 0.05});
      }
      return true;
    }
    return m > 170;
  },
  slashdash: function (b, p, m, o, sp) {
    var ph = Math.floor(m / 26), mm = m % 26;
    if (ph >= o.n) { b.vx = 0; return true; }
    if (mm === 0) b.dd = bSide(b, p);
    b.vx = mm < 14 ? b.dd * 5.4 * sp : 0;
    if (mm === 14) {
      eb(b.dd > 0 ? b.x + b.w : b.x - 16, b.y + 8, 16, 7, b.dd * 3.6, 0, 70, '#7aff9a', {dm: 2});
      tone(900, 300, 0.1, 'sawtooth', 0.07);
    }
    return false;
  },
  skyslash: function (b, p, m, o, sp) {
    var kk, a;
    if (m === 0) { b.vy = -8.5; b.vx = bSide(b, p) * 2.2; }
    if (m === 20) {
      b.vx = 0;
      for (kk = -1; kk <= 1; kk++) {
        a = Math.atan2(p.y + 10 - b.y - b.h / 2, p.x + 6 - b.x - b.w / 2) + kk * 0.35;
        eb(b.x + b.w / 2 - 6, b.y + b.h / 2 - 3, 12, 6, Math.cos(a) * 3.2, Math.sin(a) * 3.2, 120, '#7aff9a', {dm: 2});
      }
      tone(1000, 400, 0.15, 'sawtooth', 0.08);
    }
    if (m > 10 && b.on) { b.vx = 0; return true; }
    return m > 150;
  },
  snowball: function (b, p, m, o, sp) {
    b.vx = 0;
    if (m === 0) b.bdir = bSide(b, p);
    if (m === 8) {
      eb(b.bdir > 0 ? b.x + b.w : b.x - 20, FY - 20, 20, 20, b.bdir * 2.3 * sp, 0, 230, '#eaf8ff', {dm: 2});
      tone(180, 120, 0.2, 'triangle', 0.08);
    }
    return m > 90;
  },
  icecage: function (b, p, m, o, sp) {
    var kk;
    b.vx = 0;
    if (m === 0) {
      b.rx = [p.x + 6, p.x + 6 - 64, p.x + 6 + 64];
      for (kk = 0; kk < 3; kk++) b.rx[kk] = Math.max(AR.x + 12, Math.min(AR.x + AR.w - 12, b.rx[kk]));
    }
    if (m < 30 && m % 4 === 0) for (kk = 0; kk < 3; kk++) parts.push({x: b.rx[kk], y: FY - 3, vx: 0, vy: -0.4, l: 6, c: '#aef', s: 3});
    if (m === 30) {
      for (kk = 0; kk < 3; kk++) eb(b.rx[kk] - 7, FY - 40, 14, 40, 0, 0, 70, '#aef', {dm: 2});
      tone(1200, 300, 0.25, 'triangle', 0.1);
    }
    return m > 60;
  },
  satellite: function (b, p, m, o, sp) {
    var kk, a, cx = b.x + b.w / 2, cy = b.y + b.h / 2, r = 34 + Math.min(m, 30), ox, oy;
    b.vx = 0;
    for (kk = 0; kk < 4; kk++) {
      if (m >= 40 + 14 * kk) {
        if (m === 40 + 14 * kk) {
          a = (40 + 14 * kk) * 0.09 + kk * 1.5708;
          ox = cx + Math.cos(a) * r;
          oy = cy + Math.sin(a) * r;
          a = Math.atan2(p.y + 10 - oy, p.x + 6 - ox);
          eb(ox - 4, oy - 4, 8, 8, Math.cos(a) * 3.4, Math.sin(a) * 3.4, 200, '#9a8cff', {dm: 2});
          tone(900, 400, 0.1, 'square', 0.07);
        }
        continue;
      }
      a = m * 0.09 + kk * 1.5708;
      eb(cx + Math.cos(a) * r - 4, cy + Math.sin(a) * r - 4, 8, 8, 0, 0, 2, '#9a8cff', {dm: 2});
    }
    return m > 110;
  },
  cascade: function (b, p, m, o, sp) {
    var kk, x0;
    b.vx = 0;
    if (m === 0) {
      b.rx = [];
      b.cdir = p.x + 6 < AR.x + AR.w / 2 ? 1 : -1;
      for (kk = 0; kk < 8; kk++) b.rx.push(AR.x + 24 + (b.cdir > 0 ? kk : 7 - kk) * ((AR.w - 48) / 7));
    }
    for (kk = 0; kk < 8; kk++) {
      x0 = b.rx[kk];
      if (m >= kk * 9 && m < kk * 9 + 22 && m % 3 === 0) parts.push({x: x0, y: AR.y + Math.random() * AR.h, vx: 0, vy: 0, l: 4, c: '#ff4ad8', s: 2});
      if (m === kk * 9 + 22) { eb(x0 - 5, AR.y, 10, AR.h, 0, 0, 10, '#ff4ad8', {dm: 2}); tone(1000, 300, 0.12, 'sawtooth', 0.07); }
    }
    return m > 8 * 9 + 34;
  },
  warp: function (b, p, m, o, sp) {
    var dd, kk;
    if (m === 0) {
      b.vis = false;
      b.warpH = true;
      burst(b.x + b.w / 2, b.y + b.h / 2, '#9a8cff', 14, 5);
      tone(1200, 200, 0.2, 'triangle', 0.1);
    }
    b.vx = 0;
    if (m < 24) { b.inv = Math.max(b.inv, 3); return false; }
    if (m === 24) {
      dd = p.x + 6 < AR.x + AR.w / 2 ? 1 : -1;
      b.x = Math.max(AR.x + 10, Math.min(AR.x + AR.w - b.w - 10, p.x + 6 + dd * 70 - b.w / 2));
      b.y = FY - b.h;
      b.vis = true;
      b.warpH = false;
      burst(b.x + b.w / 2, b.y + b.h / 2, '#9a8cff', 14, 5);
      tone(300, 1400, 0.2, 'triangle', 0.1);
    }
    if (m === 36 || m === 50) {
      for (kk = -2; kk <= 2; kk++) aim(b, p, 3, kk * 0.22);
      tone(500, 300, 0.1, 'square', 0.07);
    }
    return m > 66;
  },
  summon: function (b, p, m, o, sp) {
    var k, n = 0;
    b.vx = 0;
    if (m === 10) {
      for (k = 0; k < enemies.length; k++) if (enemies[k].type === 1) n++;
      if (n < 3) { enemies.push(mkE(1, b.x, b.y - 20)); burst(b.x + b.w / 2, b.y, '#c8ff6a', 8); tone(300, 700, 0.2, 'triangle', 0.08); }
    }
    return m > 34;
  }
};
function bossAI(b, p) {
  if (!b || !p || !AR) return;
  var spec = BPAT[b.id] || BPAT[0], fly = !GRB[b.id], mv, pick, sp, tl = 18, done;
  if (b.warpH && !b.mv) { b.vis = true; b.warpH = false; }
  if (b.stun > 0) {
    b.stun--; b.vx = 0; b.cd = Math.max(b.cd || 0, 20); b.tfl = false;
    if (!fly) bground(b);
    b.x = Math.max(AR.x + 4, Math.min(AR.x + AR.w - b.w - 4, b.x));
    b.y = Math.max(AR.y + 2, Math.min(FY - b.h, b.y));
    return;
  }
  if (!b.rg && b.hp <= b.maxhp / 2) {
    b.rg = true; b.mv = null; b.cd = 30; b.vx = 0;
    shake = 24; flashT = 8;
    tone(90, 500, 0.6, 'sawtooth', 0.14);
    burst(b.x + b.w / 2, b.y + b.h / 2, '#f44', 24, 7);
  }
  sp = b.rg ? 1.3 : 1;
  b.tfl = false;
  if (!b.mv) {
    if (b.cd > 0) b.cd--;
    else {
      do { pick = Math.floor(Math.random() * spec.length); } while (pick === b.last && spec.length > 1);
      b.last = pick; b.mv = spec[pick]; b.mm = 0;
    }
    if (fly) bHover(b, p, 0.02); else b.vx = 0;
  } else {
    b.mm++;
    if (b.mm <= tl) {
      b.tfl = true;
      if (fly) bHover(b, p, 0.02); else b.vx = 0;
    } else {
      done = BMV[b.mv[0]](b, p, b.mm - tl - 1, b.mv[1], sp);
      if (done) { b.mv = null; b.cd = b.rg ? 22 : 42; b.vx = 0; }
    }
  }
  if (!fly) bground(b);
  b.x = Math.max(AR.x + 4, Math.min(AR.x + AR.w - b.w - 4, b.x));
  b.y = Math.max(AR.y + 2, Math.min(FY - b.h, b.y));
}
function updateDoors() {
  var p = player, i, d, near, o0;
  if (!p) return;
  for (i = 0; i < doors.length; i++) {
    d = doors[i];
    near = Math.abs(p.x + 6 - d.x - 6) < 34 && p.y + 20 > d.y - 10 && p.y < d.y + 66;
    o0 = d.o;
    if (p.x > d.x + 16 && !d.lock) { d.lock = true; tone(200, 60, 0.3, 'square', 0.1); }
    if (near && !d.lock && !(boss && boss.active)) d.o = Math.min(1, d.o + 0.05);
    else d.o = Math.max(0, d.o - 0.05);
    d.s[1] = d.o >= 1 ? -9999 : d.y;
    d.s[3] = Math.ceil(56 * (1 - d.o));
    if (o0 === 0 && d.o > 0) tone(200, 400, 0.25, 'sawtooth', 0.06);
    if (o0 > 0 && d.o === 0) tone(300, 100, 0.2, 'square', 0.07);
  }
}
function checkItems() {
  var p = player;
  if (!p) return;
  if (capT > 0) capT--;
  if (pressed.KeyA) cycleWpn();
  updateItems();
  updateDoors();
  updateMid();
  updateNpc();
  if (p.healQ > 0 && t % 2 === 0) {
    p.hp = Math.min(p.maxhp, p.hp + 1);
    p.healQ--;
    tone(500 + p.hp * 15, 500 + p.hp * 15, 0.05, 'triangle', 0.05);
  }
  for (var ci = 0; ci < cks.length; ci++) {
    var ck = cks[ci];
    if (!ck.on && Math.abs(p.x + 6 - ck.x) < 70 && Math.abs(p.y + 20 - ck.y) < 70) {
      ck.on = true;
      cpX = ck.x;
      cpY = ck.y - 24;
      cpT = 90;
      p.healQ = p.maxhp - p.hp;
      tone(600, 1200, 0.2, 'triangle', 0.08);
    }
  }
  if (CORR && p.x > CORR.x + 60 && p.x < CORR.x + 230 && Math.abs(p.y + 20 - CORR.fy) < 12 && cpX < CORR.x + 60) {
    cpX = CORR.x + 80;
    cpY = CORR.fy - 24;
  }
  if (tank && !tank.used && rect(p, tank)) {
    tank.used = true;
    p.healQ = p.maxhp - p.hp;
    tone(400, 1200, 0.4, 'triangle', 0.1);
  }
  if (hrt && !hrt.got && rect(p, hrt)) {
    hrt.got = true;
    ht[stageIdx] = true;
    hgt = 0;
    state = 'heart';
    p.hpT = Math.min(p.maxhp + 2, p.hp + 2);
    p.inv = 400;
    p.hurt = 0; p.kb = 0; p.vy = 0;
    p.vx = 0;
    p.dashT = 0;
    p.charge = 0;
    burst(hrt.x + 7, hrt.y + 7, '#f66', 20, 6);
    tone(500, 1500, 0.4, 'triangle', 0.12);
  }
  if (cap && !cap.got && ch && ch.type === 'shot' && ST && p.ground && Math.abs(p.x + 6 - cap.x - cap.w / 2) < 8 && Math.abs(p.y + 20 - cap.y - cap.h) < 6) {
    state = 'capsule';
    ctm = 0;
    p.vx = 0;
    p.vy = 0;
    p.dashT = 0;
    p.charge = 0;
    p.x = cap.x + cap.w / 2 - 6;
    p.y = cap.y + cap.h - 20;
    p.face = 1;
  }
}
