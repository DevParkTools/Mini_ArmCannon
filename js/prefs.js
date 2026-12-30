function resize() {
  if (!cv || !ctx) return;
  layout();
  var dpr = DPQuality.ratio;
  SC = Math.max(1, Math.min(6, Math.ceil(CWD * dpr / W - 0.1)));
  if (cv.width !== W * SC) {
    cv.width = W * SC;
    cv.height = H * SC;
  }
  VG = null;
  bgGrad();
  if (AR && !Duel.on) {
    cax = Math.max(0, Math.min(LW - W, AR.x - 10 + (480 - W) / 2));
    cay = camYAt(EY - 230);
  }
  needDraw = true;
}
function buildKM() {
  var i, L;
  KM = {};
  for (i = 0; i < 4; i++) { L = LOG[i]; KM[OVR[L] || L] = L; }
  for (i = 0; i < 4; i++) if (!KM[LOG[i]]) KM[LOG[i]] = '__none';
}
function saveOpt() {
  try { localStorage.setItem('nh_opt', JSON.stringify({v: VOL, m: muted, o: OVR, d: DIF, ps: PSZ, po: PAL, l: LFT})); } catch (e) {}
}
function loadOpt() {
  try {
    var d = JSON.parse(localStorage.getItem('nh_opt') || 'null');
    if (d) {
      VOL = typeof d.v === 'number' ? d.v : 0.8;
      muted = !!d.m;
      OVR = d.o || {};
      DIF = d.d === 0 || d.d === 2 ? d.d : 1;
      PSZ = d.ps >= 0.8 && d.ps <= 1.2 ? d.ps : 1;
      PAL = d.po >= 0.3 && d.po <= 1 ? d.po : 1;
      LFT = !!d.l;
    }
  } catch (e) {}
  buildKM();
}
function assignKey(code) {
  if (rb < 0 || !code) return;
  var bad = ['Enter', 'Escape', 'Backspace', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'KeyM'];
  if (bad.indexOf(code) >= 0) { rb = -1; DPSettings.open('control'); return; }
  var L = LOG[rb], old = OVR[L] || L, L2 = KM[code];
  if (L2 && L2 !== '__none' && L2 !== L) OVR[L2] = old;
  OVR[L] = code;
  buildKM();
  saveOpt();
  rb = -1;
  DPSettings.open('control');
}
function codeName(c) {
  return String(c).replace('Key', '').replace('Digit', '').replace('Arrow', '').toUpperCase();
}
function drawTextO(s2, x, y, size, c, al) {
  ctx.font = FN + size + FF;
  ctx.textAlign = al || 'left';
  ctx.lineJoin = 'round';
  ctx.lineWidth = Math.max(3, size / 8);
  ctx.strokeStyle = '#10131f';
  ctx.strokeText(s2, x, y);
  ctx.fillStyle = c;
  ctx.fillText(s2, x, y);
}
var TGB = null, TGP = null, TGN = null, TGH = null, TGG = null, TMH = [], TML = ['때 밀러 가기', '설정'];
