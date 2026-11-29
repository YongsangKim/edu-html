Core.apps.papago = {
  cls: 'pp-root',
  create: function (data, core) {
    var I = {
      back: core.icons.back,
      mic: core.icons.mic,
      chev: core.icons.chev,
      copy: core.icons.copy,
      share: core.icons.shareUp,
      expand: core.icons.expandDiag,
      x: core.icons.x,
      set: core.icons.set,
      thumb: core.icons.thumb,
      dots: core.icons.dotsH,
      menu: core.icons.menu,
      talk: '<svg viewBox="0 0 100 100"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M56.8 12.8A24 24 0 0 1 84 47.7L84 60L79 60" stroke-width="5" opacity=".9"/><path d="M25.2 69.8L21 82L37.8 77A28 28 0 1 0 25.2 69.8Z" stroke-width="6"/><line x1="36" y1="42" x2="36" y2="64" stroke-width="5"/><line x1="45" y1="47" x2="45" y2="59" stroke-width="5"/><line x1="54" y1="44" x2="54" y2="62" stroke-width="5"/></g></svg>',
      cam: '<svg viewBox="0 0 100 100"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="6"><rect x="18" y="18" width="64" height="64" rx="8"/><circle cx="50" cy="50" r="16"/></g><circle cx="31" cy="31" r="3.5" fill="currentColor"/></svg>',
      doc: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6zM15 3v4h4"/></svg>',
      learn: '<svg viewBox="0 0 24 24"><path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3"/><path d="M8 9h8M8 12h8M8 15h5"/></svg>',
      swap: '<svg viewBox="0 0 24 24"><path d="M4.3 9.45h15.4M19.7 9.45l-3.9-4.3"/><path d="M19.7 14.55H4.3M4.3 14.55l3.9 4.3" opacity=".55"/></svg>',
      spk: '<svg viewBox="0 0 24 24"><g fill="currentColor" stroke="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.5957 3.0386C14.26 2.59634 15.15 3.07249 15.1504 3.87064V20.1343L15.1406 20.2798C15.0472 20.9413 14.325 21.3274 13.7227 21.0386L13.5957 20.9663L7.77637 17.0865C7.71489 17.0455 7.64473 17.0191 7.57227 17.0083L7.49902 17.0025H3.65039L3.54785 16.9976C3.04374 16.9462 2.64941 16.5201 2.64941 16.0025V8.00247C2.64966 7.48503 3.04391 7.05968 3.54785 7.00833L3.65039 7.00247H7.49902L7.57227 6.99759C7.62055 6.99038 7.66776 6.97543 7.71191 6.95462L7.77637 6.91849L13.5957 3.0386ZM8.6084 8.16653C8.28 8.38548 7.89372 8.50237 7.49902 8.50247H4.15039V15.5025H7.49902C7.84426 15.5026 8.18324 15.5923 8.48242 15.7613L8.6084 15.8384L13.6504 19.1997V4.80423L8.6084 8.16653Z"/><path d="M20.7373 4.85892C21.1512 4.85918 21.4871 5.19502 21.4873 5.60892V18.396C21.4872 18.81 21.1512 19.1458 20.7373 19.146C20.3232 19.146 19.9874 18.8101 19.9873 18.396V5.60892C19.9875 5.19486 20.3232 4.85892 20.7373 4.85892Z"/><path d="M17.7852 7.3179C18.1993 7.3179 18.535 7.65378 18.5352 8.0679V15.937C18.535 16.3511 18.1993 16.687 17.7852 16.687C17.3712 16.6869 17.0353 16.351 17.0352 15.937V8.0679C17.0353 7.65387 17.3711 7.31803 17.7852 7.3179Z"/></g></svg>',
      edu: '<svg viewBox="0 0 120 100"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M52 48V22A6 6 0 0 1 58 16H94A6 6 0 0 1 100 22V74A6 6 0 0 1 94 80H86" stroke-width="5"/><line x1="71" y1="32" x2="81" y2="32" stroke-width="5"/></g><text x="8" y="84" fill="currentColor" stroke="none" font-family="Pretendard,system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif" font-size="44" font-weight="bold" letter-spacing="-1.5">edu</text></svg>',
      star: '<svg viewBox="0 0 24 24"><path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900L12 16.900 6.800 19.700l1-5.900L3.500 9.700l5.900-.8z"/></svg>',
      flash: '<svg viewBox="0 0 24 24"><path d="M13 3L5 13.500h6L10 21l8-10.500h-6z" fill="currentColor"/></svg>',
      gal: '<svg viewBox="0 0 24 24"><path d="M3 18l5-7 4 5 3-3 6 5M16 7.500h.01" stroke-width="2.4"/></svg>',
      rot: '<svg viewBox="0 0 24 24"><g transform="translate(24 0) scale(-1 1)"><path d="M20 12a8 8 0 11-2.4-5.7M20 4v5h-5"/></g></svg>',
      tsel: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8.500 9V8h7v1M12 8v8M10.500 16h3"/></svg>',
      spark: '<svg viewBox="0 0 100 100"><g fill="currentColor" stroke="none"><path d="M34 32C34 42 24 52 14 52C24 52 34 62 34 72C34 62 44 52 54 52C44 52 34 42 34 32Z"/><path d="M70 19C70 25 63 32 56 32C63 32 70 39 70 45C70 39 77 32 84 32C77 32 70 25 70 19Z"/><path d="M67 67C67 71 62 76 57 76C62 76 67 81 67 85C67 81 72 76 77 76C72 76 67 71 67 67Z"/></g></svg>',
      shift: '<svg viewBox="0 0 24 24"><path d="M12 4l8 9h-5v6H9v-6H4z"/></svg>'
    };
    var LANGS = ['한국어', '영어', '일본어', '중국어(간체)', '중국어(번체)', '베트남어', '태국어', '인도네시아어', '스페인어', '프랑스어', '러시아어', '독일어', '이탈리아어'];
    var refs = {};
    var chips = '<div class="pp-chips"><span>' + I.spk + '</span><span>' + I.copy + '</span></div>';

    function hit(key, want) { return want === key ? ' data-hit="' + key + '"' : ''; }
    function langRow(o, want) {
      return '<button type="button" class="pp-lang"' + hit('from', want) + '>' + (o.from || '한국어') + I.chev + '</button>' +
        '<span class="pp-swap">' + I.swap + '</span>' +
        '<button type="button" class="pp-lang"' + hit('to', want) + '>' + (o.to || '영어') + I.chev + '</button>';
    }
    function kbdHtml(step, want) {
      function row(s) { return '<div class="kbd-db-row">' + s.split('').map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>'; }
      var tool = step && step.sug ? '<span class="kbd-db-sug"' + hit('sug', want) + '>' + (core.ic('sug') || '') + step.sug + '</span>' : I.set;
      return '<div class="kbd-db is-dark"><div class="kbd-db-tools">' + tool + I.dots + '</div><div class="kbd-db-rows">' +
        row('1234567890') + row('ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ') + row('ㅁㄴㅇㄹㅎㅗㅓㅏㅣ') +
        '<div class="kbd-db-row"><span class="is-fn">' + I.shift + '</span>' + 'ㅋㅌㅊㅍㅠㅜㅡ'.split('').map(function (c) { return '<span>' + c + '</span>'; }).join('') + '<span class="is-fn">⌫</span></div>' +
        '<div class="kbd-db-row"><span class="is-fn">!#1</span><span class="is-fn">한/영</span><span class="is-wide">한국어</span><span>.</span><span class="is-go">이동</span></div></div></div>';
    }
    function viewHtml(step, hotTable) {
      var name = step.screen;
      var want = step.hit;
      if (name === 'launcher') {
        return '<div class="pp pp-launch"><div class="pp-app"' + hit('app', want) + '><i><img src="' + (data.icon || '') + '" alt="" onerror="this.remove()"><b>p</b></i><span>Papago</span></div></div>';
      }
      if (name === 'home') {
        return '<div class="pp">' +
          '<div class="pp-top">' + I.menu + '<b>papago</b><em>' + I.edu + '</em></div>' +
          '<div class="pp-langs">' + langRow(step, want) + '</div>' +
          '<div class="pp-line"></div>' +
          '<p class="pp-hint"' + hit('input', want) + '>번역할 내용을 입력하세요</p>' +
          '<div class="pp-btns">' +
          '<button type="button" class="pp-btn is-voice"' + hit('voice', want) + '>' + I.mic + '음성</button>' +
          '<button type="button" class="pp-btn is-talk"' + hit('talk', want) + '>' + I.talk + '대화</button>' +
          '<button type="button" class="pp-btn is-image"' + hit('image', want) + '>' + I.cam + '이미지</button>' +
          '<div class="pp-btn-row"><button type="button" class="pp-btn"' + hit('doc', want) + '>' + I.doc + '문서</button><button type="button" class="pp-btn"' + hit('learn', want) + '>' + I.learn + '학습카메라</button></div>' +
          '</div></div>';
      }
      if (name === 'voice') {
        var isRes = step.voiceState === 'result';
        var body = isRes
          ? '<div class="pp-res">' + chips + '<p class="pp-src">' + step.src + '</p><div class="pp-sep"></div>' + chips + '<p class="pp-out">' + step.out + '</p>' + (step.pron ? '<p class="pp-pron">' + step.pron + '</p>' : '') + '</div>' +
            '<div class="pp-acts">' + I.share + I.star + I.expand + '</div>' +
            '<div class="pp-mic is-dim"' + hit('mic', want) + '>' + I.mic + '</div>'
          : '<div class="pp-mic"' + hit('mic', want) + '><i></i><i></i><i></i></div>';
        return '<div class="pp is-green"><div class="pp-bar">' + I.back + langRow(step, want) + '</div>' + body + '</div>';
      }
      if (name === 'cam') {
        var live = step.mode !== 'result';
        var ov = (step.overlays || []).map(function (v) {
          if (v.cls) return '<div class="pp-ov ' + v.cls + '"' + (v.hot ? ' data-hit="' + v.hot + '"' : '') + '>' + v.html + '</div>';
          if (v.box) return '<div class="pp-ov"' + (v.hot ? ' data-hit="' + v.hot + '"' : '') + ' style="left:' + v.box[0] + '%;top:' + v.box[1] + '%;width:' + v.box[2] + '%;height:' + v.box[3] + '%;background:' + (v.bg || 'rgba(255,255,255,.88)') + ';color:' + (v.color || '#2a2a2a') + ';font-size:' + (v.fs || 18) + 'px' + (v.rot ? ';transform:rotate(' + v.rot + 'deg)' : '') + '">' + v.html + '</div>';
          return '<div class="pp-ov">' + v.html + '</div>';
        }).join('');
        var bottom = live
          ? '<div class="pp-cam-b"><span class="sm">' + I.gal + '</span><span class="sm is-sq" style="left:74px">' + I.doc + '</span><button type="button" class="go"' + hit('shoot', want) + '>' + I.cam + '</button><span class="sm" style="right:16px">' + I.flash + '</span><div class="modes"><span class="is-on">전체번역</span><span>실시간 번역</span><span>부분번역</span></div></div>'
          : '<div class="pp-cam-r"><span><i class="cc">' + I.share + '</i>공유/저장</span><span><i class="cc">' + I.rot + '</i>회전</span><span><i class="cc">' + I.tsel + '</i>전체선택</span><span><i class="ai">' + I.spark + '</i>바로번역</span></div>';
        return '<div class="pp is-blue"><div class="pp-bar">' + I.back + langRow(step, want) + '</div>' +
          '<div class="pp-cam' + (live ? '' : ' is-result') + '" style="background-image:url(\'' + (step.photo || data.photo || '') + '\');background-position:' + (step.pos || data.pos || 'center') + '">' +
          (live ? '<span class="tag">텍스트 정렬</span>' : '<span class="pp-err">오류신고</span>') + ov + (step.load ? '<div class="pp-load"><i></i></div>' : '') + '</div>' +
          bottom + '</div>';
      }
      if (name === 'text') {
        var hasIn = !!step.input;
        var tr = step.result
          ? '<div class="pp-tr">' + chips + '<p class="big">' + step.result.big + '</p>' + (step.result.pron ? '<p class="pr">' + step.result.pron + '</p>' : '') + '<div class="fb"><span>' + I.thumb + '좋아요</span><span>' + I.thumb + '어색해요</span></div></div>'
          : '';
        return '<div class="pp"><div class="pp-bar">' + I.back + langRow(step, want) + core.ic('set', 'class="is-r"') + '</div>' +
          '<div class="pp-x">' + I.x + '</div>' +
          '<div class="pp-in">' + (hasIn ? chips : '') + '<p' + hit('input', want) + '>' + (hasIn ? step.input : '<span class="caret"></span><span class="ph">번역할 내용을 입력하세요</span>') + '</p></div>' +
          tr + (step.kb ? kbdHtml(step, want) : '') + '</div>';
      }
      if (name === 'lang') {
        return '<div class="pp"><div class="pp-ttl">' + I.back + '이 언어로 번역</div><div class="pp-list"><div class="is-chip"><span>모든 언어</span></div>' +
          LANGS.map(function (n) { return '<div' + (n === step.sel ? ' class="is-on"' : '') + hit(n, want) + '>' + n + '</div>'; }).join('') + '</div></div>';
      }
      return '';
    }

    function applyScreen(step, hotTable) {
      refs.wrap.innerHTML = viewHtml(step, hotTable);
      var status = refs.screen.querySelector('.phone-status');
      var nav = refs.screen.querySelector('.phone-nav');
      var darkStatus = step.screen === 'home' || step.screen === 'text' || step.screen === 'lang';
      var ghostNav = step.screen === 'launcher' || step.screen === 'voice' || step.screen === 'cam';
      if (status) status.classList.toggle('is-dark', darkStatus);
      if (nav) {
        nav.classList.toggle('is-ghost', ghostNav);
        nav.style.display = step.screen === 'text' && step.kb ? 'none' : '';
      }
      if (hotTable) {
        Array.prototype.forEach.call(refs.wrap.querySelectorAll('[data-hit]'), function (h) {
          core.hitPad(h, h.dataset.hit, hotTable);
        });
      }
    }

    function speak(text, lang, file, done) {
      var fired = false;
      function fin() { if (!fired) { fired = true; if (done) done(); } }
      function fallback() {
        try {
          var u = new SpeechSynthesisUtterance(text);
          u.lang = lang;
          u.onend = fin;
          u.onerror = fin;
          speechSynthesis.cancel();
          speechSynthesis.speak(u);
        } catch (e) { fin(); }
        setTimeout(fin, 6000);
      }
      try {
        var a = new Audio(file);
        a.onended = fin;
        a.onerror = fallback;
        a.play().catch(fallback);
      } catch (e) { fallback(); }
    }

    function initStory(ctx) {
      var story = core.el('div', 'pp-story opts is-off');
      var ph = core.el('div', 'ph');
      var pic = core.el('img', 'pic');
      pic.alt = '';
      pic.onerror = function () { pic.style.display = 'none'; };
      var capWrap = core.el('div', 'pp-story-cap');
      var cap = core.el('p');
      var nextBtn = core.el('button', 'card-btn is-popup', '다음');
      nextBtn.type = 'button';
      var ch = core.el('img', 'pp-story-char');
      ch.src = data.storyChar || '';
      ch.alt = '';
      capWrap.appendChild(cap);
      capWrap.appendChild(nextBtn);
      story.appendChild(ph);
      story.appendChild(pic);
      story.appendChild(capWrap);
      story.appendChild(ch);
      ctx.main.appendChild(story);
      nextBtn.addEventListener('click', function () {
        core.playClick();
        if (ctx.step.last) { core.go(ctx.page.next, { silent: true }); return; }
        ctx.advance();
      });
      return {
        show: function (step, visible) {
          var guideSet = ctx.main.querySelector('.guide-set');
          if (!visible) {
            story.classList.add('is-off');
            if (guideSet) guideSet.style.display = '';
            ctx.frame.style.display = '';
            return;
          }
          story.classList.remove('is-off');
          if (guideSet) guideSet.style.display = 'none';
          ctx.frame.style.display = 'none';
          ph.textContent = step.story;
          pic.style.display = '';
          pic.src = step.storyImg;
          cap.innerHTML = step.cap;
        }
      };
    }

    return {
      refs: refs,
      show: applyScreen,
      speak: speak,
      initStory: initStory,
      build: function (screen, frame) {
        refs.frame = frame;
        refs.screen = screen;
        refs.wrap = core.el('div', 'pp-wrap');
        screen.appendChild(refs.wrap);
      },
      render: function (ctx) {
        if (!ctx.step.screen) return;
        applyScreen(ctx.step, ctx.page.hot);
      }
    };
  }
};
