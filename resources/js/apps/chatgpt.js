Core.apps.chatgpt = {
  cls: 'gpt',
  create: function (data, core) {
    var I = core.icon;
    var refs = {};
    var BARS = '<i style="height:6px"></i><i style="height:12px"></i><i style="height:16px"></i><i style="height:10px"></i><i style="height:5px"></i>';

    function head(extra) {
      return '<div class="gpt-head"><span class="gpt-round is-l">' + I('menuHalf') + '</span><span class="gpt-seg"><b>Chat</b><b>Work</b></span><span class="gpt-round is-r">' + I('chat') + '</span>' + (extra || '') + '</div>';
    }
    function escape(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function promptHtml(lines) {
      return lines.map(function (l) { return escape(l).replace(/\r?\n/g, '<br>'); }).join('<br>');
    }
    var CHAT = data.chat || null;
    var RES = data.result || { src: 'data:,', fallback: 'data:,' };
    var SVG = {
      camera: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 7l2-3h4l2 3"/></svg>',
      photo: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="15" cy="9" r="2"/><path d="M3 17l5-5 5 5"/></svg>',
      file: '<svg viewBox="0 0 24 24"><path d="M8 12l6-6a3 3 0 114 4l-8 8a5 5 0 01-7-7l7-7"/></svg>',
      plugin: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M16 12v1.5a2.5 2.5 0 005 0V12a9 9 0 10-3.5 7.1"/></svg>',
      more: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 13l4-4M5.5 17.5h13"/></svg>',
      back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
      upload: '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
      search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>'
    };
    var MENU = [['camera', '카메라'], ['photo', '사진'], ['file', '파일'], ['plugin', '플러그인'], ['more', '더 보기']];
    function tableHtml(t) {
      return '<table><tr>' + t.head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr>' +
        t.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
    }
    function attachHtml(key) {
      var a = CHAT.attach[key];
      if (a.kind === 'table') return '<div class="gpt-thumb">' + tableHtml(a) + '</div>';
      return '<div class="gpt-fc">' + I('pdf') + '<span class="gpt-fc-x">' + I('x') + '</span>' + a.label + '</div>';
    }
    function toolsHtml() {
      return '<div class="gpt-tools">' + I('copy') + I('thumbUp') + I('refresh') + '</div>';
    }
    function answerHtml(key) {
      return CHAT.answers[key].map(function (l) { return '<p>' + l + '</p>'; }).join('') + toolsHtml();
    }
    function logHtml(items) {
      return items.map(function (it) {
        if (it[0] === 'me') return '<div class="gpt-me">' + escape(CHAT.texts[it[1]]).replace(/\r?\n/g, ' ') + '</div>';
        if (it[0] === 'dot') return '<span class="gpt-dot"></span>';
        return '<div class="gpt-ai">' + (it[2] === 'open' ? '' : answerHtml(it[1])) + '</div>';
      }).join('');
    }
    function chatHtml(status) {
      var c = CHAT;
      var h = '<div class="gpt-chat">' +
        '<div class="gpt-head"><span class="gpt-round is-l">' + I('menuHalf') + '</span><span class="gpt-seg"><b>Chat</b><b>Work</b></span><span class="gpt-round is-r">' + I('chat') + '</span><span class="gpt-pill is-hide">' + I('compose') + I('dotsV') + '</span></div>' +
        '<div class="gpt-log"></div>' +
        '<div class="gpt-sugg is-hide"><span>' + I('photo') + '이미지나 스티커 만들어줘</span><span>' + I('penSlant') + '글쓰기</span></div>' +
        '<div class="gpt-bar is-start"><div class="gpt-file"></div><div class="prompt-preview"></div><div class="gpt-bar-row">' +
        '<button type="button" class="gpt-plus" data-hit="plus" aria-label="첨부">' + I('plus') + '</button><span class="gpt-ph"></span>' + I('mic', 'class="gpt-mic"') +
        '<button type="button" class="gpt-voice" aria-label="전송">' + BARS + '</button></div></div>' +
        '<div class="gpt-menu is-hide">' + MENU.filter(function (m) { return m[0] !== 'more' || c.menuMore; }).map(function (m) {
          return '<button type="button"' + (m[0] === 'photo' || m[0] === 'file' ? ' data-hit="' + m[0] + '"' : '') + '><i>' + SVG[m[0]] + '</i>' + m[1] + '</button>';
        }).join('') + '</div>' +
        core.kbdCj().replace('class="kbd-cj"', 'class="kbd-cj is-hide"');
      if (c.gallery) {
        h += '<div class="gpt-gallery is-hide"><div class="gpt-gallery-head">' + SVG.back + '최근 항목<span></span></div><div class="gpt-gallery-grid">' + c.gallery.map(function (g) {
          if (g.attach) return '<button type="button" data-hit="' + g.hit + '" aria-label="' + g.aria + '">' + attachHtml(g.attach) + '</button>';
          return '<button type="button" data-wrong="1" aria-label="' + g.aria + '">' + g.emoji + '</button>';
        }).join('') + '</div></div>';
      }
      h += '</div>';
      if (c.files) {
        h += '<div class="gpt-fsheet">' + status + '<span class="gpt-fs-x">' + I('x') + '</span><p class="gpt-fs-title">파일 추가</p><span class="gpt-fs-more">' + I('dotsV') + '</span>' +
          '<button type="button" class="gpt-fs-add is-hide" data-hit="add">추가</button>' +
          '<div class="gpt-fs-up">' + SVG.upload + '파일 업로드</div><p class="gpt-fs-lab">최근</p><div class="gpt-fs-files">' + c.files.map(function (f) {
            return '<button type="button" class="gpt-fs-file"' + (f.ok ? ' data-ok="1"' : '') + ' aria-label="' + f.aria + '">' + f.label + I('pdf', 'class="gpt-fs-pdf"') + '<span class="gpt-fs-radio"></span></button>';
          }).join('') + '</div><div class="gpt-fs-search">' + SVG.search + '라이브러리 검색</div></div>';
      }
      return h;
    }
    function setHit(node, key, ctx) {
      Array.prototype.slice.call(node.children).forEach(function (n) { if (n.tagName === 'HIT-PAD') n.remove(); });
      if (key) { node.dataset.hit = key; core.hitPad(node, key, ctx.page.hot); } else delete node.dataset.hit;
    }
    function renderChat(ctx) {
      var c = ctx.step.chat || {};
      var kb = !!c.kb;
      var talk = c.head === 'talk';
      refs.screen.classList.toggle('has-kb', kb);
      cr.seg.classList.toggle('is-hide', talk);
      cr.roundR.classList.toggle('is-hide', talk);
      cr.pill.classList.toggle('is-hide', !talk);
      cr.sugg.classList.toggle('is-hide', !c.sugg);
      cr.kbd.classList.toggle('is-hide', !kb);
      cr.bar.classList.toggle('is-start', !kb);
      cr.bar.classList.toggle('is-focus', !!c.focus);
      cr.bar.classList.toggle('has-file', !!c.file);
      cr.file.innerHTML = c.file ? attachHtml(c.file) : '';
      cr.input.textContent = c.text ? CHAT.texts[c.text] : '';
      cr.ph.textContent = c.ph || 'ChatGPT에게 물어보세요';
      var mode = c.voice || 'bars';
      cr.voice.className = 'gpt-voice' + (mode === 'send' ? ' is-send' : '');
      cr.voice.innerHTML = mode === 'stop' ? '<b></b>' : BARS;
      cr.menu.classList.toggle('is-hide', !c.menu);
      if (cr.gallery) cr.gallery.classList.toggle('is-hide', c.sheet !== 'gallery');
      cr.log.innerHTML = c.log ? logHtml(c.log) : '';
      setHit(cr.bar, c.barHit, ctx);
      setHit(cr.voice, c.voiceHit, ctx);
      if (cr.fsheet) {
        Array.prototype.forEach.call(cr.fsheet.querySelectorAll('.gpt-fs-file'), function (f) { f.classList.remove('is-selected', 'is-wrong'); });
        cr.fsheet.querySelector('.gpt-fs-files').classList.remove('is-locked');
        cr.fsheet.querySelector('.gpt-fs-add').classList.add('is-hide');
      }
    }
    var cr = {};

    function resultSrc(st) {
      if (st.gender && st.job) return RES.src.replace('{job}', st.job).replace('{gender}', st.gender);
      return RES.fallback;
    }

    return {
      refs: refs,
      bars: BARS,
      toolsHtml: toolsHtml,
      answerLines: function (key) { return CHAT.answers[key]; },
      attachHtml: function (key) { return attachHtml(key); },
      build: function (screen, frame) {
        var home = '<div class="app-home is-pink"><button type="button" class="app-icon is-dark" data-hit="app" aria-label="ChatGPT 앱 클릭"><i style="background:var(--c-white)"><img class="is-logo" src="' + core.legacy + 'img/app/icon_chatgpt.png" alt=""></i>ChatGPT</button></div>';
        var start = '<div class="gpt-start">' + head() +
          '<div class="gpt-sugg"><span>' + I('photo') + '이미지나 스티커 만들어줘</span><span>' + I('penSlant') + '글쓰기</span></div>' +
          '<div class="gpt-bar is-start" data-hit="input" aria-label="입력창 클릭"><div class="gpt-bar-row">' + I('plus', 'class="gpt-plus"') + '<span class="gpt-ph">ChatGPT에게 물어보세요</span>' + I('mic', 'class="gpt-mic"') + '<span class="gpt-voice">' + BARS + '</span></div></div></div>';
        var compose = '<div class="gpt-compose">' + head('<span class="gpt-pill">' + I('compose') + I('dotsV') + '</span>') +
          '<div class="gpt-bar gpt-main"><div class="prompt-preview"></div><div class="gpt-bar-row">' + I('plus', 'class="gpt-plus"') + I('mic', 'class="gpt-mic"') + '<span class="gpt-voice" data-hit="send">' + BARS + '</span></div></div>' +
          '<div class="gpt-bar is-bottom gpt-reply"><div class="gpt-bar-row">' + I('plus', 'class="gpt-plus"') + '<span class="gpt-ph">ChatGPT에게 답장하기</span><span class="gpt-voice"><b></b></span></div></div>' +
          core.kbdCj() +
          '<div class="gpt-prompt"></div>' +
          '<div class="gpt-gen"><b>이미지 생성 중</b><i></i><i></i></div>' +
          '<button type="button" class="gpt-result" data-hit="result" aria-label="다음"><img src="' + RES.fallback + '" alt=""></button></div>';
        screen.insertAdjacentHTML('beforeend', home + start + compose + (CHAT ? chatHtml(screen.querySelector('.phone-status').outerHTML) : ''));
        if (CHAT) {
          cr.root = screen.querySelector('.gpt-chat');
          ['seg', 'pill', 'sugg', 'log', 'bar', 'file', 'menu', 'gallery'].forEach(function (k) { cr[k] = cr.root.querySelector('.gpt-' + k); });
          cr.roundR = cr.root.querySelector('.gpt-round.is-r');
          cr.input = cr.bar.querySelector('.prompt-preview');
          cr.ph = cr.bar.querySelector('.gpt-ph');
          cr.voice = cr.bar.querySelector('.gpt-voice');
          cr.kbd = cr.root.querySelector('.kbd-cj');
          cr.fsheet = screen.querySelector('.gpt-fsheet');
          refs.chat = cr;
        }
        refs.frame = frame;
        refs.screen = screen;
        refs.preview = screen.querySelector('.prompt-preview');
        refs.voice = screen.querySelector('.gpt-main .gpt-voice');
        refs.replyVoice = screen.querySelector('.gpt-reply .gpt-voice');
        refs.prompt = screen.querySelector('.gpt-prompt');
        refs.img = screen.querySelector('.gpt-result img');
        refs.late = ['.gpt-compose .gpt-seg', '.gpt-compose .gpt-round.is-r', '.gpt-main', '.gpt-compose .kbd-cj'].map(function (q) { return screen.querySelector(q); });
        refs.early = ['.gpt-pill', '.gpt-reply'].map(function (q) { return screen.querySelector(q); });
      },
      render: function (ctx) {
        var name = ctx.step.screen;
        var late = name === 'gen' || name === 'result';
        refs.frame.dataset.screen = name;
        refs.screen.classList.toggle('is-gpt', name !== 'home' || !!data.homeGpt);
        if (CHAT && (name === 'chat' || name === 'sheet')) { renderChat(ctx); return; }
        refs.screen.classList.toggle('has-kb', name === 'compose');
        refs.late.forEach(function (n) { n.classList.toggle('is-hide', late); });
        refs.early.forEach(function (n) { n.classList.toggle('is-hide', !late); });
        refs.preview.innerHTML = promptHtml(ctx.prompt);
        refs.voice.classList.toggle('is-send', refs.preview.textContent.trim() !== '');
        refs.replyVoice.innerHTML = name === 'gen' ? '<b></b>' : BARS;
        if (late) refs.prompt.innerHTML = refs.preview.innerHTML;
        refs.img.src = resultSrc(ctx.state);
      }
    };
  }
};
