Templates.video = function (page, main, core) {
  var el = core.el;
  var ICON_ENTER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>';
  var ICON_EXIT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"></polyline><polyline points="20 10 14 10 14 4"></polyline><line x1="14" y1="10" x2="21" y2="3"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>';

  var box = el('div', 'video-box');
  var video = el('video', 'video-el');
  video.src = core.src(page.src);
  if (page.poster) video.poster = core.src(page.poster);
  if (page.preload) video.preload = page.preload;
  video.setAttribute('playsinline', '');
  video.tabIndex = 0;
  video.setAttribute('aria-label', '동영상 재생 또는 일시정지');
  var playBtn = el('div', 'video-play-btn');
  playBtn.tabIndex = 0;
  playBtn.setAttribute('role', 'button');
  playBtn.setAttribute('aria-label', '재생');
  var pauseBtn = el('div', 'video-pause-btn is-hidden');
  pauseBtn.tabIndex = 0;
  pauseBtn.setAttribute('role', 'button');
  pauseBtn.setAttribute('aria-label', '일시정지');
  pauseBtn.appendChild(el('i'));
  pauseBtn.appendChild(el('i'));
  var fsBtn = el('button', 'video-fs-btn');
  fsBtn.type = 'button';
  fsBtn.setAttribute('aria-label', '전체화면');
  fsBtn.innerHTML = ICON_ENTER;
  box.appendChild(video);
  box.appendChild(playBtn);
  box.appendChild(pauseBtn);
  box.appendChild(fsBtn);
  main.appendChild(box);

  var isPlaying = function () { return !video.paused && !video.ended; };
  var isFsNow = function () { return !!(document.fullscreenElement || document.webkitFullscreenElement); };

  var fsTimer = null;
  var hideFsUi = function () { clearTimeout(fsTimer); box.classList.remove('is-fs-ui'); };
  var showFsUi = function () {
    box.classList.add('is-fs-ui');
    clearTimeout(fsTimer);
    fsTimer = setTimeout(hideFsUi, 3000);
  };
  var syncIcon = function () {
    var fs = isFsNow();
    fsBtn.innerHTML = fs ? ICON_EXIT : ICON_ENTER;
    fsBtn.setAttribute('aria-label', fs ? '전체화면 나가기' : '전체화면');
    showFsUi();
  };
  box.addEventListener('pointerdown', showFsUi);
  box.addEventListener('mousemove', showFsUi);
  fsBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (isFsNow()) {
      (document.exitFullscreen || document.webkitExitFullscreen).call(document).catch(function () {});
    } else if (box.requestFullscreen) {
      box.requestFullscreen().catch(function () {});
    } else if (box.webkitRequestFullscreen) {
      box.webkitRequestFullscreen();
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    }
  });
  document.addEventListener('fullscreenchange', syncIcon);
  document.addEventListener('webkitfullscreenchange', syncIcon);
  showFsUi();

  var isTouch = false;
  var skipToggle = false;
  var hideTimer = null;
  var hidePause = function () {
    clearTimeout(hideTimer);
    if (isPlaying()) {
      pauseBtn.classList.remove('is-hidden');
      pauseBtn.classList.add('is-fade');
    } else {
      pauseBtn.classList.remove('is-fade');
      pauseBtn.classList.add('is-hidden');
    }
  };
  var showPauseTimed = function () {
    pauseBtn.classList.remove('is-hidden', 'is-fade');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(hidePause, 2000);
  };
  var markPointer = function (e) { isTouch = e.pointerType === 'touch'; };
  var bindKey = function (node) {
    node.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        node.click();
      }
    });
  };
  bindKey(video);
  bindKey(playBtn);
  bindKey(pauseBtn);

  playBtn.addEventListener('click', function (e) {
    core.playClick();
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
    if (e.detail === 0) video.focus();
  });
  pauseBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    core.playClick();
    video.pause();
    if (e.detail === 0) {
      playBtn.classList.remove('is-hidden');
      playBtn.focus();
      hidePause();
    }
  });
  video.addEventListener('click', function (e) {
    if (skipToggle) { skipToggle = false; return; }
    if (video.paused) {
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    } else {
      video.pause();
      if (e.detail === 0) {
        playBtn.classList.remove('is-hidden');
        playBtn.focus();
      }
    }
  });
  video.addEventListener('play', function () {
    playBtn.classList.add('is-hidden');
    if (isTouch || box.matches(':hover')) showPauseTimed();
    else hidePause();
  });
  video.addEventListener('pause', function () { playBtn.classList.remove('is-hidden'); hidePause(); });
  video.addEventListener('ended', function () { playBtn.classList.remove('is-hidden'); hidePause(); });
  box.addEventListener('pointerenter', markPointer);
  box.addEventListener('pointerdown', function (e) {
    markPointer(e);
    if (!isTouch) return;
    skipToggle = e.target === video && isPlaying() && pauseBtn.classList.contains('is-hidden');
    if (isPlaying()) showPauseTimed();
  });
  box.addEventListener('mouseenter', function () { if (!isTouch && isPlaying()) showPauseTimed(); });
  box.addEventListener('mousemove', function () { if (!isTouch && isPlaying()) showPauseTimed(); });
  box.addEventListener('mouseleave', hidePause);
  box.addEventListener('focusin', showFsUi);
  document.addEventListener('fullscreenchange', function () {
    if (isPlaying() && (isTouch || box.matches(':hover'))) showPauseTimed();
  });

  var next = el('button', 'card-btn is-start is-loose video-next');
  next.type = 'button';
  next.textContent = '다음';
  next.addEventListener('click', function () {
    core.go(page.next);
  });
  main.appendChild(next);
};
