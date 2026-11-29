Core.apps.sullivan = {
  cls: 'slv',
  create: function (data, core) {
    var I = {
      menu: core.icons.menu,
      slvInfo: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.2"/><path d="M12 11v6"/><circle cx="12" cy="7.7" r="1" fill="currentColor" stroke="none"/></svg>',
      slvAi: '<svg viewBox="0 0 24 24"><circle cx="12" cy="4.8" r="2.3"/><circle cx="5.2" cy="17.6" r="2.3"/><circle cx="18.8" cy="17.6" r="2.3"/><path d="M12 7.1v5M12 12.1l-5.1 3.7M12 12.1l5.1 3.7"/></svg>',
      slvTt: '<svg viewBox="0 0 24 24"><text x="2.2" y="19" font-size="19" font-weight="800" font-style="italic" font-family="Arial, sans-serif" fill="currentColor" stroke="none">T</text><text x="13.6" y="19" font-size="12" font-weight="800" font-style="italic" font-family="Arial, sans-serif" fill="currentColor" stroke="none">t</text></svg>',
      slvFace: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12.6" r="8.6"/><path d="M5.2 9.6C8 9.2 10.6 7.6 12 4.6c.8 2.3 3.6 4.4 6.8 5"/><path d="M9.3 13.4h.01M14.7 13.4h.01" stroke-width="2.4"/><path d="M10 16.4c1.2 1 2.8 1 4 0"/></svg>',
      slvLogo: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="22" fill="#2e66a8"/><path d="M24 2a22 22 0 000 44z" fill="#f2cf5b"/><path d="M28 10c8 1 12 6 12 12 0 3-1.600 5-3.400 6.200V33c0 3-3 5-6.600 5" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round"/></svg>',
      slvDescribe: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M4.4 16.6l4.6-5.2 3 3.1 2.2-2.3 5.4 5.4"/><circle cx="15.6" cy="8.6" r="1.8"/></svg>',
      slvCamera: '<svg viewBox="0 0 24 24"><path fill="currentColor" stroke="none" fill-rule="evenodd" d="M8.2 6l1.3-2h5l1.3 2H19a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2zM12 9.2a4 4 0 100 8 4 4 0 000-8z"/></svg>',
      slvSave: '<svg viewBox="0 0 24 24"><path d="M12 4v10M8 10.4l4 4 4-4"/><path d="M4.6 14.4v3.6a2 2 0 002 2h10.8a2 2 0 002-2v-3.6"/></svg>',
      slvNote: '<svg viewBox="0 0 24 24"><path d="M12 3.6v11M7.4 10.6l4.6 4.6 4.6-4.6M5 20h14" stroke-width="2.3"/></svg>'
    };
    function ic(name) {
      return I[name] || core.icon(name);
    }
    var ACTS = [['slvCamera', '추가 촬영'], ['slvSave', '이미지 저장'], ['share', '공유'], ['slvNote', '노트저장']];
    var MODES = data.modes || [];
    var refs = {};

    return {
      refs: refs,
      modes: MODES,
      build: function (screen, frame) {
        screen.classList.add('slv-app');
        screen.insertAdjacentHTML('beforeend',
          '<div class="slv-top">' + ic('menu') + ic('slvInfo') + '</div>' +
          '<div class="slv-cam"><div class="slv-lens"><img src="" alt=""></div><div class="slv-grid"></div>' +
          '<div class="slv-wall" style="background-image:url(\'' + (data.wall || '') + '\')"></div>' +
          '<div class="slv-frame slv-hide"></div><div class="slv-flash"></div><span class="slv-campt" data-hit="cam"></span></div>' +
          '<div class="slv-tabs">' +
          '<button type="button" class="slv-tab" data-m="0">' + ic('slvAi') + 'AI 모드</button>' +
          '<button type="button" class="slv-tab" data-m="1">' + ic('slvTt') + '문자 인식</button>' +
          '<button type="button" class="slv-tab" data-m="2">' + ic('slvFace') + '얼굴 인식</button></div>' +
          '<div class="slv-ctrl"><span class="slv-logo">' + ic('slvLogo') + '</span><span class="slv-shutter"></span>' +
          '<span class="slv-mic">' + ic('mic') + '</span><span class="slv-dots"><i></i><i></i><i></i></span></div>' +
          '<div class="slv-guide"><div class="slv-gcard"><span class="slv-gtitle"></span>' +
          '<button type="button" class="slv-gok" data-hit="ok">확인</button><div class="slv-gtext"></div></div></div>' +
          '<div class="slv-result"><div class="slv-rtop">' +
          '<button type="button" class="slv-back" data-hit="back" aria-label="뒤로">' + ic('back') + '</button>1/1 페이지</div>' +
          '<div class="slv-shot"><img src="" alt=""></div>' +
          '<div class="slv-card"><h4></h4><p></p></div>' +
          '<span class="slv-speak">' + ic('mic') + '</span><div class="slv-acts"></div></div>'
        );
        refs.frame = frame;
        refs.screen = screen;
        refs.cam = screen.querySelector('.slv-cam');
        refs.lensImg = screen.querySelector('.slv-lens img');
        refs.camFrame = screen.querySelector('.slv-frame');
        refs.flash = screen.querySelector('.slv-flash');
        refs.camPt = screen.querySelector('.slv-campt');
        refs.tabs = Array.prototype.slice.call(screen.querySelectorAll('.slv-tab'));
        refs.ctrl = screen.querySelector('.slv-ctrl');
        refs.shutter = screen.querySelector('.slv-shutter');
        refs.guide = screen.querySelector('.slv-guide');
        refs.gtitle = screen.querySelector('.slv-gtitle');
        refs.gok = screen.querySelector('.slv-gok');
        refs.gtext = screen.querySelector('.slv-gtext');
        refs.result = screen.querySelector('.slv-result');
        refs.back = screen.querySelector('.slv-back');
        refs.shot = screen.querySelector('.slv-shot img');
        refs.cardH4 = screen.querySelector('.slv-card h4');
        refs.cardP = screen.querySelector('.slv-card p');
        refs.acts = screen.querySelector('.slv-acts');
      },
      render: function (ctx) {
        var step = ctx.step;
        var m = step.mode || 0;
        var s = step.screen || 'pick';
        var d = MODES[m];
        if (!d) return;
        refs.frame.classList.toggle('is-drag', s === 'cam');
        refs.frame.classList.remove('is-down');
        refs.shutter.innerHTML = ic(d.icon);
        refs.ctrl.classList.toggle('is-face', m === 2);
        refs.cam.classList.toggle('is-wall', s === 'pick' || s === 'explain');
        refs.camFrame.classList.toggle('slv-hide', s !== 'cam');
        refs.guide.classList.toggle('is-on', s === 'explain');
        refs.result.classList.toggle('is-on', s === 'result');
        refs.tabs.forEach(function (b, i) {
          b.classList.toggle('is-on', i === m && s !== 'pick');
          b.classList.toggle('is-dim', i !== m);
          if (i === m && s === 'pick') b.dataset.hit = 'tab';
          else delete b.dataset.hit;
        });
        if (s === 'explain') {
          refs.gtitle.textContent = d.tab;
          refs.gtext.innerHTML = d.info.split(/(?<=\.)\s+/).map(function (t) { return '<p>' + t + '</p>'; }).join('');
        }
        if (s === 'result') {
          refs.shot.src = d.shot;
          refs.cardH4.innerHTML = ic(d.ticon) + d.title;
          refs.cardP.textContent = d.res;
          refs.acts.innerHTML = ACTS.slice(0, d.acts).map(function (a) { return '<span class="slv-act">' + ic(a[0]) + a[1] + '</span>'; }).join('');
        }
      }
    };
  }
};
