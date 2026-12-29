var slot = 0, slSel = 0, slDel = -1, sv = false, SLOTS = [null, null, null];
function loadSlots() {
  try {
    var d = JSON.parse(localStorage.getItem('nh_save') || 'null');
    if (d && d.length) for (var i = 0; i < 3; i++) SLOTS[i] = d[i] || null;
  } catch (e) {}
}
function writeSlots() { try { localStorage.setItem('nh_save', JSON.stringify(SLOTS)); } catch (e) {} }
function flags(a) {
  var r = [], i;
  for (i = 0; i < 9; i++) r.push(!!a[i]);
  return r;
}
function saveSlot() {
  SLOTS[slot] = {c: sel, a: arm[sel], up: upg.slice(), lv: lives, cl: flags(cleared), ht: flags(ht), wp: flags(wp), cw: cw, po: flags(owned), pe: eq.slice()};
  writeSlots();
}
function loadSlot(n) {
  var d = SLOTS[n];
  slot = n;
  sel = d.c;
  arm[sel] = d.a;
  ch = mkChar(d.c, d.a);
  upg = d.up || [false, false, false, false];
  lives = d.lv || 5;
  cleared = d.cl || [];
  ht = d.ht || [];
  wp = d.wp || [];
  cw = typeof d.cw === 'number' ? d.cw : -1;
  owned = d.po || [];
  eq = (d.pe || []).filter(function (i) { return owned[i]; }).slice(0, 2);
  autoFin = false;
  applyUpg();
}
function slotCount(d) {
  var n = 0;
  for (var i = 0; i < 8; i++) if (d.cl[i]) n++;
  return n;
}
function newGame(i, a) {
  ch = mkChar(i, a || 0);
  upg = [false, false, false, false];
  lives = 5;
  cleared = [];
  ht = [];
  wp = [];
  cw = -1;
  owned = [];
  eq = [];
  applyUpg();
}
function respawn() {
  var p = player;
  if (!p) return;
  p.x = cpX; p.y = cpY; cam = Math.max(0, Math.min(LW - W, cpX - 200)); camY = Math.max(0, Math.min(LH - H, cpY - 150)); p.face = 1; p.vx = 0; p.vy = 0; p.hp = p.maxhp; p.inv = 90; p.hurt = 0;
  p.dashT = 0; p.dj = false; p.charge = 0; p.atk = 0; p.aj = false; p.ad = false; p.spin = 0; p.kick = 0; p.wd = false; p.nova = 0; p.novaCD = 0; p.ran = 0; p.hold = 0; p.rlock = false; p.rk = 0; p.hov = 55;
  bullets = []; ebul = []; bub = []; parts = []; trail = [];
  if (boss && !boss.dead) boss = mkBoss();
  enemies = JSON.parse(enemySnap);
  if (MR && !MR.done) MR.on = false;
  midIn = 0;
  midE = null;
  if (npc && !npc.free) { npc.hp = npc.mx; npc.ci = 0; }
  items = [];
  csx = cam; csy = camY;
  for (var di = 0; di < doors.length; di++) doors[di].lock = false;
  rsp = true;
  rdy = 60;
  state = 'ready';
}
