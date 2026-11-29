Core.apps.gemini = {
  cls: 'gm-phone',
  create: function (data, core) {
    var I = core.icon;
    var SVG = {
      gemini: '<svg viewBox="0 0 100 100" style="fill:url(#gstar)"><path d="M50 4C54 30 70 46 96 50C70 54 54 70 50 96C46 70 30 54 4 50C30 46 46 30 50 4Z"/></svg>',
      tempChat: '<svg viewBox="0 0 24 24"><circle cx="7" cy="6.07" r="1.2" fill="currentColor" stroke="none"/><circle cx="4.07" cy="9" r="1.2" fill="currentColor" stroke="none"/><circle cx="3" cy="13" r="1.2" fill="currentColor" stroke="none"/><circle cx="4.07" cy="17" r="1.2" fill="currentColor" stroke="none"/><circle cx="7" cy="19.93" r="1.2" fill="currentColor" stroke="none"/><circle cx="11" cy="21" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="19.93" r="1.2" fill="currentColor" stroke="none"/><circle cx="17.93" cy="17" r="1.2" fill="currentColor" stroke="none"/><path d="M9.5 15.8l.8-3.4 8-8a1.8 1.8 0 012.5 0 1.8 1.8 0 010 2.5l-8 8z"/></svg>',
      avatarG: '<svg class="gc-avatar" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#d3d6db" stroke="none"/><circle cx="12" cy="10" r="3.2" fill="#fff" stroke="none"/><path d="M5.8 18.2c1.2-3 3.6-4.2 6.2-4.2s5 1.2 6.2 4.2" fill="#fff" stroke="none"/></svg>',
      micG: '<svg class="gc-mic" viewBox="0 0 24 24"><rect x="9" y="2.5" width="6" height="11.5" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5v3.5M9 21h6"/></svg>',
      voice: '<svg viewBox="0 0 24 24"><path d="M7 9v6M12 5.5v13M17 8v8" stroke-width="2.2"/></svg>',
      sendUp: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
      menuEq: '<svg viewBox="0 0 24 24"><path d="M4 9h16M4 15h16"/></svg>',
      msg: '<svg viewBox="0 0 24 24"><path d="M7 4h10a3.5 3.5 0 013.5 3.5v8a3.5 3.5 0 01-3.5 3.5H3.5V7.5A3.5 3.5 0 017 4z"/><path d="M8 10h8M8 14h5"/></svg>',
      battery: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="15.5" height="12" rx="4.5"/><path d="M21.5 10.5v3"/></svg>',
      sendBox: '<svg viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="4.5"/><path d="M12 15v-6.5M9 11.5l3-3 3 3"/></svg>',
      menuSpark: '<svg viewBox="0 0 24 24"><g fill="currentColor" stroke="none"><rect x="3" y="4" width="18" height="2.5"/><rect x="3" y="10.75" width="18" height="2.5"/><rect x="3" y="17.5" width="10" height="2.5"/><path d="M18.5 15C18.5 18 20 19.5 23 19.5C20 19.5 18.5 21 18.5 24C18.5 21 17 19.5 14 19.5C17 19.5 18.5 18 18.5 15Z"/></g></svg>',
      userFill: core.icons.userFill,
      micFill: '<svg viewBox="0 0 24 24"><rect x="9" y="2" width="6" height="12.5" rx="3" fill="currentColor" stroke="none"/><path d="M4.8 11.5c0 4.2 3 7 7.2 7s7.2-2.8 7.2-7M12 18.5v3.2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
      lensCam: '<svg viewBox="0 0 24 24"><path d="M3 12.5V9a4 4 0 014-4h10a4 4 0 014 4v3.5M3 16.5v.5a4 4 0 004 4h6.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="9.2" y="2" width="5.6" height="3.4" rx="1" fill="currentColor" stroke="none"/><circle cx="11.5" cy="12.3" r="3.2" fill="currentColor" stroke="none"/><circle cx="19" cy="18.8" r="2.4" fill="currentColor" stroke="none"/></svg>',
      searchBold: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>',
      googleLogo: '<svg aria-label="Google" role="img" viewBox="0 0 272 92"><path d="M31.32 70.33c17.65.17 29.67-11.68 29.67-29.92q.01-2.29-.43-5.08H31.2v8.76h20.6c-1.1 11.47-9.18 17.44-20.27 17.44-12.44 0-21.96-9.35-21.96-22.94 0-13.41 9.1-22.77 21.96-22.77 6.48 0 11.26 2 16.04 6.9l6.14-6.43c-5.38-6.3-13.16-9.31-22.3-9.31C13.7 6.98 0 20.27 0 38.46c0 17.4 13.25 31.7 31.32 31.87" fill="#3186FF"></path><path d="M88.2 70.33c13.2 0 22.77-9.69 22.77-23.15 0-13.2-9.35-22.98-22.77-22.98-12.7 0-22.68 9.02-22.68 22.98 0 13.33 9.43 23.15 22.68 23.15m0-8.04c-8.04 0-13.67-6.6-13.67-15.1s5.93-14.95 13.67-14.95c8.17 0 13.67 6.6 13.67 14.94 0 8.64-5.63 15.11-13.67 15.11" fill="#FC413D"></path><path d="M137.42 70.33c13.29 0 22.77-9.73 22.77-23.15 0-13.2-9.35-22.98-22.77-22.98-12.7 0-22.68 9.02-22.68 22.98 0 13.33 9.43 23.15 22.68 23.15m0-8.04c-8.04 0-13.67-6.6-13.67-15.1s5.93-14.95 13.67-14.95c8.17 0 13.67 6.6 13.67 14.94 0 8.64-5.63 15.11-13.67 15.11" fill="#FFBE00"></path><path d="M185.37 88.57q21.51 0 21.5-24.63V25.77h-8.8v5.37h-.17c-2.75-4.27-7.96-6.68-13.84-6.68-12.7 0-20.44 9.69-20.44 22.6 0 12.86 7.53 22.34 20.78 22.34 6.52 0 11.34-3.72 13.37-6.77h.3v3.94c0 8.67-4.49 13.8-12.82 13.8-5.46 0-9.1-3.01-11.77-8.05l-7.96 3.52c4.2 8.84 10.16 12.73 19.85 12.73m0-27.55c-7.74 0-12.7-5.71-12.7-14.22 0-8.2 4.92-14.13 12.75-14.13s12.65 5.5 12.65 14.09c0 8.68-5.08 14.26-12.7 14.26" fill="#3186FF"></path><path d="M222.91 8.33h-9.22v60.6h9.22z" fill="#00AF57"></path><path d="M250.17 70.25a22.1 22.1 0 0 0 19-10.54l-6.86-4.49c-3 4.2-7.1 6.6-11.72 6.6a13.6 13.6 0 0 1-11.93-7.23l30.93-13.12a20 20 0 0 0-.84-3.22c-3.69-9.48-10.12-13.8-18.8-13.8-13.24 0-22.25 9.66-22.25 23.03 0 13.67 9.47 22.77 22.47 22.77m-13.5-22.81v-.51c0-8.76 5.03-14.64 12.95-14.64 3.76 0 7.15 1.69 9.44 5.67z" fill="#FC413D"></path></svg>',
      searchAi: '<svg viewBox="0 0 24 24"><path d="M12.5 4.5A7 7 0 1 0 14 16.83L18.59 21.41C18.98 21.8 19.61 21.8 20 21.41C20.39 21.02 20.39 20.39 20 20L15.41 15.41A6.98 6.98 0 0 0 16.5 11.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(17.5 6.5) scale(1.45) translate(-17.5 -6.5)" d="M17.5 3.5C17.5 5.5 18.5 6.5 20.5 6.5C18.5 6.5 17.5 7.5 17.5 9.5C17.5 7.5 16.5 6.5 14.5 6.5C16.5 6.5 17.5 5.5 17.5 3.5Z" fill="currentColor" stroke="none"/></svg>',
      waveG: '<svg viewBox="0 0 24 24"><path d="M3 10v4M7.5 6v12M12 3.5v17M16.5 6v12M21 10v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="butt"/></svg>',
      bellG: '<svg viewBox="0 0 24 24"><path d="M6.2 17.4V11a5.8 5.8 0 0 1 11.6 0v6.4M3 17.4h18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="12" cy="3.6" r="1.4" fill="currentColor" stroke="none"/><path d="M9.6 19.6h4.8a2.4 2.4 0 0 1-4.8 0z" fill="currentColor" stroke="none"/></svg>',
      histG: '<svg viewBox="0 0 24 24"><path d="M12 7v5l3.5 3.5M12 3a9 9 0 1 0 0 18" fill="none" stroke="currentColor" stroke-width="2"/><g fill="currentColor" stroke="none"><circle cx="12" cy="3" r="1"/><circle cx="18.36" cy="5.64" r="1"/><circle cx="21" cy="12" r="1"/><circle cx="18.36" cy="18.36" r="1"/><circle cx="12" cy="21" r="1"/></g></svg>',
      arrowDownFat: '<svg viewBox="0 0 70 46"><path d="M22 3h26v20h14L35 43 8 23h14z" fill="#fff" stroke="#1b1738" stroke-width="4" stroke-linejoin="round"/></svg>'
    };
    var ACTS = {
      text: [I('thumb'), I('thumbDown'), I('refresh'), I('out'), I('copy'), I('dotsH'), I('speakerWave')],
      pic: [I('thumb'), I('thumbDown'), I('refresh'), I('out'), I('dotsH')],
      live: [I('thumb'), I('thumbDown'), I('out'), I('copy'), I('dotsH')]
    };
    var refs = {};

    function setHit(node, key, hot) {
      if (!node) return;
      Array.prototype.slice.call(node.children).forEach(function (n) { if (n.tagName === 'HIT-PAD') n.remove(); });
      if (key) {
        node.dataset.hit = key;
        core.hitPad(node, key, hot);
      } else {
        delete node.dataset.hit;
      }
    }

    function setInput(v) {
      refs.inputText.textContent = v || 'Gemini에게 물어보세요';
      refs.inputText.classList.toggle('is-ph', !v);
      refs.input.classList.toggle('has-text', !!v);
    }

    function para(s) {
      return '<p>' + String(s).split('\n').join('</p><p>') + '</p>';
    }

    function actsHtml(kind) {
      return '<div class="gc-acts">' + (ACTS[kind || 'text'] || ACTS.text).join('') + '</div><p class="gc-disc">Gemini는 AI이며 실수를 할 수 있습니다.</p>';
    }

    function buildMsg(m) {
      if (m.role === 'me') {
        return '<div class="gc-me">' + m.text + '</div>';
      }
      if (m.think) {
        return '<div class="gc-ai"><span class="gc-think"><i></i><i></i><i></i></span></div>';
      }
      if (m.picGen) {
        return '<div class="gc-ai"><div class="gc-status"><i></i>이미지를 만들고 있습니다</div><div class="gc-pic is-gen"></div></div>';
      }
      if (m.pic) {
        return '<div class="gc-ai"><div class="gc-pic' + (m.hit ? ' is-hit' : '') + '"' + (m.hit ? ' data-hit="' + m.hit + '"' : '') + '><img src="' + m.pic + '" alt=""></div>' + actsHtml('pic') + '</div>';
      }
      var body = m.html != null ? m.html : para(m.text || '');
      var acts = m.acts === false ? '' : actsHtml(m.acts || 'text');
      return '<div class="gc-ai">' + body + acts + '</div>';
    }

    return {
      refs: refs,
      svg: SVG,
      actsHtml: actsHtml,
      para: para,
      setInput: setInput,
      build: function (screen, frame) {
        var defs = '<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="gstar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fb4b4b"/><stop offset=".25" stop-color="#f6b40e"/><stop offset=".5" stop-color="#3b82f6"/><stop offset=".8" stop-color="#2f7df6"/><stop offset="1" stop-color="#12b866"/></linearGradient></defs></svg>';
        var appCls = 'app-icon' + (data.homeDark ? ' is-dark' : '') + (data.homeIconHit ? ' is-static' : '');
        var home = '<div class="app-home is-purple gm-home">' +
          '<button type="button" class="' + appCls + '"' + (data.homeIconHit ? '' : ' data-hit="app"') + ' aria-label="Gemini 앱">' +
          '<i' + (data.homeIconHit ? ' data-hit="app"' : '') + '>' + SVG.gemini + '</i>Gemini</button></div>';

        var liveStart = data.hasLive ? '<div class="gc gm-live-start">' +
          '<div class="gc-top">' + SVG.menuEq + '<span class="gc-model">Gemini <b>Flash</b><i class="gm-dot"></i>' + I('chev') + '</span><span class="is-gap"></span>' + SVG.tempChat + '</div>' +
          '<div class="gc-hello">' + SVG.gemini + '안녕하세요.<br>시작해 볼까요?</div>' +
          '<div class="gm-live-input">' + I('plus') + '<span class="is-gap">Gemini에게 물어보세요</span>' + SVG.micG + '<span class="gc-wave" data-hit="live">' + SVG.voice + '</span></div>' +
          '</div>' : '';

        var live = data.hasLive ? '<div class="gc gm-live">' +
          '<div class="gc-top">' + SVG.menuEq + '<span class="is-gap"></span>' + SVG.msg + I('dotsH') + '</div>' +
          '<div class="gc-hello">' + SVG.gemini + '안녕하세요.<br>시작해 볼까요?</div>' +
          '<div class="gm-ctl"><i>' + SVG.battery + '</i><i>' + SVG.sendBox + '</i><b></b><i>' + I('mic') + '</i><i>' + I('x') + '</i></div>' +
          '</div>' : '';

        var chat = '<div class="gc gc-chat gm-chat">' +
          '<div class="gc-top"><span class="gc-menu">' + I('menuHalf') + '</span><span class="gc-model">Gemini <b>자동 모드</b>' + I('chev') + '</span><span class="is-gap"></span>' +
          '<span class="t-empty">' + SVG.tempChat + SVG.avatarG + '</span>' +
          '<span class="t-talk">' + I('compose') + I('dotsH') + '</span></div>' +
          '<div class="gc-hello">' + SVG.gemini + '무엇이 궁금하세요?</div>' +
          '<div class="gc-msgs"></div>' +
          '<div class="gc-input">' + I('plus') + '<span class="is-gap is-ph">Gemini에게 물어보세요</span>' + SVG.micG +
          '<span class="gc-wave">' + SVG.voice + '</span><span class="gc-stop"><i></i></span>' +
          '<button type="button" class="gc-send" aria-label="보내기">' + SVG.sendUp + '</button></div>' +
          core.kbdCj() +
          '</div>';

        var chrome = data.hasExtras ? '<div class="v-chrome">' +
          '<div class="ch-bar"><span>' + I('x') + '</span><span>' + I('chev') + '</span><div class="ch-t"><b>news.example.com</b><small>news.example.com/error/404</small></div><span>' + I('share') + '</span><span>' + I('dotsV') + '</span></div>' +
          '<div class="ch-body"><div class="ch-ex">!</div><p>기사 정보를<br>찾을 수 없습니다.</p></div>' +
          '</div>' : '';

        var rc = data.hasExtras ? '<div class="v-rc"><div class="rc">' +
          '<div class="rc-card c1" data-hit="rcGem"><div class="rc-ic">' + SVG.gemini + '</div><div class="ln" style="top:70px"></div><div class="ln" style="top:100px;right:90px"></div><div class="ci"></div></div>' +
          '<div class="rc-card c2" data-hit="rcGoogle"><div class="rc-ic"><img src="' + (data.googleIcon || '') + '" alt=""></div><div class="ln" style="top:70px"></div><div class="ln" style="top:100px;right:90px"></div><div class="ci"></div></div>' +
          '</div></div>' : '';

        var newsHtml = (data.news || []).map(function (t, i) {
          var p = t.split('|');
          return '<div class="gg-item"><small>' + p[0] + '</small><p>' + p[1] + '</p><div class="th"><img src="' + (data.newsImgPrefix || '') + (i + 1) + '.jpg" alt=""></div></div>';
        }).join('');

        var gg = data.hasExtras ? '<div class="v-gg" data-g="home"><div class="gg">' +
          '<div class="gg-top">' + SVG.menuSpark + '<div class="gg-toplogo">' + SVG.googleLogo + '</div><div class="gg-av">' + SVG.userFill + '</div></div>' +
          '<div class="gg-logo" data-g-show="home">' + SVG.googleLogo + '</div>' +
          '<div class="gg-bar" data-g-show="home" data-hit="ggBar"><span>검색</span><b>' + SVG.micFill + SVG.lensCam + '</b></div>' +
          '<div class="gg-chips" data-g-show="home"><span>' + SVG.searchAi + ' AI 모드</span><span>' + SVG.waveG + '</span></div>' +
          '<div class="gg-bar is-active is-plain" data-g-show="search" style="top:66px">' + I('plus') + '<span class="gg-typed">Google에 물어보기</span><b class="gg-icons">' + SVG.micFill + SVG.lensCam + '</b></div>' +
          '<div class="gg-web" data-g-show="search">' + SVG.searchBold + '<p>웹 검색</p></div>' +
          '<div class="gg-bar is-active" data-g-show="none" style="top:130px">' + I('search') + '<span>' + (data.ggNoneQuery || '') + '</span><b>' + SVG.micFill + SVG.lensCam + '</b></div>' +
          '<div class="gg-bar is-active" data-g-show="list" style="top:130px">' + I('search') + '<span>' + (data.ggListQuery || '') + '</span><b>' + SVG.micFill + SVG.lensCam + '</b></div>' +
          '<div class="gg-tabs" data-g-show="none list"><span>AI 모드</span><span>전체</span><span>쇼핑</span><span>이미지</span><span class="is-on">뉴스</span><span>동영상</span></div>' +
          '<div class="gg-none" data-g-show="none">검색어와 일치하는 뉴스 검색 결과가 없습니다.</div>' +
          '<div class="gg-list" data-g-show="list">' + newsHtml + '</div>' +
          '<div class="gg-nav"><div class="on"><b>' + I('home') + '</b>홈</div><div><b>' + I('search') + '</b>검색</div><div><b>' + SVG.bellG + '</b>알림</div><div><b>' + SVG.histG + '</b>활동</div></div>' +
          '</div>' + core.kbdCj().replace('class="kbd-cj"', 'class="kbd-cj is-search"') +
          '<button type="button" class="gg-go" data-hit="go" aria-label="검색"></button></div>' : '';

        screen.insertAdjacentHTML('beforeend', defs + home + liveStart + live + chat + chrome + rc + gg);
        refs.frame = frame;
        refs.screen = screen;
        refs.chat = screen.querySelector('.gm-chat');
        refs.msgs = screen.querySelector('.gc-msgs');
        refs.input = screen.querySelector('.gc-input');
        refs.inputText = refs.input.querySelector('.is-gap');
        refs.send = screen.querySelector('.gc-send');
        refs.rc = screen.querySelector('.rc');
        refs.gg = screen.querySelector('.v-gg');
        if (refs.gg) {
          refs.ggBarSearch = refs.gg.querySelector('.gg-bar[data-g-show="search"]');
          refs.ggTyped = refs.gg.querySelector('.gg-typed');
          refs.ggIcons = refs.gg.querySelector('.gg-icons');
        }
      },
      render: function (ctx) {
        var s = ctx.step;
        var c = s.chat || {};
        var view = s.screen || 'chat';
        refs.frame.dataset.view = view;
        refs.frame.classList.toggle('is-talk', !!c.talk);
        refs.frame.classList.toggle('is-wait', !!c.wait);
        refs.frame.classList.toggle('is-live-answer', !!s.liveAnswer);
        var hasKb = view === 'chat' ? !!c.kb : (view === 'gg' && s.g === 'search');
        refs.screen.classList.toggle('has-kb', hasKb);
        if (view === 'chat') {
          refs.input.classList.toggle('is-focus', !!c.kb || !!c.focus);
          setInput(c.input || '');
          refs.msgs.innerHTML = (c.log || []).map(buildMsg).join('');
          refs.msgs.scrollTop = refs.msgs.scrollHeight;
          setHit(refs.input, c.inputHit, ctx.page.hot);
          setHit(refs.send, c.sendHit, ctx.page.hot);
          if (c.imgHit) {
            var pic = refs.msgs.querySelector('.gc-pic[data-hit="' + c.imgHit + '"]');
            if (pic) core.hitPad(pic, c.imgHit, ctx.page.hot);
          }
          if (c.srcHit) {
            var chip = refs.msgs.querySelector('.gc-answer-src');
            if (chip) setHit(chip, c.srcHit, ctx.page.hot);
          }
        }
        if (view === 'rc' && refs.rc) {
          refs.rc.classList.toggle('is-google', s.rc === 'google');
        }
        if (view === 'gg' && refs.gg) {
          refs.gg.dataset.g = s.g || 'home';
          if (s.g === 'search') {
            refs.ggTyped.textContent = s.ggTyped || 'Google에 물어보기';
            refs.ggBarSearch.classList.toggle('is-typed', !!s.ggTyped);
            refs.ggIcons.style.visibility = s.ggTyped ? 'hidden' : '';
          }
        }
        var navI = refs.screen.querySelector('.phone-nav i');
        setHit(navI, s.navHit, ctx.page.hot);
      }
    };
  }
};
