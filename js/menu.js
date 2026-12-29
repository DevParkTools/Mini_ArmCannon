var FN = "700 ", FF = "px NH, sans-serif", GOLD = '#ffc93c', NAVY = '#1f6f86', DEEP = '#17566a', LINE = '#8ad8ec', INK = '#101830', PALE = '#d8f4fb';
function drawText(s, x, y, size, c, al) {
  ctx.font = FN + size + FF;
  ctx.fillStyle = c;
  ctx.textAlign = al || 'left';
  ctx.fillText(s, x, y);
}
function cut(x, y, w, h, c, col) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(x + c, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + h - c);
  ctx.lineTo(x + w - c, y + h);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x, y + c);
  ctx.fill();
}
function panel(x, y, w, h, border, fill, c) {
  var k = c === undefined ? 8 : c;
  cut(x, y, w, h, k, border);
  cut(x + 2, y + 2, w - 4, h - 4, Math.max(0, k - 1), fill || DEEP);
}
function arrow(x, y, w, h, col) {
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w - h / 2, y);
  ctx.lineTo(x + w, y + h / 2);
  ctx.lineTo(x + w - h / 2, y + h);
  ctx.lineTo(x, y + h);
  ctx.fill();
}
function button(x, y, w, h, label, on, size) {
  panel(x, y, w, h, on ? GOLD : LINE, on ? GOLD : NAVY, 6);
  drawText(label, x + w / 2, y + h / 2 + size * 0.36, size, on ? INK : '#eef4ff', 'center');
}
function backdrop() {
  var i;
  ctx.fillStyle = '#0f4a5c';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(86,112,159,0.14)';
  for (i = 0; i < W; i += 24) ctx.fillRect(i, 0, 1, H);
  for (i = 0; i < H; i += 24) ctx.fillRect(0, i, W, 1);
}
function header(title, sub) {
  ctx.fillStyle = NAVY;
  ctx.fillRect(0, 0, W, 28);
  ctx.fillStyle = GOLD;
  ctx.fillRect(0, 28, W, 2);
  ctx.save();
  ctx.transform(1, 0, -0.18, 1, 4, 0);
  drawText(title, 14, 20, 15, '#fff');
  ctx.restore();
  if (sub) drawText(sub, W - 14, 19, 9, PALE, 'right');
}
function back(x, y) {
  button(x, y, 66, 16, '◀ 뒤로', false, 9);
  reg(x, y, 66, 16, function () { pressed.Backspace = true; });
}
var SCG = null, SCV = null;
function drawBrackets(x, y, w, h, l, c) {
  ctx.fillStyle = c;
  ctx.fillRect(x, y, l, 3);
  ctx.fillRect(x, y, 3, l);
  ctx.fillRect(x + w - l, y, l, 3);
  ctx.fillRect(x + w - 3, y, 3, l);
  ctx.fillRect(x, y + h - 3, l, 3);
  ctx.fillRect(x, y + h - l, 3, l);
  ctx.fillRect(x + w - l, y + h - 3, l, 3);
  ctx.fillRect(x + w - 3, y + h - l, 3, l);
}
var SV = [0, 0, 0], SVN = ['HP', 'SPD', 'ATK'], SVC = ['#6f6', '#ffd24a', '#ff6a5a'];
function drawSelect() {
  var n, c, cx, on, o, am, cyc, di;
  backdrop();
  header('세신사 고르기', '');
  back(404, 6);
  for (n = 0; n < 2; n++) {
    c = mkChar(n, arm[n]);
    cx = 8 + n * 234;
    on = sel === n;
    o = selHero[n];
    am = ARMS[n].length;
    panel(cx, 36, 230, 204, on ? GOLD : '#5ab4cc', on ? NAVY : DEEP, 14);
    ctx.globalAlpha = on ? 0.35 : 0.15;
    ctx.fillStyle = c.color;
    ctx.fillRect(cx + 16, 38, 34, 200);
    ctx.fillRect(cx + 58, 38, 10, 200);
    ctx.globalAlpha = 1;
    cyc = t % 180;
    o.x = 0; o.y = 0; o.face = 1; o.ground = true; o.vx = on ? 1 : 0; o.vy = 0; o.ra = t * 0.12;
    o.dashT = 0; o.dj = false; o.wall = 0; o.hurt = 0; o.inv = 0; o.combo = 0;
    o.charge = on && c.type === 'shot' && cyc > 90 ? (cyc - 90) * 1.2 : 0;
    o.atk = (on && c.type === 'slash' && cyc < 12) ? 12 - cyc : 0;
    o.shootT = (on && c.type === 'shot' && cyc < 14) ? 14 - cyc : 0;
    cut(cx + 66, 147, 100, 8, 4, on ? GOLD : '#5ab4cc');
    ctx.save();
    ctx.translate(cx + 92, 68);
    ctx.scale(4, 4);
    drawHeroO(o, c);
    drawAura(o, c);
    ctx.restore();
    if (!on) {
      ctx.fillStyle = 'rgba(10,16,32,0.4)';
      ctx.fillRect(cx + 2, 38, 226, 200);
    }
    SV[0] = Math.round(c.hp / (c.defM || 1) / 3);
    SV[1] = Math.round((c.speed - 1) * 10);
    SV[2] = c.sa;
    for (di = 0; di < 3; di++) {
      drawText(SVN[di], cx + 14, 166 + di * 11, 8, PALE);
      for (cyc = 0; cyc < 10; cyc++) {
        ctx.fillStyle = cyc < SV[di] ? SVC[di] : '#0f4556';
        ctx.fillRect(cx + 38 + cyc * 8, 160 + di * 11, 6, 6);
      }
      drawText(SV[di], cx + 124, 166 + di * 11, 8, '#fff');
    }
    cut(cx + 2, 198, 226, 40, 12, on ? '#2a86a0' : '#17566a');
    drawText(CHARS[n].name, cx + 115, 216, 18, on ? '#fff' : PALE, 'center');
    if (am > 1) drawText(ARMS[n][arm[n]].an, cx + 115, 231, 10, on ? GOLD : PALE, 'center');
    else drawText(CHARS[n].desc, cx + 115, 231, 9, PALE, 'center');
    (function (k, x0) { reg(x0, 36, 190, 204, function () { if (sel === k) pressed.Enter = true; else sel = k; }); })(n, cx);
    if (am > 1) {
      (function (k, x0) {
        reg(x0 + 190, 62, 36, 44, function () { sel = k; pressed.ArrowUp = true; });
        reg(x0 + 190, 110, 36, 44, function () { sel = k; pressed.ArrowDown = true; });
      })(n, cx);
      for (di = 0; di < am; di++) {
        ctx.fillStyle = di === arm[n] ? GOLD : '#5ab4cc';
        ctx.fillRect(cx + 222 - am * 12 + di * 12, 188, 9, 4);
      }
      if (on) {
        button(cx + 196, 70, 24, 26, '▲', false, 11);
        button(cx + 196, 118, 24, 26, '▼', false, 11);
      }
    }
  }
  button(150, 245, 180, 20, hint('← → 캐릭터 · ↑ ↓ 아머 · ENTER', '시작'), true, 10);
  reg(150, 245, 180, 20, function () { pressed.Enter = true; });
}
function drawSlots() {
  var i, d, by, c, on, n;
  backdrop();
  header('목욕 바구니', '때밀이 대포');
  for (i = 0; i < 3; i++) {
    d = SLOTS[i];
    by = 46 + i * 62;
    on = slSel === i;
    panel(60, by, 360, 52, on ? GOLD : '#5ab4cc', on ? NAVY : DEEP, 10);
    cut(62, by + 2, 58, 48, 8, on ? GOLD : '#2a86a0');
    drawText('바구니', 90, by + 22, 9, on ? INK : PALE, 'center');
    drawText(i + 1, 90, by + 41, 18, on ? INK : '#fff', 'center');
    if (d) {
      c = mkChar(d.c, d.a);
      n = slotCount(d);
      drawText(c.name, 132, by + 23, 13, '#fff');
      drawText(d.cl[8] ? '전부 개운함' : '스테이지 ' + n + '/8', 132, by + 40, 10, d.cl[8] ? GOLD : PALE);
      drawText('목숨 ' + (d.lv || 0), 240, by + 40, 10, PALE);
      drawText('하트 ' + d.ht.filter(Boolean).length, 290, by + 40, 10, '#ff9a8c');
      panel(350, by + 11, 58, 30, '#ff6a5c', '#2a1420', 6);
      drawText('삭제', 379, by + 30, 11, '#ff9a8c', 'center');
      (function (k, yy) { reg(350, yy + 11, 58, 30, function () { slSel = k; if (SLOTS[k]) slDel = k; }); })(i, by);
    } else {
      drawText('— 새 게임 —', 270, by + 31, 13, on ? '#fff' : LINE, 'center');
    }
    (function (k, yy) { reg(60, yy, 286, 52, function () { if (slSel === k) pressed.Enter = true; else slSel = k; }); })(i, by);
  }
  if (slDel >= 0) {
    ctx.fillStyle = 'rgba(0,0,0,0.75)';
    ctx.fillRect(0, 0, W, H);
    panel(110, 82, 260, 100, '#ff6a5c', DEEP, 12);
    drawText('바구니 ' + (slDel + 1) + ' 을(를) 삭제할까요?', W / 2, 116, 13, '#fff', 'center');
    button(140, 138, 90, 28, '삭제', true, 12);
    button(250, 138, 90, 28, '취소', false, 12);
    reg(140, 138, 90, 28, function () { pressed.Enter = true; });
    reg(250, 138, 90, 28, function () { pressed.Backspace = true; });
  } else {
    drawText(hint('↑ ↓ 선택 · ENTER 시작/이어하기 · D 삭제', '파일을 탭해 시작/이어하기'), W / 2, 252, 10, PALE, 'center');
    back(10, 250);
  }
}
function drawPortrait(c, idx, x, y, sc) {
  var o = selHero[idx];
  o.x = 0; o.y = 0; o.face = 1; o.ground = true; o.vx = 0; o.vy = 0; o.ra = 0;
  o.dashT = 0; o.dj = false; o.wall = 0; o.hurt = 0; o.inv = 0; o.shootT = 0; o.combo = 0; o.charge = 0; o.atk = 0;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(sc, sc);
  drawHeroO(o, c);
  ctx.restore();
}
function drawStatus() {
  var p = player, i, y, have, sel2, wn = TCH ? '버튼: 대시 · 점프 · 공격 · 특수무기 · 무기전환' + (ch.nova ? ' · 전신 세신' : '') : '←→ 이동 · ' + codeName(OVR.KeyZ || 'KeyZ') + ' 대시 · ' + codeName(OVR.KeyX || 'KeyX') + ' 점프 · ' + codeName(OVR.KeyC || 'KeyC') + ' 공격 · V 특수 · ' + codeName(OVR.KeyA || 'KeyA') + ' 전환' + (ch.nova ? ' · F 기가' : '');
  backdrop();
  header('세신사 정보', '');
  panel(8, 36, 164, 212, '#5ab4cc', DEEP, 10);
  cut(14, 42, 52, 62, 8, '#2a86a0');
  drawPortrait(ch, ch.type === 'shot' ? 0 : 1, 34, 53, 2.5);
  drawText(ch.name, 74, 58, 12, GOLD);
  drawText('단지우유 ' + htCount() + '/9', 74, 76, 10, '#ff9a8c');
  drawText('HP ' + Math.max(0, Math.ceil(p.hp)) + ' / ' + p.maxhp, 74, 94, 10, '#fff');
  hbar(16, 112, Math.max(0, Math.ceil(p.hp)), p.maxhp, '#7dff9b', Math.min(148, p.maxhp * 6));
  if (ch.type === 'shot') {
    drawText('전설의 장비', 16, 138, 9, GOLD);
    for (i = 0; i < 4; i++) drawText((upg[i] ? '■ ' : '□ ') + PN[i] + (upg[i] ? '  ' + PD[i] : ''), 16, 152 + i * 13, 8, upg[i] ? '#fff' : LINE);
  }
  drawText('목욕용품', 16, 212, 9, GOLD);
  for (i = 0; i < 2; i++) drawText((i + 1) + '. ' + (eq[i] !== undefined ? PARTS[eq[i]].n : '-'), 16 + i * 78, 228, 8, eq[i] !== undefined ? '#fff' : LINE);
  panel(180, 36, 292, 212, '#5ab4cc', DEEP, 10);
  drawText('무기', 192, 50, 9, GOLD);
  for (i = -1; i < 8; i++) {
    y = 56 + (i + 1) * 21;
    have = i < 0 || wp[i];
    sel2 = cw === i;
    panel(188, y, 276, 19, sel2 ? GOLD : '#3a90a8', sel2 ? NAVY : DEEP, 5);
    drawText(i < 0 ? '때 대포' : have ? WN[i] : '- - - - -', 198, y + 13, 10, have ? (i < 0 ? '#fff' : WC[i]) : LINE);
    if (i >= 0 && have) hbar(356, y + 6, Math.max(0, Math.floor(we[i])), 16, WC[i], 96);
    if (have) (function (k, yy) { reg(188, yy, 276, 19, function () { cw = k; tone(700, 900, 0.05, 'square', 0.05); }); })(i, y);
  }
  button(404, 6, 66, 16, '✕ 닫기', false, 9);
  reg(404, 6, 66, 16, function () { pressed.Enter = true; });
  drawText(wn, W / 2, 260, 8, PALE, 'center');
  drawText('벽에서 점프 = 벽차기' + (ch.type === 'shot' ? ' · 공격 꾹 = 차지' : ' · 2단 점프 후 공격 = 반월참') + (ch.hover ? ' · 점프 꾹 = 호버링' : ''), W / 2, 269, 8, PALE, 'center');
}
function drawPause() {
  var PM = ['계속하기', '스테이지 다시 시작', '스테이지 선택으로', '볼륨', '소리 ' + (muted ? 'OFF' : 'ON'), '메인 화면으로'], i, v2, py, on;
  ctx.fillStyle = 'rgba(5,9,20,0.72)';
  ctx.fillRect(0, 0, W, H);
  panel(112, 30, 256, 214, GOLD, DEEP, 14);
  drawText('잠깐 쉬기', W / 2, 55, 18, GOLD, 'center');
  for (i = 0; i < 6; i++) {
    py = 66 + i * 28;
    on = pm === i;
    panel(128, py, 224, 23, on ? GOLD : '#5ab4cc', on ? GOLD : NAVY, 6);
    drawText(PM[i], i === 3 ? 140 : W / 2, py + 16, 11, on ? INK : '#eef4ff', i === 3 ? 'left' : 'center');
    if (i === 3) {
      for (v2 = 0; v2 < 10; v2++) {
        ctx.fillStyle = v2 < Math.round(VOL * 10) ? (on ? INK : '#8cf') : (on ? '#b8892a' : '#0f4556');
        ctx.fillRect(236 + v2 * 10, py + 7, 8, 10);
      }
      (function (yy) {
        reg(128, yy, 100, 23, function () { pm = 3; pressed.ArrowLeft = true; });
        reg(232, yy, 120, 23, function () { pm = 3; pressed.ArrowRight = true; });
      })(py);
    } else {
      (function (k, yy) { reg(128, yy, 224, 23, function () { if (pm === k) pressed.Enter = true; else pm = k; }); })(i, py);
    }
  }
  drawText(hint('↑↓ 선택 · ENTER 확인 · ESC 닫기', '항목을 탭하세요'), W / 2, 258, 9, PALE, 'center');
}
function drawConfirm() {
  ctx.fillStyle = 'rgba(5,9,20,0.72)';
  ctx.fillRect(0, 0, W, H);
  panel(108, 76, 264, 118, GOLD, DEEP, 14);
  drawText('메인 화면으로 돌아갈까요?', W / 2, 112, 13, '#fff', 'center');
  drawText('진행 중인 스테이지는 저장되지 않습니다', W / 2, 132, 9, PALE, 'center');
  var lab = ['예', '아니오'], i;
  for (i = 0; i < 2; i++) {
    var bx = 138 + i * 112;
    button(bx, 150, 92, 28, lab[i], conf === i, 12);
    (function (k, x0) { reg(x0, 150, 92, 28, function () { if (conf === k) pressed.Enter = true; else conf = k; }); })(i, bx);
  }
}
var EQBG = null, EQW = [], EQC = [], EQU = [], EQB = null;
var PCOL = ['#7fd3ff', '#6fe86f', '#ffd24a', '#9aa8c8', '#c8ff6a', '#ff7a5a', '#6fe8c8', '#ff9ad8', '#b890ff'];
var PSH = ['날', '회', '속', '방', '점', '공', '재', '부', '충'];
function mkEqCell(k) {
  return function () { if (eqSel === k) pressed.Enter = true; else eqSel = k; };
}
function mkEqUn(k) {
  return function () {
    if (k >= eq.length) return;
    eq.splice(k, 1);
    saveParts();
    applyUpg();
    tone(700, 500, 0.08, 'square', 0.06);
  };
}
function eqWrap(i) {
  var d = PARTS[i].d, k;
  if (EQW[i]) return EQW[i];
  if (d.length <= 17) return (EQW[i] = [d]);
  k = d.lastIndexOf(' ', 17);
  if (k < 8) k = 17;
  return (EQW[i] = [d.substring(0, k), d.substring(k).trim()]);
}
function drawMetal(x, y, w, h, inner) {
  panel(x, y, w, h, '#5ab4cc', inner, 10);
  ctx.fillStyle = GOLD;
  ctx.fillRect(x + 10, y, Math.min(34, w - 20), 2);
}
var PGC = ['#1a2030', null, '#ffffff', '#6a7a9a'];
var PG = [
  [[3, 2, 10, 9, 3], [5, 11, 6, 2, 3], [7, 13, 2, 1, 3], [7, 3, 2, 9, 1], [4, 5, 8, 2, 2]],
  [[6, 1, 4, 2, 2], [4, 3, 8, 12, 3], [5, 8, 6, 6, 1], [7, 8, 2, 5, 2], [6, 9, 4, 2, 2]],
  [[4, 2, 5, 9, 1], [4, 10, 9, 4, 1], [5, 11, 7, 1, 2], [0, 4, 3, 1, 2], [0, 7, 4, 1, 2], [1, 10, 3, 1, 2]],
  [[2, 3, 12, 10, 3], [3, 4, 4, 6, 1], [9, 4, 4, 6, 1], [7, 4, 2, 8, 2], [4, 11, 8, 1, 2]],
  [[7, 1, 2, 1, 1], [6, 2, 4, 1, 1], [5, 3, 6, 1, 1], [4, 4, 8, 1, 1], [6, 5, 4, 4, 1], [4, 10, 8, 1, 3], [5, 12, 6, 1, 3], [4, 14, 8, 1, 3]],
  [[5, 1, 6, 14, 3], [1, 5, 14, 6, 3], [3, 3, 10, 10, 3], [4, 4, 8, 8, 1], [6, 6, 4, 4, 2]],
  [[3, 3, 10, 2, 1], [3, 11, 10, 2, 1], [3, 3, 2, 10, 1], [11, 5, 2, 8, 1], [9, 1, 5, 3, 2], [2, 11, 5, 3, 2]],
  [[3, 3, 10, 10, 3], [4, 4, 8, 8, 1], [7, 5, 2, 6, 2], [5, 7, 6, 2, 2], [5, 1, 1, 2, 2], [8, 1, 1, 2, 2], [10, 1, 1, 2, 2], [5, 13, 1, 2, 2], [8, 13, 1, 2, 2], [10, 13, 1, 2, 2]],
  [[2, 2, 12, 12, 3], [3, 3, 10, 10, 1], [8, 3, 3, 3, 2], [6, 6, 4, 2, 2], [6, 8, 3, 2, 2], [5, 10, 3, 3, 2]]
];
function drawPartGlyph(i, cx, cy, sz) {
  var u = sz / 16, g = PG[i], k, q, pass, x0 = cx - sz / 2, y0 = cy - sz / 2;
  for (pass = 0; pass < 2; pass++) {
    for (k = 0; k < g.length; k++) {
      q = g[k];
      if (pass === 0) {
        ctx.fillStyle = '#1a2030';
        ctx.fillRect(x0 + (q[0] - 1) * u, y0 + (q[1] - 1) * u, (q[2] + 2) * u, (q[3] + 2) * u);
      } else {
        ctx.fillStyle = q[4] === 1 ? PCOL[i] : PGC[q[4]];
        ctx.fillRect(x0 + q[0] * u, y0 + q[1] * u, q[2] * u, q[3] * u);
      }
    }
  }
}
function drawPartIcon(i, x, y, w, h, on, own) {
  ctx.fillStyle = own ? '#d9c98a' : '#1c2f5a';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = own ? '#fff3c0' : '#2c4a86';
  ctx.fillRect(x, y, w, 2);
  ctx.fillStyle = own ? PCOL[i] : '#3c5a9a';
  ctx.fillRect(x + 3, y + h - 6, w - 6, 3);
  if (own) drawPartGlyph(i, x + w / 2, y + (h - 6) / 2 + 1, Math.floor(Math.min(w - 6, h - 12) / 2) * 2);
  else drawText('?', x + w / 2, y + h / 2 + 5, Math.floor(Math.min(w, h) * 0.6), '#6a88c8', 'center');
  if (on) {
    ctx.strokeStyle = '#ff9a2a';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
  }
}
function drawEquip() {
  var i, c, x, y, own, on, sl, w, r, p;
  if (!EQBG) {
    EQBG = ctx.createLinearGradient(0, 0, 0, H);
    EQBG.addColorStop(0, '#0f4a5c');
    EQBG.addColorStop(1, '#17566a');
    EQB = ctx.createLinearGradient(0, 16, 0, 148);
    EQB.addColorStop(0, '#2a86a0');
    EQB.addColorStop(1, '#1f6f86');
  }
  ctx.fillStyle = EQBG;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(86,112,159,0.14)';
  for (i = 0; i < W; i += 16) ctx.fillRect(i, 0, 1, H);
  for (i = 0; i < H; i += 16) ctx.fillRect(0, i, W, 1);
  p = eqSel;
  own = !!owned[p];
  drawMetal(8, 8, 150, 148, DEEP);
  ctx.fillStyle = EQB;
  ctx.fillRect(12, 12, 142, 140);
  ctx.save();
  ctx.beginPath();
  ctx.rect(12, 12, 142, 140);
  ctx.clip();
  drawPortrait(ch, sel, 59, 53, 4);
  ctx.restore();
  drawMetal(162, 8, 28, 148, DEEP);
  for (i = 0; i < 2; i++) {
    y = 16 + i * 66;
    if (eq[i] !== undefined) {
      drawPartIcon(eq[i], 166, y, 20, 54, false, true);
      drawText(i + 1, 176, y + 10, 8, '#10131f', 'center');
    } else {
      ctx.fillStyle = '#10182a';
      ctx.fillRect(166, y, 20, 54);
      drawText(i + 1, 176, y + 32, 10, '#3a4a6a', 'center');
    }
    reg(162, y, 28, 58, EQU[i] || (EQU[i] = mkEqUn(i)));
  }
  panel(194, 8, 278, 56, '#5ab4cc', NAVY, 10);
  ctx.lineWidth = 1;
  ctx.fillStyle = '#10182a';
  ctx.fillRect(200, 12, 48, 48);
  ctx.save();
  ctx.beginPath();
  ctx.rect(200, 12, 48, 48);
  ctx.clip();
  drawPortrait(ch, sel, 200, 36, 4);
  ctx.restore();
  ctx.strokeStyle = '#d0d8e4';
  ctx.strokeRect(200.5, 12.5, 47, 47);
  drawTextO('목욕용품 고르기', 258, 32, 14, '#fff');
  drawText(ch.name, 258, 50, 12, '#ffe36b');
  button(392, 40, 74, 18, '◀ 뒤로', false, 9);
  reg(392, 40, 74, 18, function () { pressed.Backspace = true; });
  cut(194, 72, 278, 22, 8, GOLD);
  drawText(own ? PARTS[p].n : '? ? ? ? ?', 333, 88, 13, INK, 'center');
  drawMetal(194, 102, 278, 158, DEEP);
  drawPartIcon(p, 204, 112, 40, 40, on = eq.indexOf(p) >= 0, own);
  if (own) {
    r = eqWrap(p);
    drawText(r[0], 254, 126, 10, '#dfe');
    if (r[1]) drawText(r[1], 254, 140, 10, '#dfe');
    drawText(on ? '장착 중' : eq.length >= 2 ? '슬롯이 가득 참' : '미장착', 254, 152, 10, on ? '#ff9a2a' : '#9ab');
  } else {
    drawText(STAGES[p].n, 254, 126, 10, '#ffe36b');
    drawText('에서 갇힌 손님을 구하면', 254, 140, 10, '#9ab');
    drawText('획득할 수 있습니다', 254, 152, 10, '#9ab');
  }
  drawText('칸', 204, 176, 9, '#8cf');
  for (i = 0; i < 2; i++) {
    x = 204 + i * 130;
    ctx.fillStyle = '#10182a';
    ctx.fillRect(x, 182, 124, 30);
    ctx.strokeStyle = eq[i] !== undefined ? '#ff9a2a' : '#334a6a';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, 182.5, 123, 29);
    drawText(i + 1, x + 8, 202, 12, '#8cf');
    drawText(eq[i] !== undefined ? PARTS[eq[i]].n : '- 비어 있음 -', x + 24, 201, 11, eq[i] !== undefined ? '#fff' : '#556');
    reg(x, 182, 124, 30, EQU[i] || (EQU[i] = mkEqUn(i)));
  }
  drawText(hint('탭 · ENTER: 장착/해제   슬롯을 탭하면 해제', '용품을 탭하면 장착 · 슬롯을 탭하면 해제'), 204, 232, 9, '#9ab');
  drawText(hint('←→↑↓ 선택   BACKSPACE 뒤로', ' '), 204, 248, 9, '#789');
  drawMetal(4, 160, 158, 100, DEEP);
  for (i = 0; i < 9; i++) {
    x = 10 + (i % 5) * 30;
    y = 166 + Math.floor(i / 5) * 47;
    drawPartIcon(i, x, y, 27, 44, eq.indexOf(i) >= 0, !!owned[i]);
    if (eq.indexOf(i) >= 0) drawText(eq.indexOf(i) + 1, x + 5, y + 11, 8, '#ff9a2a');
    if (eqSel === i) {
      ctx.strokeStyle = Math.floor(t / 8) % 2 ? '#fff' : '#ffe36b';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 1, y - 1, 29, 46);
    }
    reg(x, y, 27, 44, EQC[i] || (EQC[i] = mkEqCell(i)));
  }
}
function drawBossShow() {
  var S = STAGES[showIdx], d = BOS[showIdx] || BOS[0], u = stShow, g, i, sc = 3, bx, by, e, ox = 0, oy = 0, k;
  g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, S.a);
  g.addColorStop(1, S.b);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = S.l;
  for (i = 0; i < 30; i++) ctx.fillRect(Math.floor((i * 83 + u * (1 + i % 3) * 0.6) % W), Math.floor((i * 47 + u * 1.2) % 200), 2, 2);
  ctx.fillStyle = S.g;
  ctx.fillRect(0, 200, W, 70);
  ctx.fillStyle = S.u;
  ctx.fillRect(0, 200, W, 2);
  if (u >= 30 && u < 48) { ox = (Math.random() - 0.5) * 6; oy = (Math.random() - 0.5) * 6; }
  e = ease(Math.min(1, u / 30));
  bx = W / 2 - d.w * sc / 2 + (1 - e) * (showIdx % 2 ? -340 : 340) + ox;
  by = 202 - d.h * sc + oy;
  if (u < 30 && u % 3 === 0) for (k = 0; k < 3; k++) ctx.fillRect(Math.floor(bx + (showIdx % 2 ? -10 : d.w * sc + 4) + k * 6), Math.floor(by + Math.random() * d.h * sc), 14, 2);
  ctx.save();
  ctx.translate(Math.floor(bx), Math.floor(by));
  ctx.scale(sc, sc);
  spr('boss' + showIdx + '_' + (Math.floor(t / 16) % 2), 0, 0);
  ctx.restore();
  if (u >= 30 && u < 40) { ctx.fillStyle = 'rgba(255,255,255,' + (1 - (u - 30) / 10) + ')'; ctx.fillRect(0, 0, W, H); }
  if (u > 36) {
    var a2 = Math.min(1, (u - 36) / 14), slide = (1 - a2) * 120;
    ctx.fillStyle = NAVY;
    ctx.fillRect(0, 8, W, 56);
    ctx.fillStyle = GOLD;
    ctx.fillRect(0, 6, W, 2);
    ctx.fillRect(0, 64, W, 2);
    drawTextO(BN[showIdx] || 'BOSS', W / 2 + slide, 40, 24, '#ffe36b', 'center');
    drawText(S.n, W / 2 - slide, 56, 11, '#cde', 'center');
  }
  if (u > 40 && Math.floor(u / 15) % 2 === 0) drawText('넘기기', W - 12, H - 10, 10, '#aab', 'right');
  reg(0, 0, W, H, function () { pressed.Enter = true; });
}
