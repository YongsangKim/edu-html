Templates.jigsaw = function (page, main, core) {
  var el = core.el;
  var COLORS = [
    ['var(--c-card-yellow-1)', 'var(--c-card-yellow-2)'],
    ['var(--c-card-blue-1)', 'var(--c-violet)'],
    ['var(--c-card-purple-1)', 'var(--c-card-purple-2)'],
    ['var(--c-card-orange-1)', 'var(--c-card-orange-2)'],
    ['var(--c-cv-rgb-g)', 'var(--c-jig-green-2)'],
    ['var(--c-jig-pink-1)', 'var(--c-jig-pink-2)'],
    ['var(--c-jig-cyan-1)', 'var(--c-jig-cyan-2)']
  ];
  var CELL_EDGES = [[0, 1, -1, 0], [0, 0, 1, -1], [1, -1, 0, 0], [-1, 0, 0, 1]];
  var WRONG_EDGES = [[0, 0, -1, 1], [1, 0, 0, -1]];

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function jigPath(s, m, edges) {
    var knob = [[0.36, 0, 0.38, 0, 0.38, 0.02], [0.38, 0.0863, 0.4337, 0.14, 0.5, 0.14], [0.5663, 0.14, 0.62, 0.0863, 0.62, 0.02], [0.62, 0, 0.64, 0, 0.67, 0]];
    var corners = [[m, m], [m + s, m], [m + s, m + s], [m, m + s]];
    var dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    var R = 0.075 * s;
    var d = 'M' + (m + R) + ' ' + m;
    edges.forEach(function (e, k) {
      var x0 = corners[k][0], y0 = corners[k][1];
      var dx = dirs[k][0], dy = dirs[k][1];
      function pt(a, v) { return (x0 + a * dx + v * e * s * dy).toFixed(1) + ' ' + (y0 + a * dy - v * e * s * dx).toFixed(1); }
      if (e) {
        d += ' L' + pt(0.33 * s, 0);
        knob.forEach(function (c) { d += ' C' + pt(c[0] * s, c[1]) + ' ' + pt(c[2] * s, c[3]) + ' ' + pt(c[4] * s, c[5]); });
      }
      var nx = corners[(k + 1) % 4][0], ny = corners[(k + 1) % 4][1];
      var ndx = dirs[(k + 1) % 4][0], ndy = dirs[(k + 1) % 4][1];
      d += ' L' + pt(s - R, 0) + ' Q' + nx + ' ' + ny + ' ' + (nx + ndx * R).toFixed(1) + ' ' + (ny + ndy * R).toFixed(1);
    });
    return d + ' Z';
  }

  function jigSvg(s, m, edges, colors, id) {
    return core.jigSvg({ w: s, h: s, m: m, d: jigPath(s, m, edges), colors: colors, id: id });
  }

  function labelBox(s, m, edges, x, y) {
    var pad = Math.round(s * 0.06);
    var t = edges[0] < 0 ? Math.round(s * 0.18) : pad;
    var r = edges[1] < 0 ? Math.round(s * 0.18) : pad;
    var b = edges[2] < 0 ? Math.round(s * 0.18) : pad;
    var l = edges[3] < 0 ? Math.round(s * 0.18) : pad;
    return 'left:' + (x + m + l) + 'px;top:' + (y + m + t) + 'px;width:' + (s - l - r) + 'px;height:' + (s - t - b) + 'px';
  }

  var gOpt = page.guide || {};
  var guide = core.guideSet(main, { subject: page.subject || 'sa', pose: page.pose || 'main', img: gOpt.img, bubble: gOpt.bubble || page.bubble, char: gOpt.char || page.char });

  if (page.mode === 'free') {
    runFree();
    return;
  }
  runCondition();

  function runCondition() {
    var puzzles = page.puzzles || [];
    var S = 280, M = 74, TS = 224, TM = 40;
    var board = el('div', 'jig-board');
    var grid = el('div', 'jig-grid');
    board.appendChild(grid);
    main.appendChild(board);
    var tab = el('div', 'jig-tray-label', page.trayLabel || '조건 퍼즐 조각');
    main.appendChild(tab);
    var tray = el('div', 'jig-tray');
    main.appendChild(tray);
    var nextBtn = el('button', 'card-btn is-start is-loose jig-next is-off', '다음');
    nextBtn.type = 'button';
    main.appendChild(nextBtn);

    var index = 0, filled = 0, timer = null;

    function drawCell(i, text, color) {
      var x = (i % 2) * S, y = Math.floor(i / 2) * S;
      var slot = grid.children[i * 2], label = grid.children[i * 2 + 1];
      slot.innerHTML = jigSvg(S, M, CELL_EDGES[i], color, 'cell-' + i);
      slot.classList.toggle('is-filled', !!color);
      slot.style.cssText = 'left:' + x + 'px;top:' + y + 'px';
      label.className = 'jig-label' + (color ? '' : ' is-hint');
      label.style.cssText = labelBox(S, M, CELL_EDGES[i], x, y);
      label.innerHTML = text;
    }

    function render() {
      clearTimeout(timer);
      timer = null;
      var p = puzzles[index];
      guide.say(p.ask, p.pose || page.pose || 'main');
      filled = 0;
      nextBtn.classList.add('is-off');
      grid.innerHTML = '<div class="jig-slot"></div><div></div>'.repeat(4);
      for (var i = 0; i < 4; i++) {
        var found = p.pieces.filter(function (x) { return x.cell === i; })[0];
        drawCell(i, found ? found.text : '', null);
      }
      tray.innerHTML = '';
      var wrongIdx = 0;
      var shaped = p.pieces.map(function (piece, i) {
        return {
          piece: piece,
          color: COLORS[i % COLORS.length],
          edges: piece.cell === undefined ? WRONG_EDGES[wrongIdx++ % WRONG_EDGES.length] : CELL_EDGES[piece.cell]
        };
      });
      var clash = function (list) { return list.some(function (x, i) { return i > 0 && list[i - 1].edges[1] > 0 && x.edges[3] > 0; }); };
      var order = shuffle(shaped);
      for (var tries = 0; tries < 100 && clash(order); tries++) order = shuffle(shaped);
      order.forEach(function (item, i) {
        var btn = el('button', 'jig-piece');
        btn.type = 'button';
        btn.innerHTML = jigSvg(TS, TM, item.edges, item.color, 'tray-' + i) + '<span class="jig-label" style="' + labelBox(TS, TM, item.edges, 0, 0) + '">' + item.piece.text + '</span>';
        btn.style.top = (((item.edges[0] > 0) - (item.edges[2] > 0)) * TS * 0.07).toFixed(1) + 'px';
        btn.addEventListener('click', function () {
          if (filled >= 4) return;
          if (item.piece.cell === undefined) {
            core.play('wrong');
            btn.classList.remove('is-wrong');
            void btn.offsetWidth;
            btn.classList.add('is-wrong');
            guide.say(p.wrong || '다시 생각해볼까요?');
            clearTimeout(timer);
            timer = setTimeout(function () { guide.say(p.ask); }, 1000);
            Array.prototype.forEach.call(grid.querySelectorAll('.jig-label.is-hint'), function (h) { h.classList.add('is-on'); });
            setTimeout(function () { Array.prototype.forEach.call(grid.querySelectorAll('.jig-label.is-hint'), function (h) { h.classList.remove('is-on'); }); }, 1000);
            return;
          }
          core.play('correct');
          btn.classList.add('is-used');
          btn.disabled = true;
          drawCell(item.piece.cell, item.piece.text, item.color);
          filled += 1;
          if (filled === 4) {
            clearTimeout(timer);
            guide.say(p.done);
            nextBtn.classList.remove('is-off');
            if (core.usedKeyboard()) nextBtn.focus();
          } else if (core.usedKeyboard()) {
            var nextPiece = tray.querySelector('.jig-piece:not(.is-used)');
            if (nextPiece) nextPiece.focus();
          }
        });
        tray.appendChild(btn);
      });
    }

    nextBtn.addEventListener('click', function () {
      clearTimeout(timer);
      timer = null;
      if (index < puzzles.length - 1) {
        core.playClick();
        index += 1;
        render();
      } else {
        core.go(page.next);
      }
    });
    render();
  }

  function runFree() {
    var isDrag = page.input === 'drag';
    var puzzles = page.puzzles || [];
    var BS = page.pieceSize || (isDrag ? 240 : 200);
    var BM = page.pieceMargin || (isDrag ? 42 : 44);
    var TS = page.slotSize || (isDrag ? 280 : 270);
    var TM = page.slotMargin || (isDrag ? 54 : 62);
    var STEP = page.slotStep || (isDrag ? 279 : 268);
    var TRAY_X = page.slotX != null ? page.slotX : (isDrag ? 694 : 92);
    var TRAY_Y = page.slotY != null ? page.slotY : (isDrag ? 160 : 615);
    var EDGES = page.edges || (isDrag ? [[1, 1, -1, 0], [-1, 1, 0, -1], [1, -1, 0, -1], [0, 1, -1, 1]] : [[1, 1, -1, 0], [-1, 1, 0, -1], [1, -1, 0, -1], [0, 1, -1, 1], [1, 0, 0, -1]]);
    var EXTRA_EDGES = page.extraEdges || WRONG_EDGES;
    var SPOTS = page.spots || (isDrag ? [0, 1, 2, 3].map(function (k) { return [52 + 1818 * (k + 0.5) / 4 - BS / 2, 792 - BS / 2]; }) : [[840, 75], [1160, 70], [1480, 66], [695, 305], [995, 305], [1325, 305], [1625, 305]]);

    var playWrap = el('div', 'jig-play');
    main.appendChild(playWrap);
    playWrap.appendChild(guide.set);
    playWrap.appendChild(el('div', 'jig-free-board' + (isDrag ? ' is-drag-board' : '')));
    var piecesBox = el('div', 'jig-layer jig-free-pieces' + (isDrag ? ' is-drag-pieces' : ''));
    playWrap.appendChild(piecesBox);
    playWrap.appendChild(el('div', 'jig-tray-label' + (isDrag ? '' : ' jig-free-tab'), page.trayLabel || '퍼즐 조각 조립대'));
    playWrap.appendChild(el('div', 'jig-free-tray' + (isDrag ? ' is-drag-tray' : '')));
    var slotsBox = el('div', 'jig-layer jig-free-slots' + (isDrag ? ' is-drag-slots' : ''));
    playWrap.appendChild(slotsBox);
    var sentence = el('p', 'jig-free-sentence is-off');
    playWrap.appendChild(sentence);
    var nextBtn = el('button', 'card-btn is-start is-loose jig-free-next is-off', '다음');
    nextBtn.type = 'button';
    playWrap.appendChild(nextBtn);

    var index = 0, filled = 0, timer = null, savedLines = [], picked = null;

    function clearPicked() {
      if (picked) {
        picked.el.classList.remove('is-key-picked');
        picked = null;
      }
    }

    function makeSlot(x, y, edges, text, id, si) {
      var slot = el('div', 'jig-slot');
      slot.style.cssText = 'left:' + (x - TM) + 'px;top:' + (y - TM) + 'px';
      var lblStyle = isDrag ? ('left:' + TM + 'px;top:' + TM + 'px;width:' + TS + 'px;height:' + TS + 'px') : labelBox(TS, TM, edges, 0, 0);
      slot.innerHTML = jigSvg(TS, TM, edges, null, id) + '<span class="jig-label is-hint" style="' + lblStyle + '">' + text + '</span>';
      if (isDrag) {
        slot.tabIndex = 0;
        slot.setAttribute('role', 'button');
        slot.setAttribute('aria-label', '빈 퍼즐 자리 ' + (si + 1));
        slot.addEventListener('keydown', function (e) {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          if (!picked || slot.classList.contains('is-filled')) return;
          var p = puzzles[index];
          var b = picked.b;
          var pieceEl = picked.el;
          if (si === b.i) {
            pieceEl.dataset.placed = '1';
            pieceEl.classList.add('is-used');
            pieceEl.disabled = true;
            clearPicked();
            slot.tabIndex = -1;
            core.play('drag');
            fillSlot(slot, b.edges, b.color, b.t, 'ff-' + si);
            filled += 1;
            if (filled === p.answer.length) complete(p);
            else {
              var nxt = piecesBox.querySelector('.jig-free:not(.is-used)');
              if (nxt) nxt.focus();
            }
          } else {
            core.play('wrong');
            pieceEl.classList.remove('is-wrong');
            void pieceEl.offsetWidth;
            pieceEl.classList.add('is-wrong');
            clearPicked();
            pieceEl.focus();
          }
        });
      }
      slotsBox.appendChild(slot);
      return slot;
    }

    function fillSlot(slot, edges, color, text, id) {
      slot.classList.add('is-filled');
      slot.innerHTML = jigSvg(TS, TM, edges, color, id) + '<span class="jig-label" style="' + labelBox(TS, TM, edges, 0, 0) + '">' + text + '</span>';
    }

    function makePiece(x, y, edges, color, text, id, cls) {
      var btn = el('button', 'jig-free ' + cls);
      btn.type = 'button';
      btn.style.cssText = 'left:' + (x - BM) + 'px;top:' + (y - BM) + 'px;width:' + (BS + BM * 2) + 'px;height:' + (BS + BM * 2) + 'px';
      btn.innerHTML = jigSvg(BS, BM, edges, color, id) + '<span class="jig-label" style="' + labelBox(BS, BM, edges, 0, 0) + '">' + text + '</span>';
      piecesBox.appendChild(btn);
      return btn;
    }

    function showSummary() {
      if (page.onFinish) { page.onFinish(main, playWrap, core); return; }
      if (!page.summary) { core.go(page.next); return; }
      playWrap.classList.add('jig-view-off');
      var sum = el('div');
      sum.appendChild(el('div', 'jig-sum-panel'));
      var rb = el('p', 'ribbon is-title jig-sum-ribbon', page.summary.ribbon || '');
      sum.appendChild(rb);
      sum.appendChild(el('p', 'jig-sum-pill', page.summary.pill || ''));
      var list = el('div', 'jig-sum-list');
      savedLines.forEach(function (ln) { list.appendChild(el('div', '', ln)); });
      sum.appendChild(list);
      var btn = el('button', 'card-btn is-start is-loose jig-sum-next', '다음');
      btn.type = 'button';
      btn.addEventListener('click', function () { core.go(page.next); });
      sum.appendChild(btn);
      main.appendChild(sum);
      if (core.usedKeyboard()) btn.focus();
    }

    function render() {
      clearTimeout(timer);
      timer = null;
      var p = puzzles[index];
      filled = 0;
      clearPicked();
      guide.say(p.ask, p.pose || page.pose || 'main');
      sentence.classList.add('is-off');
      nextBtn.classList.add('is-off');
      slotsBox.classList.remove('jig-view-off');
      slotsBox.innerHTML = '';
      p.answer.forEach(function (t, k) {
        makeSlot(TRAY_X + k * STEP, TRAY_Y, EDGES[k], isDrag ? (k + 1) : t, 'fs-' + k, k);
      });
      piecesBox.innerHTML = '';
      var spots = shuffle(SPOTS);
      var list = p.answer.map(function (t, i) { return { t: t, i: i, edges: EDGES[i], color: COLORS[(i + 2) % COLORS.length] }; })
        .concat((p.extra || []).map(function (t, j) { return { t: t, i: -1, edges: EXTRA_EDGES[j % EXTRA_EDGES.length], color: COLORS[(j + 5) % COLORS.length] }; }));
      shuffle(list).forEach(function (b, k) {
        var pt = spots[k];
        var py = pt[1] + (isDrag ? ((b.edges[0] > 0) - (b.edges[2] > 0)) * BS * 0.07 : 0);
        var pieceEl = makePiece(pt[0], py, b.edges, b.color, b.t, 'fp-' + k, isDrag ? 'is-drag' : 'is-click');
        if (!isDrag) {
          pieceEl.addEventListener('click', function () {
            if (b.i < 0) {
              core.play('wrong');
              pieceEl.classList.remove('is-wrong');
              void pieceEl.offsetWidth;
              pieceEl.classList.add('is-wrong');
              guide.say(p.wrong || '다시 생각해볼까요?');
              clearTimeout(timer);
              timer = setTimeout(function () { guide.say(p.ask); }, 2000);
              Array.prototype.forEach.call(slotsBox.children, function (s) {
                if (!s.classList.contains('is-filled')) s.querySelector('.jig-label').classList.add('is-on');
              });
              setTimeout(function () {
                Array.prototype.forEach.call(slotsBox.querySelectorAll('.jig-label'), function (h) { h.classList.remove('is-on'); });
              }, 1000);
              return;
            }
            core.playClick();
            pieceEl.classList.add('is-used');
            pieceEl.disabled = true;
            fillSlot(slotsBox.children[b.i], b.edges, b.color, b.t, 'ff-' + b.i);
            filled += 1;
            if (filled === p.answer.length) complete(p);
            else if (core.usedKeyboard()) {
              var nxtP = piecesBox.querySelector('.jig-free:not(.is-used)');
              if (nxtP) nxtP.focus();
            }
          });
        } else {
          pieceEl.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') { clearPicked(); return; }
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            if (pieceEl.dataset.placed) return;
            if (picked && picked.el === pieceEl) {
              clearPicked();
              return;
            }
            clearPicked();
            picked = { el: pieceEl, b: b };
            pieceEl.classList.add('is-key-picked');
            var firstEmpty = slotsBox.querySelector('.jig-slot:not(.is-filled)');
            if (firstEmpty) firstEmpty.focus();
          });
          core.dragCard(pieceEl, {
            canStart: function () { return !pieceEl.dataset.placed; },
            onDrop: function (ev) {
              var s = core.stageScale();
              var mr = main.getBoundingClientRect();
              var x = (ev.clientX - mr.left) / s, y = (ev.clientY - mr.top) / s;
              var hitIdx = -1;
              for (var si = 0; si < p.answer.length; si++) {
                var l = TRAY_X + si * STEP;
                if (x >= l && x <= l + TS && y >= TRAY_Y && y <= TRAY_Y + TS) { hitIdx = si; break; }
              }
              if (hitIdx === b.i && !slotsBox.children[hitIdx].classList.contains('is-filled')) {
                pieceEl.dataset.placed = '1';
                pieceEl.classList.add('is-used');
                pieceEl.disabled = true;
                slotsBox.children[hitIdx].tabIndex = -1;
                core.play('drag');
                fillSlot(slotsBox.children[hitIdx], b.edges, b.color, b.t, 'ff-' + hitIdx);
                filled += 1;
                if (filled === p.answer.length) complete(p);
              } else if (hitIdx >= 0) {
                core.play('wrong');
                pieceEl.classList.remove('is-wrong');
                void pieceEl.offsetWidth;
                pieceEl.classList.add('is-wrong');
              }
            }
          });
        }
      });
    }

    function complete(p) {
      var text = p.answer.join(' ');
      savedLines.push(text);
      clearTimeout(timer);
      core.play('correct');
      if (p.done) guide.say(p.done);
      if (p.donePopup) {
        var dp = p.donePopup;
        setTimeout(function () {
          core.popup({
            kind: 'finish',
            subject: page.subject || 'sa',
            text: dp.text || '정답이에요!',
            sub: dp.sub || '',
            buttons: [{
              label: dp.button || '다음',
              onClick: function (api) {
                api.hide();
                if (index < puzzles.length - 1) {
                  index += 1;
                  render();
                } else {
                  showSummary();
                }
              }
            }]
          }).show();
        }, dp.delay != null ? dp.delay : 900);
        return;
      }
      if (!isDrag && page.showSentence !== false) {
        setTimeout(function () {
          slotsBox.classList.add('jig-view-off');
          sentence.textContent = text;
          sentence.classList.remove('is-off');
          nextBtn.classList.remove('is-off');
          if (core.usedKeyboard()) nextBtn.focus();
        }, 400);
      } else {
        nextBtn.classList.remove('is-off');
        if (core.usedKeyboard()) nextBtn.focus();
      }
    }

    nextBtn.addEventListener('click', function () {
      clearTimeout(timer);
      timer = null;
      if (index < puzzles.length - 1) {
        core.playClick();
        index += 1;
        render();
      } else {
        showSummary();
      }
    });
    var wantStep = parseInt(new URLSearchParams(location.search).get('step'), 10);
    var maxStep = puzzles.length * 2 + (page.summary ? 1 : 0);
    if (wantStep >= 1 && wantStep <= maxStep) {
      var doneCnt = page.summary && wantStep === maxStep ? puzzles.length : Math.floor((wantStep - 1) / 2);
      for (var k = 0; k < doneCnt; k++) savedLines.push(puzzles[k].answer.join(' '));
      if (page.summary && wantStep === maxStep) {
        showSummary();
      } else {
        index = doneCnt;
        render();
        if (wantStep % 2 === 0) {
          puzzles[index].answer.forEach(function (ans) {
            var plain = ans.replace(/<br\s*\/?>/gi, '').trim();
            var btn = Array.prototype.find.call(tray.querySelectorAll('.jig-piece:not(.is-used)'), function (el) {
              return el.textContent.trim() === plain;
            });
            if (btn) btn.click();
          });
        }
      }
    } else {
      render();
    }
  }
};
