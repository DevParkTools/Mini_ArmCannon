function mkTm(k) {
  return function () {
    if (tm === k) pressed.Enter = true;
    else tm = k;
  };
}
var TSH = null;
function drawTitle() {
  var i, y, on, bg = BGS[18];
  backdrop();
  if (bg.complete) { ctx.drawImage(bg, 0, 0, W, H); }
  ctx.save();
  ctx.translate(24, 0);
  ctx.rotate(-0.05);
  drawTextO('때밀이', 0, 70, 58, '#fff');
  drawTextO('대포', 22, 128, 66, '#3fbf5a');
  ctx.restore();
  for (i = 0; i < 2; i++) {
    y = i ? 192 : 156;
    on = tm === i;
    arrow(28, y, 156, i ? 24 : 28, on ? GOLD : '#2a86a0');
    drawText(TML[i], 40, y + (i ? 17 : 19), i ? 12 : 14, on ? INK : '#eef4ff');
    reg(28, y, 156, i ? 24 : 28, TMH[i] || (TMH[i] = mkTm(i)));
  }
  drawText(hint('↑↓ 선택 · ENTER 확인', '메뉴를 탭하세요'), 12, H - 6, 8, INK);
  drawText('© DEVPARK', W - 12, H - 6, 8, INK, 'right');
}
function drawOption() {
  var i, y, v, yi, on, R = ['볼륨', '소리', LN[0], LN[1], LN[2], LN[3], '키 기본값', '난이도', '돌아가기'];
  backdrop();
  header('설정', '');
  for (i = 0, yi = 0; i < 9; i++) {
    if (TCH && i > 1 && i < 7) continue;
    y = 36 + yi * 24;
    yi++;
    on = om === i;
    panel(90, y, 300, 21, on ? GOLD : '#5ab4cc', on ? NAVY : DEEP, 6);
    if (on) { ctx.fillStyle = GOLD; ctx.fillRect(92, y + 3, 4, 16); }
    drawText(R[i], 110, y + 15, 11, on ? GOLD : '#eef4ff');
    (function (k, yy) { reg(90, yy, 300, 21, function () { om = k; if (k !== 0 && !(k >= 2 && k <= 5)) pressed.Enter = true; }); })(i, y);
    if (i === 0) {
      for (v = 0; v < 10; v++) (function (q, yy) { reg(250 + q * 10, yy + 2, 10, 17, function () { om = 0; VOL = (q + 1) / 10; saveOpt(); tone(600, 600, 0.08, 'square', 0.08); }); })(v, y);
      for (v = 0; v < 10; v++) {
        ctx.fillStyle = v < Math.round(VOL * 10) ? GOLD : '#0f4556';
        ctx.fillRect(250 + v * 10, y + 5, 8, 11);
      }
    } else if (i === 1) drawText(muted ? 'OFF' : 'ON', 250, y + 15, 11, muted ? '#ff6a5c' : '#7dff9b');
    else if (i === 7) drawText('◀ ' + DIFN[DIF] + ' ▶', 250, y + 15, 11, DIFC[DIF]);
    else if (i >= 2 && i <= 5) drawText(rb === i - 2 ? '키를 누르세요...' : codeName(OVR[LOG[i - 2]] || LOG[i - 2]), 250, y + 15, 11, rb === i - 2 ? GOLD : '#fff');
  }
  drawText(hint('←→ 볼륨 · ENTER 선택 · BACKSPACE 뒤로', '볼륨 막대를 탭하세요'), W / 2, 263, 9, PALE, 'center');
  back(404, 6);
  if (rb >= 0) reg(0, 0, W, H, function () { rb = -1; });
}
