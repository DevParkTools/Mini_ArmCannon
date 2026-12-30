function drawHeroO(p, c) {
  if (!p || !c) return;
  if (p.inv > 0 && p.hurt <= 0 && Math.floor(t / 3) % 2 === 0) return;
  var sp = p.spin > 0;
  if (sp) {
    ctx.save();
    ctx.translate(Math.floor(p.x + 6), Math.floor(p.y + 10));
    ctx.rotate((1 - p.spin / 20) * Math.PI * 2 * p.face);
    ctx.translate(-Math.floor(p.x + 6), -Math.floor(p.y + 10));
  }
  drawHero(p, c);
  if (sp) ctx.restore();
}
function drawSpaceBG() {
  var i, x, y, f = ST.f, cx = 360 - cam * 0.03, cy = 200 - camY * 0.12;
  for (i = 0; i < 70; i++) {
    x = (((i * 67 - cam * 0.06 * (1 + i % 3)) % W) + W) % W;
    y = (i * 41 + 13) % H;
    ctx.fillStyle = (i + (t >> 4)) % 5 === 0 ? '#fff' : '#6a78c8';
    ctx.fillRect(Math.floor(x), y, i % 7 === 0 ? 2 : 1, i % 7 === 0 ? 2 : 1);
  }
  ctx.fillStyle = '#10265a';
  ctx.beginPath();
  ctx.arc(cx, cy, 96, 0, 6.2832);
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#1c4796';
  ctx.beginPath();
  ctx.arc(cx - 10, cy - 8, 86, 0, 6.2832);
  ctx.fill();
  ctx.fillStyle = '#2d6fc4';
  ctx.beginPath();
  ctx.arc(cx - 22, cy - 18, 66, 0, 6.2832);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  for (i = 0; i < 5; i++) ctx.fillRect(cx - 100, cy - 70 + i * 34 + (i % 2) * 8, 200, 6);
  ctx.restore();
  ctx.strokeStyle = 'rgba(140,220,255,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, 97, 0, 6.2832);
  ctx.stroke();
  ctx.fillStyle = ST.k;
  y = 34 - Math.floor(camY * 0.1);
  ctx.fillRect(0, y, W, 6);
  ctx.fillRect(0, y + 70, W, 3);
  for (i = 0; i < 9; i++) {
    x = i * 60 - (cam * 0.3) % 60 - 20;
    ctx.fillRect(Math.floor(x), y, 5, 74);
    ctx.fillStyle = ST.l;
    if ((i + (t >> 5)) % 3 !== 0) ctx.fillRect(Math.floor(x) + 1, y + 20 + (i % 3) * 16, 3, 3);
    ctx.fillStyle = ST.k;
  }
  ctx.fillStyle = f[0];
  for (i = 0; i < 24; i++) {
    x = (((i * 53 + t * f[1]) % W) + W) % W;
    ctx.fillRect(Math.floor(x), (i * 37) % H, f[3], f[4]);
  }
}
var BQ = 0;
function bgRibbon(y, h, c, f, p, sw) {
  var x, q = cam * f;
  ctx.fillStyle = c;
  for (x = -(q % p) - p; x < W + p; x += p) ctx.fillRect(Math.floor(x), y, sw, h);
}
var lavaW = new DPFx.Water('#ffe27a', 0.85, 0.7), dashRib = new DPFx.Ribbon(16), shotRibs = [new DPFx.Ribbon(12), new DPFx.Ribbon(12), new DPFx.Ribbon(12)], shotRi = 0;
function drawSteam() {
  if (!DPFx.ok || !ST || ST.v) return;
  for (var i = 0; i < 4; i++) {
    var w = 190 + (i % 3) * 46, sp = W + w, x = ((i * 191 + t * (0.12 + i * 0.05) - cam * (0.3 + i * 0.08)) % sp + sp) % sp - w;
    ctx.globalAlpha = 0.17 + 0.05 * Math.sin(t * 0.012 + i * 2);
    ctx.drawImage(DPFx.cloud(i, '#ffffff', '#c4d8e6'), x, (PV ? VBY : H) - 92 - (i % 2) * 26 + Math.sin(t * 0.008 + i) * 6, w, w * 0.47);
  }
  ctx.globalAlpha = 1;
}
function drawBulRib(b) {
  if (!b.rib) { b.rib = shotRibs[shotRi = (shotRi + 1) % shotRibs.length]; b.rib.clear(); }
  b.rib.push(b.x + b.w / 2, b.y + b.h / 2);
  b.rib.draw(ctx, b.h * 0.9, ch.acc, 0.6);
}
function drawBG() {
  if (!ST || !bgG) return;
  ctx.fillStyle = bgG;
  ctx.fillRect(0, 0, W, H);
  var i, x, wy, f = ST.f;
  if (ST.o) { drawLayer(0); drawLayer(1); return; }
  drawLayer(0);
  drawLayer(1);
  if (ST.v) {
    ctx.fillStyle = '#ff5a1a';
    for (x = 0; x < W; x += 8) ctx.fillRect(x, LH - 32 - Math.floor(camY) + Math.floor(Math.sin(x * 0.1 + t * 0.1) * 3), 8, PV ? H : 40);
    if (DPFx.ok) {
      ctx.save();
      ctx.translate(-cam, LH - 34 - Math.floor(camY));
      ctx.fillStyle = lavaW.pattern(ctx, t / 60);
      ctx.fillRect(cam, 4, W, PV ? H : 44);
      ctx.restore();
    }
    ctx.fillStyle = '#ffd24a';
    for (x = 0; x < W; x += 24) ctx.fillRect(x + (t % 24), LH - 24 - Math.floor(camY), 6, 2);
  }
  ctx.fillStyle = f[0];
  for (i = 0; i < 36; i++) {
    x = (((i * 53 + t * f[1]) % W) + W) % W;
    wy = (((i * 37 + t * f[2]) % H) + H) % H;
    ctx.fillRect(Math.floor(x), Math.floor(wy), f[3], f[4]);
  }
  if (ST.w && t % 240 < 4) {
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(0, 0, W, H);
  }
}
function drawHUD() {
  var p = player, i;
  if (!p || !ch) return;
  if (Duel.on) {
    drawBar(11, 34, Math.max(0, p.hp), p.maxhp, '#7dff9b');
    if (Q) drawBar(W - 16, 34, Math.max(0, Q.hp), Q.maxhp, '#ff8a5c');
    return;
  }
  panel(4, 3, 22, 19, GOLD, '#2f6bff', 5);
  drawText(ch.type === 'shot' ? '포' : '검', 15, 17, 11, '#fff', 'center');
  drawBar(11, 27, Math.max(0, p.hp), p.maxhp, '#7dff9b', state === 'heart' && hgt >= 30 && hgt < 46 ? 2 : 0);
  panel(29, 3, 44, 17, LINE, NAVY, 5);
  drawText('목숨 ' + lives, 51, 15, 9, '#fff', 'center');
  if (ch.type === 'shot') for (i = 0; i < 4; i++) {
    ctx.fillStyle = upg[i] ? GOLD : '#0f4556';
    ctx.fillRect(77 + i * 8, 8, 6, 6);
  }
  if (!TCH) drawText('ENTER 정보 · ESC 메뉴', W - 6, H - 5, 8, PALE, 'right');
  if (ch.nova) {
    var nr = p.novaCD > 0 ? 1 - p.novaCD / (p.novaMax || 200) : 1;
    drawText('F', 42, 72, 9, nr >= 1 ? '#6fe8ff' : LINE);
    ctx.fillStyle = NAVY;
    ctx.fillRect(51, 65, 42, 5);
    ctx.fillStyle = nr >= 1 ? '#6fe8ff' : '#456';
    ctx.fillRect(52, 66, Math.floor(40 * nr), 3);
  }
  if (cw >= 0) {
    drawText(WN[cw], 42, 46, 9, WC[cw]);
    drawBar(27, 27, Math.max(0, Math.floor(we[cw])), 16, WC[cw]);
  }
}
var SSBG = null, SSG = [], SPG = [], SSH = [], SSE = function () { pressed.Enter = true; };
var NXY = [[30, 30], [82, 22], [130, 40], [184, 26], [48, 70], [100, 64], [148, 78], [198, 66]];
var LAND = [[14, 20, 44, 26], [26, 38, 36, 22], [56, 14, 56, 28], [94, 36, 40, 24], [118, 22, 50, 34], [158, 18, 50, 24], [174, 40, 40, 28], [34, 62, 48, 22], [88, 56, 60, 28], [138, 66, 60, 18], [184, 56, 34, 26]];
function mkSel(n) {
  return function () { if (stSel === n) pressed.Enter = true; else stSel = n; };
}
function drawBossPortrait(n, x, y, w, h) {
  var name = 'boss' + n + '_' + (Math.floor(t / 18 + n) % 2), r = ART['boss' + n + '_0'], sw, sh, sc, bob = Math.floor(Math.sin(t / 18 + n) * 1.5);
  if (!r) return;
  sw = r[2] / r[6];
  sh = r[3] / r[6];
  sc = Math.min(h / sh * 1.02, w / sw * 0.85);
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.translate(x + w / 2 - (r[4] + sw / 2) * sc, y + 2 + bob - r[5] * sc);
  ctx.scale(sc, sc);
  spr(name, 0, 0);
  ctx.restore();
}
var GRID = [0, 1, 2, 3, 8, 4, 5, 6, 7];
function drawStageSel() {
  var g, n, x, y, on, fin, c = 0, S;
  backdrop();
  header('어디부터 밀까요', ch ? ch.name + ' · 목숨 ×' + lives : '');
  for (n = 0; n < 8; n++) if (cleared[n]) c++;
  fin = c >= 8;
  for (g = 0; g < 9; g++) {
    n = GRID[g];
    x = 10 + (g % 3) * 103;
    y = 36 + Math.floor(g / 3) * 72;
    on = stSel === n;
    panel(x, y, 98, 68, on ? (Math.floor(t / 10) % 2 ? '#fff' : GOLD) : '#5ab4cc', DEEP, 9);
    if (n < 8) {
      drawBossPortrait(n, x + 4, y + 3, 90, 49);
      cut(x + 2, y + 52, 94, 14, 6, on ? GOLD : '#2a86a0');
      drawText(BN[n], x + 49, y + 62, 8, on ? INK : '#eef4ff', 'center');
      if (cleared[n]) drawText('개운함', x + 92, y + 12, 8, '#7dff9b', 'right');
    } else if (fin) {
      drawBossPortrait(8, x + 4, y + 3, 90, 49);
      cut(x + 2, y + 52, 94, 14, 6, on ? GOLD : '#7a3a4a');
      drawText('최종 때', x + 49, y + 62, 9, on ? INK : '#ff9a8c', 'center');
    } else {
      drawText('?', x + 49, y + 34, 24, '#ff6a5c', 'center');
      drawText(STAGES[8].n + ' · 잠김', x + 49, y + 55, 8, PALE, 'center');
      continue;
    }
    reg(x, y, 98, 68, SSH[n] || (SSH[n] = mkSel(n)));
  }
  S = STAGES[stSel];
  panel(324, 36, 146, 212, GOLD, DEEP, 10);
  drawText('구역 0' + (stSel + 1), 334, 50, 8, GOLD);
  drawText(S.n, 334, 68, 15, '#fff');
  drawBossPortrait(stSel, 330, 74, 134, 92);
  drawText('보스 · ' + BN[stSel], 334, 179, 9, '#fff');
  drawText('단지우유 ' + (ht[stSel] ? '●' : '○'), 334, 193, 8, PALE);
  if (stSel < 8) drawText('목욕용품 ' + (owned[stSel] ? '●' : '○'), 334, 204, 8, PALE);
  if (cleared[stSel]) drawText('개운함', 460, 193, 9, '#7dff9b', 'right');
  button(334, 218, 126, 22, '출격', true, 12);
  reg(324, 36, 146, 212, SSE);
  back(10, 251);
  drawText(hint('←→↑↓ 선택 · ENTER 출격', '두 번 탭하면 출격'), 204, 263, 8, PALE, 'center');
  button(370, 251, 100, 16, hint('목욕용품 [E]', '목욕용품'), false, 9);
  reg(370, 251, 100, 16, function () { pressed.KeyE = true; });
}
function setKey(c, d) {
  var AX = window.AudioContext || window.webkitAudioContext;
  if (!AC && AX) AC = new AX();
  if (AC && AC.state === 'suspended') AC.resume();
  keys[c] = d;
  if (d) pressed[c] = true;
  else released[c] = true;
}
function drawBossFx(b, d) {
  var bx = Math.floor(b.x), by = Math.floor(b.y), cx = bx + Math.floor(d.w / 2), k, ox, q;
  if (b.thr) {
    ctx.fillStyle = '#e8e8ff';
    ctx.fillRect(cx, Math.floor(camY), 1, Math.max(0, by - Math.floor(camY) + 8));
  }
  if (b.bolt === 1) {
    ctx.fillStyle = 'rgba(255,227,107,0.7)';
    ctx.fillRect(cx - 1, Math.floor(camY), 2, FY - Math.floor(camY));
  } else if (b.bolt === 2) {
    ox = 0;
    for (k = Math.floor(camY); k < FY; k += 10) {
      ox = (k * 7 + t * 3) % 13 - 6;
      ctx.fillStyle = '#fff';
      ctx.fillRect(cx - 6 + ox, k, 12, 11);
      ctx.fillStyle = '#ffe36b';
      ctx.fillRect(cx - 2 + ox, k, 4, 11);
    }
  }
  if (b.ice > 0) {
    q = d.h * b.ice;
    ctx.fillStyle = 'rgba(170,235,255,0.8)';
    ctx.fillRect(bx - 2, FY - q - 2, d.w + 4, q + 2);
    ctx.fillStyle = '#fff';
    ctx.fillRect(bx - 2, FY - q - 2, d.w + 4, 2);
    ctx.fillRect(bx + 4, FY - q + 4, 3, Math.max(0, q - 10));
  }
  if (b.beam) {
    ctx.fillStyle = Math.floor(t / 2) % 2 ? '#fff' : '#ff9aa8';
    ctx.fillRect(cx - 5, Math.floor(camY), 10, Math.max(0, by + d.h - Math.floor(camY)));
  }
  if (b.slT > 0) {
    ctx.fillStyle = '#fff';
    for (k = 0; k < 40; k++) ctx.fillRect(bx - 24 + k * 2 + (b.slT % 2) * 4, by - 10 + k * 1.4, 3, 3);
  }
}
function drawBoss() {
  var b = boss;
  if (!b || b.dead) return;
  var d = BOS[b.id] || BOS[0], face = player && player.x < b.x ? -1 : 1, bx = Math.floor(b.x), by = Math.floor(b.y), cf = (b.inv > 0 && b.inv < 99999) || (b.tfl && Math.floor(t / 3) % 2 === 0), clip = false, tint = null, ta = 1;
  if (b.intro > 0 || b.pre > 0) drawBossFx(b, d);
  if (b.vis === false) return;
  if (b.clipB !== undefined) {
    clip = true;
    ctx.save();
    ctx.beginPath();
    ctx.rect(bx - 60, by - 80, d.w + 120, b.clipB - (by - 80));
    ctx.clip();
  } else if (b.reveal !== undefined) {
    clip = true;
    ctx.save();
    ctx.beginPath();
    ctx.rect(bx - 60, by - 18, d.w + 120, (d.h + 24) * b.reveal);
    ctx.clip();
  }
  if (cf) { tint = '#fff'; ta = 0.85; }
  else if (b.rg && Math.floor(t / 14) % 2) { tint = '#f33'; ta = 0.4; }
  else if (b.t % 110 > 40 && b.t % 110 < 60) { tint = '#fff'; ta = 0.22; }
  spr('boss' + (BOS[b.id] ? b.id : 0) + '_' + (Math.floor(t / 12) % 2), bx, by, face < 0, d.w, tint, ta);
  if (clip) ctx.restore();
  if (b.wk > 0) { b.wk--; drawText('잘 밀린다!', bx + d.w / 2, by - 8, 11, '#ff0', 'center'); }
}
function drawObjs() {
  var i, k, d, h, gx, gy, tx, ty;
  if (cap && !cap.got && ch && ch.type === 'shot') {
    gx = Math.floor(cap.x);
    gy = Math.floor(cap.y);
    spr('it_cap' + (Math.floor(t / 10) % 2), gx, gy);
  }
  if (tank) {
    tx = Math.floor(tank.x);
    ty = Math.floor(tank.y);
    spr(tank.used ? 'it_tank0' : 'it_tank1', tx, ty);
  }
  drawMid();
  drawNpc();
  for (i = 0; i < doors.length; i++) {
    d = doors[i];
    h = Math.floor(56 * (1 - d.o));
    ctx.fillStyle = '#445';
    ctx.fillRect(d.x - 3, d.y - 4, 18, 5);
    if (h > 0) drawDoorV(d.x, d.y, 12, h);
  }
}
function drawCapFx() {
  var c = cap, p = player, k, r, a, cx, cy, gh, q, iy, u;
  if (!c || !p) return;
  cx = c.x + c.w / 2;
  cy = p.y + 10;
  gh = ctm < 30 ? Math.floor(c.h * ctm / 30) : ctm > 170 ? Math.floor(c.h * (1 - (ctm - 170) / 30)) : c.h;
  ctx.fillStyle = 'rgba(140,255,255,0.35)';
  ctx.fillRect(Math.floor(c.x), Math.floor(c.y), c.w, Math.max(0, gh - 6));
  ctx.fillStyle = '#fff';
  ctx.fillRect(Math.floor(c.x) + 3, Math.floor(c.y) + 3, 2, Math.max(0, gh - 14));
  if (ctm > 20 && ctm < 150) {
    for (k = 0; k < 3; k++) {
      r = ((ctm * 2 + k * 20) % 60) / 60;
      ctx.strokeStyle = 'rgba(255,255,255,' + (1 - r) + ')';
      ctx.lineWidth = 1;
      ctx.strokeRect(Math.floor(cx - 6 - r * 14), Math.floor(cy - 14 - r * 10), 12 + r * 28, 28 + r * 20);
    }
  }
  if (ctm >= 40 && ctm < 100 && ST) {
    q = ICON[ST.p] || ICON[0];
    u = (ctm - 40) / 60;
    iy = c.y - 22 + u * 18;
    for (k = 0; k < q.length; k++) {
      ctx.fillStyle = q[k][4];
      ctx.fillRect(Math.floor(cx - 6 + q[k][0]), Math.floor(iy + q[k][1]), q[k][2], q[k][3]);
    }
  }
  if (ctm >= 20 && ctm < 110) drawDoc(Math.floor(cx - 10), Math.floor(c.y - 40), Math.min(1, (ctm - 20) / 12) * (ctm > 96 ? 1 - (ctm - 96) / 14 : 1) * 0.8);
  if (ctm >= 100 && ctm < 128) {
    a = 1 - (ctm - 100) / 28;
    ctx.fillStyle = 'rgba(255,255,255,' + a + ')';
    ctx.fillRect(Math.floor(c.x - 20), Math.floor(c.y - 20), c.w + 40, c.h + 40);
  }
}
function drawHero(p, c, gh) {
  if (!p || !c) return;
  if (!gh && p.inv > 0 && p.hurt <= 0 && Math.floor(t / 3) % 2 === 0) return;
  hx = Math.floor(p.x) - 2;
  hy = Math.floor(p.y) - 4;
  hf = p.face;
  hg = !!gh;
  var key = c.type === 'shot' ? (c.nova ? 'ultimate' : c.hover ? 'falcon' : 'blaster') : (c.atkM ? 'bzero' : 'saber');
  var air = !p.ground, dash = p.dashT > 0 || p.nova > 0, adash = air && dash, lnd = p.land > 0, kk = p.kick > 0, dj = air && p.dj, wl = p.wall !== 0 && air && p.vy > 0, hurt = p.hurt > 0;
  var gdash = dash && !air && !hurt;
  var lean = hurt ? -2 : gdash ? 4 : adash ? 3 : (dash || dj) ? 2 : 0;
  var run = !air && !dash && Math.abs(p.vx) > 0.1;
  var bob = (!air && !dash && !run && Math.floor(t / 30) % 2) ? 1 : 0;
  var f = Math.floor(p.ra || 0) % 6;
  var by = gdash ? 7 : lnd ? 2 : (run && (f === 1 || f === 4)) ? -1 : 0;
  var leg = gdash ? 'gdash' : (lnd && !hurt) ? 'land' : (adash && !hurt) ? 'adash' : (kk && !hurt) ? 'kick' : hurt ? 'hurt' : wl ? 'wall' : dash ? 'dash' : dj ? 'dj' : (air && p.vy < 0) ? 'jumpup' : air ? 'fall' : run ? 'run' + f : 'stand';
  var up = (p.shootT > 0 && c.type === 'shot') ? 'shoot' : (c.type === 'slash' && p.atk > 0) ? 'attack' : (hurt || wl || p.win) ? 'raise' : 'idle';
  var fl = p.face < 0, tint = null, ta = 1, k, yo, hl, X;
  if (gh) { tint = hgc === '#10131f' ? '#10131f' : '#7cf'; }
  else if (p.charge >= T2) { tint = t % 4 < 2 ? '#fff' : '#ffe36b'; ta = 0.55; }
  else if (p.charge >= T1 && t % 6 < 3) { tint = c.lite; ta = 0.45; }
  if (p.hovering && !gh) { P(3, 24, 4, 2 + (t % 4 < 2 ? 3 : 0), '#ffd24a'); P(9, 24, 4, 2 + (t % 4 < 2 ? 3 : 0), '#ffd24a'); P(4, 24, 2, 2, '#fff'); P(10, 24, 2, 2, '#fff'); }
  if (c.type === 'slash') {
    hl = (dash || dj) ? 6 : 4;
    for (k = hl - 1; k >= 0; k--) {
      yo = Math.floor(Math.sin(t / 4 + k) * 1.5) + (air && !dash && !dj ? (p.vy < 0 ? Math.floor(k * 0.7) : -Math.floor(k * 0.5)) : 0);
      X = 3 + lean - k * 2;
      spr('h_' + key + '_hair', hx + (fl ? 16 - X : X), hy + 5 + bob + by + yo, false, 0, tint, ta);
    }
  }
  spr('h_' + key + '_leg_' + leg, hx, hy, fl, 16, tint, ta);
  spr('h_' + key + '_up_' + up, hx + (fl ? -lean : lean), hy + bob + by, fl, 16, tint, ta);
  if (gh) return;
  if (up === 'shoot' && p.shootT > 10) { P(21 + lean, 10 + bob + by, 3, 4, '#fff'); }
  if (upg[0]) P(9 + lean, -2 + bob + by, 2, 2, '#ffe36b');
  if (upg[1]) P(6 + lean, 9 + bob + by, 3, 1, '#ffe36b');
  if (upg[2]) P(12 + lean, 12 + bob + by, 2, 2, '#ffe36b');
  if (upg[3]) P(3, 25, 10, 1, '#7ff');
}
function drawAura(p, c) {
  if (!p || !c) return;
  if (p.nova > 0) {
    ctx.fillStyle = 'rgba(111,232,255,0.35)';
    ctx.fillRect(Math.floor(p.x - 10), Math.floor(p.y - 6), 32, 32);
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fillRect(Math.floor(p.x - 4), Math.floor(p.y), 20, 20);
    ctx.fillStyle = '#fff';
    ctx.fillRect(Math.floor(p.x + (p.face > 0 ? -22 : 20)), Math.floor(p.y + 4), 12, 2);
    ctx.fillRect(Math.floor(p.x + (p.face > 0 ? -30 : 24)), Math.floor(p.y + 12), 18, 2);
  }
  if (p.charge < 15) return;
  var lv = p.charge >= T2 ? 2 : 1;
  for (var i = 0; i < 6; i++) {
    var a = i * 1.05 + t * 0.25;
    var r = (lv === 2 ? 16 : 11) - ((t + i * 3) % 8) * 1.3;
    ctx.fillStyle = (t + i) % 2 ? '#fff' : c.acc;
    ctx.fillRect(Math.floor(p.x + 6 + Math.cos(a) * r), Math.floor(p.y + 10 + Math.sin(a) * r), lv === 2 ? 3 : 2, lv === 2 ? 3 : 2);
  }
}
function drawSlash(p) {
  if (!p || !ch || ch.type !== 'slash') return;
  if ((p.atk > 0 || p.comboT > 0) && p.combo < 3) {
    for (var m = 0; m < 3; m++) {
      ctx.fillStyle = m <= p.combo ? '#ffe36b' : 'rgba(255,255,255,0.25)';
      ctx.fillRect(Math.floor(p.x - 3 + m * 6), Math.floor(p.y - 10), 4, 3);
    }
  }
  if (p.atk <= 0) return;
  var u = (ATKD[p.combo] - p.atk) / ATKD[p.combo], cb = p.combo;
  var cx = p.x + 6 + p.face * 4, cy = p.y + 9, rad = cb === 3 ? 30 : cb === 2 ? 26 : cb === 4 ? 24 : 20;
  var fz = cb === 4 ? sid % 2 : 0;
  var a0 = cb === 4 ? (fz ? -1.3 : 1.0) : cb === 0 ? -1.3 : cb === 1 ? 1.0 : cb === 3 ? -2.4 : -2.6;
  var a1 = cb === 4 ? (fz ? 0.7 : -0.9) : cb === 0 ? 0.7 : cb === 1 ? -0.9 : cb === 3 ? 1.0 : 1.5;
  var cur = a0 + (a1 - a0) * Math.min(1, u * 1.4);
  var nk = cb === 3 ? 18 : 10;
  for (var k = 0; k < nk; k++) {
    var a = cur - (a1 - a0) * k * (cb === 3 ? 0.04 : 0.06);
    var sz = cb === 3 ? Math.max(3, 7 - (k >> 1)) : Math.max(2, 5 - (k >> 1));
    ctx.fillStyle = k < 3 ? '#fff' : cb === 3 ? (ch.saber || '#ffe36b') : (ch.saber || '#8ef');
    ctx.fillRect(Math.floor(cx + p.face * Math.cos(a) * rad - sz / 2), Math.floor(cy + Math.sin(a) * rad * 0.85 - sz / 2), sz, sz);
  }
}
function deathBubbles(x, y) {
  var ring, i, n, a, sp;
  bub = [];
  for (ring = 0; ring < 3; ring++) {
    n = 8 + ring * 3;
    sp = 0.7 + ring * 0.55;
    for (i = 0; i < n; i++) {
      a = i / n * Math.PI * 2 + ring * 0.35;
      bub.push({x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 3 + ring * 1.5 + Math.random() * 1.5, l: 70 + ring * 12 + Math.floor(Math.random() * 12), m: 90, ph: Math.random() * 6});
    }
  }
  for (i = 0; i < 10; i++) {
    a = Math.random() * Math.PI * 2;
    bub.push({x: x, y: y, vx: Math.cos(a) * (0.2 + Math.random() * 0.8), vy: Math.sin(a) * (0.2 + Math.random() * 0.8) - 0.3, r: 1.5 + Math.random() * 1.5, l: 50 + Math.floor(Math.random() * 40), m: 90, ph: Math.random() * 6});
  }
  burst(x, y, '#fff', 14, 6);
  tone(900, 200, 0.5, 'sine', 0.1);
}
function updBubbles() {
  for (var i = bub.length - 1; i >= 0; i--) {
    var b = bub[i];
    b.x += b.vx + Math.sin(t / 9 + b.ph) * 0.15;
    b.y += b.vy;
    b.vx *= 0.975;
    b.vy = b.vy * 0.975 - 0.012;
    b.l--;
    if (b.l <= 0) {
      if (b.r > 3.5 && i % 3 === 0) tone(1200 + (i % 5) * 150, 500, 0.06, 'sine', 0.04);
      burst(b.x, b.y, '#cfefff', 3, 2);
      bub.splice(i, 1);
    }
  }
}
function drawBubbles() {
  for (var i = 0; i < bub.length; i++) {
    var b = bub[i], al = Math.min(1, b.l / 25), r = b.r * (1 + (1 - b.l / b.m) * 0.25);
    ctx.globalAlpha = al * 0.9;
    ctx.fillStyle = 'rgba(150,230,255,0.28)';
    ctx.beginPath();
    ctx.arc(Math.floor(b.x), Math.floor(b.y), r, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#e8fbff';
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.fillRect(Math.floor(b.x - r * 0.45), Math.floor(b.y - r * 0.5), Math.max(1, Math.floor(r * 0.35)), Math.max(1, Math.floor(r * 0.35)));
  }
  ctx.globalAlpha = 1;
}
function drawBul(b) {
  if (!b || !ch) return;
  var i;
  if (b.wave) {
    var hs = [10, 18, 26], ys = [8, 4, 0];
    ctx.fillStyle = ch.acc;
    for (i = 0; i < 3; i++) {
      ctx.fillRect(Math.floor(b.vx > 0 ? b.x + i * 4 : b.x + 8 - i * 4), Math.floor(b.y + ys[i]), 4, hs[i]);
    }
    ctx.fillStyle = '#fff';
    ctx.fillRect(Math.floor(b.vx > 0 ? b.x + 8 : b.x), Math.floor(b.y + 3), 4, 20);
    return;
  }
  if (b.big) {
    drawBulRib(b);
    ctx.globalAlpha = 0.55;
    drawOrb({x: b.vx > 0 ? b.x - 10 : b.x + b.w - 2, y: b.y + 3, w: 12, h: b.h - 6, c: ch.color});
    ctx.globalAlpha = 1;
  }
  drawOrb(b, b.col || ch.acc);
}
function drawBar(x, y, v, m, c, nw) {
  panel(x - 4, y - 4, 16, m * 3 + 7, c === '#f66' || c === '#fa4' ? '#ff6a5c' : GOLD, NAVY, 4);
  for (var i = 0; i < m; i++) {
    ctx.fillStyle = i < v ? c : (nw && i >= m - nw && Math.floor((state === 'heart' ? hgt : t) / 2) % 2 ? '#fff' : '#0f4556');
    ctx.fillRect(x, y + (m - 1 - i) * 3, 8, 2);
  }
}
function drawMidBody(e) {
  var g = e.vk || 0, fl = player && player.x < e.x, rage = e.hp < (e.mx || 14) / 2 && Math.floor(t / 14) % 2;
  if (g === 4) fl = !fl;
  spr('mid' + g + '_' + (Math.floor(t / 10) % 2), Math.floor(e.x), Math.floor(e.y), fl, 20, e.inv > 0 ? '#fff' : rage ? '#f33' : null, e.inv > 0 ? 0.9 : 0.35);
}
function tileDeco(s, x0, x1) {
  var xx, y = s[1], g = ST.gm, k;
  for (xx = Math.max(s[0], Math.floor(x0 / 8) * 8); xx < x1; xx += 8) {
    k = (xx >> 3) * 7 % 5;
    if (g === 0) {
      if (k < 2) { ctx.fillStyle = 'rgba(220,200,255,0.7)'; ctx.fillRect(xx, y + 2, 1, 3 + k); ctx.fillRect(xx + 1, y + 2, 3, 1); }
    } else if (g === 1) {
      ctx.fillStyle = '#2ac870';
      ctx.fillRect(xx, y - 2 - (k & 1), 2, 3);
      if (k === 0) { ctx.fillStyle = '#ff7ad0'; ctx.fillRect(xx + 2, y - 5, 3, 3); }
    } else if (g === 2) {
      ctx.fillStyle = (xx >> 4) % 2 ? '#ffe36b' : '#1a2030';
      ctx.fillRect(xx, y + 2, 8, 2);
    } else if (g === 3) {
      if (k < 2) { ctx.fillStyle = '#ff8a2a'; ctx.fillRect(xx + 2, y + 3, 1, 4 + k); }
    } else if (g === 4) {
      ctx.fillStyle = '#e8f0ff';
      if ((xx >> 3) % 4 === 0) ctx.fillRect(xx, y + 3, 8, 1);
      ctx.fillStyle = '#2a3a4e';
      ctx.fillRect(xx + 3, y + 5, 2, 2);
    } else if (g === 5) {
      ctx.fillStyle = '#6ac83a';
      ctx.fillRect(xx, y + 2, 4, 1 + (k & 1));
      if (k === 1) { ctx.fillStyle = '#ffe8a0'; ctx.fillRect(xx + 3, y - 2, 2, 2); }
    } else if (g === 6) {
      ctx.fillStyle = '#2ac85a';
      ctx.fillRect(xx, y - 3 - (k & 1), 1, 4);
      ctx.fillRect(xx + 3, y - 2, 1, 3);
    } else if (g === 7) {
      ctx.fillStyle = '#f0fbff';
      ctx.fillRect(xx, y - 1, 8, 3);
      if (k < 2) { ctx.fillStyle = '#bfefff'; ctx.fillRect(xx + 2, y + 3, 2, 3 + k * 2); }
    }
  }
}
var MBC = ['#d8c8ff', '#ff7ad0', '#ffe36b', '#ff7a2a', '#ffffff', '#c8ff6a', '#7aff9a', '#aef', '#ff4ad8'];
function drawMon(e) {
  var g = ST.gm, n;
  if (e.type === 4) n = 'm' + g + '_cov' + (e.cov ? 0 : 1);
  else if (e.type === 2) n = 'm' + g + '_gun' + (Math.floor(t / 6) % 2);
  else if (e.type === 0) n = 'm' + g + '_walk' + (Math.floor(t / 8 + e.ox) % 2);
  else n = 'm' + g + '_fly' + (Math.floor(t / 4) % 2);
  spr(n, Math.floor(e.x), Math.floor(e.y), e.type !== 4 && player && player.x < e.x, e.w, e.inv > 0 ? '#fff' : null, 0.9);
}
function drawGame() {
  drawBG();
  var i, s;
  var sx = shake > 9 ? Math.floor(Math.random() * 3 - 1) : 0, sy = shake > 9 ? Math.floor(Math.random() * 3 - 1) : 0;
  ctx.save();
  ctx.translate(-Math.floor(cam) + sx, -Math.floor(camY) + sy);
  for (i = 0; i < SOL.length; i++) {
    s = SOL[i];
    if (PV && s[4]) continue;
    if (s[0] > cam + W || s[0] + s[2] < cam || s[1] > camY + H + 20 || s[1] + s[3] < camY - 20) continue;
    drawGround(s);
    var x0 = Math.max(s[0], Math.floor(cam / 16) * 16), x1 = Math.min(s[0] + s[2], cam + W + 16);
    ctx.fillStyle = ST.u;
    ctx.fillRect(s[0], s[1], s[2], 2);
    if (s[3] > 8) tileDeco(s, x0, x1);
  }
  drawZones();
  drawItems();
  drawObjs();
  for (i = 0; i < enemies.length; i++) {
    var e = enemies[i], fl = e.inv > 0;
    if (e.vis === false) continue;
    if (e.type === 3) drawMidBody(e);
    else drawMon(e);
  }
  drawBoss();
  for (i = 0; i < trail.length; i++) {
    ctx.globalAlpha = trail[i].l / 22;
    drawHero(trail[i], ch, true);
  }
  ctx.globalAlpha = 1;
  if (player && state === 'play') {
    dashRib.push(player.x + 6, player.y + 10, player.dashT > 0 || player.dj ? 1 : 0);
    dashRib.draw(ctx, 15, ch.acc, 0.55);
  } else dashRib.clear();
  for (i = 0; i < bullets.length; i++) drawBul(bullets[i]);
  for (i = 0; i < ebul.length; i++) drawOrb(ebul[i]);
  if (state === 'ready' && player && rdy >= 120 && rdy < 140) {
    ctx.fillStyle = '#fff';
    ctx.fillRect(Math.floor(player.x + 4), Math.min(0, camY), 4, Math.floor((player.y + 20 - Math.min(0, camY)) * (rdy - 120) / 20));
  }
  if (state === 'clear' && player && ct >= 120 && ct < 150) {
    ctx.fillStyle = '#fff';
    ctx.fillRect(Math.floor(player.x + 4), Math.min(0, camY), 4, Math.floor((player.y + 20 - Math.min(0, camY)) * (1 - (ct - 120) / 30)));
  }
  if (state === 'play' || state === 'heart' || state === 'capsule' || (state === 'clear' && ct < 120) || (state === 'ready' && rdy >= 140)) {
    if (Duel.on) drawFoe();
    if (!Duel.on || player.hp > 0) {
      drawHeroO(player, ch);
      drawAura(player, ch);
      drawSlash(player);
    }
  }
  if (state === 'capsule') drawCapFx();
  for (i = 0; i < parts.length; i++) {
    ctx.fillStyle = parts[i].c;
    ctx.fillRect(Math.floor(parts[i].x), Math.floor(parts[i].y), parts[i].s || 2, parts[i].s || 2);
  }
  drawBubbles();
  ctx.restore();
  drawSteam();
  if (state === 'play' || state === 'heart') {
    for (i = 0; i < 12; i++) {
      var sx2 = (i * 67 + t * 0.25 * (1 + i % 3) + Math.sin(t / 40 + i) * 8) % W, sy2 = H - ((t * 0.35 * (1 + i % 3) + i * 41) % H);
      ctx.fillStyle = i % 2 ? 'rgba(190,120,255,0.45)' : 'rgba(255,255,255,0.3)';
      ctx.fillRect(Math.floor(sx2), Math.floor(sy2), 2 + i % 2, 2 + i % 2);
    }
    if (!PV) {
    if (!VG) {
      VG = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62);
      VG.addColorStop(0, 'rgba(0,0,0,0)');
      VG.addColorStop(1, 'rgba(0,0,10,0.38)');
    }
    ctx.fillStyle = VG;
    ctx.fillRect(0, 0, W, H);
    }
  }
  if (VHY) { ctx.save(); ctx.translate(0, VHY); }
  drawHUD();
  if (boss && boss.active && !boss.dead && !(boss.pre > 0) && !(boss.intro > 70)) drawBar(W - 16, 8, boss.intro > 0 ? boss.fill : Math.max(0, boss.hp), boss.maxhp, '#f66');
  if (boss && boss.active && !boss.dead && !(boss.pre > 0) && !(boss.intro > 70)) { ctx.fillStyle = '#aab'; ctx.fillRect(W - 19, 8 + boss.maxhp * 3 + 8, 14, 12); ctx.fillStyle = '#c22'; ctx.fillRect(W - 17, 8 + boss.maxhp * 3 + 10, 10, 8); ctx.fillStyle = '#fff'; ctx.fillRect(W - 15, 8 + boss.maxhp * 3 + 12, 2, 2); ctx.fillRect(W - 11, 8 + boss.maxhp * 3 + 12, 2, 2); }
  if (midE && midIn <= 70) {
    drawBar(W - 16, 8, midIn > 0 ? midE.fill : Math.max(0, midE.hp), midE.mx, '#fa4');
    ctx.fillStyle = '#aab';
    ctx.fillRect(W - 19, 8 + midE.mx * 3 + 8, 14, 12);
    ctx.fillStyle = '#d83';
    ctx.fillRect(W - 17, 8 + midE.mx * 3 + 10, 10, 8);
    ctx.fillStyle = '#fff';
    ctx.fillRect(W - 15, 8 + midE.mx * 3 + 12, 2, 2);
    ctx.fillRect(W - 11, 8 + midE.mx * 3 + 12, 2, 2);
  }
  if (VHY) ctx.restore();
  box(drawNotes, 0.4, 330);
  if (hurtFl > 0) {
    ctx.fillStyle = 'rgba(255,40,40,' + hurtFl * 0.016 + ')';
    ctx.fillRect(0, 0, W, H);
    hurtFl--;
  }
  if (state === 'play' && player && player.hp > 0 && player.hp <= player.maxhp * 0.25) {
    lowT = (lowT + 1) % 60;
    ctx.fillStyle = 'rgba(255,0,0,' + (0.05 + 0.1 * Math.abs(Math.sin(lowT / 60 * Math.PI))) + ')';
    ctx.fillRect(0, 0, W, 10);
    ctx.fillRect(0, H - 10, W, 10);
    ctx.fillRect(0, 0, 10, H);
    ctx.fillRect(W - 10, 0, 10, H);
    if (lowT === 0) tone(1100, 1100, 0.06, 'square', 0.05);
  }
  if (flashT > 0) {
    ctx.fillStyle = 'rgba(255,255,255,' + Math.min(0.18, flashT / 45) + ')';
    ctx.fillRect(0, 0, W, H);
  }
  if (state === 'ready' && ST) {
    var lb = rsp ? 0 : rdy < 100 ? 26 : Math.max(0, 26 - (rdy - 100) * 1.3);
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, W, lb);
    ctx.fillRect(0, H - lb, W, lb);
  }
  box(drawOver, 0.42, state === 'capsule' || state === 'ending' ? 480 : 300);
}
function drawNotes() {
  if (midIn > 0) {
    if (midIn > 110) {
      if (midIn <= 170 && Math.floor(t / 8) % 2) {
        ctx.fillStyle = 'rgba(255,0,0,0.18)';
        fillAll();
      }
      if (midIn <= 170) drawTextO('때 주의!', W / 2, 90, 26, Math.floor(t / 6) % 2 ? '#f33' : '#fff', 'center');
    } else if (midIn <= 70) {
      drawTextO(MN[stageIdx] || '중간 때', W / 2, 80, 18, '#ffe36b', 'center');
      drawText('중간 때', W / 2, 96, 10, '#fff', 'center');
    }
  }
  if (boss && boss.intro > 0) {
    if (boss.intro > 120) {
      if (Math.floor(t / 8) % 2) {
        ctx.fillStyle = 'rgba(255,0,0,0.18)';
        fillAll();
      }
      drawTextO('때 주의!', W / 2, 90, 26, Math.floor(t / 6) % 2 ? '#f33' : '#fff', 'center');
    } else {
      drawTextO(BN[stageIdx] || 'BOSS', W / 2, 80, 18, '#ffe36b', 'center');
    }
  }
  if (cpT > 0) {
    cpT--;
    arrow(196, 28, 96, 18, GOLD);
    drawText('CHECKPOINT', 240, 41, 11, INK, 'center');
  }
  if (warnT > 0 && Math.floor(t / 16) % 2) drawTextO('중간 때', W / 2, 70, 20, '#ff0', 'center');
  if (state === 'ready' && ST) {
    if (rdy >= 60 && rdy < 120 && Math.floor(rdy / 6) % 2 === 0) drawTextO('READY', W / 2, 190, 26, '#fff', 'center');
    if (!rsp && rdy >= 14 && rdy < 110) drawTextO(ST.n, W / 2, 130, 16, '#ffe36b', 'center');
  }
}
function drawOver() {
  if (capT > 0) {
    panel(104, 68, 272, 54, GOLD, DEEP, 10);
    drawText(mA, W / 2, 92, 16, '#ffe36b', 'center');
    drawText(mB, W / 2, 110, 12, '#fff', 'center');
  }
  if (state === 'clear') {
    drawClear();
  } else if (state === 'ending') {
    drawEnding();
  } else if (state === 'over') {
    ctx.fillStyle = 'rgba(5,9,20,0.72)';
    fillAll();
    panel(110, 86, 260, 100, '#ff6a5c', DEEP, 16);
    drawText('GAME OVER', W / 2, 130, 28, '#ff6a5c', 'center');
    drawText(hint('ENTER: 스테이지 선택으로', '화면을 탭하면 스테이지 선택으로'), W / 2, 162, 11, '#fff', 'center');
  } else if (state === 'status') {
    drawStatus();
  } else if (state === 'pause') {
    drawPause();
  } else if (state === 'confirm') {
    drawConfirm();
  }
  if (state === 'capsule' && capTalk) drawTalk();
  if (state === 'clear' || state === 'over' || state === 'ending') reg(0, 0, W, H, function () { pressed.Enter = true; });
}
function draw() {
  if (!ctx) return;
  HIT.length = 0;
  touchVis();
  ctx.setTransform(SC, 0, 0, SC, 0, 0);
  ctx.imageSmoothingEnabled = true;
  if (PV && state === 'title') drawTitleP();
  else if (PV && (PVR[state] || state === 'confirm' && cfBack === 'stage')) {
    if (state !== 'status') { backdrop(); split(drawMenus, PVR[state] || PVR.stage); }
    else { backdrop(); split(drawStatus, PVR.status); }
    if (state === 'slots' && slDel >= 0) box(drawSlotDel, 0.42, 280);
    if (state === 'confirm') { HIT.length = 0; box(drawConfirm, 0.42, 280); }
  } else if (PV && state === 'bossshow') box(drawMenus, 0.42, 330);
  else drawMenus();
  if (rb >= 0) box(drawKeyWait, 0.42, 300);
}
function drawMenus() {
  if (state === 'equip') drawEquip();
  else if (state === 'bossshow') drawBossShow();
  else if (state === 'title') drawTitle();
  else if (state === 'select') drawSelect();
  else if (state === 'slots') drawSlots();
  else if (state === 'stage') drawStageSel();
  else if (state === 'confirm' && cfBack === 'stage') { drawStageSel(); if (!BOXR) drawConfirm(); }
  else drawGame();
}
