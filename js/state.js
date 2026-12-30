var cv = document.getElementById('c');
var ctx = cv ? cv.getContext('2d') : null;
var PV = false, VBY = 270, VHY = 0, VSC = 1, BOXK = 0, BOXX = 0, BOXY = 0, W = 480, H = 270, LW = 2400, GR = 0.3;
var keys = {}, pressed = {}, released = {};
var state = 'title', sel = 0, t = 0, cam = 0, shake = 0, sid = 0;
var player = null, ch = null, boss = null;
var bullets = [], ebul = [], enemies = [], parts = [], trail = [], bub = [];
var selHero = [{}, {}];
var hb = {x: 0, y: 0, w: 0, h: 0};
var hx = 0, hy = 0, hf = 1, hg = false;
var AC = null, muted = false, toneN = 0;
var CHARS = [
  {name: '대포 세신사', desc: '때 대포 / 모아 밀기', color: '#2f6bff', lite: '#7fa6ff', dark: '#1b3a99', acc: '#8fd3ff', type: 'shot', speed: 1.5, dash: 2.4, hp: 20, atkB: 0, sa: 3},
  {name: '때수건 검객', desc: '3연속 밀기 / 대시 난무', color: '#d8343a', lite: '#ff8a8a', dark: '#7d1c25', acc: '#ffd24a', type: 'slash', speed: 1.7, dash: 2.73, hp: 20, atkB: 0, sa: 5}
];
var ARMS = [
  [{an: '기본', ad: '밸런스형'},
   {an: '찜질복', ad: '호버링 (점프 중 X 꾹)', color: '#e8a21c', lite: '#ffe08a', dark: '#8a5a10', acc: '#ffffff', hover: true, hp: 24, speed: 1.6, dash: 2.52},
   {an: 'VIP 가운', ad: '호버링 + F 전신 세신', color: '#dfe6f5', lite: '#ffffff', dark: '#3a4a8a', acc: '#6fe8ff', hover: true, nova: true, hp: 28, speed: 1.7, dash: 2.65, atkB: 1, sa: 5}],
  [{an: '기본', ad: '밸런스형'},
   {an: '숯가마 검객', ad: '공격력 x2 / 받는 피해 x2', color: '#2b2b3a', lite: '#6a6a8c', dark: '#0e0e16', acc: '#e8e8ff', saber: '#ff4a5a', atkM: 2, defM: 2, speed: 1.8, dash: 2.9, sa: 10}]
];
var arm = [0, 0];
function mkChar(i, a) {
  var b = CHARS[i] || CHARS[0], m = (ARMS[i] || ARMS[0])[a] || ARMS[i || 0][0], r = {}, k;
  for (k in b) r[k] = b[k];
  for (k in m) r[k] = m[k];
  if (a > 0) r.name = m.an;
  return r;
}
var SOL = [[0,230,600,40],[680,230,520,40],[1300,230,1100,40],[300,170,80,12],[860,100,16,130],[920,100,16,130],[1140,170,60,12],[1400,175,100,12],[1560,135,100,12]];
var WALKERS = [350, 800, 1000, 1450, 1700];
var FLYERS = [[500,120],[1100,100],[1650,90],[1850,110]];
var BEAM = [[6,4,1],[10,8,2],[26,14,4]];
var SLB = [[28,22,-2],[30,14,5],[36,34,-10],[46,50,-22],[34,24,-3]];
var SLD = [2, 2, 4, 3, 2], SBD = [1, 1, 1, 2, 1];
var ATKD = [12, 12, 18, 16, 7], ATKC = [8, 8, 24, 18, 0], ATKW = [26, 26, 0, 0, 0], LUN = [0.8, 0.8, 1.5, 0, 0.4];
var RUN_SW = [3, 2, 0, -3, -2, 0];
var upg = [false, false, false, false], lives = 3, cleared = [];
var stageIdx = 0, stSel = 0, ST = null, bgG = null, seed = 1, segs = [], flag = null, cks = [], cpT = 0, cap = null;
var cpX = 40, capT = 0, rdy = 0, dT = 0, rsp = false, hgt = 0;
var autoFin = false, enemySnap = '[]', VG = null, hs = 0, T1 = 30, T2 = 70, DS = 4, AD = 0, BR = 0, hgc = '#7cf';
var PN = ['양머리', '가운', '장갑', '고무신'];
var PD = ['보스 무기 에너지 효율 UP', '받는 피해 -1', '때 대포 데미지 +1', '이동 속도 UP'];
var BN = ['머리카락 뭉텅이', '쑥탕 여왕', '찌릿 오리', '불가마 두목', '폭주 샤워기', '곰팡이 대왕', '가위손 이발사', '냉탕 수영왕', '묵은때 대왕'];
var EFF = 1, SPD = 1;
var STAGES = [
  {n: '탈의실', a: '#efe6ff', b: '#c8b0ee', k: '#150d2c', l: '#7d5cff', g: '#5a4a8a', d: '#5a4a8a', u: '#efe6ff', c: '#8a4fd0', e: '#4a2a80', f: ['#c8b8ff', 0, 0.4, 1, 14], p: -1, q: 0},
  {n: '쑥탕', a: '#e4f6dc', b: '#a8d890', k: '#07281f', l: '#4dffb0', g: '#4a7a3a', d: '#4a7a3a', u: '#d8f8b8', c: '#e04aa0', e: '#8a2a68', f: ['#ff9ae0', 0.5, 0.8, 2, 2], p: 0, q: 2},
  {n: '전기탕', a: '#fff4c8', b: '#ffd86a', k: '#0a1230', l: '#ffe36b', g: '#a87a24', d: '#a87a24', u: '#fff0a8', c: '#e8c43a', e: '#8a7418', f: ['#9cc8ff', -1.2, 7, 1, 8], w: true, p: -1, q: 1},
  {n: '불가마', a: '#ffd8b8', b: '#e08a5a', k: '#2c0c06', l: '#ff8a2a', g: '#7a3420', d: '#7a3420', u: '#ffc89a', c: '#e8502a', e: '#8a2410', f: ['#ffa040', 0.3, -1, 2, 2], v: true, p: 1, q: 3},
  {n: '폭포탕', a: '#d8f0ff', b: '#84c8f0', k: '#3a6a9a', l: '#ffffff', g: '#3a78a8', d: '#3a78a8', u: '#e8f8ff', c: '#4ab0e0', e: '#1a5a80', f: ['#ffffff', -3, 0.1, 22, 4], p: 3, q: 0},
  {n: '곰팡이 창고', a: '#eef0cc', b: '#b8c474', k: '#102a12', l: '#c8ff6a', g: '#5e6a34', d: '#5e6a34', u: '#e4f0a8', c: '#b8c83a', e: '#687418', f: ['#d8ff8a', 0.2, 0.6, 2, 2], p: -1, q: 2},
  {n: '이발소', a: '#ffe4e4', b: '#f0a0a8', k: '#082818', l: '#3aff7a', g: '#a04854', d: '#a04854', u: '#ffe0e4', c: '#3ac85a', e: '#1a7430', f: ['#7aff9a', 1, 1.2, 3, 1], p: 2, q: 1},
  {n: '얼음방', a: '#eefaff', b: '#a8d8f0', k: '#1a3452', l: '#cfefff', g: '#6aa0c0', d: '#6aa0c0', u: '#ffffff', c: '#8ae8f0', e: '#3a8a98', f: ['#ffffff', 0.3, 1.2, 2, 2], i: true, p: -1, q: 3},
  {n: '굴뚝 꼭대기', a: '#ffd0a0', b: '#ff8a6a', k: '#0b1230', l: '#4dfff0', g: '#5e4034', d: '#5e4034', u: '#ffd8a8', c: '#9a8cff', e: '#4a3ca8', f: ['#ffffff', -5, 0, 7, 1], o: true, p: -1, q: 4}
];
var DIF = 1, cla = 0, hurtFl = 0, lowT = 0;
var DIFN = ['쉬움', '보통', '어려움'], DIFC = ['#6f6', '#ff0', '#f66'];
var pm = 0, SC = 2, warnT = 0, tm = 0, rb = -1, PSZ = 1, PAL = 1, LFT = false, VOL = 0.8, OVR = {}, KM = {};
var LOG = ['KeyZ', 'KeyX', 'KeyC', 'KeyA'], LN = ['대시', '점프', '공격', '무기전환'];
