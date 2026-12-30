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
function drawTitleP() {
  var bg = BGS[18], k = Math.max(W / 480, Math.min(W / 290, H * 0.42 / 270)), dh = 270 * k, y0 = Math.round(H * 0.42), i, y, on, bw = W - 60, bh = 38;
  ctx.fillStyle = '#d6eef6';
  ctx.fillRect(0, 0, W, H);
  if (bg.complete) {
    for (y = y0 + 1; y > 0; y -= 190 * k) {
      for (i = 0; i * 110 * k < W; i++) {
        ctx.save();
        ctx.translate(i % 2 ? (i + 1) * 110 * k : i * 110 * k, y - 190 * k);
        ctx.scale(i % 2 ? -1 : 1, 1);
        ctx.drawImage(bg, 0, 0, bg.width * 110 / 480, bg.height * 190 / 270, 0, 0, 110 * k + 0.5, 190 * k + 0.5);
        ctx.restore();
      }
    }
    ctx.drawImage(bg, W - 480 * k, y0, 480 * k, dh);
    ctx.drawImage(bg, 0, bg.height * 0.96, bg.width, bg.height * 0.04, W - 480 * k, y0 + dh - 1, 480 * k, H - y0 - dh + 1);
  }
  ctx.save();
  ctx.translate(W / 2, VHY + H * 0.1);
  ctx.rotate(-0.05);
  drawTextO('때밀이', 0, 60, 72, '#fff', 'center');
  drawTextO('대포', 8, 134, 84, '#3fbf5a', 'center');
  ctx.restore();
  y = Math.min(H - 120, y0 + dh + 14);
  for (i = 0; i < 2; i++) {
    on = tm === i;
    arrow(30, y, bw, bh, on ? GOLD : '#2a86a0');
    drawText(TML[i], W / 2 - 6, y + 25, 17, on ? INK : '#eef4ff', 'center');
    reg(30, y, bw, bh, TMH[i] || (TMH[i] = mkTm(i)));
    y += bh + 10;
  }
  drawText('© DEVPARK', W / 2, H - 10, 9, INK, 'center');
}
function drawKeyWait() {
  ctx.fillStyle = 'rgba(5,9,20,0.78)';
  fillAll();
  panel(100, 96, 280, 78, GOLD, DEEP, 12);
  drawText(LN[rb] + ' 키를 누르세요', W / 2, 132, 15, GOLD, 'center');
  drawText('ENTER나 ESC를 누르면 취소', W / 2, 156, 9, PALE, 'center');
}
