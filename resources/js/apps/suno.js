Core.apps.suno = {
  cls: 'sn',
  create: function (data, core) {
    var I = core.icon;
    var DEFAULT_LYRICS = '우리가 입는 옷은 사고 파는 재화\n이동을 도와주는 택시기사의 운전은 서비스\n재화는 눈에 보이는 것, 서비스는 편리함';
    var VERSIONS = data.versions || [];
    var GENRE_NAME = data.genres || { hiphop: '힙합', kpop: 'K-POP', trot: '트로트', rock: '락' };
    var lyrics = DEFAULT_LYRICS;
    try { lyrics = sessionStorage.getItem(data.lyricsKey || 'sa06_lyrics') || DEFAULT_LYRICS; } catch (e) {}

    var SVG = {
      wand: '<svg viewBox="0 0 24 24"><g fill="currentColor" stroke="none"><path fill-rule="evenodd" d="M16.887 8.504c.77.736.77 1.947 0 2.684L6.137 21.464a1.954 1.954 0 0 1-2.689 0l-.87-.832a1.85 1.85 0 0 1 0-2.684l10.75-10.277a1.954 1.954 0 0 1 2.688 0zm-3.743 1.12a.46.46 0 0 0 0 .671l1.043.997a.49.49 0 0 0 .672 0l1.002-.957a.46.46 0 0 0 0-.67l-1.044-.998a.49.49 0 0 0-.672 0z" clip-rule="evenodd"/><path d="M18.275 13.726c.232-.613 1.12-.613 1.353 0l.398 1.052a.71.71 0 0 0 .426.416l1.078.39a.7.7 0 0 1 0 1.32l-1.078.39a.71.71 0 0 0-.426.415l-.398 1.053c-.233.613-1.12.613-1.353 0l-.398-1.053a.71.71 0 0 0-.426-.416l-1.077-.389a.699.699 0 0 1 0-1.32l1.077-.39a.71.71 0 0 0 .426-.416zM6.744 4.337c.232-.613 1.12-.613 1.352 0l.399 1.053a.71.71 0 0 0 .426.415l1.077.39a.7.7 0 0 1 0 1.321l-1.077.389a.71.71 0 0 0-.426.416l-.4 1.053c-.231.613-1.12.613-1.351 0L6.346 8.32a.71.71 0 0 0-.426-.416l-1.078-.389a.699.699 0 0 1 0-1.321l1.078-.39a.71.71 0 0 0 .426-.415zM18.275 2.46c.232-.613 1.12-.613 1.353 0l.398 1.052a.71.71 0 0 0 .426.416l1.078.39a.7.7 0 0 1 0 1.32l-1.078.39a.71.71 0 0 0-.426.415l-.398 1.053c-.233.613-1.12.613-1.353 0l-.398-1.053a.71.71 0 0 0-.426-.416l-1.077-.389a.699.699 0 0 1 0-1.32l1.077-.39a.71.71 0 0 0 .426-.416z"/></g></svg>',
      mark: '<svg viewBox="0 0 24 24"><path d="M7 4h10v17l-5-4-5 4z"/></svg>',
      trash: core.icons.trash,
      lib: '<svg viewBox="0 0 24 24"><g fill="currentColor" stroke="none"><path d="M3.987 4A.99.99 0 0 0 3 4.995v13.93c0 .55.442.995.987.995a.99.99 0 0 0 .986-.995V4.995A.99.99 0 0 0 3.987 4M7.933 4a.99.99 0 0 0-.987.995v13.93c0 .55.442.995.987.995a.99.99 0 0 0 .987-.995V4.995A.99.99 0 0 0 7.933 4M10.893 4.995A.99.99 0 0 1 11.879 4a.99.99 0 0 1 .987.995v13.93a.99.99 0 0 1-.987.995.99.99 0 0 1-.986-.995zM15.065 4.243a.997.997 0 0 0-.618 1.26l4.631 13.82c.175.52.735.8 1.251.624a.997.997 0 0 0 .619-1.26l-4.632-13.82a.985.985 0 0 0-1.25-.624"/></g></svg>',
      noteStar: '<svg viewBox="0 0 24 24"><g fill="currentColor" stroke="none"><path d="m10.35 7.232-2.446.244a.865.865 0 0 0-.78.859v7.558a3 3 0 0 0-.521-.042C5.165 15.851 4 16.78 4 17.926 4 19.07 5.165 20 6.603 20c1.437 0 2.602-.929 2.602-2.074v-6.431l4.77-.475a3 3 0 0 1-.077-.173l-.572-1.395-1.4-.57a2.7 2.7 0 0 1-1.576-1.65M15.452 12.38v2.475a3 3 0 0 0-.521-.041c-1.437 0-2.603.929-2.603 2.074 0 1.146 1.166 2.075 2.603 2.075s2.603-.929 2.603-2.075V12.36a2.86 2.86 0 0 1-2.082.02M11.96 6.56a1.02 1.02 0 0 1 .647-1.004l1.67-.68a1.04 1.04 0 0 0 .57-.567l.682-1.664c.352-.86 1.575-.86 1.927 0l.682 1.664c.106.258.311.463.57.568l1.67.68c.344.14.551.417.621.722.017.407-.199.822-.646 1.004l-1.67.68c-.26.105-.465.31-.57.568l-.682 1.663c-.353.86-1.576.86-1.928 0l-.682-1.663a1.04 1.04 0 0 0-.57-.569l-1.67-.679a1.02 1.02 0 0 1-.62-.723"/></g></svg>',
      playBox: '<svg viewBox="0 0 24 24"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M10 9l5 3-5 3z"/></svg>',
      lock: '<svg viewBox="0 0 24 24"><path d="M7.6 11V8a4.4 4.4 0 018.8 0v3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><rect x="4" y="10" width="16" height="12" rx="3" fill="currentColor" stroke="none"/><circle cx="12" cy="15.4" r="1.7" fill="var(--c-black)" stroke="none"/></svg>',
      funnel: '<svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:var(--c-gray-7)"><g fill="currentColor" stroke="none"><path d="M11.003 20a.96.96 0 0 1-.711-.288.97.97 0 0 1-.287-.712v-6L4.22 5.6q-.375-.5-.112-1.05.261-.55.91-.55h13.964q.648 0 .91.55T19.78 5.6L13.995 13v6q0 .424-.287.712a.96.96 0 0 1-.71.288z"/></g></svg>',
      play: core.icons.play,
      checkCircle: '<svg viewBox="0 0 24 24" style="fill:var(--c-black);stroke:none"><circle cx="12" cy="12" r="10"/><path d="M7 12.5l3.5 3.5L17 9" stroke="var(--c-white)" stroke-width="2.6" fill="none"/></svg>',
      eqBars: '<svg viewBox="0 0 15 15" class="eq"><rect x="0" y="0" width="3.4" height="15" rx="1"/><rect x="5.8" y="3" width="3.4" height="12" rx="1"/><rect x="11.6" y="1" width="3.4" height="14" rx="1"/></svg>'
    };

    function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function A(cls, style, inner) { return '<div class="a ' + (cls || '') + '" style="' + (style || '') + '">' + (inner || '') + '</div>'; }
    function circ(cls, left, top, ic, id, hit) {
      return '<button type="button" class="a s6-ic ' + cls + '" ' + (id ? 'id="' + id + '" ' : '') + (hit ? 'data-hit="' + hit + '" ' : '') + 'style="left:' + left + 'px;top:' + top + 'px;border:0;padding:0">' + ic + '</button>';
    }
    function status(time) {
      return A('s6-st', '', '<span>' + (time || '13:13') + '</span><span class="sys">' + I('mute') + I('wifi') + I('sig') + '<em>64</em></span>');
    }
    function nav(active) {
      var xs = [46, 147, 248, 349];
      var icons = [SVG.playBox, I('search'), SVG.noteStar, SVG.lib];
      var pos = { create: 248, lib: 349 }[active];
      var h = '<div class="a s6-nav"><div class="on" style="left:' + (pos - 33) + 'px"></div>';
      xs.forEach(function (x, k) { h += '<i style="left:' + (x - 18) + 'px">' + icons[k] + '</i>'; });
      return h + '<div class="me"></div></div>';
    }
    function sysnav() {
      return A('s6-sys', '', '<i style="left:99px"></i><i style="left:107px"></i><i style="left:115px"></i><b></b><u></u>');
    }

    function createUI(o) {
      var filled = !!o.lyr;
      var H1 = filled ? 348 : 270;
      var T2 = 227 + H1 + 20;
      var T3 = T2 + 250 + 20;
      var hasSty = !!o.sty;
      var h = status(data.time);
      h += A('', 'left:145px;top:62px;width:200px;height:40px;display:flex;align-items:center;justify-content:center;gap:5px;font-size:21px;font-weight:600', '고급의' + I('chev').replace('<svg', '<svg style="width:20px;height:20px"'));
      h += A('s6-pill', 'left:370px;top:60px;width:105px;height:45px;font-size:14px;font-weight:500', 'v6-mini' + I('chev').replace('<svg', '<svg style="width:16px;height:16px"'));
      h += A('s6-pill', 'left:20px;top:140px;width:223px;height:67px', I('plus') + '오디오');
      h += A('s6-pill', 'left:254px;top:140px;width:223px;height:67px', I('plus') + '목소리');

      var c1 = '<div class="chev">' + I('chev') + '</div><div class="lab">가사</div>';
      if (filled) {
        c1 += circ('', 223, 24, I('undo')) + circ('', 279, 24, SVG.mark) + circ('', 337, 24, SVG.trash);
        c1 += '<div class="s6-tx" id="s6LyrTx" style="top:93px;height:156px">' + esc(o.lyr) + '</div>';
      } else {
        c1 += '<div class="s6-ph" style="top:80px">가사나 주제를 적어보세요</div>';
      }
      c1 += circ('is-wand', 396, 24, SVG.wand, 's6Wand1', o.hit === 'wand' ? 'wand' : '');
      var br1 = filled ? 275 : 197;
      c1 += A('s6-ic', 'left:22px;top:' + br1 + 'px;width:50px;height:50px', SVG.lib);
      c1 += A('s6-chip', 'left:87px;top:' + (br1 + 1) + 'px;width:146px;background:rgba(255,255,255,.4);border:1px solid rgba(0,0,0,.08)', SVG.checkCircle + '인스트루멘탈');
      c1 += '<button type="button" id="s6Exp1" class="a s6-ic" ' + (o.hit === 'expand' ? 'data-hit="expand" ' : '') + 'style="left:388px;top:' + br1 + 'px;width:50px;height:50px;border:0;padding:0;background:none">' + I('expandDiag') + '</button>';
      h += '<div id="s6Lyr" class="a s6-card" ' + (o.hit === 'lyr' ? 'data-hit="lyr" ' : '') + 'style="left:20px;top:227px;width:457px;height:' + H1 + 'px">' + c1 + '</div>';

      var c2 = '<div class="chev">' + I('chev') + '</div><div class="lab">스타일</div>';
      if (hasSty) {
        c2 += circ('', 223, 24, I('undo')) + circ('', 279, 24, SVG.mark) + circ('', 337, 24, SVG.trash);
        c2 += '<div class="s6-tx" style="top:94px;height:80px">' + esc(o.sty) + '</div>';
      } else {
        c2 += '<div class="s6-ph" style="top:80px">당신이 만들고 싶은 노래가 어떤 느낌이었으면 좋겠는지 설명해주세요.</div>';
      }
      c2 += circ('is-wand', 396, 24, SVG.wand);
      c2 += A('s6-ic', 'left:22px;top:178px;width:50px;height:50px', SVG.lib);
      c2 += A('s6-ic', 'left:86px;top:178px;width:50px;height:50px', I('refresh'));
      c2 += A('s6-chip', 'left:152px;top:179px;width:98px', 'hip hop');
      c2 += A('s6-chip', 'left:262px;top:179px;width:123px', 'acoustic guitar');
      c2 += A('s6-ic', 'left:388px;top:178px;width:50px;height:50px;background:none', I('expandDiag'));
      h += '<div id="s6Sty" class="a s6-card" ' + (o.hit === 'style' ? 'data-hit="style" ' : '') + 'style="left:20px;top:' + T2 + 'px;width:457px;height:250px">' + c2 + '</div>';

      if (!filled) h += A('s6-card', 'left:20px;top:' + T3 + 'px;width:457px;height:58px;border-radius:22px;background:rgba(140,118,115,.07)', '<div style="position:absolute;left:22px;top:17px;width:24px;height:24px;color:var(--c-text)">' + I('note') + '</div><div style="position:absolute;left:60px;top:0;height:58px;display:flex;align-items:center;font-size:18px;color:rgba(0,0,0,.35)">곡 제목</div>');

      if (hasSty) {
        h += circ('', 20, 872, SVG.trash).replace('style="', 'style="width:68px;height:68px;background:var(--c-gray-5);color:var(--c-black);');
        h += '<button type="button" id="s6Make" class="a s6-make" ' + (o.hit === 'make' ? 'data-hit="make" ' : '') + 'style="left:98px;top:872px;width:379px;background:linear-gradient(90deg,var(--c-card-yellow-2),var(--c-card-orange-1) 55%,var(--c-pulse));color:var(--c-white)">' + SVG.noteStar + '만들기</button>';
      } else {
        h += A('s6-make', 'left:19px;top:872px;width:458px;background:var(--c-gray-7);color:var(--c-gray-3)', SVG.noteStar + '만들기');
      }
      h += nav('create') + sysnav();
      return h;
    }

    function fullUI(v, hits) {
      var active = hits || [];
      var has = function (k) { return active.indexOf(k) >= 0; };
      var h = A('', 'left:0;top:0;width:497px;height:1075px;background:var(--c-gray-5)') + status(data.time);
      h += A('s6-sheet', '', '');
      h += A('', 'left:230px;top:64px;width:38px;height:5px;border-radius:3px;background:var(--c-line)');
      h += A('', 'left:22px;top:106px;font-size:28px;font-weight:600', '가사');
      h += '<div class="a s6-fulltx" id="s6FullTx">' + esc(VERSIONS[v] || '') + '</div>';
      var ic = [
        ['s6Prev', I('undo'), 73, has('prev') ? 'prev' : ''],
        ['s6Next2', I('redo'), 130, has('next2') ? 'next2' : ''],
        [null, SVG.lib, 188, ''],
        [null, SVG.mark, 246, ''],
        [null, SVG.trash, 304, ''],
        ['s6Wand', SVG.wand, 362, has('wandRe') ? 'wandRe' : '']
      ];
      h += '<div class="a s6-tb">' + ic.map(function (t) {
        return '<i ' + (t[0] ? 'id="' + t[0] + '" ' : '') + (t[3] ? 'data-hit="' + t[3] + '" class="hit-pulse" ' : '') + 'style="left:' + (t[2] - 33 - 16) + 'px">' + t[1] + '</i>';
      }).join('') + '</div>';
      h += '<button type="button" id="s6Check" class="a s6-check' + (has('check') ? ' hit-pulse' : '') + '"' + (has('check') ? ' data-hit="check"' : '') + '>' + I('check') + '</button>';
      h += A('', 'left:0;top:1018px;width:497px;height:57px;background:var(--c-white)') + sysnav();
      return h;
    }

    function bannerUI(ready) {
      var h = '<div class="a s6-banner' + (ready ? ' is-ready' : '') + '"' + (ready ? '' : ' style="background:var(--c-sn-bn-1)"') + '>';
      if (ready) h += '<div class="th"></div><div class="tx" style="left:97px">노래가 준비되었습니다. 탭하여 재생하세요!</div><div class="pl">' + SVG.play + '</div>';
      else h += '<div class="tx" style="left:29px">멋진 그루브가 탄생하고 있어요</div><div class="ring"></div>';
      return h + '</div>';
    }

    function songsUI(o) {
      var h = status(data.time) + bannerUI(!o.loading);
      h += A('s6-tile', 'left:40px;background:radial-gradient(circle at 28% 22%,var(--c-ok) 0,transparent 52%),radial-gradient(circle at 80% 90%,var(--c-fc-box) 0,transparent 62%),var(--c-primary)', I('thumb') + '<span>좋아요</span>');
      h += A('s6-tile', 'left:252px;background:linear-gradient(135deg,var(--c-purple),var(--sn-pl-bg2));', '<div style="position:absolute;left:96px;top:30px;width:92px;height:140px;border-radius:14px;background:linear-gradient(135deg,rgba(255,150,120,.7),rgba(180,40,120,.5));transform:rotate(-12deg)"></div><span>플레이리스트</span>');
      h += A('', 'left:20px;top:336px;font-size:19px;font-weight:500', '내 노래');
      h += A('', 'left:416px;top:338px;display:flex;align-items:center;gap:5px;font-size:16px;color:var(--c-gray-7)', '필터' + SVG.funnel);
      if (o.loading) {
        [0, 1].forEach(function (k) { h += A('s6-sk', 'top:' + (357 + k * 87) + 'px', '<i></i><b></b><u></u>'); });
      } else {
        var desc = GENRE_NAME[o.genre] || '';
        [1, 2].forEach(function (n, k) {
          var rowCls = 'a s6-row p09-song' + (o.choose ? '' : ' hit-pulse');
          var rowHit = o.choose ? '' : ' data-hit="song"';
          var moreCls = 'more' + (o.choose ? ' hit-pulse' : ' is-off');
          var moreHit = o.choose ? ' data-hit="more"' : '';
          h += '<div class="' + rowCls + '" data-n="' + n + '"' + rowHit + ' style="top:' + (367 + k * 87) + 'px"><div class="th"></div><div class="t">' + SVG.eqBars + '재화와 서비스<small>V6-MINI</small></div><div class="d">' + esc(desc) + '</div><button type="button" class="' + moreCls + '"' + moreHit + ' aria-label="더보기">' + I('dotsV') + '</button></div>';
        });
      }
      h += nav('lib') + sysnav();
      return h;
    }

    function downloadUI() {
      var h = status(data.time) + bannerUI(true);
      h += A('', 'left:166px;top:150px;width:168px;height:168px;border-radius:12px;background:var(--c-purple) var(--sn-cover) center / cover no-repeat');
      h += A('', 'left:0;top:332px;width:497px;text-align:center;font-size:19px;font-weight:500', '재화와 서비스');
      h += A('', 'left:20px;top:389px;font-size:13.5px;color:var(--c-gray-5)', '다운로드 형식');
      ['M4A', 'MP3', 'WAV', 'MP4 비디오'].forEach(function (t, k) {
        h += A('s6-opt' + (k === 0 ? ' is-on' : ''), 'top:' + (418 + k * 77) + 'px', t + (k === 0 ? I('check') : ''));
      });
      h += '<button type="button" id="s6Dl" class="a s6-dl" data-hit="download">' + SVG.lock + '잠금 해제 및 다운로드</button>';
      h += A('', 'left:0;top:953px;width:497px;display:flex;align-items:center;justify-content:center;gap:9px;font-size:18px;color:var(--c-text)', I('share').replace('<svg', '<svg style="width:17px;height:17px"') + '노래 링크로 공유하기');
      h += sysnav();
      return h;
    }

    var appLaunch = null;
    function cancelAppLaunch() {
      if (!appLaunch) return;
      appLaunch.timers.forEach(clearTimeout);
      appLaunch.el.remove();
      appLaunch.icon.style.opacity = '';
      appLaunch = null;
    }
    function appLaunchNoise(cv, W, H, colors) {
      var cw = Math.round(W / 2), ch = Math.round(H / 2);
      cv.width = cw; cv.height = ch;
      var rgb = colors.map(function (c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); });
      function grid(n) { return Array.from({ length: n + 2 }, function () { return Array.from({ length: n + 2 }, Math.random); }); }
      function octave(g, cells, x, y) {
        var u = x * cells, v = y * cells, i = Math.floor(u), j = Math.floor(v);
        var fx = u - i, fy = v - j, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
        var a = g[j][i], b = g[j][i + 1], c = g[j + 1][i], d = g[j + 1][i + 1];
        return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
      }
      var g1 = grid(12), g2 = grid(24);
      var ctx = cv.getContext('2d');
      var img = ctx.createImageData(cw, ch);
      for (var y = 0; y < ch; y++) {
        for (var x = 0; x < cw; x++) {
          var nx = x / cw, ny = y / ch;
          var v = octave(g1, 2.6, nx, ny * 2) * 0.78 + octave(g2, 6, nx, ny * 2) * 0.22;
          var t = (v - 0.5) * 1.55 + 0.5 + (Math.random() - 0.5) * 0.2;
          var c = rgb[t < 0.33 ? 0 : t < 0.72 ? 1 : 2];
          var k = (y * cw + x) * 4;
          img.data[k] = c[0]; img.data[k + 1] = c[1]; img.data[k + 2] = c[2]; img.data[k + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    }
    function playAppLaunch(o) {
      cancelAppLaunch();
      var screen = refs.screen;
      var W = screen.offsetWidth, H = screen.offsetHeight;
      var sr = screen.getBoundingClientRect(), ir = o.icon.getBoundingClientRect();
      var sc = sr.width / W;
      var x = (ir.left - sr.left) / sc, y = (ir.top - sr.top) / sc, w = ir.width / sc, h = ir.height / sc;
      var colors = o.colors || ['#fbb116', '#ff5a1f', '#ff2368'];
      var S = Math.round(W * 0.41);
      var node = document.createElement('div');
      node.className = 'al-overlay';
      node.style.cssText = '--al-a:var(--c-card-yellow-2);--al-b:var(--c-cv-table);--al-c:var(--sn-al-c);--al-s:' + S + 'px;--al-l:' + Math.round(W * 0.13) + 'px;--al-f:' + Math.round(W * 0.135) + 'px';
      node.innerHTML = '<div class="al-card"></div><i class="al-fill"></i><canvas class="al-noise"></canvas><img class="al-logo" alt="" src="' + (o.logo || core.legacy + 'img/app/logo_suno.png') + '"><b class="al-text">' + (o.text || '') + '</b>';
      screen.appendChild(node);
      appLaunchNoise(node.querySelector('.al-noise'), W, H, colors);
      function A(q, frames, ms, delay, ease) {
        var n = node.querySelector(q);
        if (n) n.animate(frames, { duration: ms, delay: delay, easing: ease || 'ease-out', fill: 'both' });
        return n;
      }
      var out = 'cubic-bezier(.2,.8,.2,1)';
      o.icon.style.opacity = '.55';
      A('.al-card', [{ clipPath: 'inset(' + y + 'px ' + (W - x - w) + 'px ' + (H - y - h) + 'px ' + x + 'px round 28px)', opacity: 0.4 }, { clipPath: 'inset(0px 0px 0px 0px round 32px)', opacity: 1 }], 380, 50, 'cubic-bezier(.3,.6,.3,1)');
      A('.al-logo', [{ opacity: 0, transform: 'scale(.6)', offset: 0 }, { opacity: 1, transform: 'scale(1)', offset: 0.34 }, { opacity: 1, offset: 0.43 }, { opacity: 0, offset: 1 }], 350, 110, 'linear');
      A('.al-fill', [{ opacity: 0, transform: 'scale(.74)' }, { opacity: 1, transform: 'scale(1)' }], 260, 150, out);
      node.querySelector('.al-fill').animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 260, easing: 'ease-in', fill: 'both', pseudoElement: '::after' });
      A('.al-text', [{ opacity: 0 }, { opacity: 1 }], 200, 280, 'linear');
      var noise = node.querySelector('.al-noise');
      noise.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 120, delay: 430, easing: 'linear', fill: 'both' });
      var grow = [{ maskSize: S + 'px ' + S + 'px', webkitMaskSize: S + 'px ' + S + 'px' }, { maskSize: W * 3 + 'px ' + H * 2.4 + 'px', webkitMaskSize: W * 3 + 'px ' + H * 2.4 + 'px' }];
      noise.animate(grow, { duration: 560, delay: 430, easing: 'cubic-bezier(.4,.1,.5,1)', fill: 'both' });
      var timers = [];
      appLaunch = { el: node, icon: o.icon, timers: timers };
      timers.push(setTimeout(function () { if (o.onMid) o.onMid(); node.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, easing: 'ease-in-out', fill: 'both' }); }, 1150));
      timers.push(setTimeout(function () { cancelAppLaunch(); if (o.onDone) o.onDone(); }, 1560));
    }

    var refs = {};
    var audio = null;
    var playingN = 0;

    function songSrc(n, genre) {
      return (data.soundBase || (core.legacy + '../sa/06/sound/')) + 'p09_song_v' + n + '_' + genre + '.mp3';
    }
    function stopSong() {
      if (audio) { audio.pause(); audio = null; }
      playingN = 0;
      if (refs.s6) {
        Array.prototype.forEach.call(refs.s6.querySelectorAll('.p09-song.is-playing'), function (r) { r.classList.remove('is-playing'); });
      }
    }
    function playSong(n, genre) {
      stopSong();
      playingN = n;
      audio = new Audio(songSrc(n, genre));
      audio.play().catch(function () {});
      if (refs.s6) {
        Array.prototype.forEach.call(refs.s6.querySelectorAll('.p09-song'), function (r) {
          r.classList.toggle('is-playing', Number(r.dataset.n) === n);
        });
      }
    }
    function showFull(v) {
      var t = refs.s6.querySelector('#s6FullTx');
      if (!t) return;
      t.textContent = VERSIONS[v] || '';
      t.scrollTop = 0;
      refs.s6.querySelector('#s6Prev').classList.toggle('is-dis', v === 0);
      refs.s6.querySelector('#s6Next2').classList.toggle('is-dis', v === 1);
    }

    return {
      refs: refs,
      playAppLaunch: playAppLaunch,
      cancelAppLaunch: cancelAppLaunch,
      playSong: playSong,
      stopSong: stopSong,
      showFull: showFull,
      isPlaying: function () { return !!audio; },
      playingN: function () { return playingN; },
      build: function (screen, frame) {
        var cover = data.cover ? new URL(data.cover, location.href).href : (core.legacy + '../sa/06/img/p09_cover.png');
        screen.style.setProperty('--sn-cover', 'url("' + cover + '")');
        var home = '<div class="app-home is-sky"><button type="button" class="app-icon is-dark" id="snApp" data-hit="app" aria-label="Suno"><i><img src="' + core.legacy + 'img/app/logo_suno.png" alt="" style="transform:scale(1.08)"></i>Suno</button></div>';
        screen.insertAdjacentHTML('beforeend', home + '<div class="s6"></div>');
        refs.frame = frame;
        refs.screen = screen;
        refs.s6 = screen.querySelector('.s6');
        refs.app = screen.querySelector('#snApp');
      },
      render: function (ctx) {
        var step = ctx.step;
        var name = step.screen || 'home';
        refs.frame.dataset.screen = name;
        if (name === 'home') {
          cancelAppLaunch();
          refs.s6.textContent = '';
          return;
        }
        var html = '';
        var bg = 's6-bg';
        if (name === 'create') {
          var lyr = step.lyr === 'user' ? lyrics : step.lyr === 'v0' ? VERSIONS[0] : step.lyr === 'ver' ? (VERSIONS[ctx.state.ver || 0] || '') : '';
          var sty = step.sty ? (GENRE_NAME[ctx.state.genre] || '') : '';
          html = createUI({ lyr: lyr, sty: sty, hit: step.hit });
        } else if (name === 'full') {
          html = fullUI(step.ver || 0, step.hits || []);
        } else if (name === 'loading') {
          bg = 's6-cream';
          html = songsUI({ loading: true });
        } else if (name === 'songs' || name === 'choose') {
          bg = 's6-cream';
          html = songsUI({ choose: name === 'choose', genre: ctx.state.genre });
        } else if (name === 'download') {
          bg = 's6-cream';
          html = downloadUI();
        }
        refs.s6.innerHTML = html ? '<div class="s6-ui ' + bg + '">' + html + '</div>' : '';
        if (name === 'full') showFull(step.ver || 0);
        if ((name === 'songs' || name === 'choose') && playingN) {
          Array.prototype.forEach.call(refs.s6.querySelectorAll('.p09-song'), function (r) {
            r.classList.toggle('is-playing', Number(r.dataset.n) === playingN);
          });
        }
        Array.prototype.forEach.call(refs.s6.querySelectorAll('[data-hit]'), function (h) {
          core.hitPad(h, h.dataset.hit, ctx.page.hot);
        });
      }
    };
  }
};
