function rect(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
function hit(x, y, w, h) {
  for (var i = 0; i < SOL.length; i++) {
    var s = SOL[i];
    if (x < s[0] + s[2] && x + w > s[0] && y < s[1] + s[3] && y + h > s[1]) return true;
  }
  return false;
}
function wallHit(x, y, w, h) {
  for (var i = 0; i < SOL.length; i++) {
    var s = SOL[i];
    if (s[4]) continue;
    if (x < s[0] + s[2] && x + w > s[0] && y < s[1] + s[3] && y + h > s[1]) return true;
  }
  return false;
}
function burst(x, y, c, n, sp) {
  var v = sp || 4;
  for (var i = 0; i < n; i++) {
    parts.push({x: x, y: y, vx: (Math.random() - 0.5) * v, vy: (Math.random() - 0.5) * v, l: 20, c: c, s: 2});
  }
}
function dust(p, n) {
  if (!p) return;
  for (var i = 0; i < n; i++) {
    parts.push({x: p.x + 6, y: p.y + p.h - 1, vx: (Math.random() - 0.5) * 2 - p.face * 0.6, vy: -Math.random() * 0.8, l: 14, c: '#9ab', s: 2});
  }
}
function hurtEnemy(e, d) {
  if (!e || e.inv > 0) return;
  if (e.type === 4 && e.cov) { e.inv = 4; burst(e.x + 7, e.y + 4, '#aaf', 3); tone(1300, 1300, 0.03, 'square', 0.04); return; }
  e.hp -= d;
  e.inv = 8;
  tone(800, 400, 0.05, 'square', 0.05);
  burst(e.x + e.w / 2, e.y + e.h / 2, '#fff', 4);
}
function hurtBoss(d, src) {
  if (!boss || boss.dead || boss.inv > 0) return;
  boss.hp -= d;
  boss.inv = 6;
  shake = 4;
  tone(500, 200, 0.08, 'square', 0.07);
  burst(src.x, src.y, '#fff', 5);
}
function novaHit(p) {
  var nb = {x: p.x - 8, y: p.y - 6, w: p.w + 16, h: p.h + 12}, i;
  for (i = 0; i < enemies.length; i++) if (enemies[i] && rect(nb, enemies[i])) hurtEnemy(enemies[i], 4);
  if (boss && boss.active && !boss.dead && boss.inv <= 0 && rect(nb, boss)) hurtBoss(2, {x: p.x + 6, y: p.y + 10});
  for (i = ebul.length - 1; i >= 0; i--) if (rect(nb, ebul[i])) { burst(ebul[i].x, ebul[i].y, '#6fe8ff', 4); ebul.splice(i, 1); }
  if (t % 2 === 0) parts.push({x: p.x + (p.face > 0 ? -6 : 18), y: p.y + Math.random() * 20, vx: -p.face * 2, vy: 0, l: 10, c: '#6fe8ff', s: 3});
}
function freezePlayer() {
  var p = player;
  if (!p) return;
  if (boss && boss.dead) p.charge = 0;
  p.vx = 0; p.dashT = 0; p.dj = false; p.atk = 0; p.kick = 0; p.hurt = 0; p.wall = 0; p.comboT = 0; p.shootT = 0;
  p.vy = Math.min(6, p.vy + GR);
  moveY(p, p.vy);
  if (p.inv > 0) p.inv = 0;
}
function hurtPlayer(d, sx) {
  var p = player;
  if (!p || p.inv > 0 || (boss && boss.dead)) return;
  p.hp -= Math.max(1, d - BR + (Duel.on ? 0 : DIF - 1)) * (ch.defM || 1);
  hurtFl = 8;
  if (p.hp <= 0 && hasP(7) && !p.rv) { p.rv = true; p.hp = 1; flashT = 8; tone(500, 1500, 0.5, 'triangle', 0.14); burst(p.x + 6, p.y + 10, '#8ff', 24, 7); }
  p.inv = Duel.on ? 50 : 90;
  p.hurt = 14;
  p.kb = (p.x < sx ? -1 : 1) * 1.4;
  p.vy = -2.5;
  p.dashT = 0;
  p.dj = false;
  if (ch && ch.type !== 'shot') p.charge = 0;
  p.atk = 0;
  p.spin = 0;
  shake = 8;
  hs = Duel.on ? 0 : 5;
  tone(200, 50, 0.25, 'sawtooth', 0.12);
  burst(p.x + 6, p.y + 10, '#ff5', 8);
}
function fire(kind) {
  var p = player;
  if (!p) return;
  var s = BEAM[kind] || BEAM[0];
  var fd = p.wall ? -p.wall : p.face;
  bullets.push({x: fd > 0 ? p.x + p.w + 4 : p.x - 4 - s[0], y: p.y + 9 - s[1] / 2, w: s[0], h: s[1], vx: fd * (kind === 2 ? 6.5 : 5), dmg: s[2] + AD, life: 90, big: kind === 2, wave: false});
  p.shootT = 14;
  tone(kind === 2 ? 200 : 600, kind === 2 ? 60 : 300, kind === 2 ? 0.35 : 0.08, kind === 2 ? 'sawtooth' : 'square', 0.09);
}
function swing(p, cb) {
  p.combo = cb;
  p.atk = ATKD[cb];
  p.comboT = ATKW[cb];
  p.cool = ATKC[cb];
  p.sid = ++sid;
  tone(500, 150, 0.1, 'sawtooth', 0.07);
}
function moveX(p, dx) {
  p.x += dx;
  for (var i = 0; i < SOL.length; i++) {
    var s = SOL[i];
    if (p.x < s[0] + s[2] && p.x + p.w > s[0] && p.y < s[1] + s[3] && p.y + p.h > s[1]) {
      p.x = dx > 0 ? s[0] - p.w : s[0] + s[2];
    }
  }
}
function moveY(p, dy) {
  p.y += dy;
  p.ground = false;
  for (var i = 0; i < SOL.length; i++) {
    var s = SOL[i];
    if (p.x < s[0] + s[2] && p.x + p.w > s[0] && p.y < s[1] + s[3] && p.y + p.h > s[1]) {
      if (dy > 0) { p.y = s[1] - p.h; p.ground = true; } else p.y = s[1] + s[3];
      p.vy = 0;
    }
  }
}
function updateEnemies() {
  var p = player;
  if (!p) return;
  for (var i = enemies.length - 1; i >= 0; i--) {
    var e = enemies[i];
    if (e.inv > 0) e.inv--;
    if (e.type === 3) {
      midAI(e, p);
    } else if (e.type === 2) {
      e.sc++;
      var td = Math.hypot(p.x - e.x, p.y - e.y);
      if (e.bst > 0) {
        if (e.sc >= 9 && td > 1) {
          e.sc = 0; e.bst--;
          ebul.push({x: e.x + 7, y: e.y + 3, w: 5, h: 5, c: MBC[ST.gm], dm: (e.lv || 0) >= 2 ? 2 : 1, vx: (p.x - e.x) / td * 2.2, vy: (p.y - e.y) / td * 2.2});
          tone(700, 400, 0.05, 'square', 0.04);
        }
      } else if (e.sc > ((e.lv || 0) >= 2 ? 110 : 150) && td < 240) { e.bst = (e.lv || 0) >= 2 ? 3 : 2; e.sc = 9; }
    } else if (e.type === 4) {
      e.mt = (e.mt || 0) + 1;
      if (e.mt > 130) e.mt = 0;
      e.cov = e.mt < 90;
      if (e.mt === 96 || (e.mt === 108 && (e.lv || 0) >= 2)) {
        var td4 = Math.max(1, Math.hypot(p.x - e.x, p.y - e.y));
        if (td4 < 260) { ebul.push({x: e.x + 5, y: e.y + 3, w: 5, h: 5, c: MBC[ST.gm], dm: (e.lv || 0) >= 2 ? 2 : 1, vx: (p.x - e.x) / td4 * 2.2, vy: (p.y - e.y) / td4 * 2.2}); tone(700, 400, 0.05, 'square', 0.04); }
      }
    } else if (e.type === 0) {
      var wd0 = p.x - e.x;
      if (!e.bv) e.bv = Math.abs(e.vx) || 0.5;
      if (Math.abs(wd0) < 120 && Math.abs(p.y - e.y) < 40) e.vx = (wd0 > 0 ? 1 : -1) * e.bv * 1.6;
      var nx = e.x + e.vx;
      if (nx < e.pl || nx + e.w > e.pr || hit(nx, e.y, e.w, e.h)) e.vx = -e.vx;
      else e.x = nx;
    } else {
      var dx = p.x - e.x;
      if (e.sw > 0) {
        e.sw--;
        if (!hit(e.x + e.svx, e.y + e.svy, e.w, e.h)) { e.x += e.svx; e.y += e.svy; } else e.sw = 0;
      } else {
        var fsx = dx > 0 ? 0.6 : -0.6, fny = e.y + (e.oy + Math.sin(t / 20 + e.ox) * 20 - e.y) * 0.1;
        if (Math.abs(dx) < 200 && !hit(e.x + fsx, e.y, e.w, e.h)) e.x += fsx;
        if (!hit(e.x, fny, e.w, e.h)) e.y = fny;
        e.sd = (e.sd || 0) + 1;
        if ((e.lv || 0) >= 1 && e.sd > 220 && Math.abs(dx) < 150 && p.y > e.y + 10 && p.y - e.y < 130) {
          var sdd = Math.max(1, Math.hypot(p.x - e.x, p.y - e.y));
          e.sd = 0; e.sw = 36; e.svx = (p.x - e.x) / sdd * 3; e.svy = (p.y - e.y) / sdd * 3;
          tone(900, 300, 0.12, 'sawtooth', 0.05);
        }
      }
      e.sc++;
      if (e.sw <= 0 && e.sc > ((e.lv || 0) === 0 ? 200 : 120) && Math.abs(dx) < 220) {
        e.sc = 0;
        var dd = Math.max(1, Math.hypot(p.x - e.x, p.y - e.y));
        ebul.push({x: e.x + 7, y: e.y + 5, w: 5, h: 5, c: MBC[ST.gm], dm: (e.lv || 0) >= 2 ? 2 : 1, vx: (p.x - e.x) / dd * 1.9, vy: (p.y - e.y) / dd * 1.9});
      }
    }
    if (e.hp <= 0) {
      if (e.type === 3) midDefeated(e);
      burst(e.x + 7, e.y + 7, '#fa3', 8, 5);
      for (var ra = 0; ra < 8; ra++) {
        var an = ra * Math.PI / 4;
        parts.push({x: e.x + 7, y: e.y + 7, vx: Math.cos(an) * 2.6, vy: Math.sin(an) * 2.6, l: 18, c: ra % 2 ? '#fff' : '#7df', s: 3});
      }
      tone(300, 40, 0.25, 'sawtooth', 0.1);
      dropItem(e);
      enemies.splice(i, 1);
      continue;
    }
    if (rect(p, e)) hurtPlayer(e.type === 3 || (e.lv || 0) >= 2 ? 2 : 1, e.x);
  }
  var b = boss;
  if (b && b.active && !b.dead) {
    b.t++;
    if (b.inv > 0) b.inv--;
    bossAI(b, p);
    if (b.vis !== false && rect(p, b)) hurtPlayer(2, b.x);
    if (b.hp <= 0) { b.dead = true; b.t = 0; ebul = []; enemies = []; shake = 30; tone(150, 20, 0.9, 'sawtooth', 0.15); burst(b.x + 14, b.y + 20, '#ff6', 40, 8); }
  }
}
function updateBullets() {
  for (var i = bullets.length - 1; i >= 0; i--) {
    var b = bullets[i];
    b.x += b.vx;
    if (b.vy) b.y += b.vy;
    if (b.g) b.vy += b.g;
    if (b.bm) b.vx -= b.bm * 0.22;
    b.life--;
    var gone = b.life <= 0 || hit(b.x, b.y, b.w, b.h);
    if (b.bm) {
      var sg = b.vx > 0 ? 1 : -1;
      if (b.sg !== undefined && b.sg !== sg) b.hits = null;
      b.sg = sg;
    }
    if (hasP(0)) {
      for (var cj = ebul.length - 1; cj >= 0; cj--) {
        if (rect(b, ebul[cj]) && ebul[cj].w < 14) { burst(ebul[cj].x, ebul[cj].y, '#fff', 3); ebul.splice(cj, 1); if (!b.big) gone = true; }
      }
    }
    if (npc && !npc.free && rect(b, npc)) { npcHurt(b.dmg || 1); if (!b.big) gone = true; }
    for (var e = 0; e < enemies.length; e++) {
      if (!rect(b, enemies[e])) continue;
      if (!b.big) { hurtEnemy(enemies[e], b.dmg); gone = true; }
      else if (!b.hits || b.hits.indexOf(enemies[e]) < 0) {
        var okE = enemies[e].inv <= 0;
        hurtEnemy(enemies[e], b.dmg);
        if (okE) { if (!b.hits) b.hits = []; b.hits.push(enemies[e]); }
      }
    }
    if (boss && boss.active && !boss.dead && rect(b, boss)) {
      if (!b.big || !b.hits || b.hits.indexOf(boss) < 0) {
        var okB = boss.inv <= 0;
        if (okB) hurtBoss(b.dmg * (b.wi === WK[stageIdx] ? 3 : 1), b);
        if (okB && b.wi === WK[stageIdx]) { boss.wk = 40; boss.stun = 40; boss.mv = null; tone(1100, 500, 0.12, 'square', 0.08); }
        if (b.big && okB) { if (!b.hits) b.hits = []; b.hits.push(boss); }
      }
      if (!b.big) gone = true;
    }
    if (b.big && t % 2 === 0) parts.push({x: b.x + b.w / 2, y: b.y + Math.random() * b.h, vx: -b.vx * 0.1, vy: 0, l: 8, c: ch ? ch.acc : '#fff', s: 2});
    if (gone) {
      if (b.split && b.life <= 0) {
        for (var sk = 0; sk < 6; sk++) bullets.push({x: b.x, y: b.y, w: 5, h: 5, vx: Math.cos(sk * 1.047) * 3, vy: Math.sin(sk * 1.047) * 3, dmg: 1, life: 30, big: false, wave: false, col: WC[5], wi: 5});
      }
      bullets.splice(i, 1);
    }
  }
  for (var j = ebul.length - 1; j >= 0; j--) {
    var q = ebul[j];
    if (q.g) q.vy += q.g;
    if (q.wob !== undefined) q.vy = Math.sin(t / 14 + q.wob) * 0.4;
    if (q.hm !== undefined && q.l < q.hm && player) {
      var mhd = Math.max(1, Math.hypot(player.x + 6 - q.x, player.y + 10 - q.y)), mhv;
      q.vx += (player.x + 6 - q.x) / mhd * 0.07;
      q.vy += (player.y + 10 - q.y) / mhd * 0.07;
      mhv = Math.hypot(q.vx, q.vy);
      if (mhv > q.sp) { q.vx *= q.sp / mhv; q.vy *= q.sp / mhv; }
    }
    if (q.rt) q.vx -= q.rt * 0.1;
    if (q.l !== undefined && --q.l <= 0) { ebul.splice(j, 1); continue; }
    q.x += q.vx;
    q.y += q.vy;
    if (q.vy > 0 && (q.vx === 0 || q.g) && hit(q.x, q.y + q.h, q.w, 1)) {
      if (q.land) ebul.push({x: q.x - (q.land.w - q.w) / 2, y: q.y + q.h - q.land.h, w: q.land.w, h: q.land.h, vx: 0, vy: 0, l: q.land.l, c: q.land.c, dm: 1});
      burst(q.x, q.y, '#cfefff', 4);
      ebul.splice(j, 1);
      continue;
    }
    if (player && rect(q, player)) { hurtPlayer(q.dm || 2, q.x); ebul.splice(j, 1); continue; }
    if (q.x < cam - Math.max(20, 500 - W) || q.x > cam + Math.max(W + 20, 500) || q.y < camY - 40 || q.y > camY + H + 40) ebul.splice(j, 1);
  }
  if (parts.length > 260) parts.splice(0, parts.length - 260);
  for (var k = parts.length - 1; k >= 0; k--) {
    var r = parts[k];
    r.x += r.vx; r.y += r.vy; r.l--;
    if (r.l <= 0) parts.splice(k, 1);
  }
  for (var m = trail.length - 1; m >= 0; m--) {
    trail[m].l--;
    if (trail[m].l <= 0) trail.splice(m, 1);
  }
  updBubbles();
}
