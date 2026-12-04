(function () {
  var Core = window.Core;
  if (!Core) return;

  function findLesson() {
    var data = window.GLOSSARY_DATA;
    if (!data || !Array.isArray(data.lessons)) return null;
    var p = location.pathname.replace(/\\/g, '/').toLowerCase();
    for (var i = 0; i < data.lessons.length; i++) {
      var l = data.lessons[i];
      if (l && l.pathPrefix && p.indexOf(l.pathPrefix.toLowerCase()) !== -1) {
        return l;
      }
    }
    return null;
  }

  function createGlossary(stageEl, lesson, triggerEl) {
    if (!stageEl || !lesson || !Array.isArray(lesson.terms) || !lesson.terms.length) return null;
    var el = Core.el;
    var commonImg = Core.legacy + 'img/common/';
    var selected = 0;
    var synth = window.speechSynthesis;
    var canSpeak = !!(synth && window.SpeechSynthesisUtterance);
    var utterance = null;
    var speechRun = 0;
    var audioEl = new Audio();

    var layer = el('div', 'glossary-layer is-off');
    layer.setAttribute('role', 'dialog');
    layer.setAttribute('aria-modal', 'true');
    layer.setAttribute('aria-label', lesson.label + ' 용어 설명');

    var modal = el('div', 'glossary-modal');
    function makeCloseBtn(label) {
      var btn = el('button', 'glossary-close');
      btn.type = 'button';
      btn.setAttribute('aria-label', label);
      var img = el('img');
      var base = commonImg + 'pop_btn_close';
      img.src = base + '.png';
      img.alt = '';
      btn.appendChild(img);
      btn.addEventListener('mouseenter', function () { img.src = base + '_over.png'; });
      btn.addEventListener('mouseleave', function () { img.src = base + '.png'; });
      btn.addEventListener('mousedown', function () { img.src = base + '_on.png'; });
      btn.addEventListener('mouseup', function () { img.src = base + '_over.png'; });
      btn.addEventListener('click', function () { img.src = base + '.png'; });
      return btn;
    }

    var head = el('div', 'glossary-head');
    head.appendChild(el('span', 'glossary-badge', lesson.label));
    head.appendChild(el('h2', 'glossary-title', '용어 설명'));
    var closeBtn = makeCloseBtn('용어 설명 닫기');
    head.appendChild(closeBtn);
    modal.appendChild(head);

    var frame = el('div', 'glossary-frame');
    var tabsBox = el('div', 'glossary-tabs');
    tabsBox.setAttribute('role', 'tablist');
    var tabBtns = [];
    lesson.terms.forEach(function (t, i) {
      var b = el('button', 'glossary-tab');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      var num = String(i + 1).padStart(2, '0');
      b.appendChild(el('i', null, num));
      b.appendChild(document.createTextNode(t.term));
      b.addEventListener('click', function () {
        Core.playClick();
        render(i);
      });
      tabsBox.appendChild(b);
      tabBtns.push(b);
    });
    frame.appendChild(tabsBox);

    var card = el('div', 'glossary-card');
    var media = el('div', 'glossary-media');

    var picCard = el('div', 'glossary-pic-card');
    var picArea = el('div', 'glossary-pic-area');
    var picImg = el('img');
    var picEmpty = el('div', 'glossary-pic-empty', '용어 그림 준비 중');
    picArea.appendChild(picImg);
    picArea.appendChild(picEmpty);
    picCard.appendChild(picArea);
    var picFoot = el('div', 'glossary-pic-foot');
    var zoomBtn = el('button', 'card-btn glossary-zoom-btn', '크게 보기');
    zoomBtn.type = 'button';
    picFoot.appendChild(zoomBtn);
    picCard.appendChild(picFoot);
    media.appendChild(picCard);

    var signBox = el('div', 'glossary-sign-box');
    signBox.appendChild(el('div', 'glossary-sign-head', '수어로 알아봐요'));
    var signBody = el('div', 'glossary-sign-body');
    var signEmpty = el('span', null, '수어 영상 준비 중');
    var signVideo = el('video');
    signVideo.controls = true;
    signVideo.playsInline = true;
    signVideo.preload = 'metadata';
    signVideo.hidden = true;
    signBody.appendChild(signEmpty);
    signBody.appendChild(signVideo);
    signBox.appendChild(signBody);
    media.appendChild(signBox);
    card.appendChild(media);

    var defBox = el('div', 'glossary-def');
    var spkBtn = el('button', 'card-btn glossary-spk');
    spkBtn.type = 'button';
    spkBtn.setAttribute('aria-label', '설명 듣기');
    var spkImg = el('img');
    spkImg.src = commonImg + 'icon_speaker.png';
    spkImg.alt = '';
    spkBtn.appendChild(spkImg);
    var defText = el('p', 'glossary-def-text');
    defBox.appendChild(spkBtn);
    defBox.appendChild(defText);
    card.appendChild(defBox);

    frame.appendChild(card);
    modal.appendChild(frame);
    layer.appendChild(modal);

    // 크게 보기 서브 모달
    var zoomLayer = el('div', 'glossary-zoom-layer is-off');
    zoomLayer.setAttribute('role', 'dialog');
    zoomLayer.setAttribute('aria-modal', 'true');
    zoomLayer.setAttribute('aria-label', '그림 크게 보기');
    var zoomModal = el('div', 'glossary-zoom-modal');
    var zoomHead = el('div', 'glossary-head');
    var zoomTitle = el('h2', 'glossary-title');
    var zoomClose = makeCloseBtn('크게 보기 닫기');
    zoomHead.appendChild(zoomTitle);
    zoomHead.appendChild(zoomClose);
    var zoomBody = el('div', 'glossary-zoom-body');
    var zoomImg = el('img');
    zoomBody.appendChild(zoomImg);
    zoomModal.appendChild(zoomHead);
    zoomModal.appendChild(zoomBody);
    zoomLayer.appendChild(zoomModal);

    stageEl.appendChild(layer);
    stageEl.appendChild(zoomLayer);

    function stopAudio() {
      speechRun++;
      if (utterance && synth) {
        synth.cancel();
        utterance = null;
      }
      audioEl.pause();
      try { audioEl.currentTime = 0; } catch (e) {}
      if (!signVideo.paused) signVideo.pause();
      spkBtn.classList.remove('is-on');
      spkBtn.setAttribute('aria-label', '설명 듣기');
    }

    function render(idx) {
      stopAudio();
      selected = idx;
      var term = lesson.terms[idx];
      tabBtns.forEach(function (b, i) {
        b.classList.toggle('is-active', i === idx);
        b.setAttribute('aria-selected', String(i === idx));
      });
      if (term.illustration) {
        picImg.src = commonImg + term.illustration;
        picImg.alt = term.illustrationAlt || term.term;
        picImg.hidden = false;
        picEmpty.hidden = true;
        zoomBtn.hidden = false;
      } else {
        picImg.removeAttribute('src');
        picImg.hidden = true;
        picEmpty.hidden = false;
        zoomBtn.hidden = true;
      }
      if (term.signVideo) {
        signVideo.src = term.signVideo;
        signVideo.hidden = false;
        signEmpty.hidden = true;
      } else {
        signVideo.removeAttribute('src');
        signVideo.hidden = true;
        signEmpty.hidden = false;
      }
      defText.textContent = term.definition || '';
    }

    function speakCurrent() {
      if (spkBtn.classList.contains('is-on')) {
        Core.playClick();
        stopAudio();
        return;
      }
      Core.playClick();
      stopAudio();
      var term = lesson.terms[selected];
      if (term.ttsAudio) {
        audioEl.src = term.ttsAudio;
        spkBtn.classList.add('is-on');
        spkBtn.setAttribute('aria-label', '설명 정지');
        audioEl.onended = function () { stopAudio(); };
        audioEl.play().catch(function () { stopAudio(); });
        return;
      }
      if (!canSpeak) return;
      var run = ++speechRun;
      var text = term.term + '. ' + (term.definition || '');
      utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ko-KR';
      utterance.rate = 0.95;
      var voices = synth.getVoices().filter(function (v) { return /^ko([-_]|$)/i.test(v.lang); });
      if (voices.length) {
        voices.sort(function (a, b) {
          var sa = (/natural|neural/i.test(a.name) ? 100 : 0) + (a.default ? 5 : 0);
          var sb = (/natural|neural/i.test(b.name) ? 100 : 0) + (b.default ? 5 : 0);
          return sb - sa;
        });
        utterance.voice = voices[0];
      }
      spkBtn.classList.add('is-on');
      spkBtn.setAttribute('aria-label', '설명 정지');
      utterance.onend = function () { if (run === speechRun) stopAudio(); };
      utterance.onerror = function () { if (run === speechRun) stopAudio(); };
      synth.speak(utterance);
    }

    spkBtn.addEventListener('click', speakCurrent);

    zoomBtn.addEventListener('click', function () {
      var term = lesson.terms[selected];
      if (!term.illustration) return;
      Core.playClick();
      stopAudio();
      zoomTitle.textContent = term.term + ' 설명 그림';
      zoomImg.src = commonImg + term.illustration;
      zoomImg.alt = term.illustrationAlt || term.term;
      zoomLayer.classList.remove('is-off');
      zoomClose.focus();
    });

    function closeZoom() {
      Core.playClick();
      zoomLayer.classList.add('is-off');
      zoomBtn.focus();
    }
    zoomClose.addEventListener('click', closeZoom);
    zoomLayer.addEventListener('click', function (e) { if (e.target === zoomLayer) closeZoom(); });

    function open() {
      render(0);
      layer.classList.remove('is-off');
      closeBtn.focus();
    }

    function close() {
      Core.playClick();
      stopAudio();
      zoomLayer.classList.add('is-off');
      layer.classList.add('is-off');
      if (triggerEl && triggerEl.isConnected) triggerEl.focus();
    }

    closeBtn.addEventListener('click', close);
    layer.addEventListener('click', function (e) { if (e.target === layer) close(); });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!zoomLayer.classList.contains('is-off')) closeZoom();
      else if (!layer.classList.contains('is-off')) close();
    });

    return { open: open, close: close };
  }

  Core.glossary = {
    findLesson: findLesson,
    create: createGlossary
  };
})();
