function updatePlayer() {
  var p = player;
  if (!p || !ch) return;
  var dir = (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0);
  var wasG = p.ground;
  p.wall = 0;
  if (!p.ground && dir !== 0 && p.hurt <= 0 && wallHit(p.x + dir, p.y + 2, p.w, p.h - 6)) p.wall = dir;
  if (p.ground) p.cyo = 5;
  else if (p.cyo > 0) p.cyo--;
  if (p.wall) { p.wg = 6; p.wgd = p.wall; }
  else if (p.wg > 0) p.wg--;
  var wl = p.wall;
  if (!wl && p.wg > 0 && !p.ground && p.hurt <= 0 && wallHit(p.x + p.wgd, p.y + 2, p.w, p.h - 6)) wl = p.wgd;
  if (pressed.KeyX) p.jb = 6;
  else if (p.jb > 0) p.jb--;
  if (p.wall) {
    p.dashT = 0; p.dj = false; p.aj = false; p.spin = 0;
    if (pressed.KeyZ && !p.wd) { p.wd = true; burst(p.x + 6, p.y + 12, '#7ff', 6, 3); tone(500, 900, 0.1, 'sawtooth', 0.07); }
  }
  if (p.ground) { p.ad = false; p.aj = false; p.wd = false; p.spin = 0; }
  if (p.wall) p.ad = false;
  if (p.hurt <= 0 && pressed.KeyZ && p.dashT <= 0 && (p.ground || (!p.ad && (!p.wall || p.kick > 0)))) {
    if (ch.type === 'slash') { p.atk = 0; p.cool = 0; p.comboT = 0; }
    p.ad = !p.ground;
    p.dashT = p.ad ? 20 : 26;
    p.kick = 0;
    p.spin = 0;
    if (p.ad) { p.dj = true; p.vy = 0; }
    if (dir) p.face = dir;
    dust(p, p.ad ? 2 : 5);
    tone(p.ad ? 450 : 300, 120, 0.15, 'sawtooth', 0.07);
  }
  if (p.hurt > 0) {
    p.hurt--;
    p.vx = p.kb;
  } else if (p.kick > 0) {
    p.kick--;
    p.vx = p.kvx;
  } else {
    if (p.dashT > 0 && dir && dir !== p.face) p.dashT = 0;
    if (p.dashT > 0) {
      p.dashT--;
      p.vx = p.face * DS;
    } else if (p.dj && !p.ground && dir === p.face) {
      p.vx = p.face * DS;
    } else {
      p.dj = false;
      p.vx = dir * ch.speed * SPD;
      if (dir !== p.ld) { p.ld = dir; p.mvT = 0; }
      if (dir && p.ground) { if (p.mvT < 4) p.vx *= 0.5; p.mvT++; }
      if (ST && ST.i && p.ground) p.vx = p.pv + (p.vx - p.pv) * 0.1;
      if (dir) p.face = dir;
    }
  }
  if (p.hurt <= 0 && (pressed.KeyX || (p.jb > 0 && p.ground))) {
    if (p.ground || p.cyo > 0) {
      p.vy = (p.slow ? -4.4 : -5.4) * (hasP(4) ? 1.08 : 1);
      p.ground = false;
      p.cyo = 0;
      p.jb = 0;
      if (p.dashT > 0) { p.dj = true; p.dashT = 0; p.ad = true; } else p.dj = false;
      dust(p, 3);
      tone(220, 440, 0.12, 'square', 0.06);
    } else if (wl) {
      var wdk = p.wd || keys.KeyZ;
      p.vy = wdk ? -6.5 : -5;
      p.kick = 9;
      p.kvx = -wl * 2.2;
      p.face = -wl;
      p.wall = 0;
      p.wg = 0;
      p.jb = 0;
      p.dashT = 0;
      p.dj = false;
      p.aj = false;
      p.spin = 0;
      burst(p.x + 6, p.y + 14, wdk ? '#7ff' : '#fff', wdk ? 10 : 6, 3);
      tone(wdk ? 400 : 300, wdk ? 900 : 700, 0.12, 'square', 0.07);
    } else if (ch.type === 'slash' && !p.aj) {
      p.aj = true;
      p.jb = 0;
      p.vy = -5;
      p.dashT = 0;
      p.dj = false;
      p.spin = 20;
      burst(p.x + 6, p.y + 20, '#8ef', 8, 3);
      tone(380, 900, 0.14, 'square', 0.07);
    }
  }
  if (p.hurt <= 0 && !keys.KeyX && p.vy < -2 && p.kick <= 0) p.vy = -2;
  p.vy += GR;
  if (p.dashT > 0 && p.ad) p.vy = 0;
  p.hovering = false;
  if (ch.hover) {
    if (p.hov === undefined || p.ground || p.wall) p.hov = 55;
    else if (keys.KeyX && p.vy > 0 && p.hov > 0 && p.hurt <= 0 && p.dashT <= 0 && p.kick <= 0 && !p.nova) {
      p.vy = 0.1;
      p.hov--;
      p.hovering = true;
      if (t % 3 === 0) parts.push({x: p.x + 2 + Math.random() * 8, y: p.y + 22, vx: 0, vy: 1.2, l: 8, c: Math.random() < 0.5 ? '#ffd24a' : '#fff', s: 2});
    }
  }
  if (ch.nova) {
    if (p.novaCD > 0) p.novaCD--;
    if (pressed.KeyF && !(p.novaCD > 0) && !p.nova && p.hurt <= 0) {
      p.nova = 30;
      p.novaCD = 200;
      p.dashT = 0;
      p.kick = 0;
      p.spin = 0;
      p.charge = 0;
      shake = 6;
      tone(150, 900, 0.4, 'sawtooth', 0.12);
    }
  }
  if (p.nova > 0) {
    p.nova--;
    p.vx = p.face * 5.5;
    p.vy = 0;
    p.dashT = 0;
    p.atk = 0;
    p.inv = Math.max(p.inv, 3);
  }
  var cap = (p.wall && p.vy > 0 && p.hurt <= 0) ? (p.wd ? 2.4 : 1.1) : 6;
  if (p.vy > cap) p.vy = cap;
  if (p.wall && p.vy > 0) {
    p.face = p.wall;
    if (t % 4 === 0) parts.push({x: p.wall > 0 ? p.x + p.w : p.x, y: p.y + 14, vx: 0, vy: -0.4, l: 10, c: '#fe9', s: 2});
  }
  var pv = p.vy;
  if (p.slow) p.vx *= 0.45;
  var nx0 = p.x;
  moveX(p, p.vx + (ST && ST.gm === 4 ? Math.sin(t / 200) * 0.7 : 0));
  if (p.nova > 0 && Math.abs(p.x - nx0) < 0.5) p.nova = 0;
  p.pv = p.vx;
  moveY(p, p.vy);
  if (p.nova > 0) novaHit(p);
  if (p.ground && !wasG && pv > 3) { dust(p, 4); tone(120, 60, 0.08, 'triangle', 0.1); p.land = 6; }
  if (p.ground && Math.abs(p.vx) > 0.1) p.ra += Math.abs(p.vx) * 0.16;
  if (p.dashT > 0 && p.ground && t % 3 === 0) parts.push({x: p.x + (p.face > 0 ? -2 : 12), y: p.y + 18, vx: -p.face * 0.8, vy: -0.4, l: 12, c: '#dde', s: 2});
  if (p.dashT > 0 && p.ad && t % 2 === 0) parts.push({x: p.x + (p.face > 0 ? -4 : 16), y: p.y + 4 + Math.random() * 14, vx: -p.face * 2, vy: 0, l: 8, c: '#cfe', s: 3});
  var minX = 0;
  if (p.x < minX) p.x = minX;
  if (p.x > LW - p.w) p.x = LW - p.w;
  if (p.y > LH + 40) p.hp = 0;
  if (p.inv > 0) p.inv--;
  if (p.land > 0) p.land--;
  if (p.cool > 0) p.cool--;
  if (p.shootT > 0) p.shootT--;
  if (p.comboT > 0) p.comboT--;
  if (p.spin > 0) p.spin--;
  if ((p.dashT > 0 || (p.dj && !p.ground)) && t % 2 === 0) {
    trail.push({x: p.x, y: p.y, face: p.face, dashT: p.dashT, dj: p.dj, ground: p.ground, vx: p.vx, vy: p.vy, wall: 0, hurt: 0, charge: 0, atk: 0, shootT: 0, combo: 0, ra: p.ra, inv: 0, l: 10});
  }
  if (p.hurt > 0) {
    if (ch.type === 'shot' && p.charge > 0) {
      if (keys.KeyC) p.charge++;
      else p.charge = 0;
    }
    return;
  }
  if (pressed.KeyV && cw >= 0 && we[cw] >= EFF && p.cool <= 0) {
    useWeapon(p, false);
    p.vch = 1;
  } else if (pressed.KeyV) {
    p.vch = cw >= 0 ? 1 : 0;
  }
  if (keys.KeyV && p.vch > 0) p.vch++;
  if (released.KeyV && p.vch > 0) {
    if (cw >= 0 && p.vch >= T2 && we[cw] >= 3 * EFF) useWeapon(p, true);
    p.vch = 0;
  }
  if (!keys.KeyV) p.vch = 0;
  if (pressed.KeyC) {
    p.charge = ch.type === 'shot' ? 1 : 0;
    if (ch.type === 'shot') {
      var n = 0;
      for (var i = 0; i < bullets.length; i++) if (!bullets[i].big && bullets[i].dmg === 1 + AD) n++;
      if (n < 3) fire(0);
    } else if (p.cool <= 0) {
      if (p.dashT > 0) p.dashT = 0;
      if (!p.ground && p.aj) { p.spin = 0; swing(p, 3); }
      else swing(p, p.comboT > 0 ? (p.combo + 1) % 3 : 0);
    }
  }
  if (keys.KeyC && p.charge > 0) p.charge++;
  if (p.charge === T1) tone(500, 900, 0.12, 'triangle', 0.07);
  if (p.charge === T2) tone(700, 1400, 0.2, 'triangle', 0.09);
  if (released.KeyC && p.charge > 0) {
    if (ch.type === 'shot') {
      if (p.charge >= T2) fire(2);
      else if (p.charge >= T1) fire(1);
    }
    p.charge = 0;
  }
  if (!keys.KeyC) p.charge = 0;
  if (p.atk > 0) {
    p.atk--;
    if (p.atk > ATKD[p.combo] - 7) moveX(p, p.face * LUN[p.combo]);
    if (p.atk <= ATKD[p.combo] - 2 && p.atk >= 3) {
      var d = SLB[p.combo] || SLB[0];
      hb.x = p.face > 0 ? p.x + p.w : p.x - d[0];
      hb.y = p.y + d[2];
      hb.w = d[0];
      hb.h = d[1];
      for (var e = 0; e < enemies.length; e++) {
        var en = enemies[e];
        if (en && en.sid !== p.sid && rect(hb, en)) { en.sid = p.sid; if (en.type === 4 && en.cov) { burst(en.x + 7, en.y + 4, '#aaf', 3); tone(1300, 1300, 0.03, 'square', 0.04); } else { en.hp -= ((en.type === 3 ? SBD : SLD)[p.combo] + AD) * (ch.atkM || 1); en.inv = 6; burst(en.x + 7, en.y + 6, '#fff', 4); } }
      }
      if (npc && !npc.free && npc.sid !== p.sid && rect(hb, npc)) { npc.sid = p.sid; npcHurt(3); }
      if (boss && !boss.dead && boss.inv <= 0 && boss.sid !== p.sid && rect(hb, boss)) { boss.sid = p.sid; boss.hp -= (SBD[p.combo] + AD) * (ch.atkM || 1); boss.inv = p.combo >= 2 ? 6 : 0; shake = 4; burst(boss.x + 14, boss.y + 20, '#fff', 6); }
      for (var k = ebul.length - 1; k >= 0; k--) {
        if (hasP(0) && rect(hb, ebul[k])) { burst(ebul[k].x, ebul[k].y, ch.acc, 4); ebul.splice(k, 1); }
      }
    }
  }
  if (boss && !boss.active && AR && p.x > AR.x + 24) {
    boss.active = true;
    boss.pre = 70;
    boss.intro = 0;
    boss.fill = 0;
    boss.vis = false;
    boss.inv = 99999;
    boss.cs = cam;
    boss.cys = camY;
    ebul = [];
    bullets = [];
    p.vx = 0;
    p.dashT = 0;
    tone(160, 60, 0.5, 'sawtooth', 0.1);
  }
}
