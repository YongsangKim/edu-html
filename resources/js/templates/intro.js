Templates.intro = function (page, main, core) {
  var el = core.el;
  function rich(node, text) {
    var target = node;
    node.textContent = '';
    String(text).split(/(<br>|<em(?:\s+class="[^"]*")?>|<\/em>|<b>|<\/b>)/).forEach(function (part) {
      if (part === '<br>') target.appendChild(el('br'));
      else if (part.indexOf('<em') === 0) {
        var m = part.match(/class="([^"]*)"/);
        var em = el('em', m ? m[1] : undefined);
        target.appendChild(em);
        target = em;
      } else if (part === '<b>') {
        var b = el('b');
        target.appendChild(b);
        target = b;
      } else if (part === '</em>' || part === '</b>') {
        target = target.parentNode || node;
      } else if (part) {
        target.appendChild(document.createTextNode(part));
      }
    });
    return node;
  }
  var items = page.items || [];
  var wide = page.layout === 'wide';

  function buildPanel(cfg, isStep, isLast, stepFlowRef) {
    var wrap = isStep ? el('div', 'step-panel') : main;
    if (cfg.character || !cfg.panelBg) {
      var char = el('div', 'intro-character');
      if (wide) char.classList.add('is-right');
      var img = el('img');
      img.src = cfg.character ? core.src(cfg.character) : core.defaultCharacter(page.subject);
      img.alt = '';
      char.appendChild(img);
      wrap.appendChild(char);
    }

    var panel = el('div', 'intro-panel');
    if (wide) panel.classList.add('is-wide');
    if (cfg.tight || cfg.panelTight) panel.classList.add('is-tight');
    if (cfg.panelBg) panel.style.backgroundImage = "url('" + core.src(cfg.panelBg) + "')";
    if (cfg.tab) {
      panel.classList.add('has-tab');
      panel.appendChild(el('p', 'intro-tab', cfg.tab));
    }
    var listItems = cfg.items || [];
    if (!listItems.length && !cfg.html) panel.classList.add('is-center');
    if (cfg.html) {
      var customBox = el('div', 'intro-custom');
      customBox.innerHTML = cfg.html;
      panel.appendChild(customBox);
    }
    if (cfg.lead) {
      var lead = rich(el('p', 'intro-lead'), cfg.lead);
      if (cfg.leadSize) lead.classList.add('is-' + cfg.leadSize);
      panel.appendChild(lead);
    }
    if (listItems.length) {
      var list = el('ol', 'intro-list');
      if (cfg.listSize) list.classList.add('is-' + cfg.listSize);
      if (cfg.listTight) list.classList.add('is-tight');
      if (cfg.plain) list.classList.add('is-plain');
      listItems.forEach(function (t) { list.appendChild(rich(el('li'), t)); });
      if (cfg.box === false) {
        panel.appendChild(list);
      } else {
        var box = el('div', 'intro-box');
        if (cfg.badge) {
          box.classList.add('has-badge');
          box.appendChild(el('b', 'intro-badge', cfg.badge));
        }
        box.appendChild(list);
        if (cfg.notes) {
          var notes = el('ul', 'intro-notes');
          (Array.isArray(cfg.notes) ? cfg.notes : [cfg.notes]).forEach(function (t) {
            notes.appendChild(rich(el('li'), t));
          });
          box.appendChild(notes);
        }
        panel.appendChild(box);
      }
    }
    wrap.appendChild(panel);

    var start = el('button', 'card-btn is-start intro-start' + (isStep && !cfg.startLabel ? ' is-loose' : ''), cfg.startLabel || (isStep ? '다음' : '시작하기'));
    if (wide) start.classList.add('is-box');
    start.type = 'button';
    start.addEventListener('click', function () {
      if (isStep && !isLast && stepFlowRef.sf) stepFlowRef.sf.next();
      else core.go(cfg.next || page.next);
    });
    wrap.appendChild(start);
    return wrap;
  }

  if (Array.isArray(page.steps) && page.steps.length) {
    var flow = el('div', 'step-flow');
    main.appendChild(flow);
    var ref = { sf: null };
    page.steps.forEach(function (st, idx) {
      var isLast = idx === page.steps.length - 1;
      flow.appendChild(buildPanel(st, true, isLast, ref));
    });
    ref.sf = core.stepFlow ? core.stepFlow(flow) : null;
    if (!ref.sf && core.bind) core.bind(main);
    return;
  }

  buildPanel(page, false, true, { sf: null });
};
