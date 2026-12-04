(function () {
  var script = document.currentScript;
  var MEDIA_ROOT = new URL('../../', script.src).href;
  var LEGACY = MEDIA_ROOT + 'resources/';
  var V2_ROOT = new URL('../../', script.src).href;
  var HERE = new URL('./', script.src).href;
  var EDIT = /[?&]edit(=|&|$)/.test(location.search);
  var BASE_W = 1920, BASE_H = 1080, ZOOM_MAX = 1.5;
  var Templates = {};
  var zoom = 1;
  var usedKeyboard = false;
  var stage, spacer, viewport, clickAudio, zoomInfo;
  var shownResolve;
  var shown = new Promise(function (res) { shownResolve = res; });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ') usedKeyboard = true;
  }, true);
  document.addEventListener('pointerdown', function () {
    usedKeyboard = false;
  }, true);

  window.addEventListener('pageshow', function (ev) {
    if (ev.persisted) {
      var fade = document.getElementById('page-fade');
      if (fade) {
        fade.style.transition = 'none';
        fade.style.opacity = '1';
      }
      try { sessionStorage.setItem('skipFadeIn', '1'); } catch (e) {}
      location.reload();
    }
  });

  function src(p) {
    if (!p) return p;
    var s = String(p);
    if (/^(https?:|data:|blob:|javascript:|\/|\.\.\/)/.test(s)) return s;
    var m = location.pathname.match(/\/(sa|gwa)\/(\d\d)\/[^/]*$/i);
    if (m) return MEDIA_ROOT + m[1].toLowerCase() + '/' + m[2] + '/' + s;
    var t = location.pathname.match(/\/(sa|gwa)\/[^/]*$/i);
    if (t) return MEDIA_ROOT + t[1].toLowerCase() + '/' + s;
    var rootDir = new URL(V2_ROOT).pathname;
    if (location.pathname === rootDir || location.pathname === rootDir + 'index.html') return MEDIA_ROOT + s;
    return s;
  }

  function stepPageHref(delta) {
    var m = location.pathname.match(/page(\d+)\.html$/i);
    if (!m) return '';
    var n = parseInt(m[1], 10) + delta;
    if (n < 1) return '';
    return 'page' + String(n).padStart(2, '0') + '.html';
  }

  function getCameFrom() {
    try {
      return sessionStorage.getItem('cameFrom:' + location.pathname) || '';
    } catch (e) {
      return '';
    }
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  var lastClickAt = 0;
  var lastClickAudio = null;
  var lastAnswerAt = 0;
  var lastAnswerAudio = null;
  function playClick() {
    var now = Date.now();
    if (now - lastAnswerAt < 150 && lastAnswerAudio) return lastAnswerAudio;
    if (now - lastClickAt < 150 && lastClickAudio) return lastClickAudio;
    if (!clickAudio) clickAudio = new Audio(LEGACY + 'sound/click.mp3');
    var a = clickAudio.cloneNode();
    lastClickAt = now;
    lastClickAudio = a;
    a.play().catch(function () {});
    return a;
  }

  var sfx = {};
  var lastSfx = {};
  function play(name) {
    if (!sfx[name]) {
      var file = { correct: 'correct.mp3', wrong: 'incorrect.mp3', drag: 'drag.wav', upload: 'upload.wav', snap: 'snap.mp3' }[name];
      sfx[name] = new Audio(LEGACY + 'sound/' + file);
      if (name === 'drag') sfx[name].volume = 0.5;
    }
    var a = sfx[name].cloneNode();
    lastSfx[name] = a;
    if (name === 'correct' || name === 'wrong') {
      var t = Date.now();
      if (t - lastClickAt < 150 && lastClickAudio) {
        lastClickAudio.pause();
        try { lastClickAudio.currentTime = 0; } catch (e) {}
      }
      lastAnswerAt = t;
      lastAnswerAudio = a;
    }
    a.play().catch(function () {});
    return a;
  }
  function pauseSound(name) {
    var a = lastSfx[name];
    if (a && !a.paused && !a.ended) a.pause();
  }
  function resumeSound(name) {
    var a = lastSfx[name];
    if (a && a.paused && !a.ended && a.currentTime > 0) a.play().catch(function () {});
  }

  function makeSfx(path) {
    var url = !path ? '' : (/^(https?:|data:|blob:|\/|\.\.\/)/.test(path) ? path : LEGACY + path);
    var a = url ? new Audio(url) : null;
    return function () {
      if (!a) return;
      a.cloneNode().play().catch(function () {});
    };
  }

  function playCorrect() { play('correct'); }
  function playWrong() { play('wrong'); }

  function flashLayer(node, hideClass, ms) {
    var cls = hideClass || 'is-off';
    node.classList.remove(cls);
    clearTimeout(node._flashTimer);
    node._flashTimer = setTimeout(function () { node.classList.add(cls); }, ms || 2000);
  }

  function restartAnim(node, cls) {
    if (!node) return;
    node.classList.remove(cls);
    void node.offsetWidth;
    node.classList.add(cls);
  }

  function shuffle(arr) {
    var a = (arr || []).slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function cardBtn(content, cls, onClick, opts) {
    var o = opts || {};
    var b = document.createElement(o.tag || 'button');
    if (b.tagName === 'BUTTON') b.type = 'button';
    b.className = 'card-btn' + (cls ? ' ' + cls : '');
    if (o.html) b.innerHTML = content;
    else b.textContent = content;
    if (o.data) Object.keys(o.data).forEach(function (k) { b.dataset[k] = o.data[k]; });
    b.addEventListener('click', function (ev) {
      if (!o.silent) playClick();
      if (onClick) onClick(ev);
    });
    if (o.parent) o.parent.appendChild(b);
    return b;
  }

  function picture(p) {
    var node = el('img');
    node.src = src(p);
    node.alt = '';
    return node;
  }

  function lines(node, text) {
    node.textContent = '';
    if (/<span\b/i.test(String(text))) {
      node.innerHTML = String(text);
      return;
    }
    String(text).split('<br>').forEach(function (part, i) {
      if (i) node.appendChild(el('br'));
      node.appendChild(document.createTextNode(part));
    });
  }

  function focusables(root) {
    if (!root) return [];
    var list = root.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])');
    return Array.prototype.filter.call(list, function (node) {
      return node.offsetParent !== null && !node.classList.contains('is-disabled') && !node.classList.contains('is-hidden');
    });
  }

  function restoreFocus(prev, fallbackRoot) {
    if (!usedKeyboard) return;
    if (prev && prev.isConnected && !prev.disabled && prev.offsetParent !== null && !prev.classList.contains('is-off')) {
      prev.focus();
      return;
    }
    var list = focusables(fallbackRoot);
    if (list.length) list[0].focus();
  }

  function trapModalKey(layer, onEsc) {
    if (!layer || layer.dataset.modalBound) return;
    layer.dataset.modalBound = '1';
    layer.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && onEsc) {
        e.preventDefault();
        e.stopPropagation();
        onEsc();
        return;
      }
      if (e.key !== 'Tab') return;
      var list = focusables(layer);
      if (!list.length) {
        e.preventDefault();
        return;
      }
      var first = list[0];
      var last = list[list.length - 1];
      if (e.shiftKey && (document.activeElement === first || !layer.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !layer.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  function photoPopup(main, o) {
    var prevFocus = document.activeElement;
    var layer = el('div', 'photo-popup is-off');
    var card = el('div', 'photo-popup-card');
    var image = picture(o.img);
    image.className = 'photo-popup-img';
    card.appendChild(image);
    if (o.title) card.appendChild(el('p', 'photo-popup-title', o.title));
    if (o.text) {
      var text = el('p', 'photo-popup-text');
      lines(text, o.text);
      card.appendChild(text);
    }
    var btn = el('button', 'card-btn is-popup', o.button || '확인');
    btn.type = 'button';
    btn.addEventListener('click', function () {
      playClick();
      layer.classList.add('is-off');
      setTimeout(function () { layer.remove(); }, 350);
      if (o.onClose) o.onClose();
      if (!document.activeElement || document.activeElement === document.body || layer.contains(document.activeElement)) {
        restoreFocus(prevFocus, main);
      }
    });
    trapModalKey(layer, function () { btn.click(); });
    layer.appendChild(card);
    layer.appendChild(btn);
    main.appendChild(layer);
    void layer.offsetWidth;
    layer.classList.remove('is-off');
    if (usedKeyboard) btn.focus();
    return layer;
  }

  function popup(opts) {
    var cfg = {};
    var layer = el('div', 'avatar-modal is-off');
    var timer = 0;
    var prevFocus = null;
    var host = (opts && opts.parent) || document.querySelector('#stage > main') || document.body;
    host.appendChild(layer);
    trapModalKey(layer, function () {
      var btns = layer.querySelectorAll('.avatar-popup-next, button, a[href]');
      if (btns.length === 1) btns[0].click();
      else if (btns.length > 1 && cfg.onClose) hide();
    });

    function fitTitle(node) {
      if (!node || !node.getClientRects().length) return;
      if (node.dataset.autoSmall === '1') {
        node.classList.remove('is-small');
        delete node.dataset.autoSmall;
      }
      if (node.classList.contains('is-small')) return;
      var lh = parseFloat(getComputedStyle(node).lineHeight) || 100;
      if (node.offsetHeight > lh * 1.5) {
        node.classList.add('is-small');
        node.dataset.autoSmall = '1';
      }
    }

    function fit() {
      var kind = cfg.kind || 'card';
      if (kind === 'card' || kind === 'finish') fitTitle(layer.querySelector('.avatar-popup-body.is-finish > .avatar-popup-text'));
      else if (kind === 'wrong' && !cfg.hint) fitTitle(layer.querySelector('.avatar-popup-text'));
    }

    function hide() {
      clearTimeout(timer);
      timer = 0;
      if (!layer.classList.contains('is-off')) {
        var inLayer = !document.activeElement || document.activeElement === document.body || layer.contains(document.activeElement);
        layer.classList.add('is-off');
        if (cfg.onClose) cfg.onClose();
        if (inLayer) restoreFocus(prevFocus, host);
        prevFocus = null;
      }
    }

    function renderPopup(nextOpts) {
      Object.keys(nextOpts || {}).forEach(function (k) { cfg[k] = nextOpts[k]; });
      var kind = cfg.kind || 'card';
      var gwa = cfg.subject === 'gwa';
      var imgBase = LEGACY + 'img/common/';
      layer.className = 'avatar-modal' + (layer.classList.contains('is-off') ? ' is-off' : '') + (kind === 'wrong' ? ' is-wrong' : kind === 'correct' ? ' is-correct' : '');
      layer.textContent = '';

      var avFile = cfg.avatar ? src(cfg.avatar) : (imgBase + (kind === 'card' ? 'avatar_finish.png' : kind === 'wrong' ? 'avatar_incorrect.png' : (gwa ? 'avatar_correct_gwa.png' : 'avatar_correct.png')));

      var panel = el('div', 'avatar-popup-panel');
      var avBox = el('div', 'avatar-popup-avatar' + (cfg.ring ? ' is-ring' : ''));
      var pImg = el('img');
      pImg.src = avFile;
      pImg.alt = '';
      avBox.appendChild(pImg);
      panel.appendChild(avBox);

      var pBody = el('div', 'avatar-popup-body' + (kind === 'finish' || kind === 'card' ? ' is-finish' : ''));
      if (kind === 'wrong' && cfg.hint) {
        pBody.appendChild(el('p', 'hint-title', typeof cfg.hint === 'string' ? cfg.hint : '힌트'));
      }
      var mainText = kind === 'card' ? cfg.title : (cfg.text != null ? cfg.text : (cfg.title || ''));
      if (mainText) {
        var pText = el('p', 'avatar-popup-text' + (kind === 'wrong' && cfg.hint ? ' is-small' : '') + (cfg.left ? ' is-left' : '') + (cfg.small ? ' is-small' : ''));
        lines(pText, mainText);
        pBody.appendChild(pText);
      }
      if (kind === 'card' ? cfg.text : cfg.sub) {
        var pSub = el('p', 'avatar-popup-sub' + (cfg.subSmall ? ' is-small' : ''));
        lines(pSub, kind === 'card' ? cfg.text : cfg.sub);
        pBody.appendChild(pSub);
      }
      (cfg.buttons || []).forEach(function (b) {
        var btn = cardBtn(b.label, 'is-popup avatar-popup-next' + (b.cls ? ' ' + b.cls : ''), function () {
          if (b.onClick) b.onClick(api);
          else if (b.href) go(b.href);
          else hide();
        }, b.href && !b.onClick ? { silent: true } : null);
        pBody.appendChild(btn);
      });
      panel.appendChild(pBody);
      if (kind === 'correct') {
        var extra = el('div', 'avatar-popup-extra');
        var eImg = el('img');
        eImg.src = imgBase + 'icon_correct.png';
        eImg.alt = '';
        extra.appendChild(eImg);
        panel.appendChild(extra);
      }
      layer.appendChild(panel);
      if (!layer.classList.contains('is-off')) fit();
      return api;
    }

    function show() {
      clearTimeout(timer);
      if (layer.classList.contains('is-off')) prevFocus = document.activeElement;
      layer.classList.remove('is-off');
      fit();
      if (!cfg.silent) {
        if (cfg.kind === 'correct') playCorrect();
        else if (cfg.kind === 'wrong') playWrong();
      }
      if (usedKeyboard) {
        var popBtn = layer.querySelector('.avatar-popup-next, button, a[href]');
        if (popBtn) popBtn.focus();
      }
      if (cfg.autoClose) timer = setTimeout(hide, cfg.autoClose);
      return api;
    }

    var api = { el: layer, show: show, hide: hide, set: renderPopup };
    renderPopup(opts);
    return api;
  }

  function go(href, opts) {
    if (!href) return;
    if (!opts || !opts.isBack) {
      try {
        var fromPath = location.pathname + location.search;
        var destPath = new URL(href, location.href).pathname;
        sessionStorage.setItem('cameFrom:' + destPath, fromPath);
      } catch (e) {}
    }
    var done = false;
    var leave = function () {
      if (done) return;
      done = true;
      var fade = document.getElementById('page-fade');
      if (fade) fade.style.opacity = '1';
      setTimeout(function () { location.href = href; }, 200);
    };
    if (opts && opts.silent) { leave(); return; }
    var a = playClick();
    a.addEventListener('ended', leave);
    a.addEventListener('error', leave);
    setTimeout(leave, 1500);
  }

  function applyScale() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var base = Math.min(vw / BASE_W, vh / BASE_H);
    var s = base * zoom;
    stage.style.transform = 'scale(' + s + ')';
    spacer.style.width = BASE_W * s + 'px';
    spacer.style.height = BASE_H * s + 'px';
    viewport.style.overflow = zoom > 1 ? 'auto' : 'hidden';
    if (zoomInfo) {
      zoomInfo.textContent = 'viewport ' + vw + '×' + vh + '  →  fit ' + (base * 100).toFixed(0) + '%  ×  zoom ' + (zoom * 100).toFixed(0) + '%';
    }
    var out = document.getElementById('zoomOutBtn');
    var inn = document.getElementById('zoomInBtn');
    if (out) out.style.display = zoom <= 1 ? 'none' : '';
    if (inn) inn.style.display = zoom >= ZOOM_MAX ? 'none' : '';
  }

  function navButton(name, opts) {
    var a = el('a');
    a.href = opts.href || 'javascript:;';
    if (opts.id) a.id = opts.id;
    if (opts.cls) a.className = opts.cls;
    var img = el('img');
    var dir = LEGACY + 'img/common/' + name;
    img.src = dir + '.png';
    img.alt = opts.alt || '';
    a.appendChild(img);
    if (!opts.noStates) {
      a.addEventListener('mouseenter', function () { img.src = dir + '_over.png'; });
      a.addEventListener('mouseleave', function () { img.src = dir + '.png'; });
      if (opts.pressed) {
        a.addEventListener('mousedown', function () { img.src = dir + '_on.png'; });
        a.addEventListener('mouseup', function () { img.src = dir + '_over.png'; });
      }
    }
    if (opts.tip) {
      var tip = el('span', 'btn-tooltip ' + opts.tip.side, opts.tip.alt);
      a.appendChild(tip);
    }
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (!opts.href) img.src = dir + '.png';
      if (opts.onclick) opts.onclick();
      else if (opts.sound && opts.href) go(opts.href, { isBack: !!opts.isBack });
      else if (opts.sound) { playClick(); history.back(); }
    });
    return a;
  }

  function buildToc(stageEl) {
    var data = window.TOC_DATA;
    if (!data || !data.length) return null;
    var curMatch = location.pathname.match(/\/(sa|gwa)\/(\d\d)\/page(\d+)\.html$/i);
    var curDir = curMatch ? (curMatch[1].toLowerCase() + '/' + curMatch[2] + '/') : '';
    var curPage = curMatch ? parseInt(curMatch[3], 10) : 0;
    var layer = el('div', 'toc-layer');
    var hd = el('div', 'toc-header');
    hd.appendChild(el('h2', 'toc-title', '목차'));
    var closeBtn = el('button', 'toc-close');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', '목차 닫기');
    var cImg = el('img');
    cImg.src = LEGACY + 'img/common/btn_close.png';
    cImg.alt = '닫기';
    closeBtn.addEventListener('mouseenter', function () { cImg.src = LEGACY + 'img/common/btn_close_on.png'; });
    closeBtn.addEventListener('mouseleave', function () { cImg.src = LEGACY + 'img/common/btn_close.png'; });
    function closeToc() {
      playClick();
      layer.classList.remove('is-open');
      if (layer._opener) restoreFocus(layer._opener, stageEl);
    }
    closeBtn.addEventListener('click', closeToc);
    trapModalKey(layer, closeToc);
    closeBtn.appendChild(cImg);
    hd.appendChild(closeBtn);
    layer.appendChild(hd);
    var body = el('div', 'toc-body');
    var accs = [];
    data.forEach(function (lesson) {
      var acc = el('div', 'toc-accordion');
      var tog = el('button', 'toc-accordion-toggle');
      if (lesson.num) {
        tog.appendChild(el('span', 'toc-lesson-num', lesson.num));
        tog.appendChild(el('span', 'toc-lesson-title', lesson.title));
      } else {
        tog.textContent = lesson.title;
      }
      tog.type = 'button';
      tog.setAttribute('aria-expanded', 'false');
      tog.addEventListener('click', function () {
        playClick();
        var wasOpen = acc.classList.contains('is-open');
        accs.forEach(function (o) {
          o.classList.remove('is-open');
          var b = o.querySelector('.toc-accordion-toggle');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          acc.classList.add('is-open');
          tog.setAttribute('aria-expanded', 'true');
        }
      });
      var panel = el('div', 'toc-accordion-panel');
      var activeLink = null;
      var bestPage = -1;
      (lesson.items || []).forEach(function (it) {
        var a = el('a', 'toc-sub-item', it.label);
        a.href = V2_ROOT + it.href;
        if (curDir && it.href.toLowerCase().indexOf(curDir) === 0) {
          var pm = it.href.match(/page(\d+)\.html$/i);
          var pNum = pm ? parseInt(pm[1], 10) : 0;
          if (pNum <= curPage && pNum >= bestPage) {
            bestPage = pNum;
            activeLink = a;
          }
        }
        a.addEventListener('click', function (e) {
          e.preventDefault();
          layer.classList.remove('is-open');
          go(a.href);
        });
        panel.appendChild(a);
      });
      if (activeLink) {
        acc.classList.add('is-open');
        tog.setAttribute('aria-expanded', 'true');
        activeLink.classList.add('is-active');
      }
      acc.appendChild(tog);
      acc.appendChild(panel);
      accs.push(acc);
      body.appendChild(acc);
    });
    layer.appendChild(body);
    stageEl.appendChild(layer);
    return layer;
  }

  function initGlossary(stageEl, headerEl) {
    if (!/\/(sa|gwa)\/\d\d\//i.test(location.pathname.replace(/\\/g, '/'))) return;
    var right = headerEl && headerEl.querySelector('.header-right');
    if (!right) return;
    var modalApi = null;
    var ready = false;
    var pendingOpen = false;
    var btn = navButton('btn_glossary', {
      id: 'glossaryBtn', alt: '용어해설', pressed: true,
      tip: { side: 'is-right', alt: '용어해설' },
      onclick: function () {
        playClick();
        if (!ready) { pendingOpen = true; return; }
        var lesson = Core.glossary && Core.glossary.findLesson();
        if (!lesson) return;
        if (!modalApi) modalApi = Core.glossary.create(stageEl, lesson, btn);
        if (modalApi) modalApi.open();
      }
    });
    right.insertBefore(btn, right.firstChild);
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = LEGACY + 'css/parts/glossary.css';
    document.head.appendChild(link);
    function loadJs(src, cb) {
      var s = document.createElement('script');
      s.src = src;
      s.onload = cb;
      document.head.appendChild(s);
    }
    loadJs(LEGACY + 'js/glossary-data.js', function () {
      loadJs(LEGACY + 'js/parts/glossary.js', function () {
        ready = true;
        var lesson = Core.glossary && Core.glossary.findLesson();
        if (!lesson) { btn.remove(); return; }
        if (pendingOpen) {
          pendingOpen = false;
          modalApi = Core.glossary.create(stageEl, lesson, btn);
          if (modalApi) modalApi.open();
        }
      });
    });
  }

  function buildHeader(page, tocLayer) {
    var header = el('header');
    var left = el('div', 'header-left');
    var backHref = page.prev || stepPageHref(-1) || getCameFrom() || document.referrer || (V2_ROOT + 'index.html');
    left.appendChild(navButton('btn_back', {
      alt: '이전', href: backHref, sound: true, pressed: true, isBack: true,
      tip: { side: 'is-left', alt: '이전화면으로 가기' }
    }));
    var listBtn = navButton('btn_list', {
      alt: '목차', pressed: true,
      tip: { side: 'is-left', alt: '목록으로 가기' },
      onclick: function () {
        playClick();
        if (tocLayer) {
          tocLayer._opener = listBtn;
          var tocBody = tocLayer.querySelector('.toc-body');
          var openAcc = tocLayer.querySelector('.toc-accordion.is-open');
          if (tocBody && openAcc) {
            tocBody.scrollTop = Math.max(0, openAcc.offsetTop - tocBody.offsetTop - (tocBody.clientHeight - openAcc.offsetHeight) / 2);
          }
          tocLayer.classList.add('is-open');
          if (usedKeyboard) {
            var closeEl = tocLayer.querySelector('.toc-close');
            if (closeEl) closeEl.focus();
          }
        }
      }
    });
    left.appendChild(listBtn);
    var nextHref = (page.noNext || page.next === false) ? '' : (page.next || stepPageHref(1));
    if (nextHref) {
      left.appendChild(navButton('btn_next', {
        alt: '다음', href: nextHref, sound: true, pressed: true,
        tip: { side: 'is-left', alt: '다음화면으로 가기' }
      }));
    }
    header.appendChild(left);
    var h1 = el('h1', 'page-title', page.title || '');
    header.appendChild(h1);
    var right = el('div', 'header-right');
    var out = navButton('btn_minus', { id: 'zoomOutBtn', pressed: true, tip: { side: 'is-right', alt: '작게 보기' }, onclick: function () { zoom = 1; applyScale(); } });
    var inn = navButton('btn_plus', { id: 'zoomInBtn', pressed: true, tip: { side: 'is-right', alt: '크게 보기' }, onclick: function () { zoom = ZOOM_MAX; applyScale(); } });
    right.appendChild(out);
    right.appendChild(inn);
    right.appendChild(navButton('btn_home', {
      alt: '처음', href: page.home || (V2_ROOT + 'index.html'), sound: true, pressed: true,
      tip: { side: 'is-right', alt: '맨앞으로 가기' }
    }));
    header.appendChild(right);
    var fit = function () {
      h1.classList.remove('is-long');
      var lh = parseFloat(getComputedStyle(h1).lineHeight) || parseFloat(getComputedStyle(h1).fontSize) * 1.3;
      h1.classList.toggle('is-long', h1.offsetHeight > lh * 1.5);
    };
    requestAnimationFrame(fit);
    window.addEventListener('load', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    return header;
  }

  function imgBtnFilters() {
    if (document.getElementById('imgBtnFilters')) return;
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'imgBtnFilters';
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.position = 'absolute';
    svg.innerHTML = '<defs>' +
      '<filter id="imgBtnHover" color-interpolation-filters="sRGB"><feFlood flood-color="#8278ff" flood-opacity="0.5" result="c"/><feComposite in="c" in2="SourceAlpha" operator="in" result="m"/><feBlend in="SourceGraphic" in2="m" mode="screen"/></filter>' +
      '<filter id="imgBtnActive" color-interpolation-filters="sRGB"><feFlood flood-color="#d168fb" flood-opacity="0.5" result="c"/><feComposite in="c" in2="SourceAlpha" operator="in" result="m"/><feBlend in="SourceGraphic" in2="m" mode="screen"/></filter>' +
      '</defs>';
    document.body.appendChild(svg);
  }

  function watchModals(main) {
    if (!main || typeof MutationObserver === 'undefined') return;
    function syncModal(node) {
      if (!node || node.nodeType !== 1) return;
      if (!node.classList || (!node.classList.contains('avatar-modal') && !node.classList.contains('avatar-popup'))) return;
      if (node.dataset.modalBound && !node.dataset.modalAuto) return;
      if (!node.dataset.modalBound) {
        node.dataset.modalAuto = '1';
        trapModalKey(node, function () {
          var btns = node.querySelectorAll('.avatar-popup-next, button, a[href]');
          if (btns.length === 1) btns[0].click();
        });
      }
      var isOpen = !node.classList.contains('is-off');
      var wasOpen = node.dataset.modalOpen === '1';
      if (isOpen && !wasOpen) {
        node.dataset.modalOpen = '1';
        if (document.activeElement && !node.contains(document.activeElement)) node._prevFocus = document.activeElement;
        if (usedKeyboard) {
          var popBtn = node.querySelector('.avatar-popup-next, button, a[href]');
          if (popBtn) popBtn.focus();
        }
      } else if (!isOpen && wasOpen) {
        node.dataset.modalOpen = '0';
        if (!document.activeElement || document.activeElement === document.body || node.contains(document.activeElement)) {
          restoreFocus(node._prevFocus, main);
        }
        node._prevFocus = null;
      }
    }
    Array.prototype.forEach.call(main.querySelectorAll('.avatar-modal, .avatar-popup'), syncModal);
    var obs = new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        if (m.type === 'attributes') {
          syncModal(m.target);
        } else if (m.type === 'childList') {
          Array.prototype.forEach.call(m.addedNodes, function (n) {
            if (n.nodeType !== 1) return;
            syncModal(n);
            if (n.querySelectorAll) Array.prototype.forEach.call(n.querySelectorAll('.avatar-modal, .avatar-popup'), syncModal);
          });
        }
      });
    });
    obs.observe(main, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  }

  function render() {
    var page = window.PAGE;
    if (!page) return;
    imgBtnFilters();
    document.body.dataset.subject = page.subject || 'sa';
    document.title = page.title || document.title;
    var app = document.getElementById('app') || document.body;
    var fade = el('div');
    fade.id = 'page-fade';
    viewport = el('div', 'viewport');
    viewport.id = 'viewport';
    spacer = el('div');
    spacer.id = 'stage-spacer';
    stage = el('div', 'stage');
    stage.id = 'stage';
    var main = el('main', 'bg-default');
    main.id = 'mainContent';
    main.tabIndex = -1;
    var tocLayer = buildToc(stage);
    if (!page.noHeader) {
      var skip = el('a', 'skip-link', '본문 바로가기');
      skip.href = '#mainContent';
      skip.addEventListener('click', function (e) { e.preventDefault(); main.focus(); });
      stage.appendChild(skip);
      var headerEl = buildHeader(page, tocLayer);
      stage.appendChild(headerEl);
      initGlossary(stage, headerEl);
    }
    stage.appendChild(main);
    spacer.appendChild(stage);
    viewport.appendChild(spacer);
    zoomInfo = el('div', 'zoom-info');
    zoomInfo.id = 'zoomInfo';
    app.appendChild(fade);
    app.appendChild(viewport);
    app.appendChild(zoomInfo);
    var tpl = Templates[page.type];
    if (tpl) tpl(page, main, Core);
    watchModals(main);
    bind(document);
    applyScale();
    window.addEventListener('resize', applyScale);
    var skipFade = false;
    try {
      if (sessionStorage.getItem('skipFadeIn') === '1') {
        sessionStorage.removeItem('skipFadeIn');
        skipFade = true;
      }
    } catch (e) {}
    if (skipFade) {
      fade.style.transition = 'none';
      fade.style.opacity = '0';
      shownResolve();
    } else {
      var fadeDone = false;
      var show = function () {
        if (fadeDone) return;
        fadeDone = true;
        requestAnimationFrame(function () {
          fade.style.opacity = '0';
          shownResolve();
        });
      };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(show); else show();
      setTimeout(show, 1200);
    }
  }

  function stepFlow(flow) {
    if (!flow) return null;
    if (flow._stepFlow) return flow._stepFlow;
    var panels = Array.prototype.slice.call(flow.querySelectorAll('.step-panel'));
    var want = parseInt(new URLSearchParams(location.search).get('step'), 10);
    var idx = want >= 1 && want <= panels.length ? want - 1 : 0;
    var listeners = [];

    function showAt(n) {
      if (n < 0 || n >= panels.length) return;
      var prev = panels[idx];
      var active = document.activeElement;
      var keepFocus = usedKeyboard && (!active || active === document.body || prev.contains(active));
      idx = n;
      panels.forEach(function (p, i) { p.classList.toggle('is-hidden', i !== idx); });
      panels[idx].dispatchEvent(new CustomEvent('step:visible'));
      listeners.forEach(function (fn) { fn(idx, panels[idx]); });
      if (keepFocus) {
        var list = panels[idx].querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])');
        for (var i = 0; i < list.length; i++) {
          if (list[i].offsetParent !== null && !list[i].classList.contains('is-disabled')) {
            list[i].focus();
            break;
          }
        }
      }
    }

    panels.forEach(function (p, i) {
      p.classList.toggle('is-hidden', i !== idx);
      if (!panels[i + 1]) return;
      p.querySelectorAll('a.js-nav-effect').forEach(function (link) {
        link.classList.remove('js-nav-effect');
        link.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          var soundEl = link.hasAttribute('data-sound') ? link : link.querySelector('[data-sound]');
          var audio = soundEl ? soundEl._sfxAudio : null;
          var done = false;
          var adv = function () {
            if (done) return;
            done = true;
            api.next();
          };
          if (!audio) { adv(); return; }
          audio.addEventListener('ended', adv, { once: true });
          audio.addEventListener('error', adv, { once: true });
          setTimeout(adv, 1500);
        });
      });
    });

    var api = {
      get index() { return idx; },
      go: function (n) { showAt(n); return api; },
      next: function () {
        if (idx >= panels.length - 1) return false;
        showAt(idx + 1);
        return true;
      },
      on: function (ev, fn) {
        if (ev === 'change' && typeof fn === 'function') listeners.push(fn);
        return api;
      }
    };
    flow._stepFlow = api;
    return api;
  }

  function whenVisible(node, cb) {
    var panel = node.closest('.step-panel');
    if (!panel || !panel.classList.contains('is-hidden')) { cb(); return; }
    panel.addEventListener('step:visible', cb, { once: true });
  }

  function bind(root) {
    var scope = root || document;
    var icList = Core.icons || {};
    Array.prototype.forEach.call(scope.querySelectorAll('[data-ic]'), function (node) {
      var svgStr = icList[node.dataset.ic];
      if (!svgStr) return;
      var t = document.createElement('template');
      t.innerHTML = svgStr;
      var v = t.content.firstChild;
      Array.prototype.forEach.call(node.attributes, function (a) { if (a.name !== 'data-ic') v.setAttribute(a.name, a.value); });
      node.replaceWith(v);
    });

    Array.prototype.forEach.call(scope.querySelectorAll('.particle-effect'), function (img) {
      if (img._ptBound) return;
      img._ptBound = true;
      var f1 = src(img.dataset.frame1 || img.getAttribute('src'));
      var f2 = img.dataset.frame2 ? src(img.dataset.frame2) : '';
      if (!f2) return;
      img.src = f1;
      var stepMs = Number(img.dataset.interval) || 200;
      var totalMs = Number(img.dataset.duration) || 2000;
      whenVisible(img, function () {
        var s2 = false;
        var tm = setInterval(function () { s2 = !s2; img.src = s2 ? f2 : f1; }, stepMs);
        setTimeout(function () { clearInterval(tm); img.classList.add('hidden'); }, totalMs);
      });
    });

    Array.prototype.forEach.call(scope.querySelectorAll('.reveal-stagger'), function (box) {
      if (box._rvBound) return;
      box._rvBound = true;
      var kids = Array.prototype.slice.call(box.children);
      if (!kids.length) return;
      kids.forEach(function (c) { c.classList.add('reveal-stagger-item'); });
      var delay = parseInt(box.dataset.delay, 10) || 0;
      var interval = parseInt(box.dataset.interval, 10) || 1000;
      whenVisible(box, function () {
        kids.forEach(function (c, i) { setTimeout(function () { c.classList.add('is-revealed'); }, delay + i * interval); });
      });
    });

    Array.prototype.forEach.call(scope.querySelectorAll('.swipe-guide-finger'), function (fg) {
      if (fg._swBound) return;
      fg._swBound = true;
      var sl = Number(fg.dataset.startLeft) || 0;
      var st = Number(fg.dataset.startTop) || 0;
      var elft = Number(fg.dataset.endLeft) || 0;
      var etop = Number(fg.dataset.endTop) || 0;
      var moveMs = Number(fg.dataset.moveMs) || 600;
      var pauseMs = Number(fg.dataset.pauseMs) || 300;
      var repeat = Number(fg.dataset.repeat) || 3;
      var cycle = 0;
      if (fg.getAttribute('src')) fg.src = src(fg.getAttribute('src'));
      fg.style.left = sl + 'px';
      fg.style.top = st + 'px';
      function runCycle() {
        fg.style.transition = 'left ' + moveMs + 'ms ease, top ' + moveMs + 'ms ease';
        fg.style.left = elft + 'px';
        fg.style.top = etop + 'px';
        setTimeout(function () {
          cycle += 1;
          if (cycle >= repeat) {
            var wrap = fg.closest('.swipe-guide') || fg.parentElement;
            if (wrap) wrap.style.display = 'none';
            return;
          }
          fg.style.transition = 'none';
          fg.style.left = sl + 'px';
          fg.style.top = st + 'px';
          void fg.offsetWidth;
          setTimeout(runCycle, pauseMs);
        }, moveMs + pauseMs);
      }
      whenVisible(fg, function () { setTimeout(runCycle, pauseMs); });
    });

    Array.prototype.forEach.call(scope.querySelectorAll('.answer-pick-quiz'), function (qz) {
      if (qz._apBound) return;
      qz._apBound = true;
      var opts = Array.prototype.slice.call(qz.querySelectorAll('.answer-pick'));
      var total = opts.filter(function (o) { return o.dataset.correct === 'true'; }).length;
      if (!total) return;
      var found = 0;
      var subj = document.body.dataset.subject || 'sa';
      var rightPop = popup({ kind: 'correct', subject: subj, text: qz.dataset.right || '정답이에요!' });
      var wrongPop = popup({ kind: 'wrong', text: '다시 한번 생각해 볼까요?', autoClose: 2000 });
      opts.forEach(function (opt) {
        opt.addEventListener('click', function () {
          if (opt.dataset.correct === 'true') {
            if (opt.classList.contains('is-selected')) return;
            opt.classList.add('is-selected');
            var pic = opt.querySelector('img[data-src-on]');
            if (pic) { pic.src = src(pic.dataset.srcOn); pic.classList.add('is-swapped'); }
            found += 1;
            if (found >= total) {
              var delay = Number(qz.dataset.delay) || 0;
              if (delay) qz.style.pointerEvents = 'none';
              setTimeout(function () {
                rightPop.set({ text: qz.dataset.right || '정답이에요!' }).show();
                setTimeout(function () {
                  rightPop.hide();
                  var flow = qz.closest('.step-flow');
                  var api = flow && stepFlow(flow);
                  if (api && api.next()) return;
                  if (qz.dataset.next) go(qz.dataset.next, { silent: true });
                }, 2000);
              }, delay);
            } else {
              playClick();
            }
          } else {
            restartAnim(opt, 'is-wrong');
            var wmsg = opt.dataset.wrong || qz.dataset.wrong;
            wrongPop.set({ text: wmsg || '다시 한번 생각해 볼까요?', small: !!wmsg }).show();
          }
        });
      });
    });
    Array.prototype.forEach.call(scope.querySelectorAll('.js-sfx'), function (btn) {
      if (btn._sfxBound) return;
      btn._sfxBound = true;
      var s = btn.dataset.sound;
      if (!s) return;
      var url = /^(https?:|data:|blob:|\/|\.\.\/)/.test(s) ? s : LEGACY + s;
      var tmpl = new Audio(url);
      tmpl.preload = 'auto';
      var last = 0;
      btn.addEventListener('click', function (ev) {
        if (ev._sfxPlayed) return;
        ev._sfxPlayed = true;
        var now = Date.now();
        if (now - last < 300) return;
        last = now;
        if (/(^|\/)click\.mp3(\?|$)/.test(s)) { btn._sfxAudio = playClick(); return; }
        var a = tmpl.cloneNode();
        btn._sfxAudio = a;
        a.play().catch(function () {});
      });
    });

    Array.prototype.forEach.call(scope.querySelectorAll('.js-img-swap'), function (img) {
      if (img._swapBound) return;
      img._swapBound = true;
      var orig = src(img.getAttribute('src'));
      img.dataset.originalSrc = orig;
      var over = img.dataset.srcOver ? src(img.dataset.srcOver) : '';
      var alt = img.dataset.srcAlt ? src(img.dataset.srcAlt) : '';
      var on = img.dataset.srcOn ? src(img.dataset.srcOn) : '';
      [over, alt, on].forEach(function (u) { if (u) new Image().src = u; });

      if (over) {
        img.addEventListener('pointerenter', function (e) {
          if (e.pointerType === 'touch') return;
          if (img.classList.contains('is-swapped')) return;
          if (img.closest('button:disabled, .is-disabled')) return;
          img.src = over;
        });
        img.addEventListener('pointerleave', function () {
          if (img.classList.contains('is-swapped')) return;
          img.src = orig;
        });
      }
      if (!alt) return;
      if (img.dataset.swapReset) {
        img.addEventListener('pointerdown', function () {
          if (img.closest('button:disabled, .is-disabled')) return;
          img.src = alt;
        });
        img.addEventListener('pointercancel', function () {
          if (!img.classList.contains('is-swapped')) img.src = orig;
        });
      }
      img.addEventListener('click', function () {
        Array.prototype.forEach.call(document.querySelectorAll('.js-img-swap.is-swapped'), function (other) {
          if (other !== img) {
            other.classList.remove('is-swapped');
            other.src = other.dataset.originalSrc;
          }
        });
        if (!img.classList.contains('is-swapped')) {
          img.classList.add('is-swapped');
          img.src = alt;
        }
        if (img.dataset.swapReset) {
          setTimeout(function () {
            img.classList.remove('is-swapped');
            var canHover = window.matchMedia('(hover: hover)').matches;
            img.src = canHover && img.matches(':hover') && over ? over : orig;
          }, Number(img.dataset.swapReset) || 200);
        }
      });
    });

    Array.prototype.forEach.call(scope.querySelectorAll('.step-flow'), function (flow) {
      stepFlow(flow);
    });

    Array.prototype.forEach.call(scope.querySelectorAll('a.js-nav-effect'), function (link) {
      if (link._navBound) return;
      link._navBound = true;
      link.addEventListener('click', function (e) {
        if (e.defaultPrevented) return;
        e.preventDefault();
        if (link.classList.contains('card-btn')) link.classList.add('is-pressed');
        var rawHref = link.getAttribute('href');
        if (!rawHref) return;
        var isBack = /^javascript:\s*history\.back\(\)/.test(rawHref);
        var isPrev = /^javascript:\s*prev\(\)/.test(rawHref);
        var isNext = /^javascript:\s*next\(\)/.test(rawHref);
        var href = isBack
          ? (getCameFrom() || document.referrer || link.dataset.fallback || (V2_ROOT + 'index.html'))
          : isPrev
          ? (stepPageHref(-1) || getCameFrom() || document.referrer || link.dataset.fallback || (V2_ROOT + 'index.html'))
          : isNext
          ? (stepPageHref(1) || link.dataset.fallback || (V2_ROOT + 'index.html'))
          : rawHref;
        var soundEl = link.hasAttribute('data-sound') ? link : link.querySelector('[data-sound]');
        var done = false;
        var goNow = function () {
          if (done) return;
          done = true;
          go(href, { silent: true, isBack: isBack || isPrev });
        };
        if (!soundEl) { setTimeout(goNow, 300); return; }
        var audio = soundEl._sfxAudio;
        if (!audio) { setTimeout(goNow, 300); return; }
        audio.addEventListener('ended', goNow, { once: true });
        audio.addEventListener('error', goNow, { once: true });
        setTimeout(goNow, 1500);
      });
    });

    var psvg = function (d) { return '<svg viewBox="0 0 24 24">' + d + '</svg>'; };
    var barIcons = psvg('<path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6"/>') +
      psvg('<path d="M2 9a15 15 0 0120 0M5 12.5a10 10 0 0114 0M8.5 16a5 5 0 017 0"/><circle cx="12" cy="19" r="1" fill="currentColor"/>') +
      psvg('<path d="M4 20V14M9 20V10M14 20V6M19 20V3"/>');
    Array.prototype.forEach.call(scope.querySelectorAll('.phone-status:empty'), function (node) {
      node.innerHTML = '<span>' + (node.dataset.time || '13:13') + '</span><span class="sys">' + barIcons + '<em>' + (node.dataset.bat || '64') + '</em></span>';
    });
    Array.prototype.forEach.call(scope.querySelectorAll('.phone-nav:empty'), function (node) {
      node.innerHTML = '<i></i><b></b><u></u>';
    });
  }

  function characterUrl(subject, pose) {
    var s = subject === 'gwa' ? 'gwa' : 'sa';
    return MEDIA_ROOT + s + '/img/character/' + s + '_' + (pose || 'main') + '.png';
  }

  function guideBubble(o) {
    var b = o.bubble || {};
    var node = el('p', 'guide-bubble' + (o.center === false ? '' : ' is-center') + (b.size ? ' is-' + b.size : '') + (b.tail ? ' is-tail-' + b.tail : '') + (b.cls ? ' ' + b.cls : ''));
    if (b.x != null) node.style.setProperty('--gb-left', b.x + 'px');
    if (b.bottom != null) node.style.setProperty('--gb-bottom', b.bottom + 'px');
    if (b.w != null) node.style.setProperty('--gb-w', b.w + 'px');
    if (b.tailX != null) node.style.setProperty('--tail-x', b.tailX + 'px');
    return node;
  }

  function bubbleNext(bubble, label, onClick) {
    var old = bubble.querySelector(':scope > .card-btn');
    if (old) old.remove();
    var body = bubble.querySelector(':scope > .guide-text');
    if (!body) {
      body = el('span', 'guide-text');
      while (bubble.firstChild) body.appendChild(bubble.firstChild);
      bubble.appendChild(body);
    }
    var oldGap = body.querySelector('.guide-next-gap');
    if (oldGap) oldGap.remove();
    var gap = el('span', 'guide-next-gap');
    gap.setAttribute('aria-hidden', 'true');
    var arrowCls = label === '→' ? ' is-arrow' : '';
    var ghost = el('button', 'card-btn is-popup' + arrowCls, label);
    ghost.type = 'button';
    ghost.tabIndex = -1;
    gap.appendChild(ghost);
    body.appendChild(gap);
    bubble.classList.add('has-next');
    var btn = el('button', 'card-btn is-popup' + arrowCls, label);
    btn.type = 'button';
    btn.addEventListener('click', function () { playClick(); if (onClick) onClick(); });
    bubble.appendChild(btn);
    return btn;
  }

  function guideSet(main, o) {
    var subject = o.subject || document.body.dataset.subject || 'sa';
    var c = o.char || {};
    var set = el('div', 'guide-set');
    var bubble = guideBubble(o);
    var holder = el('div', 'guide-character');
    var img = el('img');
    img.alt = '';
    var pose;
    function setPose(next) {
      pose = next || 'main';
      img.src = o.img ? src(o.img) : characterUrl(subject, pose);
      Array.prototype.slice.call(set.classList).forEach(function (n) { if (/^is-/.test(n)) set.classList.remove(n); });
      set.classList.add('is-' + pose.replace(/_/g, '-'));
    }
    function say(text, nextPose, next, size) {
      bubble.textContent = '';
      lines(bubble, text);
      var hasNext = !!(next && next.label);
      bubble.classList.toggle('has-next', hasNext);
      if (hasNext) bubbleNext(bubble, next.label, next.onClick);
      bubble.style.display = text === '' ? 'none' : '';
      if (size !== undefined) {
        bubble.classList.remove('is-small', 'is-tiny', 'is-wide');
        String(size).split(' ').forEach(function (n) { if (n) bubble.classList.add('is-' + n); });
      }
      if (nextPose && !o.img) setPose(nextPose);
    }
    if (c.x != null) set.style.setProperty('--gc-left', c.x + 'px');
    if (c.bottom != null) set.style.setProperty('--gc-bottom', c.bottom + 'px');
    if (c.w != null) set.style.setProperty('--gc-w', c.w + 'px');
    setPose(o.pose);
    holder.appendChild(img);
    set.appendChild(bubble);
    set.appendChild(holder);
    say(o.text || '', null, o.next);
    if (main) main.appendChild(set);
    return { set: set, bubble: bubble, character: holder, img: img, say: say };
  }

  function stageScale() {
    var node = document.getElementById('stage');
    return node ? node.getBoundingClientRect().width / 1920 : 1;
  }

  function dragCard(card, o) {
    card.style.touchAction = 'none';
    card.addEventListener('pointerdown', function (e) {
      if (o.canStart && !o.canStart(card)) return;
      if (e.target.closest && e.target.closest('[data-nodrag]')) return;
      e.preventDefault();
      var s = stageScale();
      var sx = e.clientX;
      var sy = e.clientY;
      card.setPointerCapture(e.pointerId);
      card.classList.remove('is-wrong');
      card.classList.add('is-dragging');
      var move = function (ev) {
        card.style.transform = 'translate(' + (ev.clientX - sx) / s + 'px,' + (ev.clientY - sy) / s + 'px)' + (o.tail || '');
        if (o.onMove) o.onMove(ev);
      };
      var up = function (ev) {
        card.removeEventListener('pointermove', move);
        card.removeEventListener('pointerup', up);
        card.removeEventListener('pointercancel', up);
        var box = o.measure ? o.measure() : null;
        var tf = card.style.transform;
        card.classList.remove('is-dragging');
        card.style.transform = '';
        o.onDrop(ev, tf, box);
      };
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerup', up);
      card.addEventListener('pointercancel', up);
    });
  }

  function matchDrag(opts) {
    var o = opts || {};
    var cards = Array.prototype.slice.call(o.cards || []);
    var zones = Array.prototype.slice.call(o.zones || []);
    var keyPicked = null;
    function clearPicked() {
      if (keyPicked) {
        keyPicked.classList.remove('is-key-picked');
        keyPicked = null;
      }
    }
    function dropToZone(card, zone) {
      if (zone && (o.match ? o.match(card, zone) : zone.dataset.key === card.dataset.key)) {
        card.dataset.placed = '1';
        card.tabIndex = -1;
        zone.dataset.filled = '1';
        zone.tabIndex = -1;
        zone.appendChild(card);
        if (!o.silent) play('drag');
        if (o.onRight) o.onRight(card, zone);
        if (o.onDone && zones.every(function (z) { return z.dataset.filled; })) o.onDone();
        return true;
      }
      if (!o.silent && zone) play('wrong');
      if (o.onWrong) o.onWrong(card, zone || null);
      return false;
    }
    zones.forEach(function (z, idx) {
      z.classList.add('drop-zone');
      z.tabIndex = 0;
      z.setAttribute('role', 'button');
      if (!z.getAttribute('aria-label')) z.setAttribute('aria-label', '놓을 칸 ' + (idx + 1));
      z.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && keyPicked) {
          var prev = keyPicked;
          clearPicked();
          prev.focus();
          return;
        }
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        if (!keyPicked || z.dataset.filled) return;
        var picked = keyPicked;
        clearPicked();
        var ok = dropToZone(picked, z);
        if (ok && usedKeyboard) {
          var nxt = cards.filter(function (c) { return !c.dataset.placed; })[0];
          if (nxt) nxt.focus();
        } else if (!ok) {
          picked.focus();
        }
      });
    });
    function zoneAt(x, y) {
      var pad = (o.slop || 0) * stageScale();
      var found = null;
      var best = Infinity;
      zones.forEach(function (z) {
        if (z.dataset.filled) return;
        var r = z.getBoundingClientRect();
        if (x < r.left - pad || x > r.right + pad || y < r.top - pad || y > r.bottom + pad) return;
        var d = Math.hypot(x - (r.left + r.right) / 2, y - (r.top + r.bottom) / 2);
        if (d < best) { best = d; found = z; }
      });
      return found;
    }
    cards.forEach(function (card) {
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { clearPicked(); return; }
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        if (card.dataset.placed) return;
        if (keyPicked === card) { clearPicked(); return; }
        clearPicked();
        keyPicked = card;
        card.classList.add('is-key-picked');
        var firstZone = zones.filter(function (z) { return !z.dataset.filled; })[0];
        if (firstZone) firstZone.focus();
      });
      dragCard(card, {
        canStart: function () { return !card.dataset.placed; },
        onMove: function (ev) {
          var over = zoneAt(ev.clientX, ev.clientY);
          zones.forEach(function (z) { z.classList.toggle('is-over', z === over); });
        },
        onDrop: function (ev) {
          zones.forEach(function (z) { z.classList.remove('is-over'); });
          var zone = zoneAt(ev.clientX, ev.clientY);
          dropToZone(card, zone);
        }
      });
    });
  }

  var PUZZLE_PATH ='M 22,4 L 275,4 A 20,20 0 0,0 315,4 L 568,4 Q 586,4 586,22 L 586,45 A 18,18 0 0,0 586,81 L 586,104 Q 586,122 568,122 L 315,122 A 20,20 0 0,1 275,122 L 22,122 Q 4,122 4,104 L 4,81 A 18,18 0 0,0 4,45 L 4,22 Q 4,4 22,4 Z';
  var PUZZLE_THEMES = {
    yellow: { top: '#ffbf0b', bot: '#ffa20c', sh: '#53397e' },
    blue: { top: '#699cff', bot: '#3362ec', sh: '#112c99' },
    coral: { top: '#ff8159', bot: '#ea4828', sh: '#9e1c06' },
    green: { top: '#43d991', bot: '#18a362', sh: '#095c34' },
    purple: { top: '#b48cff', bot: '#7d4ee0', sh: '#3b1c7a' }
  };

  function blockEmbossSvg(o) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', o.viewBox || '0 0 590 146');
    svg.setAttribute('class', o.cls || 'pz-svg');
    svg.setAttribute('aria-hidden', 'true');
    if (!o.theme) {
      if (o.hint) {
        svg.innerHTML = '<path d="' + o.path + '" fill="#ffffff"/><path class="pz-body" d="' + o.path + '" fill="' + o.hint.top + '" fill-opacity="0.28" stroke="' + o.hint.bot + '" stroke-opacity="0.7" stroke-width="5" stroke-linejoin="round"/>';
      } else {
        svg.innerHTML = '<path class="pz-body" d="' + o.path + '" fill="#eef3fc" stroke="#9fb5db" stroke-width="5" stroke-linejoin="round"/>';
      }
      return svg;
    }
    svg.innerHTML = '<defs><linearGradient id="' + o.id + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="' + o.theme.top + '"/><stop offset="100%" stop-color="' + o.theme.bot + '"/></linearGradient>'
      + '<filter id="' + o.id + 'e" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur"/><feOffset in="blur" dx="5" dy="10" result="offHi"/><feComposite in="SourceAlpha" in2="offHi" operator="out" result="hiMask"/><feFlood flood-color="#ffffff" flood-opacity="0.2" result="hiCol"/><feComposite in="hiCol" in2="hiMask" operator="in" result="hi"/><feOffset in="blur" dx="-5" dy="-10" result="offSh"/><feComposite in="SourceAlpha" in2="offSh" operator="out" result="shMask"/><feFlood flood-color="' + o.theme.sh + '" flood-opacity="0.5" result="shCol"/><feComposite in="shCol" in2="shMask" operator="in" result="sh"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/><feMergeNode in="hi"/></feMerge></filter></defs>'
      + '<path d="' + o.path + '" fill="url(#' + o.id + 'g)" filter="url(#' + o.id + 'e)"/><path d="' + o.path + '" fill="none" stroke="#141539" stroke-width="6" stroke-linejoin="round"/>';
    return svg;
  }

  function jigSvg(o) {
    var s = o.size || Math.min(o.w, o.h);
    var w = o.w + o.m * 2, hh = o.h + o.m * 2;
    var opx = (s * 0.015).toFixed(1), sw = (s * 0.08).toFixed(1);
    var colors = o.colors;
    var shine = colors
      ? '<g clip-path="url(#clip-' + o.id + ')"><g filter="url(#blur-' + o.id + ')">'
        + '<path d="' + o.d + '" transform="translate(' + opx + ' ' + opx + ')" style="fill:none;stroke:rgba(255,255,255,.15);stroke-width:' + sw + '"/>'
        + '<path d="' + o.d + '" transform="translate(-' + opx + ' -' + opx + ')" style="fill:none;stroke:' + colors[1] + ';stroke-width:' + sw + ';mix-blend-mode:multiply;opacity:0.6"/>'
        + '<path d="' + o.d + '" transform="translate(-' + opx + ' -' + opx + ')" style="fill:none;stroke:' + colors[1] + ';stroke-width:' + sw + ';mix-blend-mode:multiply;opacity:0.6"/>'
        + '</g></g><path d="' + o.d + '" style="fill:none"/>'
      : '';
    var c = colors || ['transparent', 'transparent'];
    return '<svg class="jig" width="' + w + '" height="' + hh + '" viewBox="0 0 ' + w + ' ' + hh + '"><defs>'
      + '<linearGradient id="grad-' + o.id + '" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="' + c[0] + '"/><stop offset="100%" stop-color="' + c[1] + '"/></linearGradient>'
      + '<clipPath id="clip-' + o.id + '"><path d="' + o.d + '"/></clipPath>'
      + '<filter id="blur-' + o.id + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="' + (s * 0.01).toFixed(1) + '"/></filter>'
      + '</defs><path d="' + o.d + '" style="fill:url(#grad-' + o.id + ')" />' + shine + '</svg>';
  }

  function puzzleSvg(id, theme, hint, opt) {
    return blockEmbossSvg({ id: id, path: (opt && opt.path) || PUZZLE_PATH, viewBox: opt && opt.viewBox, theme: theme, hint: hint });
  }

  function tag(node, box) {
    node._ref = box;
    node.dataset.box = box.join(',');
    return node;
  }

  function padApply(pad) {
    var r = pad._ref;
    pad.classList.toggle('is-hot', r.some(function (v) { return v; }));
    var cs = getComputedStyle(pad.parentNode);
    var bl = parseFloat(cs.borderLeftWidth) || 0, bt = parseFloat(cs.borderTopWidth) || 0;
    var bw = bl + (parseFloat(cs.borderRightWidth) || 0), bh = bt + (parseFloat(cs.borderBottomWidth) || 0);
    pad.style.left = (r[0] - bl) + 'px';
    pad.style.top = (r[1] - bt) + 'px';
    pad.style.width = 'calc(100% + ' + (r[2] + bw) + 'px)';
    pad.style.height = 'calc(100% + ' + (r[3] + bh) + 'px)';
    pad.style.borderRadius = r[4] ? r[4] + 'px' : '';
  }

  function hitPad(node, key, table) {
    var r = table && table[key];
    if (!node || !r || (!EDIT && !r.some(function (v) { return v; }))) return;
    if (getComputedStyle(node).position === 'static') node.style.position = 'relative';
    Array.prototype.slice.call(node.children).forEach(function (c) { if (c.tagName === 'HIT-PAD' && c._hot === key) c.remove(); });
    var pad = document.createElement('hit-pad');
    pad._hot = key;
    pad._sel = 'HOT.' + key;
    pad._ref = r;
    if (EDIT) tag(pad, r);
    node.appendChild(pad);
    padApply(pad);
  }

  function clearFingers() {
    Array.prototype.forEach.call(document.querySelectorAll('.hit-pulse'), function (n) {
      if (n._fgPulse) { n.classList.remove('hit-pulse'); n._fgPulse = false; }
    });
    Array.prototype.forEach.call(document.querySelectorAll('.is-fg-target'), function (n) { n.classList.remove('is-fg-target'); });
    Array.prototype.forEach.call(document.querySelectorAll('.finger-guide'), function (n) { n.remove(); });
  }

  function animateFinger(img, taps, once) {
    var f1 = LEGACY + 'img/common/img_finger01.png';
    var f2 = LEGACY + 'img/common/img_finger02.png';
    new Image().src = f2;
    var seq = [];
    for (var t = 0; t < (taps || 3); t++) seq.push(f1, f2);
    seq.push(f1);
    function play() {
      var i = 0;
      img.src = seq[0];
      var timer = setInterval(function () {
        if (!img.isConnected) { clearInterval(timer); return; }
        i += 1;
        if (i >= seq.length) {
          clearInterval(timer);
          if (once) img.remove();
          else setTimeout(function () { if (img.isConnected) play(); }, 800);
          return;
        }
        img.src = seq[i];
      }, 400);
    }
    play();
  }

  function finger(node, o) {
    o = o || {};
    clearFingers();
    if (!node || node.classList.contains('card-btn')) return null;
    var main = node.closest('main');
    var s = main.getBoundingClientRect().width / main.offsetWidth;
    var r = node.getBoundingClientRect();
    var m = main.getBoundingClientRect();
    var ratio = o.x === undefined ? 1 : o.x;
    var size = o.w || 110;
    var dx = o.dx || 0, dy = o.dy || 0;
    var wd = r.width / s, ht = r.height / s;
    if (o.beside !== false) {
      if (wd > 300) { dx = dx + wd / 2 - wd * ratio + 20; dy = dy + 4; }
      else { dx = dx + 16; dy = dy - ht / 2 + 10; }
    }
    var img = el('img', 'finger-guide');
    img.alt = '';
    if (o.w) img.style.width = o.w + 'px';
    var left = (r.left - m.left) / s + wd * ratio - 20 + dx;
    var top = (r.top - m.top) / s + ht - 10 + dy;
    img.style.left = left + 'px';
    img.style.top = top + 'px';
    main.appendChild(img);
    animateFinger(img, o.taps, o.once);
    if (o.pulse) { node.classList.add('hit-pulse'); node._fgPulse = true; }
    if (Core.edit) {
      node.classList.add('is-fg-target');
      img._base = [left - (o.dx || 0), top - (o.dy || 0)];
      img.classList.add('is-edit');
      img._fg = 'FG.' + (o.key || '?');
      tag(img, [o.dx || 0, o.dy || 0]);
    }
    return img;
  }

  function pointFingerAt(node, o) {
    return finger(node, Object.assign({ beside: false }, o));
  }

  function typeText(node, text, o) {
    o = o || {};
    function set(s) {
      if (o.render) node.innerHTML = o.render(s);
      else if (o.html) node.innerHTML = s;
      else node.textContent = s;
    }
    var i = 0;
    if (o.clear) set('');
    var timer = setInterval(function () {
      i += 1;
      if (o.html && text.charAt(i - 1) === '<') i = text.indexOf('>', i) + 1;
      set(text.slice(0, i));
      if (o.onTick) o.onTick();
      if (i >= text.length) {
        clearInterval(timer);
        if (o.onDone) { if (o.doneDelay) setTimeout(o.onDone, o.doneDelay); else o.onDone(); }
      }
    }, o.duration ? Math.max(1, Math.round(o.duration / text.length)) : (o.speed || 60));
    return function () { clearInterval(timer); };
  }

  function loadEdit(done) {
    if (!EDIT) { done(); return; }
    var tagEl = document.createElement('script');
    tagEl.src = HERE + 'edit.js';
    tagEl.onload = done;
    tagEl.onerror = done;
    document.head.appendChild(tagEl);
  }

  var Core = {
    apps: {},
    tag: tag,
    padApply: padApply,
    hitPad: hitPad,
    finger: finger,
    pointFingerAt: pointFingerAt,
    matchDrag: matchDrag,
    typeText: typeText,
    clearFingers: clearFingers,
    loadEdit: loadEdit,
    editMode: EDIT,
    stageScale: stageScale,
    dragCard: dragCard,
    puzzleSvg: puzzleSvg,
    puzzleThemes: PUZZLE_THEMES,
    el: el,
    ic: function (name, attrs) {
      var list = Core.icons || {};
      var svg = list[name] || '';
      return svg ? svg.replace('<svg ', '<svg ' + (attrs ? attrs + ' ' : '')) : '';
    },
    placePct: function (node, b) {
      node.style.cssText = 'left:' + b[0] + '%;top:' + b[1] + '%;width:' + b[2] + '%;height:' + b[3] + '%' + (b[4] !== undefined ? ';border-radius:' + b[4] + 'px' : '');
    },
    confettiLayer: function () {
      var fx = el('div', 'confetti-fx');
      (document.querySelector('#stage > main') || document.body).appendChild(fx);
      return fx;
    },
    confetti: function (opts) {
      var COLORS = ['#ff4f8b', '#ffd83d', '#4d8bff', '#6ad17a', '#b37bff', '#ff9a3c'];
      var fx = opts.layer;
      var sp = opts.special || { count: 0, html: '', cls: '', scaleFrom: 1, scaleRate: 0 };
      var s = stageScale();
      var mr = fx.getBoundingClientRect();
      var pt = opts.at(opts.from.getBoundingClientRect());
      var ox = (pt[0] - mr.left) / s + (opts.dx || 0);
      var oy = (pt[1] - mr.top) / s + (opts.dy || 0);
      var parts = [];
      for (var i = 0; i < (sp.count || 0) + (opts.count || 0); i++) {
        var isSp = i < (sp.count || 0);
        var node = document.createElement('span');
        node.className = isSp ? 'is-special' + (sp.cls ? ' ' + sp.cls : '') : 'is-paper';
        if (isSp) node.innerHTML = sp.html;
        else node.style.background = COLORS[i % COLORS.length];
        fx.appendChild(node);
        var angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.9;
        var speed = (isSp ? 900 : 1100) + Math.random() * 700;
        parts.push({ el: node, isSp: isSp, x: ox, y: oy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, rot: Math.random() * 360, vr: (Math.random() - 0.5) * 900, sway: Math.random() * Math.PI * 2, life: 1.4 + Math.random() * 0.6 });
      }
      var raf = null;
      var last = performance.now();
      var t = 0;
      function frame(now) {
        var dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        t += dt;
        var alive = 0;
        parts.forEach(function (p) {
          if (!p.el) return;
          p.vy += 2200 * dt;
          p.vx *= 1 - 1.8 * dt;
          p.vy *= 1 - (p.isSp ? 1.2 : 2.2) * dt;
          p.x += p.vx * dt + (p.isSp ? 0 : Math.sin(t * 8 + p.sway) * 40 * dt);
          p.y += p.vy * dt;
          p.rot += p.vr * dt;
          var fade = Math.max(0, Math.min(1, (p.life - t) / 0.4));
          var sc = p.isSp ? Math.min(1, sp.scaleFrom + t * sp.scaleRate) : 1;
          var flip = p.isSp ? 1 : Math.cos(t * 10 + p.sway);
          p.el.style.transform = 'translate(' + p.x + 'px,' + p.y + 'px) translate(-50%,-50%) rotate(' + (p.isSp ? p.rot * 0.15 : p.rot) + 'deg) scale(' + sc + ',' + (sc * flip) + ')';
          p.el.style.opacity = fade;
          if (fade <= 0) { p.el.remove(); p.el = null; } else alive += 1;
        });
        if (alive) raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      return function () {
        if (raf) cancelAnimationFrame(raf);
        parts.forEach(function (p) { if (p.el) { p.el.remove(); p.el = null; } });
      };
    },
    go: go,
    shown: shown,
    playClick: playClick,
    playCorrect: playCorrect,
    playWrong: playWrong,
    pauseSound: pauseSound,
    resumeSound: resumeSound,
    sfx: makeSfx,
    play: play,
    flashLayer: flashLayer,
    restartAnim: restartAnim,
    shuffle: shuffle,
    cardBtn: cardBtn,
    picture: picture,
    jigSvg: jigSvg,
    popup: popup,
    photoPopup: photoPopup,
    trapModalKey: trapModalKey,
    restoreFocus: restoreFocus,
    usedKeyboard: function () { return usedKeyboard; },
    bind: bind,
    stepFlow: stepFlow,
    lines: lines,
    src: src,
    mediaRoot: MEDIA_ROOT,
    v2Root: V2_ROOT,
    legacy: LEGACY,
    characterUrl: characterUrl,
    guideSet: guideSet,
    bubbleNext: bubbleNext,
    guideBubble: guideBubble,
    defaultCharacter: function (subject) { return characterUrl(subject, 'main'); }
  };

  window.Templates = Templates;
  window.Core = Core;
  document.addEventListener('DOMContentLoaded', render);

  if (/[?&]eruda\b/.test(location.search)) {
    var erudaScript = document.createElement('script');
    erudaScript.src = 'https://cdn.jsdelivr.net/npm/eruda';
    erudaScript.onload = function () { eruda.init(); };
    document.body.appendChild(erudaScript);
  }
})();
