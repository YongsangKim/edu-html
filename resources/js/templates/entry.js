(function () {
  Templates.entry = function (page, main, Core) {
    var el = Core.el;
    var makeSfx = Core.sfx;

    function enColor(name) {
      return getComputedStyle(document.documentElement).getPropertyValue('--en-' + name).trim();
    }

    function toMain(e) {
      var r = main.getBoundingClientRect();
      var s = r.width / 1920;
      return [(e.clientX - r.left) / s, (e.clientY - r.top) / s];
    }

    function rectMain(node) {
      var r = main.getBoundingClientRect();
      var s = r.width / 1920;
      var b = node.getBoundingClientRect();
      return { l: (b.left - r.left) / s, t: (b.top - r.top) / s, w: b.width / s, h: b.height / s };
    }

    function inside(node, x, y) {
      var b = rectMain(node);
      return x >= b.l && x <= b.l + b.w && y >= b.t && y <= b.t + b.h;
    }

    function trackDrag(onMove, onEnd, onCancel) {
      var stop = function () {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', cancel);
      };
      var move = function (ev) { if (onMove) onMove(ev); };
      var up = function (ev) { stop(); if (onEnd) onEnd(ev); };
      var cancel = function (ev) { stop(); if (onCancel) onCancel(ev); };
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', cancel);
      return stop;
    }

    function trashZone(pal, trash, node) {
      var over = function () {
        var a = node.getBoundingClientRect(), b = trash.getBoundingClientRect();
        return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
      };
      return {
        begin: function () { pal.classList.add('is-glow'); },
        move: function () { trash.classList.toggle('is-over', over()); },
        hit: function (x, y) { return over() || inside(pal, x, y); },
        end: function () { pal.classList.remove('is-glow'); trash.classList.remove('is-over'); }
      };
    }

    function trashHint(pal, trash, on) {
      pal.classList.toggle('is-hint', on);
      trash.classList.toggle('is-hint', on);
    }

    var restartAnim = Core.restartAnim;

    function numHtml(n) {
      return String(n).replace(/^(\d+)/, '<i class="en-num">$1</i>');
    }

    function finger(node) {
      if (!node || node.classList.contains('card-btn')) { Core.clearFingers(); return null; }
      return Core.finger(node, { beside: false });
    }

    var stCfg = page.stage || {};
    var win = el('div', 'en-win');
    main.appendChild(win);

    var stageArea = el('div', 'en-area en-stage' + (stCfg.intro ? ' is-intro' : '') + (stCfg.cover ? ' is-cover' : '') + (stCfg.heart ? ' is-heart' : ''));
    stageArea.dataset.a = '1';
    stageArea.appendChild(el('span', 'en-tag', '1'));
    var view = el('div', 'en-view');
    if (stCfg.bg) view.style.backgroundImage = "url('" + stCfg.bg + "')";
    if (stCfg.viewImg) {
      var vImg = Core.picture(stCfg.viewImg);
      vImg.alt = stCfg.viewAlt || '';
      view.appendChild(vImg);
    }
    stageArea.appendChild(view);

    (stCfg.stars || []).forEach(function (s) {
      var star = el('div', 'en-star' + (stCfg.starSize === 'small' ? ' is-small' : ''));
      star.style.left = s.x + 'px';
      star.style.top = s.y + 'px';
      stageArea.appendChild(star);
    });

    var bot = null;
    if (stCfg.bot) {
      bot = el('div', 'en-bot');
      bot.style.backgroundImage = "url('" + stCfg.bot + "')";
      var bx = stCfg.botStart ? stCfg.botStart[0] : 100;
      var by = stCfg.botStart ? stCfg.botStart[1] : 75;
      bot.style.left = bx + 'px';
      bot.style.top = by + 'px';
      stageArea.appendChild(bot);
    }

    var btns = el('div', 'en-btns');
    var addBtn = el('button', 'en-btn', '+ 오브젝트 추가하기');
    addBtn.type = 'button';
    var runBtn = el('button', 'en-btn is-run' + (stCfg.runStatic ? ' is-static' : ''), '시작하기');
    runBtn.type = 'button';
    btns.appendChild(addBtn);
    btns.appendChild(runBtn);
    stageArea.appendChild(btns);
    main.appendChild(stageArea);

    var objsArea = el('div', 'en-area en-objs');
    objsArea.dataset.a = '2';
    objsArea.appendChild(el('span', 'en-tag', '2'));
    var objList = el('div', 'en-objlist');
    (page.objs || []).forEach(function (o) {
      var row = el('div', 'en-obj');
      var ico = el('i');
      ico.style.backgroundImage = "url('" + o.icon + "')";
      row.appendChild(ico);
      row.appendChild(document.createTextNode(o.label));
      objList.appendChild(row);
    });
    objsArea.appendChild(objList);
    main.appendChild(objsArea);

    var palArea = el('div', 'en-area en-pal');
    palArea.dataset.a = '3';
    palArea.appendChild(el('span', 'en-tag', '3'));
    var catsEl = el('div', 'en-cats');
    var listEl = el('div', 'en-list' + (page.listTight ? ' is-tight' : ''));
    palArea.appendChild(catsEl);
    palArea.appendChild(listEl);
    if (page.trashImg) {
      var delBox = el('div', 'en-del');
      var delImg = Core.picture(page.trashImg);
      delBox.appendChild(delImg);
      delBox.appendChild(el('p', '', '여기로 옮겨 버리기'));
      palArea.appendChild(delBox);
    }
    main.appendChild(palArea);

    var wsArea = el('div', 'en-area en-ws');
    wsArea.dataset.a = '4';
    wsArea.appendChild(el('span', 'en-tag', '4'));
    var blocksEl = el('div', 'en-blocks');
    wsArea.appendChild(blocksEl);
    var slotEl = el('div', 'en-slot');
    wsArea.appendChild(slotEl);
    var trashEl = el('div', 'en-trash');
    if (page.trashImg) trashEl.style.backgroundImage = "url('" + page.trashImg + "')";
    wsArea.appendChild(trashEl);
    main.appendChild(wsArea);

    var guide = el('div', 'en-guide');
    var charBox = el('div', 'en-char');
    var gCfg = page.guide || {};
    var charImg = Core.picture(gCfg.img || Core.characterUrl(page.subject, gCfg.pose));
    charBox.appendChild(charImg);
    var textEl = el('p', 'en-text');
    var nextBtn = el('button', 'card-btn is-popup en-next', '다음');
    nextBtn.type = 'button';
    guide.appendChild(charBox);
    guide.appendChild(textEl);
    guide.appendChild(nextBtn);
    main.appendChild(guide);

    var cats = page.cats || ['시작', '흐름', '움직임', '생김새', '소리', '판단', '계산'];
    var say = function (t) { textEl.innerHTML = t; };
    var setNext = function (on, fn, label) {
      nextBtn.textContent = label || '다음';
      nextBtn.classList.toggle('is-off', !on);
      nextBtn.classList.remove('is-disabled');
      nextBtn.onclick = on ? function () { Core.playClick(); if (fn) fn(); } : null;
    };

    function renderCats(on, hintCat) {
      catsEl.innerHTML = cats.map(function (c) {
        return '<button type="button" class="en-cat' + (c === on ? ' is-on' : '') + (c === hintCat ? ' hit-pulse' : '') + '" data-cat="' + c + '">' + c + '</button>';
      }).join('');
    }

    var STROKE = 'stroke="rgba(0,0,0,.18)" stroke-width="2"';
    var EMPTY_HEX = 'rgba(255,255,255,.55)';
    function textW(t, fs) {
      var n = 0;
      for (var i = 0; i < t.length; i++) n += t.charCodeAt(i) > 127 ? 1 : 0.6;
      return n * fs * 0.92;
    }
    function cbox(x, y, w, h, svg, html, cls) {
      return '<div class="cb' + (cls ? ' ' + cls : '') + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px"><svg viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' + svg + '</svg>' + html + '</div>';
    }
    function hexPts(w, h) {
      var r = 14;
      return [r, 0, w - r, 0, w, h / 2, w - r, h, r, h, 0, h / 2].join(',');
    }
    function tab(x, y, dir) {
      return dir > 0
        ? ' L' + (x + 12) + ',' + (y + 14) + ' H' + (x - 12) + ' L' + (x - 16) + ',' + y
        : ' L' + (x - 12) + ',' + (y + 14) + ' H' + (x + 12) + ' L' + (x + 16) + ',' + y;
    }
    function topPath(W) {
      var cx = 36;
      return 'M0,0 H' + (cx - 16) + ' L' + (cx - 12) + ',14 H' + (cx + 12) + ' L' + (cx + 16) + ',0 H' + W;
    }
    function cpath(W, H) {
      var hh = 74, aw = 30, fh = 30, cx = 36, ci = aw + 36, yF = hh + H, yB = yF + fh;
      return topPath(W) + ' V' + hh + ' H' + (ci + 16) + tab(ci, hh, 1) + ' H' + aw + ' V' + yF + ' H' + (ci - 16) + tab(ci, yF, -1) + ' H' + W + ' V' + yB + ' H' + (cx + 16) + tab(cx, yB, 1) + ' H0 Z';
    }
    function spath(W, start) {
      var cx = 36;
      return 'M0,0 ' + (start ? 'H' + W : 'H' + (cx - 16) + ' L' + (cx - 12) + ',14 H' + (cx + 12) + ' L' + (cx + 16) + ',0 H' + W) + ' V74 H' + (cx + 16) + ' L' + (cx + 12) + ',88 H' + (cx - 12) + ' L' + (cx - 16) + ',74 H0 Z';
    }
    function ipath(w, H1, H2) {
      var hh = 74, mh = 56, aw = 30, fh = 30, cx = 36, ci = aw + 36;
      var yA = hh + H1, yM = yA + mh, yB = yM + H2, yE = yB + fh;
      return topPath(w) + ' V' + hh + ' H' + (ci + 16) + tab(ci, hh, 1) + ' H' + aw + ' V' + yA + ' H' + (ci - 16) + tab(ci, yA, -1) + ' H' + w
        + ' V' + yM + ' H' + (ci + 16) + tab(ci, yM, 1) + ' H' + aw + ' V' + yB + ' H' + (ci - 16) + tab(ci, yB, -1) + ' H' + w
        + ' V' + yE + ' H' + (cx + 16) + tab(cx, yE, 1) + ' H0 Z';
    }
    function actBlock(label, x, y, w) {
      var cpath = function (W, H) {
        var nh = 16, nd = 14, cx = 36;
        return 'M0,0 H' + (cx - nh) + ' L' + (cx - nh + 4) + ',' + nd + ' H' + (cx + nh - 4) + ' L' + (cx + nh) + ',0 H' + W
          + ' V' + H + ' H' + (cx + nh) + ' L' + (cx + nh - 4) + ',' + (H + nd) + ' H' + (cx - nh + 4) + ' L' + (cx - nh) + ',' + H + ' H0 Z';
      };
      return cbox(x, y, w, 88, '<path d="' + cpath(w, 74) + '" fill="' + enColor('move') + '" ' + STROKE + '/>', '<div class="lb" style="font-size:24px;height:74px">' + label + '</div>');
    }
    function ifBlock(r, o, x, y, w) {
      o = o || {};
      x = x || 0; y = y || 0; w = w || o.w || 560;
      var end = o.end || '이라면';
      var H1 = 74;
      var sub = (r.e === null || typeof r.e === 'string') ? null : ifBlock(r.e, o, x + 30, y + 74 + H1 + 56, w - 30);
      var H2 = sub ? sub.h - 14 : 74;
      var h = 74 + H1 + 56 + H2 + 30;
      var conds = Array.isArray(r.c) ? r.c : [r.c];
      var cx = 76, hexes = '';
      conds.forEach(function (c, i) {
        if (i) {
          var ow = Math.ceil(textW('또는', 24)) + 8;
          hexes += cbox(x + cx, y, ow, 74, '', '<div class="lb" style="font-size:24px;left:8px">또는</div>');
          cx += ow + 8;
        }
        var hw = c ? Math.ceil(textW(c, 21)) + 46 : 130;
        hexes += cbox(x + cx, y + 15, hw, 44, '<polygon points="' + hexPts(hw, 44) + '" fill="' + (c ? enColor('judge') : EMPTY_HEX) + '" ' + STROKE + '/>', c ? '<div class="lb is-c" style="font-size:21px">' + c.replace('|', ' ') + '</div>' : '');
        cx += hw;
      });
      var lbs = '<div class="lb" style="font-size:24px">만약</div><div class="lb" style="font-size:24px;left:' + (cx + 8) + 'px">' + end + '</div><div class="lb" style="font-size:24px;top:' + (74 + H1) + 'px;height:56px">아니면</div>';
      var html = cbox(x, y, w, h + 14, '<path d="' + ipath(w, H1, H2) + '" fill="' + enColor('flow') + '" ' + STROKE + '/>', lbs);
      html += hexes;
      if (r.a !== null) html += actBlock(r.a, x + 30, y + 74, w - 30);
      html += sub ? sub.html : (r.e === null ? '' : actBlock(r.e, x + 30, y + 74 + H1 + 56, w - 30));
      return { html: html, h: h + 14 };
    }
    Templates.entry.ifBlock = ifBlock;

    if (page.mode === 'if' && page.setup) {
      page.setup({
        main: main, view: view, wsArea: wsArea, palArea: palArea, listEl: listEl, catsEl: catsEl,
        trashEl: trashEl, runBtn: runBtn, nextBtn: nextBtn, textEl: textEl,
        say: say, setNext: setNext, renderCats: renderCats,
        ifBlock: ifBlock, actBlock: actBlock, ipath: ipath, cpath: cpath, spath: spath, hexPts: hexPts, cbox: cbox,
        enColor: enColor, toMain: toMain, rectMain: rectMain, inside: inside,
        trackDrag: trackDrag, trashZone: trashZone, trashHint: trashHint, finger: finger,
        makeSfx: makeSfx, Core: Core
      });
      return;
    }

    if (page.mode === 'demo') {
      renderCats(page.activeCat || '움직임');
      (page.palette || []).forEach(function (n) {
        var b = el('div', 'en-blk');
        b.innerHTML = numHtml(n);
        listEl.appendChild(b);
      });
      var startBlk = el('div', 'en-blk is-start');
      startBlk.style.left = '60px';
      startBlk.style.top = '70px';
      startBlk.style.width = '360px';
      startBlk.textContent = page.startLabel || '시작하기 버튼을 클릭했을 때';
      wsArea.appendChild(startBlk);
      say(page.introText || '');
      var started = false;
      setNext(true, function () {
        if (started) { Core.go(page.next, { silent: true }); return; }
        started = true;
        nextBtn.textContent = page.goLabel || '시작하기';
        nextBtn.classList.add('is-disabled');
        say(page.stepText || '');
        var steps = page.demoSteps || [];
        steps.forEach(function (n, i) {
          var b = el('div', 'en-blk');
          b.textContent = n;
          b.style.cssText = 'z-index:' + (19 - i) + ';top:' + (144 + i * 74) + 'px;opacity:0;transform:translateY(-40px);transition:opacity .5s,transform .5s';
          wsArea.appendChild(b);
          setTimeout(function () { b.style.opacity = '1'; b.style.transform = 'none'; }, 400 + i * 700);
        });
        setTimeout(function () { nextBtn.classList.remove('is-disabled'); }, 400 + (steps.length - 1) * 700 + 500);
      });
      return;
    }

    if (page.mode === 'sequence') {
      var startBlkSeq = el('div', 'en-blk is-start');
      startBlkSeq.style.left = '60px';
      startBlkSeq.style.top = '70px';
      startBlkSeq.style.width = '360px';
      startBlkSeq.textContent = page.startLabel || '시작하기 버튼을 클릭했을 때';
      wsArea.appendChild(startBlkSeq);

      var sfxSnap = makeSfx((page.sounds || {}).snap);
      var seq = page.seq || [];
      var pos = page.pos || {};
      var botStart = stCfg.botStart || [97, 98];
      var targetTop = function (n) { return 144 + n * 74; };
      var wsOrigin = function () { var b = rectMain(wsArea); return [b.l, b.t]; };

      var phase = 'a';
      var doneAreas = new Set();
      var step = 0;
      var snapped = [];
      var fingerT;

      var stray = function () { return wsArea.querySelector('.en-blk:not(.is-start):not([data-locked])'); };
      function markPulse() {
        main.querySelectorAll('.en-blk.hit-pulse').forEach(function (b) { b.classList.remove('hit-pulse'); });
        var t = phase === 'c' ? (stray() || listEl.querySelector('.en-blk.is-pick'))
          : (phase === 'd' || phase === 'e') ? (wsArea.querySelector('.en-blk[data-locked]:not(.is-start)') || wsArea.querySelector('.en-blk.is-pick:not(.is-start)'))
          : phase === 'g' ? (stray() || listEl.querySelector('.en-blk[data-idx="' + step + '"]')) : null;
        if (t) t.classList.add('hit-pulse');
        return t;
      }
      function fingerNext() {
        clearTimeout(fingerT);
        Core.clearFingers();
        var t = markPulse();
        if (t && (phase === 'c' || phase === 'd' || phase === 'e' || phase === 'g')) {
          fingerT = setTimeout(function () { finger(t); }, 300);
        }
      }
      function renderPaletteSeq(items, pickable) {
        listEl.innerHTML = '';
        items.forEach(function (it, i) {
          var b = el('div', 'en-blk' + (pickable ? ' is-pick' : '') + (it.start ? ' is-start' : ''));
          b.innerHTML = numHtml(it.name);
          b.dataset.idx = it.idx === undefined ? i : it.idx;
          if (pickable) {
            b.tabIndex = 0;
            b.setAttribute('role', 'button');
            b.addEventListener('pointerdown', function (e) { startPaletteDrag(e, b); });
            b.addEventListener('keydown', function (e) {
              if (e.key !== 'Enter' && e.key !== ' ') return;
              e.preventDefault();
              if (phase !== 'c' && phase !== 'g') return;
              if (b.dataset.idx === '-1' || stray()) return;
              Core.clearFingers();
              var idx = Number(b.dataset.idx);
              var n = phase === 'c' ? 0 : step;
              var wb = makeWsBlock(b.textContent, idx);
              wb.style.left = '60px';
              wb.style.top = targetTop(n) + 'px';
              dropInWs(wb, 0, 0, true);
              fingerNext();
            });
          }
          listEl.appendChild(b);
        });
      }
      function ghostAt(node) {
        var g = node.cloneNode(true);
        g.classList.add('is-ghost');
        g.classList.remove('is-pick', 'hit-pulse', 'is-blink');
        g.style.width = '360px';
        main.appendChild(g);
        return g;
      }
      function startPaletteDrag(e, src) {
        if (phase !== 'c' && phase !== 'g') return;
        if (src.dataset.idx === '-1') return;
        if ((phase === 'c' || phase === 'g') && stray()) { e.preventDefault(); fingerNext(); return; }
        e.preventDefault();
        Core.clearFingers();
        var ghost = ghostAt(src);
        var idx = Number(src.dataset.idx);
        var move = function (ev) { var p = toMain(ev); ghost.style.left = (p[0] - 60) + 'px'; ghost.style.top = (p[1] - 37) + 'px'; };
        move(e);
        trackDrag(move, function (ev) {
          var p = toMain(ev);
          ghost.remove();
          if (inside(wsArea, p[0], p[1])) dropInWs(makeWsBlock(src.textContent, idx), p[0], p[1]);
          fingerNext();
        }, function () { ghost.remove(); fingerNext(); });
      }
      function makeWsBlock(name, idx) {
        var b = el('div', 'en-blk is-pick');
        b.tabIndex = 0;
        b.setAttribute('role', 'button');
        b.innerHTML = numHtml(name);
        b.dataset.idx = idx;
        b.addEventListener('pointerdown', function (e) { startWsDrag(e, b); });
        b.addEventListener('keydown', function (e) {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          if (phase === 'd') {
            Core.clearFingers();
            toPhaseE();
            fingerNext();
          } else if (phase === 'e') {
            Core.clearFingers();
            Core.playClick();
            b.remove();
            onTrashed();
          }
        });
        wsArea.appendChild(b);
        return b;
      }
      function placeFree(b, x, y) {
        var o = wsOrigin();
        b.style.left = Math.max(0, Math.min(740 - 440, x - o[0] - 60)) + 'px';
        b.style.top = Math.max(10, Math.min(690 - 80, y - o[1] - 37)) + 'px';
      }
      function startWsDrag(e, b) {
        if (phase === 'a' || phase === 'b' || phase === 'f' || phase === 'h') return;
        if (b.dataset.locked) return;
        e.preventDefault();
        Core.clearFingers();
        var s = toMain(e);
        var startLeft = parseFloat(b.style.left);
        var startTop = parseFloat(b.style.top);
        var moved = false;
        var o = wsOrigin();
        var offX = o[0] + 4, offY = o[1] + 4;
        var vl = startLeft, vt = startTop;
        var place = function () { b.style.left = (vl + offX) + 'px'; b.style.top = (vt + offY) + 'px'; };
        b.classList.remove('hit-pulse');
        b.style.position = 'absolute';
        b.style.width = '360px';
        b.style.zIndex = '90';
        main.appendChild(b);
        place();
        var zone = phase === 'e' ? trashZone(palArea, trashEl, b) : null;
        if (zone) zone.begin();
        var move = function (ev) {
          var p = toMain(ev);
          if (Math.hypot(p[0] - s[0], p[1] - s[1]) > 12) moved = true;
          vl = startLeft + p[0] - s[0];
          vt = startTop + p[1] - s[1];
          place();
          if (zone) zone.move();
        };
        var back = function () {
          if (zone) zone.end();
          wsArea.appendChild(b);
          b.style.zIndex = ''; b.style.position = '';
          b.style.left = startLeft + 'px'; b.style.top = startTop + 'px';
        };
        var up = function (ev) {
          var p = toMain(ev);
          var trashed = zone && zone.hit(p[0], p[1]);
          if (zone) zone.end();
          wsArea.appendChild(b);
          b.style.zIndex = ''; b.style.position = '';
          b.style.left = vl + 'px'; b.style.top = vt + 'px';
          if (phase === 'd') {
            if (moved) { b.style.left = startLeft + 'px'; b.style.top = startTop + 'px'; toPhaseE(); }
            return;
          }
          if (phase === 'e') {
            if (trashed) { Core.playClick(); b.remove(); onTrashed(); }
            else { b.style.left = startLeft + 'px'; b.style.top = startTop + 'px'; }
            return;
          }
          if (!inside(wsArea, p[0], p[1])) {
            if (phase === 'c' || phase === 'g') { snapped = snapped.filter(function (n) { return n !== b; }); b.remove(); }
            return;
          }
          dropInWs(b, p[0], p[1], true);
        };
        trackDrag(move, function (ev) { up(ev); fingerNext(); }, function () { back(); fingerNext(); });
      }
      function nearTarget(b, n) {
        return Math.abs(parseFloat(b.style.left) - 60) < 70 && Math.abs(parseFloat(b.style.top) - targetTop(n)) < 60;
      }
      function dropInWs(b, x, y, keep) {
        if (!keep) placeFree(b, x, y);
        b.style.width = '360px';
        if (phase === 'c') {
          if (nearTarget(b, 0)) {
            b.style.left = '60px'; b.style.top = targetTop(0) + 'px'; b.dataset.locked = '';
            sfxSnap();
            slotEl.classList.remove('is-on');
            say(page.texts.snapOk);
            phase = 'c-done';
            setTimeout(toPhaseD, 1800);
          } else {
            Core.play('wrong');
            say(page.texts.snapWrong);
          }
          return;
        }
        if (phase === 'g') {
          var ok = Number(b.dataset.idx) === step && nearTarget(b, step);
          if (ok) {
            b.style.left = '60px'; b.style.top = targetTop(step) + 'px';
            b.dataset.locked = '1';
            b.classList.remove('is-pick', 'is-blink');
            sfxSnap();
            snapped.push(b);
            step += 1;
            if (step >= seq.length) { slotEl.classList.remove('is-on'); setTimeout(toPhaseH, 900); }
            else markStep();
          } else {
            var target = b;
            if (Number(b.dataset.idx) !== step) {
              b.remove();
              target = listEl.querySelector('.en-blk[data-idx="' + b.dataset.idx + '"]');
            }
            if (target) {
              restartAnim(target, 'is-blink');
              target.addEventListener('animationend', function () { target.classList.remove('is-blink'); }, { once: true });
            }
            Core.play('wrong');
          }
        }
      }

      var areas = [stageArea, objsArea, palArea, wsArea];
      function hintNext() {
        areas.forEach(function (a) { a.classList.remove('is-hint'); });
        var nxt = areas.find(function (a) { return !doneAreas.has(a.dataset.a); });
        if (nxt) nxt.classList.add('is-hint');
      }
      areas.forEach(function (a) {
        a.addEventListener('mouseenter', function () { if (phase === 'a' && !doneAreas.has(a.dataset.a)) a.classList.add('is-lit'); });
        a.addEventListener('mouseleave', function () { a.classList.remove('is-lit'); });
        a.addEventListener('click', function () {
          if (phase !== 'a' || doneAreas.has(a.dataset.a)) return;
          Core.play('correct');
          doneAreas.add(a.dataset.a);
          a.tabIndex = -1;
          a.classList.remove('is-lit', 'is-hint');
          a.classList.add('is-done');
          say((page.areaText || {})[a.dataset.a] || '');
          Core.clearFingers();
          hintNext();
          if (doneAreas.size === 4) setTimeout(toPhaseB, 2200);
        });
        a.addEventListener('keydown', function (e) {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          a.click();
        });
      });

      function toPhaseA() {
        phase = 'a';
        main.classList.add('phase-a');
        areas.forEach(function (a) { a.tabIndex = 0; a.setAttribute('role', 'button'); });
        setNext(false);
        say(page.texts.phaseA);
        renderCats('시작');
        renderPaletteSeq((page.startBlocks || []).map(function (n) { return { name: n, start: true }; }), false);
        hintNext();
        setTimeout(function () { finger(stageArea); }, 400);
      }
      function toPhaseB() {
        phase = 'b';
        main.classList.remove('phase-a');
        areas.forEach(function (a) { a.tabIndex = -1; a.removeAttribute('role'); a.classList.remove('is-done', 'is-hint', 'is-lit'); });
        say(page.texts.phaseB);
        renderCats('시작', page.targetCat || '움직임');
        var btn = catsEl.querySelector('[data-cat="' + (page.targetCat || '움직임') + '"]');
        setTimeout(function () { finger(btn); }, 300);
      }
      catsEl.addEventListener('click', function (e) {
        var b = e.target.closest('.en-cat');
        if (!b || phase !== 'b' || b.dataset.cat !== (page.targetCat || '움직임')) return;
        Core.playClick();
        Core.clearFingers();
        toPhaseC();
      });
      function toPhaseC() {
        phase = 'c';
        renderCats(page.targetCat || '움직임');
        renderPaletteSeq([{ name: page.practiceBlock || '이동하기', idx: 0 }], true);
        slotEl.style.top = targetTop(0) + 'px';
        slotEl.classList.add('is-on');
        say(page.texts.phaseC);
        fingerNext();
      }
      function toPhaseD() {
        phase = 'd';
        say(page.texts.phaseD);
        markPulse();
        var placed = wsArea.querySelector('.en-blk[data-locked]:not(.is-start)') || wsArea.querySelector('.en-blk.is-pick');
        if (placed) setTimeout(function () { finger(placed); }, 200);
      }
      function toPhaseE() {
        phase = 'e';
        Core.clearFingers();
        say(page.texts.phaseE);
        trashHint(palArea, trashEl, true);
        fingerNext();
      }
      function onTrashed() {
        trashHint(palArea, trashEl, false);
        markPulse();
        say(page.texts.phaseEDone);
        phase = 'e-done';
        setNext(true, function () { setNext(false); toPhaseF(); });
      }
      function toPhaseF() {
        phase = 'f';
        stageArea.classList.remove('is-intro');
        wsArea.querySelectorAll('.en-blk:not(.is-start)').forEach(function (b) { b.remove(); });
        palArea.classList.remove('is-hint');
        if (bot) { bot.style.left = botStart[0] + 'px'; bot.style.top = botStart[1] + 'px'; }
        renderCats(page.targetCat || '움직임');
        renderPaletteSeq(seq.map(function (s, i) { return { name: s.name, idx: i }; }), false);
        say(page.texts.phaseF);
        setNext(true, function () { setNext(false); Core.clearFingers(); toPhaseG(); });
      }
      function markStep() {
        fingerNext();
        slotEl.style.top = targetTop(step) + 'px';
        slotEl.classList.add('is-on');
        say(seq[step].ask);
      }
      function toPhaseG() {
        phase = 'g';
        step = 0; snapped = [];
        renderPaletteSeq(seq.map(function (s, i) { return { name: s.name, idx: i }; }), true);
        markStep();
      }
      function toPhaseH() {
        phase = 'h';
        markPulse();
        runBtn.classList.add('hit-pulse');
        say(page.texts.phaseH);
        setTimeout(function () { finger(runBtn); }, 300);
      }
      runBtn.addEventListener('click', function () {
        if (phase !== 'h') return;
        phase = 'h-run';
        runBtn.classList.remove('hit-pulse');
        Core.clearFingers();
        Core.playClick();
        seq.forEach(function (item, i) {
          setTimeout(function () {
            snapped.forEach(function (b, j) { b.classList.toggle('is-run', j === i); });
            if (bot && pos[item.key]) {
              bot.style.left = pos[item.key][0] + 'px';
              bot.style.top = pos[item.key][1] + 'px';
            }
          }, i * 1200);
        });
        setTimeout(function () {
          snapped.forEach(function (b) { b.classList.remove('is-run'); });
          say(page.texts.done1);
          setNext(true, function () {
            say(page.texts.done2);
            setNext(true, function () { Core.go(page.next, { silent: true }); });
          });
        }, seq.length * 1200 + 400);
      });

      toPhaseA();
      return;
    }

    if (page.mode === 'loop') {
      var BL = enColor('flow'), RD = enColor('look'), GR = enColor('start');
      var TXT = page.texts || {};
      var sfxSnapLoop = makeSfx((page.sounds || {}).snap);
      var sfxBeat = makeSfx((page.sounds || {}).beat);
      var st = { step: 0, loop: null, kids: [], slot: null, loose: null, frame: false, beat: null, beatNl: null, beatEnd: null, busy: false };
      var hintTimer = null;

      function hint() {
        clearTimeout(hintTimer);
        hintTimer = setTimeout(function () {
          var target = !nextBtn.classList.contains('is-off') ? null
            : st.busy ? null
            : (st.step === 0 || st.step === 2) ? catsEl.querySelector('.hit-pulse')
            : (st.step === 1 || st.step === 3 || st.step === 6) ? (blocksEl.querySelector('.is-loose') || listEl.querySelector('.is-pick'))
            : st.step === 5 ? blocksEl.querySelector('.is-del')
            : (st.step === 4 || st.step === 7) ? runBtn : null;
          if (target) finger(target);
          else Core.clearFingers();
        }, 300);
      }

      var cpath = function (W, H) {
        var hh = 74, aw = 30, fh = 30, nd = 14, nh = 16, cx = 36, ci = aw + 36, yF = hh + H, yB = yF + fh;
        var tab = function (x, y, dir) { return dir > 0 ? ' L' + (x + nh - 4) + ',' + (y + nd) + ' H' + (x - nh + 4) + ' L' + (x - nh) + ',' + y : ' L' + (x - nh + 4) + ',' + (y + nd) + ' H' + (x + nh - 4) + ' L' + (x + nh) + ',' + y; };
        return 'M0,0 H' + (cx - nh) + ' L' + (cx - nh + 4) + ',' + nd + ' H' + (cx + nh - 4) + ' L' + (cx + nh) + ',0 H' + W + ' V' + hh + ' H' + (ci + nh) + tab(ci, hh, 1) + ' H' + aw + ' V' + yF + ' H' + (ci - nh) + tab(ci, yF, -1) + ' H' + W + ' V' + yB + ' H' + (cx + nh) + tab(cx, yB, 1) + ' H0 Z';
      };
      var spath = function (W, start) {
        var nd = 14, nh = 16, cx = 36;
        return 'M0,0 ' + (start ? 'H' + W : 'H' + (cx - nh) + ' L' + (cx - nh + 4) + ',' + nd + ' H' + (cx + nh - 4) + ' L' + (cx + nh) + ',0 H' + W) + ' V74 H' + (cx + nh) + ' L' + (cx + nh - 4) + ',' + (74 + nd) + ' H' + (cx - nh + 4) + ' L' + (cx - nh) + ',74 H0 Z';
      };
      var STROKE = 'stroke="rgba(20,10,60,.38)" stroke-width="2.5" stroke-linejoin="round"';
      var DASH = 'stroke="#ffd83d" stroke-width="4" stroke-dasharray="10 7"';
      var mk = function (cls, w, h, d, fill, stroke, lb, fs, x, y) {
        return '<div class="cb ' + cls + '" style="' + (x === undefined ? '' : 'left:' + x + 'px;top:' + y + 'px;') + 'width:' + w + 'px;height:' + h + 'px"><svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '"><path d="' + d + '" fill="' + fill + '" ' + stroke + '/></svg>' + (lb ? '<div class="lb" style="font-size:' + fs + 'px">' + lb + '</div>' : '') + '</div>';
      };
      var loopHtml = function (type, H, cls, x, y, dashed) {
        var lb = dashed ? '' : (type === 'rep' ? numHtml(page.repLabel || '3 번 반복하기') : (page.infLabel || '계속 반복하기'));
        return mk(cls, 360, 74 + H + 44, cpath(360, H), dashed ? 'rgba(255,216,61,.14)' : BL, dashed ? DASH : STROKE, lb, 25, x, y);
      };
      var blockHtml = function (type, cls, x, y, W, dashed) {
        var t = (page.kidLabels || {})[type] || '';
        return mk(cls, W, 88, spath(W, false), dashed ? 'rgba(255,216,61,.14)' : RD, dashed ? DASH : STROKE, dashed ? '' : t, 22, x, y);
      };

      function render() {
        var h = mk('', 360, 88, spath(360, true), GR, STROKE, '<span class="pl"></span>' + (page.startLabel || '시작하기 버튼을 클릭했을 때'), 25, 60, 70);
        var nIn = st.kids.length + (st.slot && st.slot.indexOf('inside') === 0 ? 1 : 0);
        if (st.loop) h += loopHtml(st.loop, nIn ? 74 * nIn : 44, 'is-del', 60, 144);
        else if (st.frame) h += loopHtml('rep', 148, '', 60, 144, true);
        st.kids.forEach(function (k, i) { h += blockHtml(k, '', 90, 218 + 74 * i, 330); });
        if (st.slot === 'under') h += mk('', 360, 88, spath(360), 'rgba(255,216,61,.14)', DASH, '', 22, 60, 144);
        if (st.slot && st.slot.indexOf('inside') === 0) h += blockHtml('og', '', 90, 218 + 74 * st.kids.length, 330, true);
        if (st.loose) {
          var L = st.loose;
          h += (L.type === 'rep' || L.type === 'inf') ? loopHtml(L.type, 44, 'is-loose', L.x, L.y) : blockHtml(L.type, 'is-loose', L.x, L.y, 360);
        }
        blocksEl.innerHTML = h;
        var lo = blocksEl.querySelector('.is-loose');
        if (lo) {
          lo.tabIndex = 0;
          lo.setAttribute('role', 'button');
          lo.classList.add('hit-pulse');
          lo.addEventListener('pointerdown', function (e) { startDrag(e, lo, st.loose.type, true); });
          lo.addEventListener('keydown', function (e) {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            if (st.busy) return;
            var tp = st.loose.type;
            st.loose = null;
            sfxSnapLoop();
            onSnap(tp);
          });
        }
        var pk = listEl.querySelector('.is-pick');
        if (pk) pk.classList.toggle('hit-pulse', !st.loose);
        var lp = blocksEl.querySelector('.is-del');
        if (lp) {
          lp.addEventListener('pointerdown', function (e) { if (st.step === 5) startDrag(e, lp, 'delete', false); });
          if (st.step === 5) {
            lp.tabIndex = 0;
            lp.setAttribute('role', 'button');
            lp.classList.add('hit-pulse');
            lp.addEventListener('keydown', function (e) {
              if (e.key !== 'Enter' && e.key !== ' ') return;
              e.preventDefault();
              if (!st.busy && st.step === 5) onDelete();
            });
          }
        }
        hint();
      }

      function renderPaletteLoop(cat, allow) {
        listEl.innerHTML = '';
        var items = cat === '흐름' ? ['rep', 'inf'] : cat === '생김새' ? ['og', 'nl'] : [];
        items.forEach(function (type) {
          var html = (type === 'rep' || type === 'inf') ? loopHtml(type, 44, 'is-flow') : blockHtml(type, 'is-flow', undefined, undefined, 360);
          var wrap = el('div');
          wrap.innerHTML = html;
          var node = wrap.firstElementChild;
          var ok = allow === type;
          node.classList.add(ok ? 'is-pick' : 'is-dim');
          if (ok) {
            node.tabIndex = 0;
            node.setAttribute('role', 'button');
            node.classList.add('hit-pulse');
            node.addEventListener('pointerdown', function (e) { startDrag(e, node, type, false); });
            node.addEventListener('keydown', function (e) {
              if (e.key !== 'Enter' && e.key !== ' ') return;
              e.preventDefault();
              if (st.busy || st.loose) { hint(); return; }
              Core.clearFingers();
              sfxSnapLoop();
              onSnap(type);
            });
          }
          listEl.appendChild(node);
        });
      }

      var wsPos = function () { return rectMain(wsArea); };
      var near = function (gx, gy, tx, ty) { return Math.abs(gx - tx) < 90 && Math.abs(gy - ty) < 80; };

      function startDrag(e, src, type, fromLoose) {
        if (st.busy) return;
        e.preventDefault();
        if (st.loose && !fromLoose && type !== 'delete') { hint(); return; }
        Core.clearFingers();
        var isDel = type === 'delete';
        var p = toMain(e);
        var sr = rectMain(src);
        var offX = p[0] - sr.l, offY = p[1] - sr.t;
        var g = src.cloneNode(true);
        g.className = g.className.replace(/is-flow|is-pick|is-dim|hit-pulse|is-loose|is-del/g, '') + ' is-ghost';
        g.style.left = sr.l + 'px'; g.style.top = sr.t + 'px';
        main.appendChild(g);
        var zone = isDel ? trashZone(palArea, trashEl, g) : null;
        if (zone) zone.begin();
        if (fromLoose || isDel) src.style.visibility = 'hidden';
        var end = function () { g.remove(); if (zone) zone.end(); };
        trackDrag(function (ev) {
          var q = toMain(ev);
          g.style.left = (q[0] - offX) + 'px'; g.style.top = (q[1] - offY) + 'px';
          if (zone) zone.move();
        }, function (ev) {
          var q = toMain(ev);
          var hit = zone && zone.hit(q[0], q[1]);
          end();
          if (isDel) { if (hit) onDelete(); else render(); return; }
          drop(type, q[0] - offX, q[1] - offY, q[0], q[1]);
        }, function () { end(); render(); });
      }

      function drop(type, gx, gy, x, y) {
        var w = wsPos();
        var lx = gx - w.l, ly = gy - w.t;
        var inWs = x > w.l && x < w.l + w.w && y > w.t && y < w.t + w.h;
        if (!inWs) { render(); return; }
        var ok = false;
        if (st.step === 1 && near(lx, ly, 60, 144)) ok = true;
        else if (st.step === 3 && near(lx, ly, 90, 218 + 74 * st.kids.length)) ok = true;
        else if (st.step === 6 && near(lx, ly, 60, 144)) ok = true;
        if (ok) { st.loose = null; sfxSnapLoop(); onSnap(type); return; }
        Core.play('wrong');
        st.loose = { type: type, x: Math.max(0, Math.min(w.w - 360, lx)), y: Math.max(10, Math.min(w.h - 170, ly)) };
        say(st.step === 1 ? TXT.repWrong : st.step === 3 ? TXT.kidWrong : TXT.infWrong);
        render();
      }

      function onSnap(type) {
        if (st.step === 1) { st.loop = 'rep'; st.slot = null; render(); go(2); }
        else if (st.step === 3) {
          st.kids.push(type); render();
          if (st.kids.length === 1) { st.slot = 'inside'; say(TXT.nl); renderPaletteLoop('생김새', 'nl'); render(); }
          else { st.slot = null; render(); go(4); }
        } else if (st.step === 6) { st.loop = 'inf'; st.frame = false; st.slot = null; render(); go(7); }
      }

      function onDelete() {
        Core.play('correct');
        st.loop = null; st.frame = true; render();
        go(6);
      }

      function beatOnce(i) {
        view.classList.remove('is-small', 'is-big');
        if (i % 2 === 0) view.classList.add('is-small');
        else { view.classList.add('is-big'); setTimeout(function () { view.classList.remove('is-big'); }, 220); }
      }
      function runHeart(limit, done) {
        st.busy = true; runBtn.disabled = true; runBtn.classList.remove('hit-pulse'); wsArea.classList.add('is-run');
        hint();
        var n = 0;
        var cycle = function () {
          sfxBeat();
          beatOnce(0);
          st.beatNl = setTimeout(function () { beatOnce(1); }, 250);
          if (limit && ++n >= limit) {
            clearInterval(st.beat);
            st.beatEnd = setTimeout(function () { stopHeart(); if (done) done(); }, 800);
          }
        };
        cycle();
        st.beat = setInterval(cycle, 1000);
      }
      function stopHeart() {
        clearInterval(st.beat); clearTimeout(st.beatNl); clearTimeout(st.beatEnd); st.beat = null;
        view.classList.remove('is-small', 'is-big'); wsArea.classList.remove('is-run');
        st.busy = false; runBtn.disabled = false;
      }

      runBtn.addEventListener('click', function () {
        if (st.busy) return;
        Core.playClick();
        if (st.step === 4) {
          runHeart(3, function () { say(TXT.done1); setTimeout(function () { go(5); }, 1000); });
        } else if (st.step === 7) {
          runHeart(0);
          say(TXT.sum1);
          setTimeout(function () {
            if (st.step === 7) {
              say(TXT.sum2);
              setNext(true, function () { stopHeart(); go(8); });
              hint();
            }
          }, 3200);
        }
      });

      catsEl.addEventListener('click', function (e) {
        var b = e.target.closest('.en-cat');
        if (!b || st.busy) return;
        Core.playClick();
        if (st.step === 0 && b.dataset.cat === '흐름') go(1);
        else if (st.step === 2 && b.dataset.cat === '생김새') go(3);
      });

      function go(n) {
        st.step = n; st.loose = null; setNext(false); Core.clearFingers();
        wsArea.classList.toggle('is-grab', n === 5);
        trashHint(palArea, trashEl, n === 5);
        runBtn.classList.remove('hit-pulse');
        if (n === 0) { say(TXT.cat1); renderCats('시작', '흐름'); renderPaletteLoop('시작'); hint(); }
        else if (n === 1) { say(TXT.rep); renderCats('흐름'); renderPaletteLoop('흐름', 'rep'); st.slot = 'under'; render(); }
        else if (n === 2) { say(TXT.cat2); renderCats('흐름', '생김새'); renderPaletteLoop('흐름'); st.slot = null; render(); }
        else if (n === 3) { say(TXT.og); renderCats('생김새'); renderPaletteLoop('생김새', 'og'); st.slot = 'inside'; render(); }
        else if (n === 4) { say(TXT.run1); renderCats('생김새'); renderPaletteLoop('생김새'); st.slot = null; render(); runBtn.classList.add('hit-pulse'); hint(); }
        else if (n === 5) { say(TXT.del); renderCats('생김새'); renderPaletteLoop('생김새'); render(); }
        else if (n === 6) { say(TXT.inf); renderCats('흐름'); renderPaletteLoop('흐름', 'inf'); render(); }
        else if (n === 7) { say(TXT.run2); renderCats('흐름'); renderPaletteLoop('흐름'); render(); runBtn.classList.add('hit-pulse'); hint(); }
        else if (n === 8) { say(TXT.fin); setNext(true, function () { Core.go(page.next, { silent: true }); }); }
      }

      go(0);
    }
  };

  (function () {
    var STROKE = 'stroke="rgba(0,0,0,.18)" stroke-width="2"';
    var EMPTY_HEX = 'rgba(255,255,255,.55)';
    function enColor(name) {
      return getComputedStyle(document.documentElement).getPropertyValue('--en-' + name).trim();
    }
    function textW(t, fs) {
      var n = 0;
      for (var i = 0; i < t.length; i++) n += t.charCodeAt(i) > 127 ? 1 : 0.6;
      return n * fs * 0.92;
    }
    function cbox(x, y, w, h, svg, html, cls) {
      return '<div class="cb' + (cls ? ' ' + cls : '') + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px"><svg viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' + svg + '</svg>' + html + '</div>';
    }
    function hexPts(w, h) {
      var r = 14;
      return [r, 0, w - r, 0, w, h / 2, w - r, h, r, h, 0, h / 2].join(',');
    }
    function tab(x, y, dir) {
      return dir > 0
        ? ' L' + (x + 12) + ',' + (y + 14) + ' H' + (x - 12) + ' L' + (x - 16) + ',' + y
        : ' L' + (x - 12) + ',' + (y + 14) + ' H' + (x + 12) + ' L' + (x + 16) + ',' + y;
    }
    function topPath(W) {
      var cx = 36;
      return 'M0,0 H' + (cx - 16) + ' L' + (cx - 12) + ',14 H' + (cx + 12) + ' L' + (cx + 16) + ',0 H' + W;
    }
    function cpath(W, H) {
      var hh = 74, aw = 30, fh = 30, cx = 36, ci = aw + 36, yF = hh + H, yB = yF + fh;
      return topPath(W) + ' V' + hh + ' H' + (ci + 16) + tab(ci, hh, 1) + ' H' + aw + ' V' + yF + ' H' + (ci - 16) + tab(ci, yF, -1) + ' H' + W + ' V' + yB + ' H' + (cx + 16) + tab(cx, yB, 1) + ' H0 Z';
    }
    function spath(W, start) {
      var cx = 36;
      return 'M0,0 ' + (start ? 'H' + W : 'H' + (cx - 16) + ' L' + (cx - 12) + ',14 H' + (cx + 12) + ' L' + (cx + 16) + ',0 H' + W) + ' V74 H' + (cx + 16) + ' L' + (cx + 12) + ',88 H' + (cx - 12) + ' L' + (cx - 16) + ',74 H0 Z';
    }
    function ipath(w, H1, H2) {
      var hh = 74, mh = 56, aw = 30, fh = 30, cx = 36, ci = aw + 36;
      var yA = hh + H1, yM = yA + mh, yB = yM + H2, yE = yB + fh;
      return topPath(w) + ' V' + hh + ' H' + (ci + 16) + tab(ci, hh, 1) + ' H' + aw + ' V' + yA + ' H' + (ci - 16) + tab(ci, yA, -1) + ' H' + w
        + ' V' + yM + ' H' + (ci + 16) + tab(ci, yM, 1) + ' H' + aw + ' V' + yB + ' H' + (ci - 16) + tab(ci, yB, -1) + ' H' + w
        + ' V' + yE + ' H' + (cx + 16) + tab(cx, yE, 1) + ' H0 Z';
    }
    function actBlock(label, x, y, w) {
      var cpath = function (W, H) {
        var nh = 16, nd = 14, cx = 36;
        return 'M0,0 H' + (cx - nh) + ' L' + (cx - nh + 4) + ',' + nd + ' H' + (cx + nh - 4) + ' L' + (cx + nh) + ',0 H' + W
          + ' V' + H + ' H' + (cx + nh) + ' L' + (cx + nh - 4) + ',' + (H + nd) + ' H' + (cx - nh + 4) + ' L' + (cx - nh) + ',' + H + ' H0 Z';
      };
      return cbox(x, y, w, 88, '<path d="' + cpath(w, 74) + '" fill="' + enColor('move') + '" ' + STROKE + '/>', '<div class="lb" style="font-size:24px;height:74px">' + label + '</div>');
    }
    Templates.entry.ifBlock = function ifBlock(r, o, x, y, w) {
      o = o || {};
      x = x || 0; y = y || 0; w = w || o.w || 560;
      var end = o.end || '이라면';
      var H1 = 74;
      var sub = (r.e === null || typeof r.e === 'string') ? null : ifBlock(r.e, o, x + 30, y + 74 + H1 + 56, w - 30);
      var H2 = sub ? sub.h - 14 : 74;
      var h = 74 + H1 + 56 + H2 + 30;
      var conds = Array.isArray(r.c) ? r.c : [r.c];
      var cx = 76, hexes = '';
      conds.forEach(function (c, i) {
        if (i) {
          var ow = Math.ceil(textW('또는', 24)) + 8;
          hexes += cbox(x + cx, y, ow, 74, '', '<div class="lb" style="font-size:24px;left:8px">또는</div>');
          cx += ow + 8;
        }
        var hw = c ? Math.ceil(textW(c, 21)) + 46 : 130;
        hexes += cbox(x + cx, y + 15, hw, 44, '<polygon points="' + hexPts(hw, 44) + '" fill="' + (c ? enColor('judge') : EMPTY_HEX) + '" ' + STROKE + '/>', c ? '<div class="lb is-c" style="font-size:21px">' + c.replace('|', ' ') + '</div>' : '');
        cx += hw;
      });
      var lbs = '<div class="lb" style="font-size:24px">만약</div><div class="lb" style="font-size:24px;left:' + (cx + 8) + 'px">' + end + '</div><div class="lb" style="font-size:24px;top:' + (74 + H1) + 'px;height:56px">아니면</div>';
      var html = cbox(x, y, w, h + 14, '<path d="' + ipath(w, H1, H2) + '" fill="' + enColor('flow') + '" ' + STROKE + '/>', lbs);
      html += hexes;
      if (r.a !== null) html += actBlock(r.a, x + 30, y + 74, w - 30);
      html += sub ? sub.html : (r.e === null ? '' : actBlock(r.e, x + 30, y + 74 + H1 + 56, w - 30));
      return { html: html, h: h + 14 };
    };
  })();
})();
