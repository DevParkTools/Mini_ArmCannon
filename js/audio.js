function tone(f0, f1, d, w, v) {
  if (muted || !AC || VOL <= 0 || toneN >= 12) return;
  toneN++;
  var o = AC.createOscillator(), g = AC.createGain(), n = AC.currentTime;
  o.type = w;
  o.frequency.setValueAtTime(f0, n);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), n + d);
  g.gain.setValueAtTime(v * VOL, n);
  g.gain.exponentialRampToValueAtTime(0.001, n + d);
  o.connect(g);
  g.connect(AC.destination);
  o.onended = function () { toneN--; };
  o.start(n);
  o.stop(n + d);
}
function bgm() {
  if (muted || !AC) return;
  var bo = boss && boss.active && !boss.dead && state === 'play';
  var spd = bo ? 6 : 8;
  if (t % spd !== 0) return;
  var sp = Math.floor(t / spd), r, v, n, f;
  if (state === 'select' || state === 'slots' || state === 'stage' || state === 'title' || state === 'option' || state === 'equip' || state === 'bossshow') { r = 110; v = 1; }
  else if (state === 'play') { r = ROOT[stageIdx] || 110; v = bo ? 3 : stageIdx % 3; }
  else return;
  n = PAT[v][sp % 16];
  if (n >= 0) {
    f = r * 2 * Math.pow(2, n / 12);
    tone(f, f, spd / 60 * 0.9, 'square', 0.022);
  }
  if (sp % 2 === 0) tone(r / 2, r / 2, spd / 60 * 1.6, 'triangle', 0.05);
}
function fanfare() {
  var N = [523, 659, 784, 1047, 784, 1047];
  for (var i = 0; i < N.length; i++) {
    (function (n, d) { setTimeout(function () { tone(n, n, 0.2, 'square', 0.06); }, d); })(N[i], i * 150);
  }
}
