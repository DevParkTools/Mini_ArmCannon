var items = [], zones = [], hrt = null, ht = [], wp = [], we = [], cw = -1, ct = 0, pt = 0, stx = -999, mA = '', mB = '';
var TR = ['머리카락 구역: 이동·점프력 감소', '쑥 가시 + 점프 패드', '찌릿 주의: 노란 선이 번쩍이면 피하세요', '불기둥 + 펄펄 끓는 물웅덩이', '거센 물살 + 미끄럼 벨트', '곰팡이 가스 + 버섯 점프 패드', '움직이는 회전 면도날', '미끄러운 얼음 바닥 + 떨어지는 고드름', '목욕탕의 모든 함정이 등장!'];
var WN = ['머리끈탄', '쑥잎탄', '찌릿탄', '숯불탄', '물대포', '곰팡이탄', '가위 부메랑', '냉탕탄'];
var WC = ['#c8b8ff', '#ff9ae0', '#ffe36b', '#ff7a3a', '#8fd3ff', '#c8ff6a', '#7aff9a', '#e8f8ff'];
var WK = [5, 3, 6, 7, 1, 2, 0, 4, -9];
var PARTS = [
  {n: '이태리타월', d: '공격이 적의 탄을 상쇄'},
  {n: '요구르트 쿠폰', d: '적이 회복 아이템을 더 자주 드롭'},
  {n: '미끌미끌 비누', d: '이동·대시 속도 +10%'},
  {n: '두꺼운 수건', d: '받는 피해 -1 (최소 1)'},
  {n: '통통 고무신', d: '점프력 +8%'},
  {n: '매운맛 때수건', d: '공격력 +1'},
  {n: '리필 샴푸', d: '특수무기 소모 에너지 -25%'},
  {n: '기절 방지 식혜', d: '스테이지당 1회, 치명타를 체력 1로 버팀'},
  {n: '속성 불리기', d: '차지 시간 단축 / 검객은 연속 공격 단축'}
];
var npc = null, cfBack = 'stage', eqBack = 'title', owned = [], eq = [], conf = 1, stShow = 0, showIdx = 0, HIT = [], eqSel = 0, TB = null, tvKey = '';
function hasP(i) { return eq.indexOf(i) >= 0; }
function saveParts() {
  if (!SLOTS[slot]) return;
  SLOTS[slot].po = flags(owned);
  SLOTS[slot].pe = eq.slice();
  writeSlots();
}
function toggleEquip(i) {
  var k = eq.indexOf(i);
  if (!owned[i]) { tone(150, 100, 0.2, 'square', 0.08); return; }
  if (k >= 0) eq.splice(k, 1);
  else if (eq.length >= 2) { tone(150, 100, 0.2, 'square', 0.08); return; }
  else eq.push(i);
  saveParts();
  applyUpg();
  tone(700, 1000, 0.08, 'square', 0.06);
}
function reg(x, y, w, h, fn) {
  if (BOXR && !(w >= W && h >= H) && (x + w / 2 < BOXR[0] || x + w / 2 > BOXR[0] + BOXR[2] || y + h / 2 < BOXR[1] || y + h / 2 > BOXR[1] + BOXR[3])) return;
  if (BOXK) {
    if (w >= W && h >= H) { x = 0; y = 0; w = BOXW; h = BOXH; }
    else { x = x * BOXK + BOXX; y = y * BOXK + BOXY; w *= BOXK; h *= BOXK; }
  }
  HIT.push({x: x, y: y, w: w, h: h, fn: fn});
}
function tapAt(x, y, out) {
  for (var i = HIT.length - 1; i >= 0; i--) {
    var r = HIT[i];
    if (out ? (r.w >= W && r.h >= H) : (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h)) { r.fn(); return true; }
  }
  return false;
}
function hbar(x, y, v, m, c, w) {
  var i, sw = Math.max(2, Math.floor(w / m));
  ctx.fillStyle = '#10131f';
  ctx.fillRect(x - 1, y - 1, sw * m + 2, 8);
  for (i = 0; i < m; i++) {
    ctx.fillStyle = i < v ? c : '#2a2f45';
    ctx.fillRect(x + i * sw, y, sw - 1, 6);
  }
}
var ROOT = [110, 123, 98, 87, 131, 104, 117, 92, 82];
var PAT = [[0,3,7,12,7,3,0,3,5,8,12,8,5,3,0,-1],[0,0,7,7,8,8,7,5,3,3,5,5,2,2,0,-1],[12,10,7,5,3,5,7,10,12,12,10,7,5,3,0,0],[0,7,3,7,5,8,7,12,10,7,5,7,3,5,2,0]];
function htCount() {
  var n = 0;
  for (var i = 0; i < 9; i++) if (ht[i]) n++;
  return n;
}
function cycleWpn() {
  for (var k = 1; k <= 9; k++) {
    var n = ((cw + 1 + k) % 9) - 1;
    if (n < 0 || wp[n]) { cw = n; break; }
  }
  tone(700, 900, 0.05, 'square', 0.05);
}
function useWeapon(p, big) {
  if (!p || cw < 0) return;
  var i = cw, f = p.face, x = f > 0 ? p.x + p.w + 2 : p.x - 8, y = p.y + 8, k;
  we[i] -= (big ? 3 : 1) * EFF;
  p.cool = 16;
  p.shootT = 14;
  function B(o) {
    o.w = (o.w || 6) * (big ? 1.6 : 1);
    o.h = (o.h || 6) * (big ? 1.6 : 1);
    o.dmg = (o.dmg || 2) * (big ? 2 : 1);
    o.life = o.life || 80;
    o.col = WC[i];
    o.wi = i;
    o.big = !!(o.pierce || big);
    o.wave = false;
    bullets.push(o);
  }
  if (i === 0) {
    for (k = -2; k <= 2; k++) B({x: x, y: y, vx: f * 3.5 * Math.cos(k * 0.2), vy: 3.5 * Math.sin(k * 0.2), dmg: 1, life: 30});
  } else if (i === 1) {
    for (k = -1; k <= 1; k++) B({x: x, y: y, vx: f * 3, vy: k * 1.2, life: 70});
  } else if (i === 2) {
    B({x: p.x + f * 70, y: 0, w: 8, h: 30, vx: 0, vy: 7, dmg: 3, life: 40, pierce: true});
  } else if (i === 3) {
    B({x: x, y: y, vx: f * 3, vy: -3, g: 0.25, w: 8, h: 8, dmg: 3, life: 90});
  } else if (i === 4) {
    B({x: x, y: y, vx: f * 8, w: 12, h: 5, dmg: 3, life: 60});
  } else if (i === 5) {
    B({x: x, y: y, vx: f * 2.2, w: 8, h: 8, dmg: 1, life: 36, split: true});
  } else if (i === 6) {
    B({x: x, y: y, vx: f * 4.5, w: 10, h: 10, dmg: 2, life: 100, bm: f, pierce: true});
  } else {
    for (k = -1; k <= 1; k++) B({x: x, y: y + k * 7, vx: f * 4.5, w: 8, h: 4, dmg: 2, life: 60});
  }
  tone(big ? 300 : 900, big ? 80 : 300, big ? 0.4 : 0.12, 'sawtooth', big ? 0.1 : 0.08);
}
function dropItem(e) {
  if (!e) return;
  if (e.type === 3) {
    items.push({x: e.x, y: e.y, vy: -2, type: 1, l: 900, w: 10, h: 10});
    items.push({x: e.x + 12, y: e.y, vy: -2, type: 1, l: 900, w: 10, h: 10});
    return;
  }
  var r = Math.random() * (hasP(1) ? 0.7 : 1), wneed = false, wi2;
  for (wi2 = 0; wi2 < 8; wi2++) if (wp[wi2] && we[wi2] < 16) wneed = true;
  if (r < 0.10) items.push({x: e.x, y: e.y, vy: -2, type: 1, l: 600, w: 10, h: 10});
  else if (r < 0.34) items.push({x: e.x, y: e.y, vy: -2, type: 0, l: 600, w: 6, h: 6});
  else if (wneed && r < 0.46) items.push({x: e.x, y: e.y, vy: -2, type: 2, l: 600, w: 6, h: 6});
  else if (wneed && r < 0.50) items.push({x: e.x, y: e.y, vy: -2, type: 3, l: 600, w: 10, h: 10});
}
function updateItems() {
  var p = player;
  if (!p) return;
  for (var i = items.length - 1; i >= 0; i--) {
    var it = items[i], ny;
    it.vy = Math.min(4, it.vy + 0.25);
    ny = it.y + it.vy;
    if (hit(it.x, ny, it.w, it.h)) it.vy = 0;
    else it.y = ny;
    it.l--;
    if (rect(p, it)) {
      if (it.type >= 2) {
        var wt = cw >= 0 && we[cw] < 16 ? cw : -1, wq;
        if (wt < 0) for (wq = 0; wq < 8; wq++) if (wp[wq] && we[wq] < 16 && (wt < 0 || we[wq] < we[wt])) wt = wq;
        if (wt >= 0) we[wt] = Math.min(16, we[wt] + (it.type === 3 ? 8 : 3));
        tone(500, 1300, 0.12, 'square', 0.07);
      } else {
        p.hp = Math.min(p.maxhp, p.hp + (it.type ? 6 : 2));
        tone(600, 1000, 0.12, 'triangle', 0.08);
      }
      items.splice(i, 1);
    } else if (it.l <= 0) items.splice(i, 1);
  }
}
function updateZones() {
  var p = player;
  if (!p || !ST) return;
  p.slow = false;
  var i, z, c;
  for (i = 0; i < zones.length; i++) {
    z = zones[i];
    if (z.k === 4) z.x = z.cx + Math.sin(t / 30 + z.off) * z.rng;
    if (!rect(p, z)) continue;
    if (z.k === 0) p.slow = true;
    else if (z.k === 1) hurtPlayer(2, z.x);
    else if (z.k === 4) hurtPlayer(2, z.x);
    else if (z.k === 2 && (t + z.off) % 180 > 120) hurtPlayer(2, z.x);
    else if (z.k === 3 && t % 40 === 0 && p.inv <= 0) { p.hp -= (ch.defM || 1); burst(p.x + 6, p.y + 10, '#9f5', 3); }
    else if (z.k === 5 && p.vy >= 0 && p.hurt <= 0) { p.vy = -9.5; p.ground = false; p.kick = 0; p.dashT = 0; p.dj = false; burst(p.x + 6, p.y + 20, '#fff', 6, 3); tone(300, 1100, 0.2, 'square', 0.08); }
    else if (z.k === 6 && p.ground) moveX(p, z.dir * 0.9);
    else if (z.k === 7) hurtPlayer(2, z.x);
    else if (z.k === 8 && (t + z.off) % 150 >= 90) hurtPlayer(2, z.x);
    else if (z.k === 9) { p.vy = Math.max(-2.4, p.vy * 0.92 - 0.4); p.ground = false; }
  }
  if (ST.gm === 2) {
    c = t % 170;
    if (c === 0) stx = p.x + (Math.random() - 0.5) * 160;
    if (c === 50) { shake = 8; tone(100, 30, 0.3, 'sawtooth', 0.12); }
    if (c >= 50 && c < 58 && Math.abs(p.x + 6 - stx) < 10) hurtPlayer(2, stx);
  }
  if (ST.gm === 7 && t % 90 === 0) ebul.push({x: p.x + (Math.random() - 0.5) * 120, y: camY, w: 4, h: 10, vx: 0, vy: 3});
}
function drawZones() {
  if (!ST) return;
  var i, z, k, a, c;
  for (i = 0; i < zones.length; i++) {
    z = zones[i];
    if (z.x > cam + W || z.x + z.w < cam - 20) continue;
    if (z.k === 0) {
      ctx.fillStyle = 'rgba(220,210,255,0.55)';
      for (k = 0; k <= z.w; k += 12) ctx.fillRect(Math.floor(z.x + k), z.y, 1, z.h);
      for (k = 0; k <= z.h; k += 10) ctx.fillRect(Math.floor(z.x), z.y + k, z.w, 1);
    } else if (z.k === 1) {
      for (k = 0; k < 3; k++) {
        ctx.fillStyle = '#10131f';
        ctx.fillRect(z.x + k * 8, z.y - 1, 8, 9);
        ctx.fillStyle = '#ff6aa8';
        ctx.fillRect(z.x + k * 8 + 1, z.y + 3, 6, 5);
        ctx.fillRect(z.x + k * 8 + 3, z.y, 2, 3);
      }
    } else if (z.k === 2) {
      a = (t + z.off) % 180;
      if (a > 120) {
        ctx.fillStyle = Math.floor(t / 3) % 2 ? '#ffd24a' : '#ff5a1a';
        ctx.fillRect(z.x, z.y, z.w, z.h);
        ctx.fillStyle = '#fff';
        ctx.fillRect(z.x + 5, z.y + 8, 6, z.h - 8);
      } else if (a > 100) {
        ctx.fillStyle = '#ff8a2a';
        ctx.fillRect(z.x + 4, z.y + z.h - 6, 8, 6);
      }
      ctx.fillStyle = '#555';
      ctx.fillRect(z.x + 2, z.y + z.h - 3, 12, 3);
    } else if (z.k === 3) {
      ctx.fillStyle = 'rgba(120,255,80,0.25)';
      ctx.fillRect(z.x, z.y, z.w, z.h);
      ctx.fillStyle = '#c8ff6a';
      for (k = 0; k < 4; k++) ctx.fillRect(Math.floor(z.x + ((k * 17 + t) % z.w)), Math.floor(z.y + z.h - ((k * 13 + t * 0.5) % z.h)), 3, 3);
    } else if (z.k === 5) {
      ctx.fillStyle = '#10131f';
      ctx.fillRect(z.x - 1, z.y - 1, z.w + 2, z.h + 1);
      ctx.fillStyle = '#6fe';
      ctx.fillRect(z.x, z.y, z.w, 3);
      ctx.fillStyle = '#fff';
      ctx.fillRect(z.x + 4, z.y, z.w - 8, 1);
      ctx.fillStyle = '#4ac';
      ctx.fillRect(z.x + 3, z.y + 3, z.w - 6, 3);
    } else if (z.k === 8) {
      a = (t + z.off) % 150;
      ctx.fillStyle = '#10131f';
      ctx.fillRect(z.x - 3, z.y, 12, 4);
      ctx.fillRect(z.x - 3, z.y + z.h - 4, 12, 4);
      if (a >= 90) {
        ctx.fillStyle = 'rgba(255,74,216,0.3)';
        ctx.fillRect(z.x - 3, z.y + 4, z.w + 6, z.h - 8);
        ctx.fillStyle = Math.floor(t / 2) % 2 ? '#fff' : '#ff4ad8';
        ctx.fillRect(z.x, z.y + 4, z.w, z.h - 8);
      } else if (a >= 60 && Math.floor(t / 4) % 2 === 0) {
        ctx.fillStyle = 'rgba(255,74,216,0.75)';
        for (k = z.y + 4; k < z.y + z.h - 4; k += 8) ctx.fillRect(z.x + 2, k, 2, 4);
      }
    } else if (z.k === 9) {
      ctx.fillStyle = 'rgba(77,255,240,0.14)';
      ctx.fillRect(z.x, z.y, z.w, z.h);
      ctx.fillStyle = 'rgba(170,255,250,0.6)';
      for (k = 0; k < z.w; k += 16) {
        c = z.y + z.h - ((t * 2 + k * 9) % z.h);
        ctx.fillRect(z.x + k + 6, c, 2, 2);
        ctx.fillRect(z.x + k + 4, c + 2, 6, 2);
      }
    } else if (z.k === 6) {
      ctx.fillStyle = '#10131f';
      ctx.fillRect(z.x, z.y, z.w, z.h);
      ctx.fillStyle = '#e8c43a';
      for (k = 0; k < z.w; k += 10) ctx.fillRect(Math.floor(z.x + (((k + (z.dir > 0 ? t : -t) * 0.5) % z.w) + z.w) % z.w), z.y + 1, 4, 2);
    } else if (z.k === 7) {
      ctx.fillStyle = '#10131f';
      ctx.fillRect(z.x - 1, z.y - 1, z.w + 2, z.h + 1);
      ctx.fillStyle = Math.floor(t / 8) % 2 ? '#ff7a1a' : '#ffb23a';
      ctx.fillRect(z.x, z.y, z.w, z.h);
      ctx.fillStyle = '#ffe36b';
      ctx.fillRect(Math.floor(z.x + ((t * 0.6) % (z.w - 4))), z.y - 2, 3, 2);
    } else {
      ctx.save();
      ctx.translate(Math.floor(z.x + 8), z.y + 8);
      ctx.rotate(t * 0.4);
      ctx.fillStyle = '#10131f';
      ctx.fillRect(-9, -9, 18, 18);
      ctx.fillStyle = '#ccd';
      ctx.fillRect(-7, -7, 14, 14);
      ctx.fillStyle = '#889';
      ctx.fillRect(-9, -2, 18, 4);
      ctx.fillRect(-2, -9, 4, 18);
      ctx.restore();
    }
  }
  if (ST.gm === 2) {
    c = t % 170;
    if (c > 10 && c < 50 && Math.floor(c / 4) % 2) {
      ctx.fillStyle = 'rgba(255,227,107,0.5)';
      ctx.fillRect(Math.floor(stx) - 1, Math.floor(camY), 2, H);
    }
    if (c >= 50 && c < 58) {
      ctx.fillStyle = '#fff';
      ctx.fillRect(Math.floor(stx) - 6, Math.floor(camY), 12, H);
      ctx.fillStyle = '#ffe36b';
      ctx.fillRect(Math.floor(stx) - 2, Math.floor(camY), 4, H);
    }
  }
}
function drawItems() {
  var i, it, x, y;
  for (i = 0; i < items.length; i++) {
    it = items[i];
    if (it.l < 120 && Math.floor(t / 4) % 2) continue;
    spr((it.type >= 2 ? 'it_en' : 'it_hp') + (it.w > 6 ? 'b' : 's'), Math.floor(it.x), Math.floor(it.y));
  }
  if (hrt && !hrt.got) {
    x = Math.floor(hrt.x);
    y = Math.floor(hrt.y + Math.sin(t / 10) * 2);
    spr('it_heart', x, y);
  }
}
function drawClear() {
  var a = Math.min(0.78, ct / 60), tx = ct < 50 ? W / 2 - (50 - ct) * 10 : W / 2;
  ctx.fillStyle = 'rgba(5,9,20,' + a + ')';
  fillAll();
  if (ct < 20) return;
  panel(100, 46, 280, 190, GOLD, DEEP, 16);
  cut(102, 48, 276, 40, 14, NAVY);
  drawText(stageIdx === 8 ? '목욕탕이 반짝반짝!' : '때 다 밀었다!', tx, 76, 24, GOLD, 'center');
  if (ct > 60 && ST) drawText(ST.n, W / 2, 106, 12, PALE, 'center');
  if (ct > 80) drawText('걸린 시간  ' + Math.floor(pt / 3600) + ':' + ('0' + (Math.floor(pt / 60) % 60)).slice(-2), W / 2, 132, 14, '#fff', 'center');
  if (ct > 100 && stageIdx < 8) drawText('새 무기 : ' + WN[stageIdx], W / 2, 158, 13, WC[stageIdx], 'center');
  if (ct > 120) drawText('단지우유 ' + htCount() + '/9' + (ch && ch.type === 'shot' ? '     장비 ' + (upg[0] + upg[1] + upg[2] + upg[3]) + '/4' : ''), W / 2, 184, 11, '#fff', 'center');
  if (ct > 150 && Math.floor(ct / 20) % 2 === 0) button(190, 202, 100, 22, hint('ENTER', 'TAP'), true, 11);
}
function drawEnding() {
  var i, y, L;
  ctx.fillStyle = '#0f4a5c';
  fillAll();
  for (i = 0; i < 60; i++) {
    ctx.fillStyle = (i + Math.floor(t / 15)) % 5 === 0 ? '#fff' : '#557';
    ctx.fillRect((i * 97) % W, (((i * 53 - ct * 0.3) % H) + H) % H, 1, 1);
  }
  L = ['개운합니다!', '', '때밀이 대포', '', '온 동네 때를 다 밀었습니다', '', '세신사  ' + (ch ? ch.name : ''), '단지우유 ' + htCount() + '/9', '장비 ' + (upg[0] + upg[1] + upg[2] + upg[3]) + '/4', '', 'THANK YOU FOR PLAYING'];
  for (i = 0; i < L.length; i++) {
    y = H + 20 + i * 26 - ct * 0.7;
    if (y > -20 && y < H + 20) drawText(L[i], W / 2, y, i === 0 ? 24 : 13, i === 0 ? '#ff0' : '#fff', 'center');
  }
  if (ct > 120 && Math.floor(ct / 20) % 2 === 0) drawText(hint('ENTER', 'TAP'), W - 20, H - 12, 11, '#aaa', 'right');
}
function updParts() {
  for (var k = parts.length - 1; k >= 0; k--) {
    var r = parts[k];
    r.x += r.vx;
    r.y += r.vy;
    r.l--;
    if (r.l <= 0) parts.splice(k, 1);
  }
}
