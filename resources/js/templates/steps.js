Templates.steps = function (page, main, core) {
  var el = core.el;
  var steps = page.steps;
  var phoneData = page.phone || {};
  var appDef = core.apps[phoneData.app];
  var guideData = page.guide || {};
  var fgTable = page.fg || {};
  var hotTable = page.hot || {};
  var fxTable = page.fx || {};
  var hooks = page.hooks || {};
  var fingerOpt = page.finger || {};
  var timer = null;
  var subject = page.subject || 'sa';
  var index = 0;
  var state = {};
  var tok = 0;
  var armed = null;
  var api = null;

  function clone(o) { return JSON.parse(JSON.stringify(o || {})); }
  function fill(s) {
    return s.replace(/\{(\w+)\}/g, function (m, k) { return state[k] == null ? '' : state[k]; });
  }
  function keep(step) {
    var set = step.set || {};
    Object.keys(set).forEach(function (k) { if (!state[k]) state[k] = set[k]; });
  }
  function replay(n) {
    state = clone(page.state);
    for (var i = 0; i < n - 1; i++) keep(steps[i]);
  }
  replay(1);

  var guide = core.guideSet(main, { subject: subject, pose: steps[0].pose || 'main', bubble: guideData.bubble, char: guideData.char });

  function say(text, pose, size, nextOpt) {
    guide.say(text, pose, nextOpt);
    var cls = guide.bubble.classList;
    cls.remove('is-wide', 'is-small', 'is-tiny');
    String(size !== undefined ? size : steps[index].size || '').split(' ').forEach(function (n) { if (n) cls.add('is-' + n); });
  }

  var frame = el('div', 'phone-frame has-cam ' + appDef.cls);
  if (phoneData.frame) {
    frame.style.left = phoneData.frame.x + 'px';
    frame.style.top = phoneData.frame.y + 'px';
    if (phoneData.frame.w) frame.style.width = phoneData.frame.w + 'px';
    if (phoneData.frame.h) frame.style.height = phoneData.frame.h + 'px';
  }
  var screen = el('div', 'phone-screen');
  screen.innerHTML = '<div class="phone-status' + (phoneData.dark ? ' is-dark' : '') + '"><span>' + (phoneData.time || '13:13') + '</span><span class="sys">' + core.icon('mute') + core.icon('wifi') + core.icon('sig') + '<em>' + (phoneData.battery || '64') + '</em></span></div>';
  var app = appDef.create(phoneData, core);
  app.build(screen, frame);
  var nav = el('div', 'phone-nav');
  nav.innerHTML = '<i></i><b></b><u></u>';
  screen.appendChild(nav);
  frame.appendChild(screen);
  main.appendChild(frame);
  Array.prototype.forEach.call(frame.querySelectorAll('[data-hit]'), function (h) { core.hitPad(h, h.dataset.hit, hotTable); });

  var typeBtn = null;
  if (page.typeBtn) {
    typeBtn = el('button', 'card-btn steps-type-btn is-off');
    typeBtn.type = 'button';
    core.lines(typeBtn, page.typeBtn.label);
    ['x', 'y', 'w', 'h'].forEach(function (k, i) { typeBtn.style[['left', 'top', 'width', 'height'][i]] = page.typeBtn[k] + 'px'; });
    typeBtn.addEventListener('click', function () { core.playClick(); advance(); });
    main.appendChild(typeBtn);
  }

  var btnEls = {};
  Object.keys(page.btns || {}).forEach(function (k) {
    var d = page.btns[k];
    var b = el('button', 'card-btn steps-btn is-off' + (d.cls ? ' ' + d.cls : ''));
    b.type = 'button';
    core.lines(b, d.label);
    ['x', 'y', 'w', 'h'].forEach(function (key, i) { if (d[key] != null) b.style[['left', 'top', 'width', 'height'][i]] = d[key] + 'px'; });
    b.addEventListener('click', function () {
      core.playClick();
      if (hooks.onBtn && hooks.onBtn(k, ctx(false)) === true) return;
      if (steps[index].finish) openFinish(); else advance();
    });
    main.appendChild(b);
    btnEls[k] = b;
  });

  var swipeEl = null;
  if (page.swipe) {
    swipeEl = el('img', 'steps-swipe is-off');
    swipeEl.alt = '';
    swipeEl.src = core.legacy + 'img/common/img_finger01.png';
    swipeEl.style.left = page.swipe.x + 'px';
    main.appendChild(swipeEl);
  }

  var cardsEl = el('div', 'steps-cards');
  main.appendChild(cardsEl);

  var warn = null;
  var warnText = null;
  function buildWarn(text) {
    warn = el('div', 'avatar-popup steps-warn is-off');
    var panel = el('div', 'avatar-popup-panel');
    var avatar = el('div', 'avatar-popup-avatar');
    avatar.appendChild(core.picture(core.legacy + 'img/common/' + (page.warnAvatar || 'avatar_incorrect') + '.png'));
    var body = el('div', 'avatar-popup-body');
    warnText = el('p', 'avatar-popup-text is-small', text);
    body.appendChild(warnText);
    panel.appendChild(avatar);
    panel.appendChild(body);
    warn.appendChild(panel);
    main.appendChild(warn);
  }
  if (page.warn) buildWarn(page.warn);
  var warnTimer = null;
  function showWarn(text, o) {
    o = o || {};
    if (!warn) buildWarn('');
    if (o.html) warnText.innerHTML = text; else warnText.textContent = text || page.warn || '';
    warnText.classList.toggle('is-small', !o.big);
    core.play('wrong');
    warn.classList.remove('is-off');
    clearTimeout(warnTimer);
    warnTimer = setTimeout(function () { warn.classList.add('is-off'); }, o.ms || 2000);
  }

  function closeFinish() {
    Array.prototype.forEach.call(main.querySelectorAll('.steps-finish'), function (n) { n.remove(); });
  }

  function openFinish() {
    closeFinish();
    var f = page.finish;
    var n = 0;
    var layer = el('div', 'avatar-popup steps-finish is-off');
    var panel = el('div', 'avatar-popup-panel');
    var avatar = el('div', 'avatar-popup-avatar' + (f.avatar === 'finish' ? ' is-free' : ''));
    var avFile = f.avatar === 'finish'
      ? 'avatar_finish.png'
      : (subject === 'gwa' ? 'avatar_correct_gwa.png' : 'avatar_correct.png');
    avatar.appendChild(core.picture(core.legacy + 'img/common/' + avFile));
    var body = el('div', 'avatar-popup-body is-finish');
    var title = el('p', 'avatar-popup-text');
    function fitTitle() {
      title.classList.remove('is-small', 'is-left');
      if (!title.isConnected) return;
      if (title.offsetHeight > (parseFloat(getComputedStyle(title).lineHeight) || 100) * 1.5) title.classList.add('is-small');
      var range = document.createRange();
      range.selectNodeContents(title);
      if (range.getBoundingClientRect().left < title.closest('.avatar-popup-panel').querySelector('.avatar-popup-avatar').getBoundingClientRect().right + 24) title.classList.add('is-left');
    }
    var text = el('p', 'avatar-popup-sub');
    var btn = el('button', 'card-btn is-popup avatar-popup-next');
    btn.type = 'button';
    function show() {
      var p = f.pages[n];
      title.style.display = p.title ? '' : 'none';
      title.textContent = p.title || '';
      core.lines(text, p.text);
      btn.textContent = p.btn;
      btn.classList.toggle('is-arrow', p.btn === '→');
      fitTitle();
    }
    btn.addEventListener('click', function () {
      if (n < f.pages.length - 1) { core.playClick(); n += 1; show(); return; }
      core.go(page.next);
    });
    show();
    body.appendChild(title);
    body.appendChild(text);
    body.appendChild(btn);
    panel.appendChild(avatar);
    panel.appendChild(body);
    layer.appendChild(panel);
    main.appendChild(layer);
    void layer.offsetWidth;
    layer.classList.remove('is-off');
    fitTitle();
  }

  function cardItems(step) {
    var c = step.cards;
    var list = c.items;
    var f = c.filter;
    if (f) {
      var a = Number(state[f.by[0]]), b = Number(state[f.by[1]]);
      var ids = f.table[(a - 1) * f.cols + b - 1];
      if (ids) list = ids.map(function (id) { return c.items.filter(function (it) { return it.id === id; })[0]; });
    }
    return list;
  }
  function promptLines() {
    var out = [];
    for (var i = 0; i <= index; i++) {
      var c = steps[i].cards;
      if (!c || !state[c.pick]) continue;
      var it = c.items.filter(function (x) { return x.id === state[c.pick]; })[0];
      if (it && it.clause) out.push(it.clause);
    }
    return out;
  }
  function renderCards(step) {
    cardsEl.textContent = '';
    if (!step.cards) { cardsEl.style.display = 'none'; return; }
    var c = step.cards;
    cardsEl.style.display = '';
    cardsEl.style.left = c.x + 'px';
    cardsEl.style.top = c.y + 'px';
    cardsEl.style.gap = c.gap + 'px';
    cardItems(step).forEach(function (it) {
      var b = el('button', 'steps-card' + (state[c.pick] === it.id ? ' is-selected' : ''), it.label);
      b.type = 'button';
      b.dataset.id = it.id;
      b.setAttribute('aria-label', it.aria || it.label);
      cardsEl.appendChild(b);
    });
  }
  cardsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.steps-card');
    var c = steps[index].cards;
    if (!b || !c) return;
    core.playClick();
    state[c.pick] = b.dataset.id;
    if (c.save) { try { sessionStorage.setItem(c.save, b.dataset.id); } catch (err) {} }
    render(false);
    if (e.detail === 0) {
      var sel = cardsEl.querySelector('.steps-card.is-selected');
      if (sel) sel.focus();
    }
  });

  var nextBtn = el('button', 'card-btn is-start is-loose steps-next is-off', '다음');
  nextBtn.type = 'button';
  if (page.nextPos) {
    var ow = page.nextPos.w;
    var oh = Math.round(ow * 131 / 407);
    nextBtn.classList.add('has-pos');
    nextBtn.style.left = Math.round(page.nextPos.x + (ow - 387) / 2) + 'px';
    nextBtn.style.top = Math.min(833, Math.round(page.nextPos.y + (oh - 107) / 2)) + 'px';
  }
  nextBtn.addEventListener('click', function () {
    var step = steps[index];
    if (step.cards && !state[step.cards.pick]) { if (page.warn) showWarn(); return; }
    core.playClick();
    if (step.finish) { openFinish(); return; }
    if (step.href) {
      if (step.save) {
        try { sessionStorage.setItem(step.save[0], fill(step.save[1])); } catch (e) {}
      }
      setTimeout(function () { core.go(step.href, { silent: true }); }, 300);
      return;
    }
    setTimeout(advance, 300);
  });
  main.appendChild(nextBtn);

  function visibleHit(key) {
    var list = frame.querySelectorAll('[data-hit="' + key + '"]');
    for (var i = 0; i < list.length; i++) if (list[i].getClientRects().length) return list[i];
    return null;
  }
  function pointAt(key, pulse, noFinger) {
    var target = visibleHit(key);
    if (!target) return;
    if (noFinger) { if (pulse) target.classList.add('hit-pulse'); return; }
    core.finger(target, { dx: (fgTable[key] || [0, 0])[0], dy: (fgTable[key] || [0, 0])[1], x: fxTable[key], pulse: pulse, key: key, beside: fingerOpt.flat && fingerOpt.flat.indexOf(key) >= 0 ? false : fingerOpt.beside, maxTop: fingerOpt.maxTop, noClamp: fingerOpt.noClamp });
  }

  var usedKey = false;
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ') usedKey = true;
  }, true);
  document.addEventListener('pointerdown', function () {
    usedKey = false;
  }, true);

  function syncHitFocus(step) {
    var activeKey = armed != null ? armed : step.hit;
    var allow = !!(activeKey && !(step.hint && !core.editMode));
    var pickKey = step.pick || '';
    Array.prototype.forEach.call(frame.querySelectorAll('button, a, input, select, textarea, [data-hit], [data-kind], [data-swipe], [tabindex]'), function (el) {
      var isHit = allow && el.dataset.hit === activeKey;
      var isPick = !!(pickKey && el.dataset.kind === pickKey);
      var isSwipe = !!(step.swipe && el.hasAttribute('data-swipe'));
      var isVoice = !!(step.voice && !step.type && el.hasAttribute('data-voice'));
      if (isHit || isPick || isSwipe || isVoice) {
        el.tabIndex = 0;
        if ((isHit || isSwipe) && el.tagName !== 'BUTTON' && el.tagName !== 'A') el.setAttribute('role', 'button');
      } else {
        el.tabIndex = -1;
        el.removeAttribute('role');
      }
    });
  }

  function focusStepTarget(step) {
    if (!usedKey) return;
    var activeKey = armed != null ? armed : step.hit;
    var target = (activeKey && !(step.hint && !core.editMode) && visibleHit(activeKey)) ||
      (step.pick && frame.querySelector('[data-kind="' + step.pick + '"]')) ||
      (step.swipe && frame.querySelector('[data-swipe]')) ||
      (step.voice && !step.type && frame.querySelector('[data-voice]')) ||
      (step.cards && cardsEl.querySelector('.steps-card')) ||
      (step.type && typeBtn) ||
      (step.next === 'bubble' && guide.bubble.querySelector('.bubble-next')) ||
      (!nextBtn.classList.contains('is-off') && nextBtn) ||
      null;
    if (!target && step.btn) {
      var bKeys = [].concat(step.btn);
      for (var i = 0; i < bKeys.length; i++) {
        if (btnEls[bKeys[i]] && !btnEls[bKeys[i]].classList.contains('is-off')) {
          target = btnEls[bKeys[i]];
          break;
        }
      }
    }
    if (target) target.focus();
  }

  function render(fresh) {
    closeFinish();
    var step = steps[index];
    armed = null;
    if (fresh) tok += 1;
    var sc = step.setClass || '';
    if (guide.set._sc !== sc) {
      if (guide.set._sc) guide.set.classList.remove(guide.set._sc);
      if (sc) guide.set.classList.add(sc);
      guide.set._sc = sc;
    }
    var text = step.say;
    var feedback = step.pick && step.picks && step.picks[step.pick] && step.picks[step.pick][state[step.pick]];
    if (feedback) text = feedback;
    var bubbleNextOpt = step.next === 'bubble' ? { label: '다음', onClick: function () { if (steps[index].finish) openFinish(); else advance(); } } : null;
    say(fill(text), step.pose || 'main', undefined, bubbleNextOpt);
    if (step.html) {
      guide.bubble.innerHTML = fill(text);
      if (bubbleNextOpt) core.bubbleNext(guide.bubble, bubbleNextOpt.label, bubbleNextOpt.onClick);
    }
    renderCards(step);
    app.render({ step: step, state: state, index: index, fresh: fresh, page: page, prompt: promptLines(), api: api });
    clearTimeout(timer);
    if (fresh && step.auto && !core.editMode) timer = setTimeout(advance, step.auto);
    if (typeBtn) typeBtn.classList.toggle('is-off', !step.type);
    Object.keys(btnEls).forEach(function (k) { btnEls[k].classList.toggle('is-off', !([].concat(step.btn || []).indexOf(k) >= 0 && !(step.btnLate === true || [].concat(step.btnLate || []).indexOf(k) >= 0))); });
    nextBtn.classList.toggle('is-off', !(step.next === 'button' || (step.next === 'after' && core.editMode) || (step.pick && state[step.pick])));
    if (swipeEl) swipeEl.classList.toggle('is-off', !step.swipe);
    core.clearFingers();
    if (hooks.onEnter) hooks.onEnter(step, ctx(fresh));
    syncHitFocus(step);
    if (fresh) focusStepTarget(step);
    if (step.hit && !(step.hint && !core.editMode)) {
      if (step.hitDelay) {
        var my = tok;
        setTimeout(function () { if (my === tok) pointAt(step.hit, !step.first, step.noFinger); }, step.hitDelay);
      } else pointAt(step.hit, !step.first, step.noFinger);
    }
  }

  function advance() {
    if (index >= steps.length - 1) return;
    keep(steps[index]);
    index += 1;
    if (core.edit) core.edit.syncStep(index + 1);
    render(true);
  }

  frame.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var h = e.target.closest('[data-hit][tabindex="0"]');
    if (!h) return;
    e.preventDefault();
    h.click();
  });
  frame.addEventListener('click', function (e) {
    var step = steps[index];
    var key = armed != null ? armed : step.hit;
    var h = key ? e.target.closest('[data-hit="' + key + '"]') : null;
    if (h) {
      if (hooks.onHit && hooks.onHit(key, ctx(false), e) === true) return;
      if (step.href) { core.go(step.href); return; }
      core.playClick();
      advance();
      return;
    }
    var p = e.target.closest('[data-kind]');
    if (p && step.pick === p.dataset.kind) {
      core.playClick();
      state[p.dataset.kind] = p.dataset.pick;
      render(false);
      if (usedKey) {
        var sel = frame.querySelector('[data-kind="' + step.pick + '"][data-pick="' + state[step.pick] + '"]');
        if (sel) sel.focus();
      }
    }
  });

  steps.forEach(function (s) { new Image().src = core.characterUrl(subject, s.pose || 'main'); });

  api = {
    core: core, page: page, frame: frame, main: main, app: app, btns: btnEls,
    advance: advance,
    go: function (n) { if (n < 1 || n > steps.length) return; index = n - 1; replay(n); if (core.edit) core.edit.syncStep(n); render(true); },
    say: function (text, pose, size) { say(text, pose === undefined ? undefined : (pose || 'main'), size); },
    finger: pointAt,
    arm: function (key, o) { armed = key; pointAt(key, !(o && o.first)); },
    later: function (fn, ms) {
      var my = tok;
      if (core.editMode) fn(); else setTimeout(function () { if (my === tok) fn(); }, ms);
    },
    alive: function () { var my = tok; return function () { return my === tok; }; },
    warn: showWarn,
    finish: openFinish,
    reveal: function () {
      var st = steps[index];
      if (st && st.next === 'bubbleLate') {
        say(fill(st.say), st.pose || 'main', undefined, { label: '다음', onClick: function () { if (steps[index].finish) openFinish(); else advance(); } });
        return;
      }
      nextBtn.classList.remove('is-off');
    },
    showBtn: function () { var s = steps[index]; [].concat(s.btnLate && s.btnLate !== true ? s.btnLate : s.btn || []).forEach(function (k) { if (btnEls[k]) btnEls[k].classList.remove('is-off'); }); },
    hitPad: function (node, key) { core.hitPad(node, key, hotTable); }
  };
  function ctx(fresh) {
    api.state = state;
    api.index = index;
    api.step = steps[index];
    api.fresh = !!fresh;
    return api;
  }
  if (hooks.init) hooks.init(ctx(true));

  core.loadEdit(function () {
    if (core.edit) {
      core.edit.init({
        step: {
          count: steps.length,
          get: function () { return index + 1; },
          set: function (n) { index = n - 1; replay(n); },
          go: function (n) { index = n - 1; replay(n); core.edit.syncStep(n); render(true); },
          label: function (n) { return '단계 ' + n + ' / ' + steps.length; }
        },
        say: say,
        bubble: guide.bubble,
        img: guide.img
      });
    }
    render(true);
    if (core.editMode && /[?&]finish(=|&|$)/.test(location.search) && page.finish) openFinish();
  });
};
