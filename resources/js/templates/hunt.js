Templates.hunt = function (page, main, core) {
  var el = core.el;
  var picture = core.picture;
  var lines = core.lines;
  var img = core.legacy + 'img/common/';
  if (page.board !== false) main.appendChild(el('div', 'hunt-board'));

  var ask = el('p', 'ask-pill is-fit');
  var askSpan = el('span');
  lines(askSpan, page.ask || '');
  ask.appendChild(askSpan);
  main.appendChild(ask);

  var house = picture(page.house.src);
  house.className = 'hunt-house';
  house.style.left = page.house.x + 'px';
  house.style.top = page.house.y + 'px';
  main.appendChild(house);

  var found = 0;
  var items = page.items || [];

  var infoLayer = el('div', 'avatar-popup hunt-modal is-off');
  var infoPanel = el('div', 'avatar-popup-panel');
  var infoAv = el('div', 'avatar-popup-avatar is-free');
  infoAv.appendChild(picture(img + 'avatar_finish.png'));
  var infoBody = el('div', 'avatar-popup-body is-finish');
  var infoTitle = el('p', 'avatar-popup-text');
  var infoText = el('p', 'avatar-popup-sub');
  var infoBtn = el('button', 'card-btn is-popup avatar-popup-next', '다음');
  infoBtn.type = 'button';
  infoBody.appendChild(infoTitle);
  infoBody.appendChild(infoText);
  infoBody.appendChild(infoBtn);
  infoPanel.appendChild(infoAv);
  infoPanel.appendChild(infoBody);
  infoLayer.appendChild(infoPanel);
  main.appendChild(infoLayer);

  var doneLayer = el('div', 'avatar-popup hunt-modal is-off');
  var donePanel = el('div', 'avatar-popup-panel');
  var doneAv = el('div', 'avatar-popup-avatar is-free');
  doneAv.appendChild(picture(img + 'avatar_finish.png'));
  var doneBody = el('div', 'avatar-popup-body is-finish');
  var doneText = el('p', 'avatar-popup-sub');
  var doneBtn = el('button', 'card-btn is-popup avatar-popup-next');
  doneBtn.type = 'button';
  doneBody.appendChild(doneText);
  doneBody.appendChild(doneBtn);
  donePanel.appendChild(doneAv);
  donePanel.appendChild(doneBody);
  doneLayer.appendChild(donePanel);
  main.appendChild(doneLayer);

  var pages = (page.finish && page.finish.pages) || [];
  var doneIdx = 0;
  var lastBtn = null;
  core.trapModalKey(infoLayer, function () { infoBtn.click(); });
  core.trapModalKey(doneLayer, function () { doneBtn.click(); });
  function showDone() {
    var p = pages[doneIdx];
    if (!p) { core.go(page.next, { silent: true }); return; }
    lines(doneText, p.text);
    doneBtn.textContent = p.btn || '다음';
    doneBtn.classList.toggle('is-arrow', p.btn === '→');
    doneLayer.classList.remove('is-off');
    if (core.usedKeyboard()) doneBtn.focus();
  }

  doneBtn.addEventListener('click', function () {
    if (doneIdx < pages.length - 1) {
      core.playClick();
      doneIdx += 1;
      showDone();
      return;
    }
    core.go(page.next);
  });

  infoBtn.addEventListener('click', function () {
    core.playClick();
    infoLayer.classList.add('is-off');
    if (found === items.length) {
      showDone();
    } else {
      var nextObj = main.querySelector('.hunt-obj:not(.is-found)');
      core.restoreFocus(nextObj || lastBtn, main);
    }
  });

  items.forEach(function (it) {
    var btn = el('button', 'hunt-obj' + (it.fill ? ' is-fill' : ''));
    btn.type = 'button';
    btn.dataset.key = it.key;
    btn.setAttribute('aria-label', it.label || it.title || '');
    btn.style.left = it.x + 'px';
    btn.style.top = it.y + 'px';
    btn.appendChild(picture(it.img));
    btn.addEventListener('click', function () {
      if (btn.classList.contains('is-found')) return;
      core.playClick();
      lastBtn = btn;
      btn.classList.add('is-found');
      found += 1;
      var t = it.title != null ? it.title : page.infoTitle;
      infoTitle.style.display = t ? '' : 'none';
      infoTitle.textContent = t || '';
      lines(infoText, it.text);
      infoLayer.classList.remove('is-off');
      infoTitle.classList.remove('is-small');
      if (infoTitle.offsetHeight > (parseFloat(getComputedStyle(infoTitle).lineHeight) || 100) * 1.5) infoTitle.classList.add('is-small');
      if (core.usedKeyboard()) infoBtn.focus();
    });
    main.appendChild(btn);
  });
  if (core.editMode && /[?&]finish(=|&|$)/.test(location.search) && pages.length) showDone();
};
