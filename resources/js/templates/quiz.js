Templates.quiz = function (page, main, core) {
  var el = core.el;
  var questions = page.questions || [];
  var index = 0;
  var queue = questions.map(function (_, qi) { return qi; });
  var pos = 0;
  var picked = [];
  var found = [];
  var busy = false;
  var touched = false;
  var hintHolder = null;
  var gwa = page.subject === 'gwa';
  var img = core.legacy + 'img/common/';
  var picture = core.picture;
  var lines = core.lines;
  var nowAudio = null;

  if (page.bg) main.style.background = 'url(' + core.src(page.bg) + ') center / cover no-repeat';

  var gaugeEl = null;
  if (page.gauge) {
    gaugeEl = el('div', 'gauge ' + (page.gauge.cls || ''));
    if (page.gauge.style) gaugeEl.style.cssText = page.gauge.style;
    gaugeEl.appendChild(el('div', 'gauge-fill'));
    main.appendChild(gaugeEl);
  }

  var askPill = null;
  var askStage = null;
  var askSpan = null;
  var stepDots = [];
  if (page.stepHead) {
    var head = el('div', 'step-head');
    var dots = el('div', 'prompt-steps');
    var count = page.stepHead.count || questions.length || 3;
    for (var di = 1; di <= count; di++) {
      var dot = el('span', 'step-dot' + (di === 1 ? ' is-active' : ''), String(di));
      stepDots.push(dot);
      dots.appendChild(dot);
    }
    askPill = el('p', 'ask-pill has-stage');
    askStage = el('i', null, '');
    askSpan = el('span');
    askPill.appendChild(askStage);
    askPill.appendChild(askSpan);
    head.appendChild(dots);
    head.appendChild(askPill);
    main.appendChild(head);
  } else if (page.askPill) {
    askPill = el('p', 'ask-pill has-stage is-fit');
    askStage = el('i', null, '');
    askSpan = el('span');
    askPill.appendChild(askStage);
    askPill.appendChild(askSpan);
    main.appendChild(askPill);
  }

  var askBox = el('div', 'quiz-ask-box');
  main.appendChild(askBox);
  var body = el('div', 'quiz-body');
  main.appendChild(body);

  function stopAudio() {
    if (nowAudio) {
      nowAudio.pause();
      nowAudio = null;
    }
  }

  function advance() {
    if (index < questions.length - 1) {
      index += 1;
      busy = false;
      show();
    } else {
      if (page.onComplete) page.onComplete();
      core.go(page.next, { silent: true });
    }
  }

  var rightPopup = core.popup({
    kind: 'correct',
    subject: page.subject,
    text: '정답이에요!',
    parent: main,
    autoClose: 3000,
    onClose: advance
  });
  var wrongPopup = core.popup({
    kind: 'wrong',
    text: '다시 한번 생각해 볼까요?',
    parent: main,
    autoClose: 2000
  });

  function showWrong(msg, withHint, small) {
    wrongPopup.set({ text: msg, hint: withHint ? '힌트' : false, small: small }).show();
  }

  function showFinish(f) {
    var texts = f.texts || [];
    var step = 0;
    var pop;
    function nextBtn() {
      var last = step >= texts.length - 1;
      return [{
        label: last ? (f.button || '다음') : '→',
        cls: last ? '' : 'is-arrow',
        onClick: function () {
          if (step < texts.length - 1) {
            step += 1;
            pop.set({ text: texts[step], buttons: nextBtn() });
          } else {
            if (page.onComplete) page.onComplete();
            core.go(page.next, { silent: true });
          }
        }
      }];
    }
    pop = core.popup({
      kind: 'card',
      parent: main,
      text: texts[0] || '',
      buttons: nextBtn()
    });
    setTimeout(function () { pop.show(); }, f.delay != null ? f.delay : 500);
  }

  function win(silent) {
    busy = true;
    stopAudio();
    var q = questions[index];
    if (q && q.onCorrect) q.onCorrect(body, q);
    if (gaugeEl && core.gauge) core.gauge(gaugeEl, ((index + 1) / questions.length) * 100);
    if (silent) {
      advance();
      return;
    }
    if (index === questions.length - 1 && page.finish) {
      core.play('correct');
      showFinish(page.finish);
      return;
    }
    var rtxt = typeof (q && q.right) === 'string' ? q.right : '정답이에요!';
    rightPopup.set({ text: rtxt, small: rtxt.indexOf('<br>') !== -1 || rtxt.length > 20 }).show();
  }

  var TOPS = { row: 560, grid: 500, list: 450, col: 430 };

  function rich(node, text) {
    var target = node;
    node.textContent = '';
    String(text).split(/(<br>|<u>|<\/u>)/).forEach(function (part) {
      if (part === '<br>') target.appendChild(el('br'));
      else if (part === '<u>') { target = el('span', 'quiz-link'); node.appendChild(target); }
      else if (part === '</u>') target = node;
      else if (part) target.appendChild(document.createTextNode(part));
    });
    return node;
  }

  function buildAsk(q) {
    askBox.textContent = '';
    var row = el('div', 'quiz-ask-row');
    var avatar = el('div', 'quiz-avatar');
    avatar.appendChild(picture(img + 'avatar_quiz.png'));
    row.appendChild(avatar);
    row.appendChild(el('span', 'quiz-qnum', 'Q' + (index + 1) + '.'));
    var ask = el('p', 'quiz-ask');
    rich(ask, q.ask || q.q || '');
    row.appendChild(ask);
    askBox.appendChild(row);
    var forced = { small: 'is-small', medium: 'is-medium' }[q.askSize];
    if (forced) row.classList.add(forced);
    if (q.case) {
      var note = el('p', 'quiz-case');
      rich(note, q.case);
      askBox.appendChild(note);
    }
  }

  function layoutOf(q) {
    if (q.choiceLayout) return q.choiceLayout;
    var longest = Math.max.apply(null, q.choices.map(function (c) {
      return typeof c === 'string' ? c.length : (c.text || '').length;
    }));
    if (longest > 20) return 'list';
    return q.choices.length <= 3 ? 'row' : 'grid';
  }

  function flashHl(q) {
    if (!q.hl) return;
    var hlBox = main.querySelector('.quiz-hl-layer');
    if (!hlBox) return;
    hlBox.textContent = '';
    q.hl.forEach(function (r) {
      var box = el('i', 'quiz-hl');
      box.style.left = r[0] + '%';
      box.style.top = r[1] + '%';
      box.style.width = r[2] + '%';
      box.style.height = r[3] + '%';
      hlBox.appendChild(box);
    });
    clearTimeout(hlBox._t);
    hlBox._t = setTimeout(function () { hlBox.textContent = ''; }, 2000);
  }

  function showScoreResult() {
    var right = picked.filter(Boolean).length;
    var layer = el('div', 'avatar-modal');
    var card = el('div', 'avatar-popup-panel' + (page.scoreAlign === 'center' ? ' is-center' : ''));
    var avBox = el('div', 'avatar-popup-avatar');
    var av = el('img');
    av.src = img + 'avatar_finish.png';
    av.alt = '';
    avBox.appendChild(av);
    var bodyBox = el('div', 'avatar-popup-body is-finish');
    var wrap = bodyBox;
    wrap.appendChild(el('p', 'avatar-popup-text', '채점결과'));
    wrap.appendChild(el('p', 'avatar-popup-sub quiz-score-num', Math.round((right / questions.length) * 100) + '점'));
    var btns = el('div', 'quiz-score-btns');
    if (right < questions.length) {
      var retry = core.cardBtn('틀린 문제 다시 풀기', 'is-popup avatar-popup-next', function () {
        queue = questions.map(function (_, qi) { return qi; }).filter(function (qi) { return !picked[qi]; });
        pos = 0;
        index = queue[0];
        layer.remove();
        busy = false;
        show();
      });
      btns.appendChild(retry);
    }
    var endBtn = core.cardBtn('끝내기', 'is-popup avatar-popup-next', function () {
      core.go(page.next, { silent: true });
    });
    btns.appendChild(endBtn);
    wrap.appendChild(btns);
    card.appendChild(avBox);
    card.appendChild(bodyBox);
    layer.appendChild(card);
    main.appendChild(layer);
    core.play('correct');
  }

  function onPick(q, btn, i) {
    if (busy) return;
    if (page.scoreResult) {
      stopAudio();
      core.playClick();
      picked[index] = [].concat(q.answer).indexOf(i) > -1;
      pos += 1;
      if (pos < queue.length) {
        index = queue[pos];
        show();
      } else {
        busy = true;
        showScoreResult();
      }
      return;
    }
    var answers = [].concat(q.answer);
    if (answers.indexOf(i) < 0) {
      btn.classList.remove('is-wrong');
      void btn.offsetWidth;
      btn.classList.add('is-wrong');
      flashHl(q);
      var choice = q.choices && q.choices[i];
      var wrongMsg = (choice && typeof choice === 'object' && choice.wrong) || q.wrong;
      showWrong(wrongMsg || '다시 한번 생각해 볼까요?', !!wrongMsg, !!wrongMsg);
      return;
    }
    if (found.indexOf(i) > -1) return;
    found.push(i);
    btn.classList.add('is-selected');
    if (found.length < answers.length) {
      core.playClick();
      return;
    }
    win();
  }

  function chosungBoard(q) {
    var chars = q.chosung.split('');
    var answer = q.answer.split('');
    var wrap = el('div', 'quiz-cs');
    var slotRow = el('div', 'quiz-cs-slots');
    var slots = chars.map(function (c, si) {
      var slot = el('div', 'quiz-cs-slot');
      slot.tabIndex = 0;
      slot.setAttribute('role', 'button');
      slot.setAttribute('aria-label', (si + 1) + '번째 초성 칸 ' + c);
      slot.appendChild(el('span', 'quiz-cs-jamo', c));
      slotRow.appendChild(slot);
      return slot;
    });
    wrap.appendChild(slotRow);
    var tray = el('div', 'quiz-cs-cards');
    var perRow = q.cards.length > 8 ? Math.ceil(q.cards.length / 2) : q.cards.length;
    var row = null;
    var nodes = [];
    var pickedCard = null;
    function clearPickedCard() {
      if (pickedCard) {
        pickedCard.classList.remove('is-key-picked');
        pickedCard = null;
      }
    }
    q.cards.forEach(function (ch, i) {
      if (i % perRow === 0) {
        row = el('div', 'quiz-cs-row');
        tray.appendChild(row);
      }
      var card = el('div', 'quiz-cs-card', ch);
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.dataset.ch = ch;
      row.appendChild(card);
      nodes.push(card);
    });
    wrap.appendChild(tray);

    function placeChosung(card, hit) {
      if (hit && answer[slots.indexOf(hit)] === card.dataset.ch) {
        touched = true;
        clearPickedCard();
        card.dataset.placed = '1';
        card.tabIndex = -1;
        hit.dataset.filled = '1';
        hit.tabIndex = -1;
        hit.classList.add('is-lit');
        hit.appendChild(card);
        core.play('drag');
        if (slots.every(function (s) { return s.dataset.filled; })) win();
        else if (core.usedKeyboard()) {
          var nxt = nodes.filter(function (n) { return !n.dataset.placed; })[0];
          if (nxt) nxt.focus();
        }
        return true;
      }
      void card.offsetWidth;
      card.classList.add('is-wrong');
      if (hit) showWrong(q.wrong || '다시 한번 생각해 볼까요?', false, (q.wrong || '').length > 12);
      return false;
    }

    function slotAt(x, y) {
      var pad = 30 * core.stageScale();
      var found = null;
      var best = Infinity;
      slots.forEach(function (s) {
        if (s.dataset.filled) return;
        var r = s.getBoundingClientRect();
        if (x < r.left - pad || x > r.right + pad || y < r.top - pad || y > r.bottom + pad) return;
        var d = Math.hypot(x - (r.left + r.right) / 2, y - (r.top + r.bottom) / 2);
        if (d < best) { best = d; found = s; }
      });
      return found;
    }

    nodes.forEach(function (card) {
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { clearPickedCard(); return; }
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        if (busy || card.dataset.placed) return;
        if (pickedCard === card) { clearPickedCard(); return; }
        clearPickedCard();
        pickedCard = card;
        card.classList.add('is-key-picked');
        var firstEmpty = slots.filter(function (s) { return !s.dataset.filled; })[0];
        if (firstEmpty) firstEmpty.focus();
      });
      core.dragCard(card, {
        canStart: function () { return !busy && !card.dataset.placed; },
        onMove: function (ev) {
          var over = slotAt(ev.clientX, ev.clientY);
          slots.forEach(function (s) { s.classList.toggle('is-over', s === over); });
        },
        onDrop: function (ev) {
          slots.forEach(function (s) { s.classList.remove('is-over'); });
          var hit = slotAt(ev.clientX, ev.clientY);
          placeChosung(card, hit);
        }
      });
    });

    slots.forEach(function (slot) {
      slot.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        if (busy || !pickedCard || slot.dataset.filled) return;
        var c = pickedCard;
        if (!placeChosung(c, slot)) {
          clearPickedCard();
          c.focus();
        }
      });
    });

    var hintBtn = null;
    if (q.hint) {
      hintBtn = el('button', 'card-btn is-mini quiz-cs-hint', '힌트');
      hintBtn.type = 'button';
      hintBtn.addEventListener('click', function () {
        if (busy) return;
        core.playClick();
        nodes.forEach(function (card) {
          if (card.dataset.placed || answer.indexOf(card.dataset.ch) < 0) return;
          card.classList.remove('is-hint');
          void card.offsetWidth;
          card.classList.add('is-hint');
        });
      });
    }
    return { wrap: wrap, hint: hintBtn };
  }

  function oxBoard(q) {
    var wrap = el('div', 'quiz-ox');
    var ans = String(q.answer || '').toLowerCase();
    ['o', 'x'].forEach(function (val) {
      var btn = el('button', 'ox-pick is-' + val);
      btn.type = 'button';
      btn.setAttribute('aria-label', val.toUpperCase());
      var pic = picture(img + 'icon_' + val + '.png');
      pic.alt = val.toUpperCase();
      btn.appendChild(pic);
      btn.addEventListener('click', function () {
        if (busy) return;
        touched = true;
        if (val !== ans) {
          btn.classList.remove('is-wrong');
          void btn.offsetWidth;
          btn.classList.add('is-wrong');
          flashHl(q);
          showWrong(q.wrong || '다시 한번 생각해 볼까요?', !!q.wrong, !!q.wrong);
          return;
        }
        if (btn.classList.contains('is-selected')) return;
        btn.classList.add('is-selected');
        pic.src = core.src(img + 'icon_' + val + '_on.png');
        win();
      });
      wrap.appendChild(btn);
    });
    return wrap;
  }

  function graphsBoard(q) {
    var cols = q.cols || (q.choices && q.choices.length === 2 ? 2 : q.choices && q.choices.length === 3 ? 3 : 4);
    var wrap = el('div', 'quiz-graphs is-' + cols);
    (q.choices || []).forEach(function (item, i) {
      var btn = el('button', 'quiz-graph');
      btn.type = 'button';
      var span = el('span');
      if (item.chart && core.chartSvg) span.innerHTML = core.chartSvg(item.chart.data, item.chart.opts);
      else if (item.wave && core.waveSvg) span.innerHTML = core.waveSvg(item.wave.amp, item.wave.cycles, item.wave.opts);
      else if (item.svg) span.innerHTML = item.svg;
      btn.appendChild(span);
      if (item.label) btn.appendChild(document.createTextNode(item.label));
      btn.addEventListener('click', function () { onPick(q, btn, i); });
      wrap.appendChild(btn);
    });
    return wrap;
  }

  function lineBoard(q) {
    var wrap = el('div', 'quiz-line');
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'quiz-line-svg');
    svg.setAttribute('width', '1920');
    svg.setAttribute('height', '960');
    var leftEls = (q.left || []).map(function (it) {
      var card = el('div', 'quiz-line-item is-left' + (it.tone ? ' is-' + it.tone : ''));
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.dataset.id = it.id;
      card.style.top = it.top + 'px';
      if (it.img) {
        var pic = el('span', 'quiz-line-pic');
        pic.appendChild(picture(it.img));
        card.appendChild(pic);
      }
      var nm = el('span', 'quiz-line-name');
      lines(nm, it.label || '');
      card.appendChild(nm);
      var dot = el('span', 'quiz-line-dot');
      card.appendChild(dot);
      wrap.appendChild(card);
      return { card: card, dot: dot, id: String(it.id) };
    });
    var rightEls = (q.right || []).map(function (it) {
      var card = el('div', 'quiz-line-item is-right' + (it.tone ? ' is-' + it.tone : ''));
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.dataset.id = it.id;
      card.style.top = it.top + 'px';
      var dot = el('span', 'quiz-line-dot');
      card.appendChild(dot);
      var desc = el('p', 'quiz-line-desc');
      lines(desc, it.label || '');
      card.appendChild(desc);
      wrap.appendChild(card);
      return { card: card, dot: dot, id: String(it.id) };
    });
    wrap.appendChild(svg);

    var matched = 0;
    var svgRect = null;
    var tempLine = null;
    var activeLeft = null;
    function toSvg(cx, cy) {
      var box = svgRect || svg.getBoundingClientRect();
      return { x: ((cx - box.left) / box.width) * 1920, y: ((cy - box.top) / box.height) * 960 };
    }
    function centerOf(node) {
      var r = node.getBoundingClientRect();
      return toSvg(r.left + r.width / 2, r.top + r.height / 2);
    }
    function matchPair(l, r) {
      if (l.card.classList.contains('is-matched') || r.card.classList.contains('is-matched')) return;
      touched = true;
      if (l.id !== r.id) {
        l.card.classList.remove('is-wrong');
        r.card.classList.remove('is-wrong');
        void l.card.offsetWidth;
        l.card.classList.add('is-wrong');
        r.card.classList.add('is-wrong');
        showWrong(q.wrong || '다시 한번 생각해 볼까요?', !!q.wrong, !!q.wrong);
        return;
      }
      l.card.classList.remove('is-key-picked');
      l.card.classList.add('is-matched');
      r.card.classList.add('is-matched');
      l.card.tabIndex = -1;
      r.card.tabIndex = -1;
      l.dot.classList.add('is-on');
      r.dot.classList.add('is-on');
      var p1 = centerOf(l.dot);
      var p2 = centerOf(r.dot);
      var line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', p1.x);
      line.setAttribute('y1', p1.y);
      line.setAttribute('x2', p2.x);
      line.setAttribute('y2', p2.y);
      line.setAttribute('class', 'quiz-line-stroke');
      svg.appendChild(line);
      matched += 1;
      if (matched >= leftEls.length) win();
      else {
        core.play('correct');
        if (core.usedKeyboard()) {
          var nxtL = leftEls.filter(function (it) { return !it.card.classList.contains('is-matched'); })[0];
          if (nxtL) nxtL.card.focus();
        }
      }
    }

    function inUnionBox(x, y, rectA, rectB) {
      var left = Math.min(rectA.left, rectB.left);
      var right = Math.max(rectA.right, rectB.right);
      var top = Math.min(rectA.top, rectB.top);
      var bottom = Math.max(rectA.bottom, rectB.bottom);
      return x >= left && x <= right && y >= top && y <= bottom;
    }

    wrap.addEventListener('pointerdown', function (e) {
      if (busy) return;
      var l = null;
      leftEls.forEach(function (it) {
        if (l || it.card.classList.contains('is-matched')) return;
        if (inUnionBox(e.clientX, e.clientY, it.card.getBoundingClientRect(), it.dot.getBoundingClientRect())) l = it;
      });
      if (!l) return;
      svgRect = svg.getBoundingClientRect();
      activeLeft = l;
      l.dot.classList.add('is-on');
      var p = centerOf(l.dot);
      tempLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      tempLine.setAttribute('x1', p.x);
      tempLine.setAttribute('y1', p.y);
      tempLine.setAttribute('x2', p.x);
      tempLine.setAttribute('y2', p.y);
      tempLine.setAttribute('class', 'quiz-line-temp');
      svg.appendChild(tempLine);
      var pid = e.pointerId;
      function move(ev) {
        if (!tempLine || ev.pointerId !== pid) return;
        var pt = toSvg(ev.clientX, ev.clientY);
        tempLine.setAttribute('x2', pt.x);
        tempLine.setAttribute('y2', pt.y);
      }
      function up(ev) {
        if (ev.pointerId !== pid) return;
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        if (tempLine) { tempLine.remove(); tempLine = null; }
        if (!l.card.classList.contains('is-matched')) l.dot.classList.remove('is-on');
        var target = null;
        rightEls.forEach(function (r) {
          if (target) return;
          if (inUnionBox(ev.clientX, ev.clientY, r.card.getBoundingClientRect(), r.dot.getBoundingClientRect())) target = r;
        });
        if (target) { activeLeft = null; matchPair(l, target); }
      }
      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
    });

    leftEls.forEach(function (l) {
      l.card.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && activeLeft) {
          activeLeft.card.classList.remove('is-key-picked');
          if (!activeLeft.card.classList.contains('is-matched')) activeLeft.dot.classList.remove('is-on');
          activeLeft = null;
          return;
        }
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        if (busy || l.card.classList.contains('is-matched')) return;
        if (activeLeft && activeLeft !== l) {
          activeLeft.card.classList.remove('is-key-picked');
          if (!activeLeft.card.classList.contains('is-matched')) activeLeft.dot.classList.remove('is-on');
        }
        if (activeLeft === l) {
          l.card.classList.remove('is-key-picked');
          l.dot.classList.remove('is-on');
          activeLeft = null;
          return;
        }
        activeLeft = l;
        l.card.classList.add('is-key-picked');
        l.dot.classList.add('is-on');
        var nxtR = rightEls.filter(function (it) { return !it.card.classList.contains('is-matched'); })[0];
        if (nxtR) nxtR.card.focus();
      });
    });

    rightEls.forEach(function (r) {
      r.card.addEventListener('click', function () {
        if (busy || !activeLeft || r.card.classList.contains('is-matched')) return;
        var l = activeLeft;
        activeLeft = null;
        l.card.classList.remove('is-key-picked');
        if (!l.card.classList.contains('is-matched')) l.dot.classList.remove('is-on');
        matchPair(l, r);
      });
      r.card.addEventListener('keydown', function (e) {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        r.card.click();
      });
    });
    return wrap;
  }

  function shuffledEntries(q) {
    var list = q.choices.map(function (c, i) { return { item: c, index: i }; });
    if (q.shuffle || page.shuffle) {
      for (var i = list.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = list[i]; list[i] = list[j]; list[j] = t;
      }
    }
    return list;
  }

  function buildPhone(q, host) {
    var p = q.phone;
    var frame = el('div', 'phone-frame' + (p.cam ? ' has-cam' : '') + (p.cls ? ' ' + p.cls : ''));
    if (p.style) frame.style.cssText = p.style;
    var screen = el('div', 'phone-screen' + (p.screenCls ? ' ' + p.screenCls : ''));
    if (p.bg) screen.style.backgroundImage = 'url(' + core.src(p.bg) + ')';
    if (p.html) screen.innerHTML = p.html;
    if (p.tiles) {
      var layer = el('div', 'quiz-phone-tiles');
      p.tiles.forEach(function (t) {
        var n = el('div', t.cls || '');
        if (t.style) n.style.cssText = t.style;
        layer.appendChild(n);
      });
      screen.appendChild(layer);
    }
    screen.appendChild(el('div', 'quiz-hl-layer'));
    frame.appendChild(screen);
    host.appendChild(frame);
  }

  function buildAudioChoices(q, rightPane) {
    var listWrap = el('div', 'quiz-audio-opts');
    var speaking = false;
    var entries = shuffledEntries(q);
    entries.forEach(function (entry, pos) {
      var text = typeof entry.item === 'string' ? entry.item : entry.item.text;
      var row = el('div', 'quiz-audio-opt');
      var span = el('span');
      var em = el('em', null, String(pos + 1));
      span.appendChild(em);
      span.appendChild(document.createTextNode(' ' + text));
      row.appendChild(span);
      if (q.sounds && q.sounds[entry.index]) {
        var sbtn = el('button', 'quiz-sound-btn');
        sbtn.type = 'button';
        sbtn.setAttribute('aria-label', '음성 듣기');
        sbtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12" fill="none"/></svg>';
        sbtn.addEventListener('click', function () {
          if (speaking) return;
          core.playClick();
          speaking = true;
          var all = Array.prototype.slice.call(listWrap.querySelectorAll('.quiz-sound-btn'));
          all.forEach(function (b) { b.disabled = true; });
          sbtn.classList.add('is-playing');
          var done = function () {
            speaking = false;
            sbtn.classList.remove('is-playing');
            all.forEach(function (b) { b.disabled = false; });
          };
          try {
            stopAudio();
            var a = new Audio(core.src(q.sounds[entry.index]));
            nowAudio = a;
            a.onended = done;
            a.onerror = done;
            a.play().catch(done);
          } catch (e) {
            setTimeout(done, 1500);
          }
        });
        row.appendChild(sbtn);
      }
      listWrap.appendChild(row);
    });
    rightPane.appendChild(listWrap);

    if (q.charBtns) {
      var chars = el('div', 'quiz-char-btns');
      entries.forEach(function (entry, pos) {
        var ch = q.charBtns[pos] || q.charBtns[entry.index];
        var cbtn = el('button', 'quiz-char-btn');
        cbtn.type = 'button';
        cbtn.setAttribute('aria-label', '캐릭터 ' + (pos + 1));
        var base = picture(ch.base);
        base.className = 'is-base';
        var over = picture(ch.over);
        over.className = 'is-over';
        cbtn.appendChild(base);
        cbtn.appendChild(over);
        cbtn.addEventListener('click', function () { onPick(q, cbtn, entry.index); });
        chars.appendChild(cbtn);
      });
      rightPane.appendChild(chars);
    }
  }

  function showSide(q) {
    askBox.style.display = 'none';
    body.textContent = '';
    body.style.top = '0';
    body.className = 'quiz-body is-side is-side-' + (typeof page.side === 'string' ? page.side : page.side.type || 'phone');
    if (askPill) {
      askStage.textContent = q.stage || ('문제 ' + (index + 1));
      lines(askSpan, q.ask || '');
    }
    var container = body;
    var isBook = page.side === 'book' || (page.side && page.side.type === 'book');
    if (isBook) {
      var book = el('div', 'quiz-book');
      var leftPage = el('div', 'quiz-book-page quiz-side-left' + (q.phone ? ' is-phone' : ''));
      var binding = el('div', 'quiz-book-binding');
      var rightPage = el('div', 'quiz-book-page quiz-side-right');
      book.appendChild(leftPage);
      book.appendChild(binding);
      book.appendChild(rightPage);
      body.appendChild(book);
      container = book;
    } else {
      var leftPane = el('div', 'quiz-side-left');
      var rightPane = el('div', 'quiz-side-right');
      body.appendChild(leftPane);
      body.appendChild(rightPane);
    }
    var leftEl = container.querySelector('.quiz-side-left');
    var rightEl = container.querySelector('.quiz-side-right');
    if (q.phone) buildPhone(q, leftEl);
    else if (q.sideHtml) leftEl.innerHTML = q.sideHtml;

    if (!askPill && q.ask) {
      var sAsk = el('p', 'quiz-side-ask');
      lines(sAsk, q.ask);
      rightEl.appendChild(sAsk);
    }
    if (q.sounds || q.charBtns) {
      buildAudioChoices(q, rightEl);
      return;
    }
    var layout = layoutOf(q);
    var box = el('div', 'quiz-choices is-' + layout + (q.choicesCls ? ' ' + q.choicesCls : ''));
    if (q.choiceAlign === 'left') box.classList.add('is-left');
    shuffledEntries(q).forEach(function (entry) {
      var item = entry.item;
      var btn = el('button', 'card-btn quiz-choice' + (item && item.cls ? ' ' + item.cls : ''));
      btn.type = 'button';
      if (typeof item === 'string') {
        var sp = el('span');
        lines(sp, item);
        btn.appendChild(sp);
      } else {
        if (item.bgImg) {
          var icon = el('i');
          icon.style.backgroundImage = 'url(' + core.src(item.bgImg) + ')';
          btn.appendChild(icon);
        } else if (item.img) {
          btn.appendChild(picture(item.img));
        }
        if (item.text) {
          var t = el('span');
          lines(t, item.text);
          btn.appendChild(t);
        }
      }
      btn.addEventListener('click', function () { onPick(q, btn, entry.index); });
      box.appendChild(btn);
    });
    rightEl.appendChild(box);
  }

  if (page.kind === 'hint') {
    askBox.remove();
    body.remove();
    var starBase = img + 'icon_star';
    main.insertAdjacentHTML('beforeend',
      '<div class="jh-badge"><span class="jh-badge-num">STAGE <span id="jhStage">1</span></span><span class="jh-badge-q">' + (page.question || '') + '</span></div>' +
      '<div class="jh-stars">' + [0, 1, 2].map(function () { return '<img class="find-star" src="' + starBase + '.png" data-src-on="' + starBase + '_on.png" alt="">'; }).join('') + '</div>' +
      '<div class="jh-hints" id="jhHints"></div>' +
      '<div class="job-quiz"><button type="button" class="hint-reveal-btn jh-hint-btn slot2" aria-label="다른 힌트 보기"></button><button type="button" class="hint-reveal-btn jh-hint-btn slot3" aria-label="다른 힌트 보기"></button><div class="hint-cards jh-cards" id="jhCards"></div></div>');
    var jobs = core.shuffle(page.jobs || []).slice(0, page.count || 3);
    var stage = 0;
    var answered = false;
    var hintsBox = main.querySelector('#jhHints');
    var cardsBox = main.querySelector('#jhCards');
    var stageEl = main.querySelector('#jhStage');
    var stars = Array.prototype.slice.call(main.querySelectorAll('.jh-stars .find-star'));
    var revealBtns = Array.prototype.slice.call(main.querySelectorAll('.hint-reveal-btn'));
    var hintImgBase = page.imgBase || 'img/';
    var LEFT = [105, 393, 681, 969, 1257, 1545];
    revealBtns.forEach(function (b) { b.style.backgroundImage = "url('" + core.src(page.coverImg || (hintImgBase + 'p02_hint.png')) + "')"; });
    function fillStars(n) {
      stars.forEach(function (s, k) { s.src = k < n ? s.dataset.srcOn : starBase + '.png'; });
    }
    function setupHint() {
      var job = jobs[stage];
      answered = false;
      stageEl.textContent = String(stage + 1);
      fillStars(stage);
      hintsBox.innerHTML = job.hints.map(function (t, k) {
        return '<div class="jh-hint slot' + (k + 1) + '"><i style="background-image:url(\'' + core.src(hintImgBase + 'p02_hint_' + job.id + '_' + (k + 1) + '.png') + '\')"></i><span>' + t + '</span></div>';
      }).join('');
      cardsBox.innerHTML = '';
      core.shuffle(page.jobs || []).forEach(function (j, k) {
        var c = el('button', 'hint-card pick-card jh-card');
        c.type = 'button';
        c.style.left = LEFT[k] + 'px';
        c.dataset.correct = String(j.id === job.id);
        c.setAttribute('aria-label', j.label);
        c.innerHTML = '<i style="background-image:url(\'' + core.src(hintImgBase + 'p02_card_' + j.id + '.png') + '\')"></i><span>' + j.label + '</span>';
        c.addEventListener('click', function () {
          if (answered) return;
          if (c.dataset.correct === 'true') {
            answered = true;
            Array.prototype.forEach.call(cardsBox.querySelectorAll('.jh-card'), function (x) { x.classList.toggle('is-selected', x === c); });
            var wasRevealing = revealBtns.some(function (b) { return !b.classList.contains('is-hidden'); });
            revealBtns.forEach(function (b) { b.classList.add('is-hidden'); });
            fillStars(stage + 1);
            var photoFile = job.photo || ('p02_photo_' + job.id + '.jpg');
            setTimeout(function () {
              core.playCorrect();
              core.photoPopup(main, {
                img: core.src(hintImgBase + photoFile),
                title: '정답이에요!',
                text: job.text,
                button: '확인',
                onClose: function () {
                  stage += 1;
                  if (stage >= jobs.length) core.go(page.next, { silent: true });
                  else setupHint();
                }
              });
            }, wasRevealing ? 1000 : 0);
          } else {
            showWrong(page.wrongText || '다시 한 번 힌트를 확인하고<br>알맞은 직업을 찾아볼까요?', false, true);
          }
        });
        cardsBox.appendChild(c);
      });
      revealBtns.forEach(function (b) { b.classList.remove('is-hidden'); });
    }
    revealBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        core.playClick();
        btn.classList.add('is-hidden');
        var sounds = jobs[stage].sounds;
        var path = sounds && sounds[btn.classList.contains('slot2') ? 2 : 3];
        if (path) setTimeout(function () { core.sfx(core.src(path))(); }, 400);
      });
    });
    setupHint();
    return;
  }

  function dragBoard(q) {
    var wrap = el('div');
    var flow = el('div', 'quiz-flow ' + (q.flowCls || ''));
    var zones = [];
    (q.slots || []).forEach(function (s, idx) {
      var slot = el('div', 'quiz-slot quiz-blank drop-zone ' + (q.slotCls || ''));
      slot.dataset.key = s.key;
      if (s.no !== false) slot.appendChild(el('i', q.noCls || 'q10-no', String(s.no != null ? s.no : idx + 1)));
      flow.appendChild(slot);
      zones.push(slot);
    });
    wrap.appendChild(flow);
    var tray = el('div', 'quiz-cards ' + (q.cardsCls || ''));
    var cards = [];
    (q.shuffleCards ? core.shuffle(q.cards || []) : (q.cards || [])).forEach(function (c) {
      var card = el('div', 'quiz-card multi-option');
      card.dataset.key = c.key;
      if (c.img) card.appendChild(picture(c.img));
      var sp = el('span');
      lines(sp, c.label || '');
      card.appendChild(sp);
      tray.appendChild(card);
      cards.push(card);
    });
    wrap.appendChild(tray);
    core.matchDrag({
      cards: cards,
      zones: zones,
      onRight: function (card, zone) {
        zone.appendChild(card);
        card.style.position = '';
        card.style.left = '';
        card.style.top = '';
      },
      onWrong: function () {
        showWrong(q.wrong || '다시 한번 생각해 볼까요?', false, false);
      },
      onDone: function () {
        win();
      }
    });
    return wrap;
  }

  function show() {
    stopAudio();
    var q = questions[index];
    found = [];
    main.classList.toggle('is-compact', !!(q && q.compact));
    body.style.bottom = '';
    body.style.justifyContent = '';
    if (stepDots.length) {
      stepDots.forEach(function (d, i) { d.classList.toggle('is-active', i === index); });
    }
    if (gaugeEl && core.gauge) core.gauge(gaugeEl, (index / questions.length) * 100);
    if (page.side) {
      showSide(q);
      return;
    }
    if (q.kind === 'custom' || typeof q.render === 'function') {
      askBox.style.display = q.hideAsk ? 'none' : '';
      if (!q.hideAsk) buildAsk(q);
      body.textContent = '';
      body.style.top = q.bodyTop != null ? q.bodyTop + 'px' : '0';
      touched = false;
      if (hintHolder) { hintHolder.remove(); hintHolder = null; }
      q.render(body, q, { win: win, next: function () { win(true); }, wrong: showWrong, core: core, el: el, askBox: askBox, gaugeEl: gaugeEl, index: index });
      return;
    }
    if (q.kind === 'drag') {
      askBox.style.display = '';
      buildAsk(q);
      body.textContent = '';
      body.style.top = '0';
      touched = false;
      if (hintHolder) { hintHolder.remove(); hintHolder = null; }
      body.appendChild(dragBoard(q));
      return;
    }
    if (q.kind === 'line') {
      askBox.style.display = 'none';
      body.textContent = '';
      body.style.top = '0';
      if (hintHolder) { hintHolder.remove(); hintHolder = null; }
      var pill = el('p', 'ask-pill is-fit');
      var span = el('span');
      lines(span, q.ask || '');
      pill.appendChild(span);
      body.appendChild(pill);
      body.appendChild(lineBoard(q));
      return;
    }
    askBox.style.display = '';
    buildAsk(q);
    body.textContent = '';
    touched = false;
    if (hintHolder) { hintHolder.remove(); hintHolder = null; }
    if (q.kind === 'chosung') {
      var board = chosungBoard(q);
      body.appendChild(board.wrap);
      if (board.hint) { main.appendChild(board.hint); hintHolder = board.hint; }
      layoutBody(q);
      return;
    }
    if (q.kind === 'ox') {
      body.style.top = '0';
      body.appendChild(oxBoard(q));
      return;
    }
    if (q.kind === 'graphs') {
      body.style.top = '0';
      body.appendChild(graphsBoard(q));
      return;
    }
    if (q.media) {
      var media = el('div', 'quiz-media');
      if (q.media.type === 'img') {
        var m = picture(q.media.src);
        if (q.media.w) m.style.width = q.media.w + 'px';
        if (q.media.h) m.style.height = q.media.h + 'px';
        media.appendChild(m);
      } else {
        media.innerHTML = q.media.html;
      }
      body.appendChild(media);
    }
    var layout = layoutOf(q);
    var box = el('div', 'quiz-choices is-' + layout);
    if (layout === 'row' && q.choices.length === 4) box.classList.add('is-four');
    if (q.choiceAlign === 'left') box.classList.add('is-left');
    var limit = layout === 'row' ? (q.choices.length === 4 ? 8 : 10) : layout === 'grid' ? 10 : 99;
    q.choices.forEach(function (item, i) {
      var text = typeof item === 'string' ? item : (item && item.text) || '';
      var btn = el('button', 'card-btn quiz-choice');
      btn.type = 'button';
      lines(btn, text);
      if (text.indexOf('<br>') > -1 || text.length > limit) btn.classList.add('is-long');
      btn.addEventListener('click', function () { onPick(q, btn, i); });
      box.appendChild(btn);
    });
    body.appendChild(box);
    layoutBody(q);
  }

  function layoutBody(q) {
    var askEnd = askBox.offsetTop + askBox.offsetHeight;
    body.style.top = askEnd + 'px';
    body.style.bottom = '20px';
    body.style.justifyContent = 'center';
  }

  var wantStep = parseInt(new URLSearchParams(window.location.search).get('step'), 10);
  var qStep = typeof page.stepQuestion === 'function' ? page.stepQuestion(wantStep) : wantStep;
  if (questions.length > 1 && qStep >= 1 && qStep <= questions.length) {
    index = qStep - 1;
    pos = index;
  }

  show();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      var cq = questions[index];
      if (!found.length && !busy && !touched && cq && cq.kind !== 'custom' && typeof cq.render !== 'function') show();
    });
  }
};
