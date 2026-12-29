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
function drawKeyWait() {
  ctx.fillStyle = 'rgba(5,9,20,0.78)';
  ctx.fillRect(0, 0, W, H);
  panel(100, 96, 280, 78, GOLD, DEEP, 12);
  drawText(LN[rb] + ' 키를 누르세요', W / 2, 132, 15, GOLD, 'center');
  drawText('ENTER나 ESC를 누르면 취소', W / 2, 156, 9, PALE, 'center');
}
