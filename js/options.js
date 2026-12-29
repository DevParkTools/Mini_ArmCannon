(function () {
  var rows = [
    DPFx.row,
    {tab: 'sound', type: 'toggle', label: '소리 끄기', get: function () { return muted; }, set: function (v) { muted = v; }},
    {tab: 'sound', type: 'range', label: '소리 크기', get: function () { return VOL; }, set: function (v) { VOL = v; }, done: function () { tone(600, 600, 0.08, 'square', 0.08); }},
    {tab: 'control', type: 'range', label: '버튼 크기', min: 0.8, max: 1.2, step: 0.05, when: function () { return TCH; }, get: function () { return PSZ; }, set: function (v) { PSZ = v; resize(); }},
    {tab: 'control', type: 'range', label: '버튼 진하기', min: 0.3, max: 1, step: 0.05, when: function () { return TCH; }, get: function () { return PAL; }, set: function (v) { PAL = v; resize(); }},
    {tab: 'control', type: 'toggle', label: '왼손 모드', when: function () { return TCH; }, get: function () { return LFT; }, set: function (v) { LFT = v; resize(); }}
  ];
  LOG.forEach(function (code, i) {
    rows.push({tab: 'control', type: 'button', label: LN[i], close: true, when: function () { return !TCH && !Duel.on; }, text: function () { return codeName(OVR[code] || code); }, run: function () { rb = i; }});
  });
  rows.push({tab: 'control', type: 'button', label: '키 기본값', text: '되돌리기', when: function () { return !TCH && !Duel.on; }, run: function () { OVR = {}; buildKM(); saveOpt(); }});
  rows.push({tab: 'game', type: 'choice', label: '난이도', hint: '대전에는 적용되지 않습니다', options: DIFN.map(function (n, i) { return [i, n]; }), get: function () { return DIF; }, set: function (v) { DIF = v; }});
  DPQuality.onChange(resize);
  DPSettings.setup({
    theme: {bg: '#0f4a5c', text: '#f2fbff', accent: '#ffc93c', accentText: '#101830', line: '#08222c', off: '#3a7488'},
    rows: rows,
    onChange: saveOpt,
    onOpen: function () { lostFocus(); }
  });
})();
