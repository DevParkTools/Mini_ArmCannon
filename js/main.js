var last = 0, acc = 0;
function loop(ts) {
  var ran = false;
  requestAnimationFrame(loop);
  acc += Math.min(100, ts - last);
  last = ts;
  while (acc >= 16.67) {
    holdP = false;
    update();
    if (!holdP) {
      pressed = {};
      released = {};
    }
    acc -= 16.67;
    ran = true;
  }
  if (ran || needDraw) {
    needDraw = false;
    draw();
  }
}
window.addEventListener('keydown', function (e) {
  if (!e) return;
  var AX = window.AudioContext || window.webkitAudioContext;
  if (!AC && AX) AC = new AX();
  if (AC && AC.state === 'suspended') AC.resume();
  if (e.code === 'KeyM' && !e.repeat) muted = !muted;
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].indexOf(e.code) >= 0) e.preventDefault();
  if (rb >= 0) {
    if (!e.repeat) assignKey(e.code);
    return;
  }
  var kc = KM[e.code] || e.code;
  if (!e.repeat) pressed[kc] = true;
  keys[kc] = true;
});
window.addEventListener('keyup', function (e) {
  if (!e) return;
  var kc = KM[e.code] || e.code;
  keys[kc] = false;
  released[kc] = true;
});
loadOpt();
loadSlots();
initTouch();
requestAnimationFrame(loop);
