Core.apps.vllo = {
  cls: 'vllo',
  create: function (data, core) {
    var I = core.icon;
    var SVG = {
      chevL: '<svg viewBox="0 0 24 24"><path d="M15 4.5L7.5 12l7.5 7.5"/></svg>',
      chevR: '<svg viewBox="0 0 24 24"><path d="M9 4.5l7.5 7.5L9 19.5"/></svg>',
      help: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M8.8 9.2a3.2 3.2 0 116.2 1c0 1.6-2.2 2.2-2.2 3.8M12.8 17.4h.01" stroke-width="2.2"/></svg>',
      gear: '<svg viewBox="0 0 100 100"><g fill="currentColor" stroke="none"><path fill-rule="evenodd" transform="translate(0 -10)" d="M43 18L57 18L59.5 27.5A32 32 0 0 1 66.8 30.5L75.8 24.2L85.7 34.1L79.5 43.2A32 32 0 0 1 82.5 50.5L92 53L92 67L82.5 69.5A32 32 0 0 1 79.5 76.8L85.7 85.8L75.8 95.7L66.8 89.5A32 32 0 0 1 59.5 92.5L57 102L43 102L40.5 92.5A32 32 0 0 1 33.2 89.5L24.2 95.7L14.3 85.8L20.5 76.8A32 32 0 0 1 17.5 69.5L8 67L8 53L17.5 50.5A32 32 0 0 1 20.5 43.2L14.3 34.1L24.2 24.2L33.2 30.5A32 32 0 0 1 40.5 27.5ZM50 42A18 18 0 1 0 50 78A18 18 0 1 0 50 42Z"/></g></svg>',
      play: core.icons.play,
      full: '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 15v5h-5M20 9V4h-5M4 15v5h5"/></svg>',
      first: '<svg viewBox="0 0 24 24"><path d="M5 5v14M19 5L8.5 12 19 19z"/></svg>',
      prev: '<svg viewBox="0 0 24 24"><path d="M8.5 5v14M20 5l-10 7 10 7z"/></svg>',
      next: '<svg viewBox="0 0 24 24"><path d="M15.5 5v14M4 5l10 7L4 19z"/></svg>',
      last: '<svg viewBox="0 0 24 24"><path d="M19 5v14M5 5l10.5 7L5 19z"/></svg>',
      plus: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M6.5 12h11M12 6.5v11"/></svg>',
      music: '<svg viewBox="0 0 24 24"><path d="M8 18.5V5h11v12M8 9.5h11"/><circle cx="5.8" cy="18.3" r="2.4"/><circle cx="16.8" cy="16.6" r="2.4"/></svg>',
      wave: '<svg viewBox="0 0 24 24"><path d="M2 12h3.5l2-5 3 11 3-15 3 17 2-8h4"/></svg>',
      aiv: '<svg viewBox="0 0 24 24"><path d="M5 4h8M4 8v9h6l3 3.5 3-3.5h4V8"/><path d="M9 10v5M12 9v7M15 10v5"/></svg>',
      text: '<svg viewBox="0 0 24 24"><path d="M5 8V5h14v3M12 5v14M9 19h6"/></svg>',
      label: '<svg viewBox="0 0 24 24"><path d="M4 10.5l8-7 8 7V20H4z"/><path d="M8 15h8M8 18h5"/></svg>',
      sub: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 14.5h17M7 17.5h7"/></svg>',
      autosub: '<svg viewBox="0 0 24 24"><path d="M13 4.5H4.5v15h15V11"/><path d="M4.5 14.5h15M8 17.5h6"/><text x="15.5" y="9.5" font-size="8" font-weight="700" fill="currentColor" stroke="none" text-anchor="middle">AI</text></svg>',
      filter: '<svg viewBox="0 0 24 24"><circle cx="9" cy="9.5" r="5.5"/><circle cx="14.5" cy="14.5" r="5.5"/></svg>',
      special: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M7 17l5-5M15 7v2M14 8h2"/></svg>',
      distort: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 9.2h17M3.5 14.8h17M9.2 3.5v17M14.8 3.5v17"/></svg>',
      trash: core.icons.trash,
      listen: '<svg viewBox="0 0 100 100"><path d="M32 20L72 44C78 47.5 78 52.5 72 56L32 80C26 83.5 22 80 22 73L22 27C22 20 26 16.5 32 20Z" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      moveto: '<svg viewBox="0 0 100 100"><g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M40 18H60V42H72L50 68L28 42H40Z"/><line x1="24" y1="80" x2="76" y2="80"/></g></svg>',
      pencil: '<svg viewBox="0 0 24 24"><path d="M4 20l1-4.5L16.5 4a2 2 0 012.8 0l.7.7a2 2 0 010 2.8L8.5 19zM4 21h16"/></svg>',
      start: '<svg viewBox="0 0 24 24"><path d="M4 4v16M7.5 12h10M12 7.5L17.5 12 12 16.5"/></svg>',
      scissors: '<svg viewBox="0 0 24 24"><circle cx="7" cy="7" r="2.8"/><circle cx="17" cy="7" r="2.8"/><path d="M9 9l9 11M15 9L6 20"/></svg>',
      swap: '<svg viewBox="0 0 24 24"><path d="M20 8H5.5l3-3M4 16h14.5l-3 3"/></svg>',
      folder: '<svg viewBox="0 0 24 24"><path d="M3.5 7.5v10h17V9.5h-8l-2-2z"/></svg>',
      waveform: '<svg viewBox="0 0 24 24"><path d="M4 9v6M8 6v12M12 3v18M16 7v10M20 10v4"/></svg>',
      noise: '<svg viewBox="0 0 24 24"><path d="M3 12h2M7 7v10M11 4v16M15 8v8M19 10v4M22 12h0"/></svg>',
      fade: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8v8M12 8v8M16 8v8"/></svg>',
      speed: '<svg viewBox="0 0 24 24"><text x="12" y="16" font-size="12" font-weight="600" fill="currentColor" stroke="none" text-anchor="middle">1.0x</text></svg>',
      vol: '<svg viewBox="0 0 24 24"><path d="M12 4l7 8-7 8-7-8z"/></svg>',
      keyfr: '<svg viewBox="0 0 24 24"><path d="M12 3.5l6 8.5-6 8.5-6-8.5z"/></svg>',
      gridI: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17"/></svg>',
      magnet: '<svg viewBox="0 0 24 24"><path d="M6 4v9a6 6 0 0012 0V4h-4v9a2 2 0 01-4 0V4z"/></svg>',
      crown: '<svg viewBox="0 0 100 100"><g fill="currentColor" stroke="none"><path d="M16 63L17.5 24C17.8 21.2 20.6 19.6 23.2 20.7L38 27L50 14C51.3 12.6 53.5 12.6 54.8 14L66.8 27L81.6 20.7C84.2 19.6 87 21.2 87.3 24L88.8 63C89 65.5 87 67.5 84.5 67.5H20.3C17.8 67.5 15.8 65.5 16 63Z"/><rect x="16" y="74.5" width="72.8" height="10" rx="3.5"/></g></svg>',
      gift: '<svg viewBox="0 0 24 24"><rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18v3.5H3zM12 9v11M12 9c-3 0-5-1.2-5-3s2.5-2 5 3c2.5-5 5-4.8 5-3s-2 3-5 3z"/></svg>',
      menu: core.icons.menu,
      chevCircle: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M7.5 10.5l4.5 4.5 4.5-4.5" stroke="#16171b" stroke-width="2.4"/></svg>',
      watch: '<svg viewBox="0 0 100 100"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M32 23H68" stroke-width="7"/><path d="M32 77H68" stroke-width="7"/><rect x="20" y="30" width="60" height="40" rx="10" stroke-width="6"/><rect x="27" y="37" width="46" height="26" rx="4" fill="currentColor" stroke="none"/></g></svg>',
      blocksDown: '<svg viewBox="0 0 100 100"><g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><rect x="20" y="16" width="30" height="14" rx="4"/><rect x="20" y="43" width="30" height="14" rx="4"/><rect x="20" y="70" width="30" height="14" rx="4"/><path d="M72 35V65"/><path d="M61 54L72 65L83 54"/></g></svg>',
      fileDown: '<svg viewBox="0 0 24 24"><path d="M7 3.5h7l4 4v13H7zM13 3.5v5h5M12 11v6M9.5 14.5l2.5 2.5 2.5-2.5"/></svg>',
      timer3: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><text x="12" y="16" font-size="9" font-weight="700" fill="currentColor" stroke="none" text-anchor="middle">3</text></svg>',
      warn: '<svg viewBox="0 0 24 24"><path d="M12 5.3l8.4 14.2H3.6z" fill="#f5c518" stroke="#f5c518" stroke-width="2.6" stroke-linejoin="round"/><path d="M12 10v5M12 17.5h.01" stroke="#232428" stroke-width="2"/></svg>',
      trend: '<svg viewBox="0 0 24 24"><path d="M5 5v14h14M5 15l4-4 4 4 5-8"/></svg>',
      frame: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="2"/><circle cx="12" cy="12" r="3.5"/></svg>',
      alignL2: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h10M4 17h16"/></svg>',
      alignC2: '<svg viewBox="0 0 24 24"><path d="M4 7h16M7 12h10M4 17h16"/></svg>',
      alignR2: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 12h10M4 17h16"/></svg>',
      square: '<svg viewBox="0 0 24 24"><rect x="4.5" y="4.5" width="15" height="15" rx="2"/></svg>',
      pct40: '<svg viewBox="0 0 24 24"><text x="12" y="16" font-size="11" fill="currentColor" stroke="none" text-anchor="middle">40%</text></svg>',
      flip: '<svg viewBox="0 0 24 24"><path d="M12 3v18M4 6.5l5 2.5v6l-5 2.5zM20 6.5L15 9v6l5 2.5z"/></svg>',
      focus: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4M12 10v4M10 12h4"/></svg>',
      layers: '<svg viewBox="0 0 24 24"><path d="M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4"/></svg>',
      home3: '<svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg>',
      doneRed: '<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="95" fill="none" stroke="#e9416a" stroke-width="5"/><path d="M62 98l30 40 60-84" fill="none" stroke="#e9416a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      moveAll: '<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/></svg>'
    };
    var imgDir = new URL(data.imgDir || '../../sa/10/img/', location.href).href;
    var NAVW = 358;
    var TRKW = 366;
    var LOGO_BOX = [220, 385, 100, 66];
    var LOGO_SVG = '<svg viewBox="76 6 148 98" width="100" height="66" fill="none" stroke="#fe2c5e" style="stroke:#fe2c5e" stroke-linecap="round" stroke-linejoin="round">' +
      '<g id="vlLg"><path d="M86 40L97 79L108 40"/><path d="M126 40V79H144"/><path d="M154 40V79H172"/><ellipse cx="197" cy="59" rx="19" ry="20"/></g>' +
      '<g id="vlDt" fill="#fe2c5e" stroke="none"><circle r="3.5"/><circle r="3.5"/><circle r="3.5"/><circle r="3.5"/></g>' +
      '<g id="vlFs"><path pathLength="1" d="M85 60C85 30 100 13 127 13C152 13 172 30 188 56" stroke-width="9"/><path pathLength="1" d="M85 56C85 82 100 99 127 99C152 99 172 82 188 56" stroke-width="9"/>' +
      '<path d="M192 56L215 40V72Z" fill="#fe2c5e" stroke-width="4"/></g></svg>';

    var TARGET = {
      audio: ['.v-side', '음성 녹음'],
      recStart: ['.v-rbtn'],
      recStop: ['.v-rbtn'],
      recDone: ['.v-btn', '완료'],
      autoSub: ['.v-r2', 'AI자동 자막'],
      generate: ['.v-btn', '생성하기'],
      edit: ['.v-r2', '편집'],
      fixOk: ['.v-ok'],
      fixDone: ['.v-btn', '완료'],
      fxTab: ['.v-tab', '효과'],
      distort: ['.v-side', '왜곡(모자이크)'],
      blur: ['.v-fc'],
      blurDone: ['.v-btn', '완료'],
      track: ['.v-r2', '얼굴 트래킹'],
      trackGo: ['.v-btn', '트래킹하기'],
      trackDone: ['.v-btn', '완료'],
      export: ['.v-out'],
      export2: ['.v-bigb']
    };

    function txt(cls, x, y, s, w) {
      return '<p class="' + cls + '" style="left:' + x + 'px;top:' + y + 'px' + (w ? ';width:' + w + 'px' : '') + '">' + s + '</p>';
    }
    function appBar(o) {
      o = o || {};
      var s = '<div class="v-bar"></div>';
      if (o.back) s += '<i class="v-ic" style="left:20px;top:58px;width:34px;height:34px">' + SVG.chevL + '</i>';
      s += '<i class="v-ic is-help" style="left:81px;top:60px;width:32px;height:32px">' + SVG.help + '</i>';
      if (o.title) {
        s += txt('v-title', 120, 66, '제목 없음 (2.12:1)<i class="v-ic" style="width:20px;height:20px;margin-left:6px;vertical-align:-4px">' + SVG.gear + '</i>', 300);
        s += '<div class="v-out" style="left:438px;top:61px"><i class="v-ic" style="width:18px;height:18px">' + I('out') + '</i>추출하기</div>';
      }
      if (o.grid) s += '<i class="v-ic is-blue" style="left:428px;top:56px;width:30px;height:30px">' + SVG.gridI + '</i><i class="v-ic is-blue" style="left:476px;top:56px;width:30px;height:30px">' + SVG.magnet + '</i>';
      return s;
    }
    function playRow(o) {
      o = o || {};
      var s = '';
      if (o.play !== false) s += '<i class="v-rb" style="left:15px;top:649px">' + SVG.play + '</i>';
      if (o.full) s += '<i class="v-rb" style="left:77px;top:649px">' + SVG.full + '</i>';
      if (o.undo !== undefined) s += '<i class="v-rb' + (o.undo ? '' : ' is-dim') + '" style="left:423px;top:649px">' + I('undo') + '</i><i class="v-rb is-dim" style="left:484px;top:649px">' + I('redo') + '</i>';
      return s;
    }
    function ruler(dots) {
      var s = '<div class="v-ruler"></div>';
      (dots || []).forEach(function (x) { s += '<b class="v-dot" style="left:' + (x - 2) + 'px"></b>'; });
      return s;
    }
    function transport(a, b) {
      return '<div class="v-trans"><i style="left:0">' + SVG.first + '</i><i style="left:90px">' + SVG.prev + '</i><u>' + a + '</u><u style="left:298px;color:#9a9b9f">' + b + '</u><i style="left:361px">' + SVG.next + '</i><i style="left:451px">' + SVG.last + '</i></div>';
    }
    function playhead(y1) {
      return '<div class="v-head" style="height:' + ((y1 || 1111) - 702) + 'px"></div>';
    }
    function sideIcon(ic, cy, label, nw) {
      return '<div class="v-side" style="top:' + (cy - 16) + 'px"><i class="v-ic">' + ic + '</i><span>' + label + '</span>' + (nw ? '<em>New</em>' : '') + '</div>';
    }
    function trackArea(rows) {
      return '<div class="v-trk"></div>' + rows;
    }
    function tabs(active) {
      var L = ['오디오', '그래픽', '글자', 'PIP', '효과'];
      var X = [70.5, 169.5, 269.5, 369, 468.5];
      var C = ['#6d9fd8', '#c7a6d3', '#7ca593', '#9fa3b8', '#b799bb'];
      var s = '<div class="v-tabs"></div>';
      if (active >= 0) s += '<div class="v-tab-on" style="left:' + (X[active] - 44) + 'px;background:' + (C[active] || '#6d9fd8') + '"></div>';
      L.forEach(function (n, i) { s += '<span class="v-tab' + (i === active ? ' is-on' : '') + '" style="left:' + (X[i] - 44) + 'px">' + n + '</span>'; });
      return s;
    }
    function bigBtn(x, y, w, h, label, c, cls) {
      return '<div class="v-btn ' + (cls || '') + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;background:' + c + '">' + label + '</div>';
    }
    function clipThumb(x, w, cls, inner) {
      return '<div class="v-clip ' + (cls || '') + '" style="left:' + x + 'px;width:' + w + 'px"><div class="v-frames"></div>' + (inner || '') + '</div>';
    }
    function badge(x2, y, tt, o) {
      o = o || {};
      return '<em class="v-badge' + (o.c ? ' ' + o.c : '') + '" style="left:' + (x2 - (o.w || 41)) + 'px;top:' + y + 'px;width:' + (o.w || 41) + 'px">' + tt + '</em>';
    }
    function swapIc() {
      return '<i class="v-ic" style="left:508px;top:783px;width:26px;height:26px">' + SVG.swap + '</i>';
    }
    function moveBtn(cx) {
      return '<i class="v-move" style="left:' + (cx - 17.5) + 'px;top:777px">' + SVG.moveAll + '</i>';
    }
    function wave(x0, n, bot, seed, c) {
      var s = '', r = seed || 7;
      for (var i = 0; i < n; i++) {
        r = (r * 9301 + 49297) % 233280;
        var h = 3 + (r / 233280) * 22 * (0.4 + 0.6 * Math.abs(Math.sin(i * 0.31 + seed)));
        s += '<b style="left:' + (x0 + i * 3) + 'px;height:' + h.toFixed(1) + 'px;bottom:' + bot + 'px;background:' + (c || '#b9babd') + '"></b>';
      }
      return '<div class="v-wave">' + s + '</div>';
    }
    function editor(o) {
      o = o || {};
      return appBar({ back: 1, title: 1 }) + playRow({ full: 1, undo: o.undo ? 1 : 0 }) + ruler(o.dots || [360, 450, 539]) +
        transport('00:00<sup>00</sup>', o.t2 || '00:05') + trackArea(o.rows || '') +
        (o.clip === false ? '' : clipThumb(271, 229, 'is-main', '') + badge(497, 809, o.t2 || '00:05', { w: 40 }) + swapIc()) +
        playhead() + tabs(o.tab === undefined ? 0 : o.tab);
    }
    function audioRows() {
      return sideIcon(SVG.plus, 779, '미디어') + sideIcon(SVG.music, 853, '배경음악', 1) + sideIcon(SVG.wave, 921, '효과음', 1) + sideIcon(I('mic'), 991, '음성 녹음') + sideIcon(SVG.aiv, 1058, 'AI 보이스', 1);
    }
    function fxRows() {
      return sideIcon(SVG.plus, 779, '미디어') + sideIcon(SVG.filter, 853, '필터/보정') + sideIcon(SVG.special, 921, '특수효과') + sideIcon(SVG.distort, 991, '왜곡<br>(모자이크)');
    }
    function clipTop(o) {
      o = o || {};
      return appBar({ grid: o.grid }) + playRow({ undo: o.undo ? 1 : 0, full: o.full }) + ruler(o.dots || [360, 450, 539]) + transport('00:00<sup>00</sup>', o.t2 || '00:05') + '<div class="v-trk is-clip"></div>';
    }
    function tools1(dis) {
      var L = [['처음부터', SVG.start], ['여기부터', SVG.first], ['분할', SVG.scissors], ['여기까지', SVG.last], ['끝까지', SVG.next]];
      return '<i class="v-ic v-chev" style="left:6px;top:979px">' + SVG.chevL + '</i><i class="v-ic v-chev" style="left:520px;top:979px">' + SVG.chevR + '</i>' +
        L.map(function (a, i) {
          return '<div class="v-tool' + (dis && dis.indexOf(i) >= 0 ? ' is-dim' : '') + '" style="left:' + (88 + i * 92) + 'px;top:960px"><i class="v-ic">' + a[1] + '</i><span>' + a[0] + '</span></div>';
        }).join('');
    }
    function faces(sel) {
      return ['블러', '픽셀', '확대', '볼록 렌즈'].map(function (t, i) {
        return '<div class="v-fc' + (sel && i === 0 ? ' is-sel' : '') + '" style="left:' + (30 + i * 118.5) + 'px"><img src="' + imgDir + 'p09_face_' + (i + 1) + '.png" alt=""></div><span class="v-fl" style="left:' + (30 + i * 118.5) + 'px">' + t + '</span>';
      }).join('');
    }
    function dimBtns(ok) {
      return bigBtn(17, 1112, 245, 55, '취소', '#4c4d50') + bigBtn(279, 1112, 245, 55, '완료', ok ? '#0a9cf7' : '#2c4a6c', ok ? 'is-done' : 'is-dimbtn');
    }

    var row2items = [['추가', SVG.plus, 164], ['음소거', I('mute'), 251], ['음량', SVG.vol, 339], ['노이즈 제거', SVG.noise, 434], ['페이드', SVG.fade, 512], ['오디오 이펙트', SVG.waveform, 605], ['에코&amp;리버브', I('mic'), 698], ['자동 자막', SVG.autosub, 786], ['배속', SVG.speed, 866]];
    var r2a = [['추가', SVG.plus, 160], ['변형', SVG.trend, 248], ['모양', SVG.square, 335], ['40%<br>강도', SVG.pct40, 419]];
    var r2b = [['반전', SVG.flip, 142 + TRKW], ['얼굴 트래킹', SVG.focus, 227 + TRKW], ['정렬', SVG.layers, 316 + TRKW], ['여기로 이동', SVG.moveto, 402 + TRKW]];

    var SC = {
      list: function () {
        return '<div class="v-full is-list">' +
          '<i class="v-ic" style="left:36px;top:74px;width:34px;height:34px">' + SVG.menu + '</i>' +
          '<div class="v-pill is-blue" style="left:348px;top:72px;width:97px;height:34px"><i class="v-ic" style="width:17px;height:17px">' + SVG.gift + '</i>친구 초대</div>' +
          '<div class="v-crown" style="left:467px;top:70px"><i class="v-ic">' + SVG.crown + '</i></div>' +
          '<div class="v-banner"><img src="' + imgDir + 'p09_banner.png" alt=""></div>' +
          '<p class="v-mp">내 프로젝트 (0) <i class="v-ic is-down">' + SVG.chevCircle + '</i></p>' +
          '<i class="v-ic v-lv" style="left:372px;top:455px">' + SVG.watch + '</i><i class="v-ic v-lv" style="left:431px;top:455px">' + SVG.blocksDown + '</i><span class="v-sel">선택</span>' +
          '<div class="v-load"><i class="v-ic">' + SVG.fileDown + '</i>프로젝트 불러오기</div></div>';
      },
      audio: function () { return editor({ rows: audioRows(), tab: 0 }); },
      record: function (o) {
        o = o || {};
        return appBar({}) + playRow({ undo: 0 }) + ruler(o.rec ? [60, 130, 200, 245, 270, 330, 400, 460] : [360, 450, 539]) +
          transport(o.rec ? '00:01<sup>02</sup>' : '00:00<sup>00</sup>', '00:05') + '<div class="v-trk is-rec"></div>' +
          (o.rec ? '<div class="v-recclip" style="left:79px;width:190px"></div>' : '') + clipThumb(271, 270, 'is-main is-dimclip', '') + playhead(878) +
          '<div class="v-recpanel"></div>' + (o.rec ? '' : '<div class="v-timer"><i class="v-ic">' + SVG.timer3 + '</i>타이머</div>') +
          '<p class="v-rtime">' + (o.rec ? '00:01' : '00:00') + '</p><div class="v-rbtn"><b class="' + (o.rec ? 'is-stop' : '') + '"></b></div><div class="v-cancel">취소</div>';
      },
      recdone: function () {
        return clipTop({ undo: 1, full: 0 }) + moveBtn(193) +
          '<div class="v-aclip"><i class="v-lh">' + SVG.chevL + '</i><div class="v-ab"><span class="v-an"><i class="v-ic">' + I('mic') + '</i>V1</span>' + wave(8, 82, 8, 5, '#fff') + '<em class="v-badge is-a" style="right:4px;bottom:3px">00:04</em></div></div>' +
          playhead(876) + '<div class="v-name"><span>파일명 :</span><b>V1</b><i class="v-ic">' + SVG.pencil + '</i></div>' +
          '<div class="v-act" style="left:152px"><i class="v-ic">' + SVG.trash + '</i><span>삭제</span></div><div class="v-act" style="left:270px"><i class="v-ic">' + SVG.listen + '</i><span>듣기</span></div><div class="v-act" style="left:388px"><i class="v-ic">' + SVG.moveto + '</i><span>여기로 이동</span></div>' +
          '<div class="v-add"><b class="v-rdot"></b>추가</div>' + bigBtn(200, 1112, 324, 55, '완료', '#0a9cf7', 'is-done');
      },
      clip: function (o) {
        o = o || {};
        var off = (o.slide || 0) * NAVW;
        var s = clipTop({ undo: 1, grid: 0 }) + moveBtn(193) +
          '<div class="v-aclip"><i class="v-lh">' + SVG.chevL + '</i><div class="v-ab"><span class="v-an"><i class="v-ic">' + I('mic') + '</i>V1</span>' + wave(8, 82, 8, 5, '#fff') + '<em class="v-badge is-a" style="right:4px;bottom:3px">00:04</em></div></div>' +
          '<div class="v-sidetabs"><i class="v-ic">' + SVG.folder + '</i><i class="v-ic">' + SVG.waveform + '</i></div>' +
          wave(274, 60, 12, 3, '#b9babd').replace('class="v-wave"', 'class="v-wave is-low"') + playhead(951) + tools1([2, 3]);
        s += '<div class="v-row2"><div class="v-row2-fix"><i class="v-ic">' + SVG.trash + '</i><span>삭제</span></div><div class="v-row2-clip"><div class="v-row2-in" id="vlRow2" style="transform:translateX(' + (-off) + 'px)">';
        row2items.forEach(function (a) { s += '<div class="v-r2" style="left:' + (a[2] - 45 - 100) + 'px"><i class="v-ic">' + a[1] + '</i><span>' + a[0] + '</span></div>'; });
        return s + '</div></div></div>' + bigBtn(10, 1112, 521, 55, '완료', '#0a9cf7', 'is-done');
      },
      subrange: function () {
        return clipTop({ undo: 1 }) + moveBtn(193) +
          '<div class="v-aclip is-ai"><i class="v-lh">' + SVG.chevL + '</i><div class="v-ab"><span class="v-an is-sm">자막 생성 범위</span>' + wave(8, 82, 14, 11, '#cfd8e6') + '<em class="v-badge is-a" style="right:4px;bottom:3px">00:04</em></div></div>' +
          '<div class="v-tools4"><div class="v-tool is-dim" style="left:46px;top:886px"><i class="v-ic">' + SVG.start + '</i><span>처음부터</span></div><div class="v-tool is-dim" style="left:163px;top:886px"><i class="v-ic">' + SVG.first + '</i><span>여기부터</span></div><div class="v-tool is-dim" style="left:277px;top:886px"><i class="v-ic">' + SVG.last + '</i><span>여기까지</span></div><div class="v-tool" style="left:400px;top:886px"><i class="v-ic">' + SVG.next + '</i><span>끝까지</span></div></div>' +
          '<div class="v-aiopt"><i>AI</i>더 정확한 처리<u class="v-tog"><b></b></u></div>' +
          '<div class="v-sel2" style="left:17px"><span>오디오 : <b>음성 녹음</b></span><i class="v-ic">' + I('refresh') + '</i></div><div class="v-sel2" style="left:278px"><span>언어 : <b>한국어</b></span><i class="v-ic">' + I('refresh') + '</i></div>' +
          bigBtn(17, 1112, 238, 55, '취소', '#4c4d50') + bigBtn(272, 1112, 252, 55, '생성하기', '#0a9cf7', 'is-done');
      },
      loading: function (o) {
        o = o || {};
        return '<div class="v-full is-load' + (o.cls ? ' ' + o.cls : '') + '">' +
          (o.back ? '<i class="v-ic" style="left:20px;top:58px;width:34px;height:34px">' + SVG.chevL + '</i>' : '') +
          '<div class="v-logo" id="vlLogo">' + LOGO_SVG + '</div>' +
          '<p class="v-lmsg">' + o.msg + '</p>' +
          '<div class="v-lbar"><i id="vlLoadBar"></i></div><u class="v-lpct" id="vlLoadPct">0%</u>' +
          (o.warn ? '<p class="v-lwarn"><i class="v-ic is-warn">' + SVG.warn + '</i>' + o.warn + '</p>' : '') + '</div>';
      },
      subdone: function (o) {
        o = o || {};
        return clipTop({ undo: 1, grid: 1 }) + moveBtn(193) +
          '<div class="v-aclip is-sub"><i class="v-lh">' + SVG.chevL + '</i><div class="v-ab"><span class="v-an"><i class="v-ic">' + SVG.sub + '</i>' + (o.text || '') + '</span><em class="v-badge is-a" style="right:4px;bottom:3px">00:03</em></div></div>' +
          '<div class="v-kf"><i class="v-ic">' + SVG.keyfr + '</i><span>변형<br>키프레임</span><u class="v-tog"><b></b></u></div><div class="v-sidetabs"><i class="v-ic">' + SVG.folder + '</i><i class="v-ic">' + SVG.waveform + '</i></div>' +
          playhead(951) + tools1([2, 3]) +
          '<div class="v-row2"><div class="v-row2-fix"><i class="v-ic">' + SVG.trash + '</i><span>삭제</span></div><div class="v-all"><u class="v-tog is-on"><b></b></u><span>전체 적용</span></div><div class="v-row2-in2"><div class="v-r2" style="left:0"><i class="v-ic">' + SVG.plus + '</i><span>추가</span></div><div class="v-r2" style="left:67px"><i class="v-ic">' + SVG.trend + '</i><span>변형</span></div><div class="v-r2" style="left:132px"><i class="v-ic">' + SVG.frame + '</i><span>마스크</span><em class="v-new2">New</em></div><div class="v-r2" style="left:198px"><i class="v-ic">' + SVG.pencil + '</i><span>편집</span></div></div></div>' +
          bigBtn(10, 1112, 521, 55, '완료', '#0a9cf7', 'is-done');
      },
      subed: function () {
        var rows = sideIcon(SVG.plus, 779, '미디어') + sideIcon(SVG.text, 853, '글자') + sideIcon(SVG.label, 921, '라벨') + sideIcon(SVG.sub, 991, '자막') + sideIcon(SVG.autosub, 1058, '자동 자막');
        return editor({ undo: 1, rows: rows, tab: 2, dots: [360, 450, 539], t2: '00:05' }) +
          '<div class="v-subbar"></div><span class="v-subtag" style="left:272px;top:1082px">여기</span><div class="v-edbox"><i class="v-ic">' + SVG.pencil + '</i></div>';
      },
      keyboard: function (o) {
        o = o || {};
        return appBar({ grid: 1 }) + playRow({ play: 0 }) + '<div class="v-kpanel"></div>' +
          '<div class="v-align"><span><i class="v-ic">' + SVG.alignL2 + '</i>왼쪽</span><span class="is-on"><i class="v-ic">' + SVG.alignC2 + '</i>가운데</span><span><i class="v-ic">' + SVG.alignR2 + '</i>오른쪽</span></div>' +
          '<div class="v-input"><span>' + (o.text || '') + '</span><i class="v-x"><b></b></i></div><div class="v-ok"><i class="v-ic">' + I('check') + '</i></div>' +
          '<div class="v-knav"><i class="v-ic">' + I('mic') + '</i><u>|||</u><u>□</u><u>◁</u><u>⌄</u></div>';
      },
      fx: function () {
        return editor({ undo: 1, rows: fxRows() + '<i class="v-crown2">' + SVG.crown + '</i>', tab: 4, dots: [360, 450, 539] });
      },
      faces: function () {
        return appBar({}) + playRow({ full: 0, play: 1 }) + '<div class="v-panel2"></div>' + faces(false) + dimBtns(false);
      },
      blursel: function () {
        var marks = Array.from({ length: 37 }, function (_, i) { return '<b' + (i % 5 === 0 ? ' class="is-b"' : '') + ' style="left:' + (85.5 + i * 13) + 'px"></b>'; }).join('');
        var pcts = [10, 20, 30, 40, 50, 60, 70].map(function (v, i) { return '<span class="v-pct' + (v === 40 ? ' is-on' : '') + '" style="left:' + (111 + i * 65) + 'px">' + v + '%</span>'; }).join('');
        return appBar({ grid: 1 }) + playRow({}) + '<div class="v-panel2"></div>' +
          '<div class="v-shape is-on" style="left:121px"><i></i><span>사각형</span></div><div class="v-shape" style="left:392px"><i class="is-r"></i><span>원</span></div>' +
          '<p class="v-str">강도</p><div class="v-scale">' + marks + pcts + '<u class="v-needle"></u></div>' + faces(true) + dimBtns(true);
      },
      blurclip: function (o) {
        o = o || {};
        var off = (o.slide || 0) * TRKW;
        var s = appBar({ grid: 1 }) + playRow({ undo: 1 }) + ruler([360, 450, 539]) + transport('00:00<sup>18</sup>', '00:05') + '<div class="v-trk is-clip"></div>' + moveBtn(193) +
          '<div class="v-aclip is-blur"><i class="v-lh">' + SVG.chevL + '</i><div class="v-ab"><span class="v-an"><i class="v-ic">' + SVG.distort + '</i>블러</span><em class="v-badge is-a" style="right:4px;bottom:3px">00:04</em></div></div>' +
          '<span class="v-subtag" style="left:226px;top:850px;border-color:#5aa0e0;color:#8fc2f5">V1</span><span class="v-subtag" style="left:272px;top:850px">여기</span>' +
          '<div class="v-kf"><i class="v-ic">' + SVG.keyfr + '</i><span>변형<br>키프레임</span><u class="v-tog"><b></b></u></div><div class="v-sidetabs"><i class="v-ic">' + SVG.folder + '</i><i class="v-ic">' + SVG.waveform + '</i></div>' +
          wave(274, 60, 12, 3, '#b9babd').replace('class="v-wave"', 'class="v-wave is-low"') + playhead(951) + tools1([2, 3]);
        s += '<div class="v-row2"><div class="v-row2-fix"><i class="v-ic">' + SVG.trash + '</i><span>삭제</span></div><div class="v-row2-clip is-w2"><div class="v-row2-in" id="vlRow2" style="transform:translateX(' + (-off) + 'px)">';
        r2a.concat(r2b).forEach(function (a) { s += '<div class="v-r2" style="left:' + (a[2] - 45 - 100) + 'px"><i class="v-ic">' + a[1] + '</i><span>' + a[0] + '</span></div>'; });
        return s + '</div></div><div class="v-prem"><i class="v-ic">' + SVG.crown + '</i><span>VLLO 프리미엄 플러스</span></div></div>' + bigBtn(10, 1112, 521, 55, '완료', '#0a9cf7', 'is-done');
      },
      trackset: function () {
        return appBar({}) + playRow({ undo: 0, play: 1 }) + ruler([360, 450, 539]) + transport('00:00<sup>18</sup>', '00:05') + '<div class="v-trk is-clip"></div>' + moveBtn(193) +
          '<div class="v-aclip is-blur"><i class="v-lh">' + SVG.chevL + '</i><div class="v-ab"><span class="v-an"><i class="v-ic">' + SVG.distort + '</i>블러</span><em class="v-badge is-a" style="right:4px;bottom:3px">00:04</em><span class="v-trg">트래킹 범위</span></div></div>' +
          '<span class="v-subtag" style="left:226px;top:850px;border-color:#5aa0e0;color:#8fc2f5">V1</span><span class="v-subtag" style="left:272px;top:850px">여기</span><div class="v-sidetabs is-s"><i class="v-ic">' + SVG.folder + '</i></div><div class="v-ti"></div>' + playhead(896) +
          '<p class="v-tinfo">트래킹 할 얼굴 영역을 설정하세요. 영역을 조금 더 넓게 설정할 때 트래킹 정확도가<br>올라갑니다.</p>' + bigBtn(172, 1026, 196, 54, '트래킹하기', '#0a9cf7', 'is-done') +
          '<div class="v-cancel2">취소</div>';
      },
      export: function () {
        return '<div class="v-full is-exp"><i class="v-ic" style="left:22px;top:60px;width:34px;height:34px">' + SVG.chevL + '</i><p class="v-et">추출하기</p>' +
          '<div class="v-etabs"><span class="is-on">비디오</span><span>GIF</span><span>프로젝트</span><span>자막</span><span>오디오</span><u></u></div>' +
          '<p class="v-es" style="top:236px">파일</p><div class="v-ebox" style="top:262px;height:118px"><div class="v-er"><span>파일명</span><em>제목 없음</em></div><div class="v-er is-2"><span>저장 위치</span><em><b>앨범</b> | 파일</em></div></div>' +
          '<p class="v-es" style="top:398px">추출 옵션</p><div class="v-ebox" style="top:424px;height:54px"><div class="v-er"><span>추출 범위</span><em><b>전체</b> &gt;</em></div></div>' +
          '<p class="v-es" style="top:498px">포맷</p><div class="v-ebox" style="top:524px;height:324px"><div class="v-er is-fmt"><b>기본값 (추천)</b><u>▲</u></div><div class="v-er is-sl"><span>해상도</span><em>1920 x 906 / 기본값</em></div><div class="v-sl"><i style="width:55%"></i><b style="left:55%"></b></div><div class="v-ticks"><span>SD</span><span>HD</span><span>Full HD</span><span>QHD</span><span>4K UHD</span></div><div class="v-er is-sl" style="margin-top:12px"><span>프레임레이트</span><em>기본값</em></div><div class="v-sl"><i style="width:84%"></i><b style="left:84%"></b></div><div class="v-ticks"><span>18</span><span>24</span><span>25</span><span>30</span><span>60</span></div></div>' +
          '<div class="v-eb"><span>완료 알람</span><u class="v-tog is-on"><b></b></u></div>' +
          '<div class="v-bigb"><i class="v-ic">' + I('out') + '</i>추출하기 (약 5.56 MB)</div></div>';
      },
      saved: function () {
        return '<div class="v-full is-saved"><i class="v-ic" style="left:22px;top:60px;width:34px;height:34px">' + SVG.chevL + '</i><i class="v-ic" style="left:489px;top:60px;width:34px;height:34px">' + SVG.home3 + '</i>' +
          '<div class="v-chk">' + SVG.doneRed + '</div>' +
          '<p class="v-sv1">저장 완료</p><p class="v-sv2">저장 위치 : 앨범</p><div class="v-sv3">추출한 파일 확인하기 &gt;</div><p class="v-sv4"><i></i>공유하기<i></i></p>' +
          '<div class="v-soc"><img src="' + imgDir + 'p09_share_1.png" alt=""><img src="' + imgDir + 'p09_share_2.png" alt=""><img src="' + imgDir + 'p09_share_3.png" alt=""><img src="' + imgDir + 'p09_share_4.png" alt=""></div></div>';
      }
    };

    function runLogo(box) {
      var svg = box.querySelector('svg');
      var lg = svg.querySelector('#vlLg').children;
      var dt = svg.querySelector('#vlDt').children;
      var fs = svg.querySelector('#vlFs').children;
      var DOT = [[97, 57], [133, 57], [169, 57], [203, 57]];
      var ANC = [[97, 59], [135, 59], [163, 59], [197, 59]];
      var T = 6.2, t0 = performance.now();
      var cl = function (x) { return Math.max(0, Math.min(1, x)); };
      var ez = function (x) { x = cl(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
      var mix = function (a, b, k) { return a + (b - a) * k; };
      function draw(c) {
        var lp = c < 0.6 ? ez(c / 0.6) : c < 1.6 ? 1 : c < 2.3 ? 1 - ez((c - 1.6) / 0.7) : 0;
        var f = c < 3.1 ? 0 : c < 4.1 ? ez(c - 3.1) : c < 5.4 ? 1 : c < 5.9 ? 1 - ez((c - 5.4) / 0.5) : 0;
        var sw = 6.5 * ((svg.clientWidth || 100) / 148);
        for (var i = 0; i < 4; i++) {
          var s = Math.max(lp, 0.0001), x = mix(DOT[i][0], ANC[i][0], lp), y = mix(DOT[i][1], ANC[i][1], lp);
          lg[i].setAttribute('transform', 'translate(' + x + ' ' + y + ') scale(' + s + ') translate(' + (-ANC[i][0]) + ' ' + (-ANC[i][1]) + ')');
          lg[i].setAttribute('stroke-width', sw);
          lg[i].setAttribute('vector-effect', 'non-scaling-stroke');
          lg[i].style.display = lp > 0.002 ? '' : 'none';
        }
        var showDots = lp <= 0.002;
        var top = ez(f / 0.7), bot = ez((f - 0.2) / 0.8);
        var d = [DOT[0].slice(), DOT[1].slice(), DOT[2].slice(), DOT[3].slice()], r = [3.5, 3.5, 3.5, 3.5], o = [1, 1, 1, 1];
        d[0][0] = mix(97, 86, cl(f / 0.15));
        o[0] = top > 0.02 ? 0 : 1;
        var e = ez(f / 0.8);
        d[1] = [mix(133, 118, e), mix(57, 50, e)];
        r[1] = mix(3.5, 7, e);
        d[2] = [mix(169, 188, ez(f / 0.5)), 57];
        o[2] = 1 - cl((f - 0.35) / 0.3);
        var tail = cl((f - 0.6) / 0.4);
        d[3] = [mix(203, 205, ez(f / 0.6)), mix(57, 56, ez(f / 0.6))];
        r[3] = mix(3.5, 9, ez(f / 0.6));
        o[3] = 1 - tail;
        for (var j = 0; j < 4; j++) {
          dt[j].setAttribute('cx', d[j][0]);
          dt[j].setAttribute('cy', d[j][1]);
          dt[j].setAttribute('r', r[j]);
          dt[j].style.opacity = showDots ? o[j] : 0;
        }
        [top, bot].forEach(function (q, idx) { fs[idx].style.display = q > 0.02 ? '' : 'none'; fs[idx].setAttribute('stroke-dasharray', q + ' 2'); });
        fs[2].style.opacity = tail;
        fs[2].setAttribute('transform', 'translate(205 56) scale(' + (0.4 + 0.6 * tail) + ') translate(-205 -56)');
      }
      function tick() {
        if (!box.isConnected) return;
        draw(((performance.now() - t0) / 1000) % T);
        requestAnimationFrame(tick);
      }
      tick();
    }

    var refs = {};
    var blurMode = '';
    var activePlace = null;

    function faceAt(pl, t) {
      var KS = pl.keys;
      for (var i = 1; i < KS.length; i++) {
        if (t <= KS[i][0]) {
          var a = KS[i - 1], b = KS[i], f = (t - a[0]) / ((b[0] - a[0]) || 1);
          return [a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
        }
      }
      var l = KS[KS.length - 1];
      return [l[1], l[2]];
    }
    function placeBlur(el, W, H, t, pl) {
      var dw = Math.max(W, H * 16 / 9), dh = dw * 9 / 16, f = faceAt(pl, t), d = pl.size * dw * 1.15;
      el.style.width = el.style.height = d + 'px';
      el.style.left = ((W - dw) / 2 + f[0] * dw - d / 2) + 'px';
      el.style.top = ((H - dh) / 2 + f[1] * dh - d / 2) + 'px';
    }
    function applyPlace(pl) {
      if (!pl) return;
      activePlace = pl;
      refs.viewer.style.backgroundImage = "url('" + imgDir + pl.thumb + ".jpg')";
      refs.vid.classList.remove('is-on');
      if (refs.vid.getAttribute('src') !== pl.video) {
        refs.vid.src = pl.video;
        refs.vid.pause();
      }
      refs.stack.style.setProperty('--thumb', "url('" + imgDir + pl.thumb + ".jpg')");
    }
    function findHit(name) {
      var t = TARGET[name];
      if (!t || !refs.stack.lastElementChild) return null;
      var list = Array.prototype.filter.call(refs.stack.lastElementChild.querySelectorAll(t[0]), function (e) {
        return !t[1] || e.textContent.trim().indexOf(t[1]) === 0;
      });
      return list[t[2] || 0] || null;
    }

    return {
      refs: refs,
      NAVW: NAVW,
      TRKW: TRKW,
      placeBlur: placeBlur,
      applyPlace: applyPlace,
      playClip: function () {
        refs.vid.classList.add('is-on');
        refs.vid.currentTime = 0;
        refs.vid.play().catch(function () {});
      },
      build: function (screen, frame) {
        var home = '<div class="app-home is-purple"><button type="button" class="app-icon" data-hit="app" aria-label="VLLO 앱 클릭"><i><img src="' + core.legacy + 'img/app/logo_vllo.png" alt=""></i>VLLO</button></div>';
        var vlHtml = '<div class="vl"><div class="v-bg"></div>' +
          '<div class="v-view"><video muted playsinline preload="auto"></video><i class="v-blurbox"></i><p class="v-sub"></p><i class="v-trkbox"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i></i></div>' +
          '<div class="v-stack"></div><div class="v-hots"></div></div>';
        screen.insertAdjacentHTML('beforeend', home + vlHtml);
        refs.frame = frame;
        refs.screen = screen;
        refs.status = screen.querySelector('.phone-status');
        refs.home = screen.querySelector('.app-home');
        refs.vl = screen.querySelector('.vl');
        refs.viewer = screen.querySelector('.v-view');
        refs.vid = screen.querySelector('.v-view video');
        refs.blur = screen.querySelector('.v-blurbox');
        refs.sub = screen.querySelector('.v-sub');
        refs.trk = screen.querySelector('.v-trkbox');
        refs.stack = screen.querySelector('.v-stack');
        refs.hots = screen.querySelector('.v-hots');
        refs.hand = core.el('div', 'v-hand is-box');
        refs.hand.innerHTML = '<i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i>';
        refs.viewer.appendChild(refs.hand);
        function loop() {
          if (!refs.vl.isConnected) return;
          if (activePlace && blurMode) {
            var W = refs.viewer.clientWidth, H = refs.viewer.clientHeight, t = blurMode === 'play' ? (refs.vid.currentTime || 0) : 0;
            placeBlur(refs.blur, W, H, t, activePlace);
            if (blurMode === 'edit') {
              refs.hand.style.left = refs.blur.style.left;
              refs.hand.style.top = refs.blur.style.top;
              refs.hand.style.width = refs.blur.style.width;
              refs.hand.style.height = refs.blur.style.height;
            }
            if (blurMode === 'track') {
              var dw = Math.max(W, H * 16 / 9), dh = dw * 9 / 16, f = faceAt(activePlace, 0), d = activePlace.size * dw * 1.7;
              refs.trk.style.left = ((W - dw) / 2 + f[0] * dw - d / 2) + 'px';
              refs.trk.style.top = ((H - dh) / 2 + f[1] * dh - d / 2) + 'px';
              refs.trk.style.width = d + 'px';
              refs.trk.style.height = d + 'px';
            }
          }
          requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
      },
      render: function (ctx) {
        var step = ctx.step;
        Array.prototype.forEach.call(refs.screen.querySelectorAll('.kbd-db'), function (k) { k.remove(); });
        refs.hots.innerHTML = '';
        if (refs.screen.clientWidth) refs.vl.style.transform = 'scale(' + (refs.screen.clientWidth / 540) + ')';
        if (step.vlog) {
          refs.frame.style.display = 'none';
          return;
        }
        refs.frame.style.display = '';
        if (step.home) {
          refs.home.style.display = '';
          refs.vl.style.opacity = '0';
          refs.screen.classList.remove('is-dark');
          refs.status.classList.add('is-dark');
          return;
        }
        refs.home.style.display = 'none';
        refs.vl.style.opacity = '';
        refs.screen.classList.add('is-dark');
        refs.status.classList.remove('is-dark');

        var pl = (data.places && data.places[ctx.state.place]) || activePlace;
        if (pl) applyPlace(pl);
        refs.vl.classList.toggle('is-nov', !step.view);
        refs.sub.classList.toggle('is-on', !!step.sub);
        if (step.sub && pl) {
          var words = step.sub === 'err' ? pl.words.map(function (w, k) { return k === pl.bad ? pl.err : w; }) : pl.words;
          refs.sub.textContent = words.slice(0, 3).join(' ') + ' ' + words[3] + '입니다.';
        }
        refs.blur.classList.toggle('is-on', !!step.mos);
        var keep = step.mos === 'play';
        refs.vid.classList.toggle('is-on', keep);
        if (!step.play) {
          refs.vid.pause();
          if (!keep) refs.vid.currentTime = 0;
        }
        blurMode = step.mos || '';
        refs.hand.classList.toggle('is-on', step.mos === 'edit');
        refs.trk.classList.toggle('is-on', step.mos === 'track');

        var opt = step.opt || {};
        if (step.scr === 'keyboard' && pl) {
          var kw = opt === 'err' ? pl.words.map(function (w, k) { return k === pl.bad ? pl.err : w; }) : pl.words;
          opt = { text: kw.slice(0, 3).join(' ') + ' ' + kw[3] + '입니다.' };
        }
        var d = core.el('div', 'v-layer');
        d.innerHTML = SC[step.scr](opt);
        refs.stack.textContent = '';
        refs.stack.appendChild(d);
        var lgo = d.querySelector('#vlLogo');
        if (lgo) {
          var sv = lgo.querySelector('svg');
          sv.style.left = LOGO_BOX[0] + 'px';
          sv.style.top = LOGO_BOX[1] + 'px';
          sv.style.width = LOGO_BOX[2] + 'px';
          sv.style.height = LOGO_BOX[3] + 'px';
          runLogo(lgo);
        }
        if (step.scr === 'keyboard') refs.screen.insertAdjacentHTML('beforeend', core.kbdDb());
        var hKey = step.hit || step.armKey;
        if (hKey && TARGET[hKey]) {
          var el = findHit(hKey);
          if (el) {
            el.dataset.hit = hKey;
            core.hitPad(el, hKey, ctx.page.hot);
          }
        }
      }
    };
  }
};
