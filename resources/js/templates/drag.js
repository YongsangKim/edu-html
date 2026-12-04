Templates.drag = function (page, main, core) {
  var el = core.el;
  var gwa = page.subject === 'gwa';
  var img = core.legacy + 'img/common/';
  var layout = page.layout || 'sort';
  var rounds = page.rounds || [{ slots: layout === 'puzzle' ? page.steps || [] : page.slots || [] }];
  var cards = layout === 'puzzle'
    ? (page.steps || []).filter(function (s) { return !s.fixed; }).map(function (s) { return { id: s.id, text: s.text, theme: s.theme }; })
    : page.cards || [];
  var sceneNode = null;
  var sceneBadge = null;
  var roundIndex = 0;
  var busy = false;
  var colors = ['is-c1', 'is-c2', 'is-c3', 'is-c4'];
  var remaining = 0;
  var current = [];
  var queue = [];
  var curTray = null;
  var dealIndex = 0;
  var keyPicked = null;
  function clearKeyPicked() {
    if (keyPicked) {
      keyPicked.card.classList.remove('is-key-picked');
      keyPicked = null;
    }
  }

  var board = el('div', 'drag-board is-' + layout);
  if (page.bg) setBg(page.bg);

  var gaugeEl = null;
  function setGauge(v) {
    if (gaugeEl && core.gauge) core.gauge(gaugeEl, v);
  }
  if (page.gauge) {
    gaugeEl = el('div', 'gauge ' + (page.gauge.cls || ''));
    if (page.gauge.style) gaugeEl.style.cssText = page.gauge.style;
    gaugeEl.appendChild(el('div', 'gauge-fill'));
    main.appendChild(gaugeEl);
    setGauge(page.gauge.value || 0);
  }

  function askText(v) {
    return Array.isArray(v) ? v.join('<br>') : v;
  }

  if (page.ask || rounds.some(function (r) { return r.ask; })) {
    var pill = el('p', 'ask-pill' + (page.stage ? ' has-stage' : ''));
    var span = el('span');
    core.lines(span, askText(page.ask || ''));
    if (page.stage) pill.appendChild(el('i', null, page.stage));
    pill.appendChild(span);
    if (page.askTop != null) pill.style.top = page.askTop + 'px';
    main.appendChild(pill);
    var fitPill = function (small, medium, tight) {
      pill.classList.toggle('is-small', small === true);
      pill.classList.toggle('is-medium', (medium != null ? medium : page.askMedium) === true);
      pill.classList.toggle('is-tight', (tight != null ? tight : page.askTight) === true);
    };
    fitPill(page.askSmall, page.askMedium, page.askTight);
  }
  main.appendChild(board);

  function slotNode(cls, v) {
    var node = el('div', cls);
    if (/^\s*</.test(v)) node.innerHTML = v;
    else if (/\.(mp4|webm)$/i.test(v)) {
      var vid = el('video');
      vid.src = core.src(v);
      vid.autoplay = true;
      vid.loop = true;
      vid.muted = true;
      vid.playsInline = true;
      node.appendChild(vid);
    } else node.appendChild(core.picture(v));
    return node;
  }
  if (layout === 'bin' && page.slots) {
    if (page.slots.bg) main.insertBefore(slotNode('drag-slot-bg', page.slots.bg), main.firstChild);
    if (page.slots.over) main.appendChild(slotNode('drag-slot-over', page.slots.over));
  }

  function place(node, o) {
    node.style.left = o.x + 'px';
    node.style.top = o.y + 'px';
    node.style.width = o.w + 'px';
    node.style.height = o.h + 'px';
  }

  function setBg(src) {
    main.style.background = src ? 'url(' + core.src(src) + ') ' + (page.bgFull ? '0 -120px / 1920px 1080px' : 'center / cover') + ' no-repeat' : '';
  }

  function cardData(node) {
    return cards.filter(function (x) { return x.id === node.dataset.id; })[0];
  }

  function sceneStep() {
    if (!sceneNode || !page.scene.imgs) return;
    var done = current.filter(function (s) { return s.node.dataset.filled; }).length;
    sceneNode.style.backgroundImage = 'url(' + core.src(page.scene.imgs[done]) + ')';
    sceneBadge.textContent = done ? String(done) : '';
  }

  function offTurn() {
    return page.offTurn || (layout === 'puzzle' ? 'wrong' : 'ignore');
  }

  function markNow(list) {
    list.forEach(function (s) { s.node.classList.remove('is-now'); });
    if (!page.sequential) return;
    list.some(function (s) {
      if (s.node.dataset.filled) return false;
      s.node.classList.add('is-now');
      return true;
    });
  }

  function peek(list) {
    if (page.hintMode !== 'wrong') return;
    var shown = [];
    list.forEach(function (s) {
      var h = s.node.dataset.filled ? null : s.node.querySelector('.drag-hint');
      if (h) { h.classList.add('is-show'); shown.push(h); }
    });
    setTimeout(function () {
      shown.forEach(function (h) { h.classList.remove('is-show'); });
    }, 1000);
  }

  function scale() {
    var stage = document.getElementById('stage');
    return stage ? stage.getBoundingClientRect().width / 1920 : 1;
  }

  function shuffled(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function makeCard(c, index) {
    var cls = c.tone ? 'is-t' + c.tone : layout === 'fill' && !c.color ? 'is-t' + [9, 7, 8, 11, 10][index % 5] : (layout === 'match' || layout === 'bin') && !c.color ? 'is-t' + (index % 6 + 1) : colors[(c.color ? c.color - 1 : index) % colors.length];
    var kind = layout === 'bin' ? (c.photo ? 'is-photo' : c.img ? 'is-pic' : cls) : layout === 'free' && c.img ? 'is-pic' : cls;
    var node = el('div', 'drag-card ' + (layout === 'puzzle' ? 'is-puz' : kind));
    node.dataset.id = c.id;
    if (layout === 'puzzle') node.appendChild(core.puzzleSvg('pzc' + index, core.puzzleThemes[c.theme], null, c.puzzle || page.puzzle));
    if (c.img) node.appendChild(core.picture(c.img));
    if (c.text != null) {
      var t = el('span', layout === 'bin' && !c.img ? 'has-stars' : null);
      core.lines(t, c.text);
      node.appendChild(t);
    }
    if (c.note) node.appendChild(el('small', null, c.note));
    if (c.html) node.innerHTML = c.html;
    if (c.cls) node.classList.add(c.cls);
    return node;
  }

  function arrow() {
    var node = el('span', 'drag-arrow');
    node.innerHTML = '<svg viewBox="0 0 64 70"><path d="M4 2H30L60 35L30 68H4L34 35Z" fill="currentColor"/></svg>';
    return node;
  }

  function build() {
    var round = rounds[roundIndex];
    var slotData = layout === 'bin' ? (round.boxes || page.boxes || []) : (round.slots || []);
    var n = slotData.length;
    var ids = round.cards || cards.map(function (c) { return c.id; });
    var list = ids.map(function (id) {
      return cards.filter(function (c) { return c.id === id; })[0];
    });
    if (page.shuffle) list = shuffled(list);
    board.textContent = '';
    busy = false;
    clearKeyPicked();

    var slots = [];
    var tray = el('div', 'drag-tray');
    var phoneRefs = null;

    if (page.phone) {
      var pf = page.phone;
      var pFrame = el('div', 'phone-frame' + (pf.cam ? ' has-cam' : '') + ' drag-phone');
      if (pf.x != null) pFrame.style.left = pf.x + 'px';
      if (pf.y != null) pFrame.style.top = pf.y + 'px';
      var pScreen = el('div', 'phone-screen');
      var pStatus = el('div', 'phone-status is-dark', pf.time || '10:08');
      var pBar = el('div', 'drag-phone-bar');
      pBar.appendChild(el('u'));
      var pWho = el('b', 'drag-phone-who', '');
      pBar.appendChild(pWho);
      pBar.appendChild(el('span', null, '⋮'));
      var pStart = el('button', 'drag-phone-start');
      pStart.type = 'button';
      pStart.innerHTML = '<svg viewBox="0 0 140 110"><rect x="6" y="6" width="128" height="98" rx="4"/><path d="M6 10l64 50 64-50"/></svg><span></span>';
      core.lines(pStart.querySelector('span'), pf.startText || '메시지가<br>도착했어요!');
      var pNote = el('div', 'drag-phone-note');
      var pInput = el('div', 'drag-phone-input');
      var pNav = el('div', 'phone-nav');
      pScreen.appendChild(pStatus);
      pScreen.appendChild(pBar);
      pScreen.appendChild(pStart);
      pScreen.appendChild(pNote);
      pScreen.appendChild(pInput);
      pScreen.appendChild(pNav);
      pFrame.appendChild(pScreen);
      board.appendChild(pFrame);
      phoneRefs = { frame: pFrame, who: pWho, note: pNote, start: pStart };
      pStart.addEventListener('click', function () {
        core.playClick();
        core.clearFingers();
        pStart.style.display = 'none';
        pFrame.classList.add('is-started');
        dealNext();
      });
      setTimeout(function () {
        if (pStart.isConnected && pStart.style.display !== 'none') core.finger(pStart, { dx: -120, dy: -20, beside: false });
      }, 500);
    }

    if (layout === 'sort') {
      var explicit = slotData.some(function (s) { return s.x != null; });
      var w = page.card ? page.card.w : n <= 3 ? 405 : 360;
      var ch = page.card ? page.card.h : 180;
      var gap = n <= 3 ? 152.5 : 90;
      board.style.setProperty('--card-w', w + 'px');
      if (page.card) board.style.setProperty('--card-h', ch + 'px');
      var left0 = (1920 - (n * w + (n - 1) * gap)) / 2;
      var sortPanel = el('div', 'drag-panel');
      if (page.panel) place(sortPanel, page.panel);
      board.appendChild(sortPanel);
      slotData.forEach(function (s, i) {
        var x = left0 + i * (w + gap);
        if (i && !explicit) {
          var a = arrow();
          a.style.left = x - gap + 35 + "px";
          board.appendChild(a);
        }
        var node = el('div', 'drag-slot');
        if (explicit) {
          node.style.left = s.x + 'px';
          node.style.top = s.y + 'px';
          if (s.w) node.style.width = s.w + 'px';
          if (s.h) node.style.height = s.h + 'px';
        } else {
          node.style.left = x + 'px';
        }
        if (s.num != null) node.appendChild(el('span', 'drag-slot-num', String(s.num)));
        if (s.hint) {
          var peekHint = el('span', 'drag-hint is-peek');
          core.lines(peekHint, s.hint);
          node.appendChild(peekHint);
        }
        if (s.label) {
          var label = el('p', 'drag-slot-label');
          core.lines(label, s.label);
          node.appendChild(label);
        }
        slots.push({ node: node, data: s });
      });
      if (explicit) {
        slotData.forEach(function (s, i) {
          if (!i) return;
          var p = slotData[i - 1];
          var px = p.x + (p.w || w) / 2;
          var py = p.y + (p.h || ch) / 2;
          var qx = s.x + (s.w || w) / 2;
          var qy = s.y + (s.h || ch) / 2;
          var ar = arrow();
          ar.style.left = (px + qx) / 2 - 30 + 'px';
          ar.style.top = (py + qy) / 2 - 35 + 'px';
          var deg = Math.round(Math.atan2(qy - py, qx - px) * 180 / Math.PI);
          if (deg) ar.style.transform = 'rotate(' + deg + 'deg)';
          board.appendChild(ar);
        });
      }
    } else if (layout === 'puzzle') {
      board.style.setProperty('--card-w', '590px');
      board.style.setProperty('--card-h', '118px');
      var pb = page.board || {};
      var pbNode = el('div', 'drag-panel is-puz' + (pb.tone === 'blue' ? ' is-blue' : ''));
      if (pb.w) place(pbNode, pb);
      board.appendChild(pbNode);
      if (page.scene) {
        sceneNode = el('div', 'drag-scene');
        place(sceneNode, page.scene);
        if (page.scene.name) sceneNode.appendChild(el('p', 'drag-scene-name', page.scene.name));
        if (page.scene.bg) sceneNode.style.backgroundImage = 'url(' + page.scene.bg + ')';
        sceneBadge = el('span', 'drag-scene-badge');
        if (page.scene.imgs) sceneNode.appendChild(sceneBadge);
        board.appendChild(sceneNode);
      }
      if (page.numStyle === 'label') board.classList.add('is-label');
      var col = el('div', 'drag-steps');
      var cp = page.column || { x: 0, y: 0 };
      col.style.left = cp.x + 'px';
      col.style.top = cp.y + 'px';
      if (cp.scale) col.style.transform = 'scale(' + cp.scale + ')';
      slotData.forEach(function (s, i) {
        var node = el('div', 'drag-slot' + (s.fixed ? ' is-fixed' : ''));
        node.style.zIndex = String(n - i);
        var ghost = page.ghost && !s.fixed ? core.puzzleThemes[s.theme] : null;
        node.appendChild(core.puzzleSvg('pzs' + i, s.fixed ? core.puzzleThemes[s.theme] : null, ghost));
        node.appendChild(el('span', 'drag-pz-num', String(i + 1)));
        node.appendChild(el('span', 'drag-pz-label', (i + 1) + '단계'));
        if (s.fixed) {
          var ft = el('span', 'drag-pz-txt');
          core.lines(ft, s.text);
          node.appendChild(ft);
        } else {
          node.appendChild(el('span', 'drag-pz-no', '단계'));
          slots.push({ node: node, data: { id: s.id, wrongText: s.wrongText } });
        }
        col.appendChild(node);
      });
      board.appendChild(col);
    } else if (layout === 'match') {
      board.style.setProperty('--card-w', '435px');
      board.appendChild(el('div', 'drag-panel is-pic'));
      board.appendChild(el('div', 'drag-panel is-card'));
      var tags = page.tags || [];
      tags.forEach(function (t, i) {
        var item = typeof t === 'string' ? { text: t } : t;
        var arrowStyle = (item.style || (i ? 'arrow' : 'fold')) === 'arrow';
        var tag = el('div', 'drag-tag ' + (i ? 'is-right' : 'is-left'));
        if (arrowStyle) {
          var rb = el('p', 'rb-arrow');
          rb.appendChild(el('span', null, item.text));
          tag.appendChild(rb);
        } else {
          tag.appendChild(el('p', 'ribbon is-tag', item.text));
        }
        board.appendChild(tag);
      });
      slotData.forEach(function (s, i) {
        var top = 265 + i * 212;
        if (s.pic) {
          var pic = el('div', 'drag-pic');
          pic.style.top = top + 'px';
          var box = el('i');
          if (s.pic.img) box.appendChild(core.picture(s.pic.img));
          pic.appendChild(box);
          if (s.pic.text) pic.appendChild(el('span', null, s.pic.text));
          board.appendChild(pic);
        }
        var node = el('div', 'drag-slot');
        node.style.top = top + 'px';
        if (s.hint) node.appendChild(el('span', 'drag-hint', s.hint));
        slots.push({ node: node, data: s });
      });
    } else if (layout === 'bin') {
      var hasPic = list.some(function (c) { return c.img; });
      board.classList.toggle('is-single', n === 1);
      board.classList.toggle('is-pics', hasPic);
      board.classList.remove('is-sum');
      if (round.ask && span) {
        core.lines(span, askText(round.ask));
        fitPill(round.askSmall != null ? round.askSmall : page.askSmall, round.askMedium, round.askTight);
      }
      if (n > 1 && page.panels !== false) {
        board.appendChild(el('div', 'drag-panel'));
        board.appendChild(el('div', 'drag-panel is-store'));
      }
      var bw = n > 1 ? (1736 - (n - 1) * 34) / n : 0;
      slotData.forEach(function (s, i) {
        var tone = s.tone || [4, 6, 2, 3, 1][i % 5];
        var node = el('div', 'drag-box ' + (typeof tone === 'string' ? 'is-' + tone : 'is-t' + tone) + (s.cls ? ' ' + s.cls : ''));
        if (n > 1) {
          node.style.left = 92 + i * (bw + 34) + 'px';
          node.style.width = bw + 'px';
        }
        if (s.x != null) {
          node.style.left = s.x + 'px';
          node.style.top = s.y + 'px';
        }
        if (s.w) node.style.width = s.w + 'px';
        if (s.h) node.style.height = s.h + 'px';
        if (s.img) {
          node.classList.add('is-art');
          var art = el('i', 'drag-box-art');
          art.appendChild(core.picture(s.img));
          if (s.imgOver) {
            var over = core.picture(s.imgOver);
            over.className = 'is-over-img';
            art.appendChild(over);
          }
          node.appendChild(art);
          if (s.label) {
            var nm = el('span', 'drag-box-name', s.label);
            if (s.labelScale) {
              nm.style.left = '50%';
              nm.style.right = 'auto';
              nm.style.transform = 'translateX(-50%) scaleX(' + s.labelScale + ')';
            }
            node.appendChild(nm);
          }
        } else if (s.art) {
          node.classList.add('is-bare');
          node.innerHTML = s.art;
        } else if (s.label) {
          if (n === 1) {
            node.appendChild(el('p', 'drag-box-tab', s.label));
          } else {
            var head = el('div', 'drag-box-head');
            head.appendChild(el('p', 'ribbon is-tag', s.label));
            node.appendChild(head);
          }
        }
        slots.push({ node: node, data: s, multi: true });
      });
      remaining = list.filter(function (c) {
        return slotData.some(function (s) { return s.id === c.box; });
      }).length;
    } else if (layout === 'fill') {
      if (page.blank) {
        board.style.setProperty('--blank-w', page.blank.w + 'px');
        board.style.setProperty('--blank-h', page.blank.h + 'px');
      }
      if (page.trayTop != null) board.style.setProperty('--tray-top', page.trayTop + 'px');
      if (page.card) {
        board.style.setProperty('--card-w', page.card.w + 'px');
        board.style.setProperty('--card-h', page.card.h + 'px');
      }
      if (round.ask && span) {
        core.lines(span, askText(round.ask));
        fitPill(round.askSmall != null ? round.askSmall : page.askSmall, round.askMedium, round.askTight);
      }
      if (page.look) board.classList.add('is-' + page.look);
      if (page.tray) {
        board.style.setProperty('--tray-left', page.tray.x + 'px');
        board.style.setProperty('--tray-top', page.tray.y + 'px');
        board.style.setProperty('--tray-w', page.tray.w + 'px');
        board.classList.toggle('is-spread', page.tray.spread === true);
      }
      if (page.white !== false) board.appendChild(el('div', 'drag-panel is-white'));
      var bluePanel = el('div', 'drag-panel is-blue');
      if (page.panel) place(bluePanel, page.panel);
      board.appendChild(bluePanel);
      var sentence = el('div', 'drag-sentence');
      if (page.sentence) place(sentence, page.sentence);
      [].concat(round.text || page.text || []).forEach(function (line) {
        var row = el('div', 'drag-fill-line');
        var parts = line.split(/\{(\w+)(?:\|([^}]*))?\}/);
        for (var k = 0; k < parts.length; k += 3) {
          if (parts[k].trim()) row.appendChild(el('span', null, parts[k].trim()));
          if (parts[k + 1]) {
            var blank = el('div', 'drag-slot');
            if (parts[k + 2]) blank.appendChild(el('span', 'drag-hint', parts[k + 2]));
            slots.push({ node: blank, data: { id: parts[k + 1] } });
            row.appendChild(blank);
          }
        }
        sentence.appendChild(row);
      });
      board.appendChild(sentence);
      remaining = list.filter(function (c) {
        return slots.some(function (s) { return s.data.id === c.id; });
      }).length;
    } else {
      if (page.card) {
        board.style.setProperty('--card-w', page.card.w + 'px');
        board.style.setProperty('--card-h', page.card.h + 'px');
      }
      if (round.ask && span) {
        core.lines(span, askText(round.ask));
        fitPill(round.askSmall != null ? round.askSmall : page.askSmall, round.askMedium, round.askTight);
      }
      if (round.bg !== undefined) setBg(round.bg);
      slotData.forEach(function (s) {
        var node = el('div', 'drag-slot' + (s.cls ? ' ' + s.cls : ''));
        node.style.left = s.x + 'px';
        node.style.top = s.y + 'px';
        if (s.w) node.style.width = s.w + 'px';
        if (s.h) node.style.height = s.h + 'px';
        if (s.label) {
          var lb = el('p', 'drag-slot-label');
          core.lines(lb, s.label);
          node.appendChild(lb);
        }
        if (s.hint) {
          var fh = el('span', 'drag-hint');
          core.lines(fh, s.hint);
          node.appendChild(fh);
        }
        slots.push({ node: node, data: s });
      });
      remaining = slots.length;
    }

    slots.forEach(function (s) {
      s.node.dataset.id = s.data.id;
      if (!s.node.parentNode) board.appendChild(s.node);
    });
    if (layout === 'puzzle' && page.trayCols) tray.style.setProperty('--cols', page.trayCols);
    if (layout === 'sort' || layout === 'free' || layout === 'puzzle') {
      if (page.tray) place(tray, page.tray);
      var trayGap = round.trayGap != null ? round.trayGap : page.trayGap;
      if (trayGap != null) {
        tray.style.gap = trayGap + 'px';
        tray.style.justifyContent = 'center';
        tray.style.padding = '0';
      }
      if (page.trayLabel) {
        var pill = page.trayLabelStyle === 'pill';
        var tab = el('p', 'drag-tray-label' + (pill ? ' is-pill' : ''), page.trayLabel);
        var tx = page.tray ? page.tray.x : 52;
        var ty = page.tray ? page.tray.y : 620;
        tab.style.left = (pill ? tx + (page.tray ? page.tray.w : 1818) / 2 : tx) + 'px';
        tab.style.top = ty - (pill ? 80 : 94) + 'px';
        board.appendChild(tab);
        if (!pill) tray.classList.add('has-tab');
      }
    }
    board.appendChild(tray);
    current = slots;
    curTray = tray;
    markNow(slots);
    sceneStep();
    queue = layout === 'bin' && page.deal === 'one' ? list.slice() : [];
    dealIndex = 0;

    if (layout === 'bin' && page.deal === 'one') {
      tray.classList.add('is-deal');
      if (page.dealPos) {
        tray.style.left = page.dealPos.left + 'px';
        tray.style.top = page.dealPos.top + 'px';
        tray.style.width = page.dealPos.width + 'px';
        tray.style.height = page.dealPos.height + 'px';
      }
      if (!phoneRefs) dealNext();
    } else {
      list.forEach(function (c, i) { addCard(c, i); });
    }
    if (page.onRound) page.onRound(roundIndex, board);
  }

  function addCard(c, i) {
    var node = makeCard(c, i);
    if (layout === 'bin' && c.x != null) {
      node.style.position = 'absolute';
      node.style.left = c.x + 'px';
      node.style.top = c.y + 'px';
      if (c.w) node.style.width = c.w + 'px';
      board.appendChild(node);
    } else {
      var hold = el('div', 'drag-hold');
      hold.appendChild(node);
      curTray.appendChild(hold);
    }
    attach(node, current, layout === 'bin' || layout === 'fill' || layout === 'free' ? binDrop : null);
    return node;
  }

  function dealNext() {
    var c = queue.shift();
    if (!c) return;
    if (page.phone) {
      var who = board.querySelector('.drag-phone-who');
      var note = board.querySelector('.drag-phone-note');
      if (who) who.textContent = c.who || '';
      if (note) {
        note.classList.toggle('is-on', !!c.note);
        if (c.note) core.lines(note, c.note);
      }
    }
    var cardNode = addCard(c, dealIndex);
    if (page.phone) {
      void cardNode.offsetWidth;
      cardNode.classList.add('is-in');
    }
    dealIndex += 1;
  }

  function slotAt(slots, x, y, rect) {
    var pad = (page.slop || 0) * scale();
    var found = null;
    var best = Infinity;
    slots.forEach(function (s) {
      if (s.node.dataset.filled && !s.multi) return;
      if (page.sequential && (layout === 'sort' || layout === 'puzzle') && offTurn() === 'ignore' && !s.node.classList.contains('is-now')) return;
      var r = s.node.getBoundingClientRect();
      if (rect) {
        if (rect.left >= r.right || rect.right <= r.left || rect.top >= r.bottom || rect.bottom <= r.top) return;
        var dr = Math.hypot((rect.left + rect.right - r.left - r.right) / 2, (rect.top + rect.bottom - r.top - r.bottom) / 2);
        if (dr < best) { best = dr; found = s; }
        return;
      }
      if (x < r.left - pad || x > r.right + pad || y < r.top - pad || y > r.bottom + pad) return;
      var d = Math.hypot(x - (r.left + r.right) / 2, y - (r.top + r.bottom) / 2);
      if (d < best) { best = d; found = s; }
    });
    return found;
  }

  function accepts(s, card) {
    var list = s.data.accept || [s.data.id];
    return list.indexOf(card.dataset.id) > -1;
  }

  function attach(card, slots, onHit) {
    var ov = layout === 'bin' && page.hit === 'overlap';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    function dropToSlot(hit, tf) {
      if (onHit) {
        if (hit) onHit(card, hit, tf || '');
        return;
      }
      if (hit && accepts(hit, card) && (!page.sequential || hit.node.classList.contains('is-now'))) {
        card.dataset.placed = '1';
        card.tabIndex = -1;
        hit.node.dataset.filled = '1';
        if (layout !== 'bin') hit.node.tabIndex = -1;
        hit.node.appendChild(card);
        core.play(page.rightSound === 'correct' || page.rightSound === 'snap' ? page.rightSound : 'drag');
        markNow(slots);
        sceneStep();
        if (page.onDrop) page.onDrop({ card: cardData(card), box: hit.data, right: true, node: card, board: board });
        if (slots.every(function (t) { return t.node.dataset.filled; })) done();
      } else if (hit) {
        core.play('wrong');
        void card.offsetWidth;
        card.classList.add('is-wrong');
        peek(slots);
        var swp = page.wrongPopup;
        var cur = page.sequential ? slots.filter(function (x) { return x.node.classList.contains('is-now'); })[0] : null;
        var swt = (cur || hit).data.wrongText || (swp && swp.text);
        if (swp && (swt || swp.title)) popup({ wrong: true, title: swp.title, sub: swt, button: swp.button });
        if (page.onDrop) page.onDrop({ card: cardData(card), box: hit.data, right: false, node: card, board: board });
      }
    }
    slots.forEach(function (s, idx) {
      if (s.node.dataset.keyBound) return;
      s.node.dataset.keyBound = '1';
      s.node.tabIndex = 0;
      s.node.setAttribute('role', 'button');
      if (!s.node.getAttribute('aria-label')) s.node.setAttribute('aria-label', (s.data && (s.data.label || s.data.title)) || ('놓을 칸 ' + (idx + 1)));
      s.node.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          if (keyPicked) {
            var prev = keyPicked.card;
            clearKeyPicked();
            prev.focus();
          }
          return;
        }
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        if (busy || !keyPicked) return;
        var picked = keyPicked;
        clearKeyPicked();
        picked.drop(s);
        if (picked.card.dataset.placed) picked.card.tabIndex = -1;
        if (!busy && core.usedKeyboard()) {
          var nxt = board.querySelector('.drag-card:not([data-placed]), .drag-chip:not([data-placed])');
          if (nxt) nxt.focus();
        }
      });
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { clearKeyPicked(); return; }
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      if (busy || card.dataset.placed) return;
      if (keyPicked && keyPicked.card === card) { clearKeyPicked(); return; }
      clearKeyPicked();
      keyPicked = { card: card, drop: function (hit) { dropToSlot(hit, ''); } };
      card.classList.add('is-key-picked');
      var target = slots.filter(function (s) {
        if (page.sequential) return s.node.classList.contains('is-now');
        return layout === 'bin' || !s.node.dataset.filled;
      })[0];
      if (target) target.node.focus();
    });
    core.dragCard(card, {
      canStart: function () { return !busy && !card.dataset.placed; },
      tail: layout === 'bin' && page.dragScale ? ' scale(' + page.dragScale + ')' : '',
      onMove: function (ev) {
        var over = slotAt(slots, ev.clientX, ev.clientY, ov ? card.getBoundingClientRect() : null);
        slots.forEach(function (t) { t.node.classList.toggle('is-over', t === over); });
      },
      measure: function () { return ov ? card.getBoundingClientRect() : null; },
      onDrop: function (ev, tf, cr) {
        slots.forEach(function (t) { t.node.classList.remove('is-over'); });
        var hit = slotAt(slots, ev.clientX, ev.clientY, cr);
        dropToSlot(hit, tf);
      }
    });
  }

  function advance() {
    if (roundIndex < rounds.length - 1) {
      roundIndex += 1;
      build();
    } else if (page.onDone) {
      page.onDone(board);
    } else if (page.finish && page.finish.summary) {
      summary();
    } else if (page.finish) {
      finish();
    } else if (layout === 'fill') {
      showNext();
    } else {
      setTimeout(function () { core.go(page.next, { silent: true }); }, 1100);
    }
  }

  function showNext() {
    curTray.classList.add('is-off');
    var btn = el('button', 'card-btn is-start is-loose drag-fill-next', '다음');
    btn.type = 'button';
    btn.addEventListener('click', function () {
      core.go(page.next);
    });
    board.appendChild(btn);
    if (core.usedKeyboard()) btn.focus();
  }

  function done() {
    busy = true;
    core.play('correct');
    setTimeout(advance, 900);
  }

  function popup(o) {
    var prevFocus = document.activeElement;
    var layer = el('div', 'avatar-popup drag-finish drag-pop is-off');
    var panel = el('div', 'avatar-popup-panel');
    var avatar = el('div', 'avatar-popup-avatar');
    var file = o.wrong ? 'avatar_incorrect.png' : (gwa ? 'avatar_correct_gwa.png' : 'avatar_correct.png');
    avatar.appendChild(core.picture(img + file));
    var body = el('div', 'avatar-popup-body is-finish');
    if (o.title) body.appendChild(el('p', 'avatar-popup-text' + (o.left ? ' is-left' : ''), o.title));
    if (o.sub) {
      var sub = el('p', o.title ? 'avatar-popup-sub' : 'avatar-popup-text is-small');
      core.lines(sub, o.sub);
      body.appendChild(sub);
    }
    var close = function () {
      layer.classList.add('is-off');
      setTimeout(function () { layer.remove(); }, 350);
      if (o.onClose) o.onClose();
      core.restoreFocus(prevFocus, board);
    };
    if (o.button) {
      var btn = el('button', 'card-btn is-popup avatar-popup-next', o.button);
      btn.type = 'button';
      btn.addEventListener('click', function () {
        core.playClick();
        close();
      });
      core.trapModalKey(layer, function () { btn.click(); });
      body.appendChild(btn);
    } else {
      setTimeout(close, o.auto || 2000);
    }
    panel.appendChild(avatar);
    panel.appendChild(body);
    layer.appendChild(panel);
    main.appendChild(layer);
    void layer.offsetWidth;
    layer.classList.remove('is-off');
    if (o.button && core.usedKeyboard()) btn.focus();
  }

  function absorbCard(card, hit, tf) {
    var m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(tf || '');
    var tx = m ? parseFloat(m[1]) : 0;
    var ty = m ? parseFloat(m[2]) : 0;
    var k = scale();
    card.style.transition = 'none';
    card.style.transform = 'translate(' + tx + 'px,' + ty + 'px)' + (page.dragScale ? ' scale(' + page.dragScale + ')' : '');
    var er = card.getBoundingClientRect();
    var br = hit.node.getBoundingClientRect();
    var dx = (br.left + br.width / 2 - er.left - er.width / 2) / k;
    var dy = (br.top + br.height / 2 - er.top - er.height / 2) / k;
    void card.offsetWidth;
    card.style.transition = 'transform .5s ease, opacity .5s ease';
    card.style.transform = 'translate(' + (tx + dx) + 'px,' + (ty + dy) + 'px) scale(.25)';
    card.style.opacity = '0';
    card.style.pointerEvents = 'none';
    hit.node.classList.add('is-catch');
    setTimeout(function () { hit.node.classList.remove('is-catch'); }, 700);
  }

  function binDrop(card, hit, tf) {
    var c = cards.filter(function (x) { return x.id === card.dataset.id; })[0];
    if (page.canDrop && page.canDrop({ card: c, box: hit.data, board: board }) === false) return;
    var isRight = layout === 'free' ? accepts(hit, card) : hit.data.id === (layout === 'fill' ? c.id : c.box);
    if (!isRight) {
      core.play('wrong');
      void card.offsetWidth;
      card.classList.add('is-wrong');
      var wp = page.wrongPopup;
      var wt = c.wrongText || hit.data.wrongText || (wp && wp.text);
      if (wp && (wt || ((layout === 'fill' || layout === 'free') && wp.title))) {
        setTimeout(function () {
          popup({ wrong: true, title: c.wrongTitle || wp.title, sub: wt, button: wp.button });
        }, wp.button ? 350 : 0);
      }
      if (page.onDrop) page.onDrop({ card: c, box: hit.data, right: false, node: card, board: board, slot: hit.node });
      return;
    }
    core.play(page.rightPopup || page.rightSound === 'correct' ? 'correct' : 'drag');
    card.dataset.placed = '1';
    if (layout === 'fill' || layout === 'free') {
      hit.node.dataset.filled = '1';
      if (c.placed != null) {
        var ps = card.querySelector('span');
        if (ps) core.lines(ps, c.placed);
        var pi = card.querySelector('img');
        if (pi) pi.remove();
      }
    }
    if (page.stack === false || page.absorb) {
      if (page.absorb !== false) absorbCard(card, hit, tf);
      else {
        card.classList.add('is-filed');
        if (page.phone) {
          hit.node.classList.add('is-catch');
          setTimeout(function () { hit.node.classList.remove('is-catch'); }, 700);
        }
      }
      setTimeout(function () {
        var h = card.parentNode;
        if (h && h.classList.contains('drag-hold')) h.remove(); else card.remove();
      }, page.absorb !== false ? 520 : 400);
    } else if (c.img && layout !== 'fill' && layout !== 'free') {
      var chip = el('span', 'drag-chip');
      chip.setAttribute('aria-label', c.text || '');
      chip.appendChild(core.picture(c.img));
      hit.node.appendChild(chip);
      card.classList.add('is-gone');
    } else {
      hit.node.appendChild(card);
    }
    remaining -= 1;
    if (page.onDrop) page.onDrop({ card: c, box: hit.data, right: true, node: card, board: board, slot: hit.node, setGauge: setGauge });
    var after = function () {
      if (remaining > 0) {
        if (queue.length) setTimeout(dealNext, page.dealDelay != null ? page.dealDelay : 700);
        return;
      }
      busy = true;
      if (page.gauge && rounds[roundIndex] && rounds[roundIndex].gauge != null) setGauge(rounds[roundIndex].gauge);
      else if (page.gauge && page.gauge.perRound) setGauge(((roundIndex + 1) / rounds.length) * 100);
      var list = rounds[roundIndex].clear;
      if (!list) {
        if (!page.rightPopup && page.rightSound !== 'correct') core.play('correct');
        setTimeout(advance, 900);
        return;
      }
      list = [].concat(list);
      var next = function () {
        var item = list.shift();
        if (!item) { advance(); return; }
        popup({ title: item.title, sub: item.text, left: item.left, button: item.button || '다음', onClose: next });
      };
      next();
    };
    if (page.rightPopup && c.rightText && c.rightImg) {
      core.photoPopup(main, { img: c.rightImg, title: page.rightPopup.title, text: c.rightText, button: page.rightPopup.button || '확인', onClose: after });
    } else if (page.rightPopup && c.rightText) {
      popup({ title: page.rightPopup.title, sub: c.rightText, button: page.rightPopup.button || '확인', onClose: after });
    } else {
      after();
    }
  }

  function summary() {
    var f = page.finish;
    board.classList.add('is-sum');
    if (f.ask && span) core.lines(span, f.ask);
    board.querySelector('.drag-tray').textContent = '';
    current.forEach(function (s) {
      Array.prototype.slice.call(s.node.querySelectorAll('.drag-card,.drag-chip')).forEach(function (x) { x.remove(); });
      cards.filter(function (c) { return c.box === s.data.id; }).forEach(function (c) {
        if (c.img) {
          var chip = el('span', 'drag-chip');
          chip.appendChild(core.picture(c.img));
          s.node.appendChild(chip);
        } else {
          s.node.appendChild(makeCard(c, cards.indexOf(c)));
        }
      });
    });
    setTimeout(finish, f.delay != null ? f.delay : 3000);
  }

  function finish() {
    var f = page.finish;
    if (page.onFinish) page.onFinish(board);
    var texts = f.texts || [];
    var step = 0;
    var layer = el('div', 'avatar-popup drag-finish is-off');
    var panel = el('div', 'avatar-popup-panel');
    var avatar = el('div', 'avatar-popup-avatar' + (f.avatar === 'finish' ? ' is-free' : ''));
    var file = f.avatar === 'finish' ? 'avatar_finish.png' : (gwa ? 'avatar_correct_gwa.png' : 'avatar_correct.png');
    avatar.appendChild(core.picture(img + file));
    var body = el('div', 'avatar-popup-body is-finish');
    var titleEl = f.title ? el('p', 'avatar-popup-text' + (f.left ? ' is-left' : ''), f.title) : null;
    if (titleEl) body.appendChild(titleEl);
    var text = el('p', 'avatar-popup-sub' + (f.textSmall ? ' is-small' : ''));
    core.lines(text, texts[0] || '');
    body.appendChild(text);
    var btn = el('button', 'card-btn is-popup avatar-popup-next' + (texts.length > 1 ? ' is-arrow' : ''), texts.length > 1 ? '→' : (f.button || '다음'));
    btn.type = 'button';
    btn.addEventListener('click', function () {
      if (step < texts.length - 1) {
        core.playClick();
        step += 1;
        if (titleEl) titleEl.style.display = 'none';
        core.lines(text, texts[step]);
        if (step === texts.length - 1) {
          btn.textContent = f.button || '다음';
          btn.classList.remove('is-arrow');
        }
      } else if (page.next) {
        core.go(page.next);
      } else {
        core.playClick();
      }
    });
    if (!f.auto) body.appendChild(btn);
    panel.appendChild(avatar);
    panel.appendChild(body);
    layer.appendChild(panel);
    main.appendChild(layer);
    void layer.offsetWidth;
    layer.classList.remove('is-off');
    if (titleEl) {
      var titleRange = document.createRange();
      titleRange.selectNodeContents(titleEl);
      if (titleRange.getBoundingClientRect().width > panel.getBoundingClientRect().width - 560) titleEl.classList.add('is-left');
      if (titleEl.offsetHeight > (parseFloat(getComputedStyle(titleEl).lineHeight) || 100) * 1.5) titleEl.classList.add('is-small');
    }
    if (f.auto) setTimeout(function () { core.go(page.next, { silent: true }); }, f.auto);
  }

  build();
  if (core.editMode && /[?&]finish(=|&|$)/.test(location.search) && page.finish) finish();
};
