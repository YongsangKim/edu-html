Core.apps.canva = {
  cls: 'cv has-nav',
  create: function (data, core) {
    var I = core.icon;
    var refs = {};
    var SEARCH = {
      list: { lead: '', text: '동영상 템플릿 검색', end: 'mic', title: '추천 템플릿' },
      elements: { lead: 'plus', text: '요소를 검색하세요', end: 'mic', title: '카테고리 둘러보기' },
      search: { lead: 'back', text: '요소를 검색하세요', end: 'mic', focus: true },
      typed: { lead: 'back', text: '아나운서', end: 'clear', focus: true, filled: true },
      stickers: { lead: 'plus', text: '아나운서', end: 'clear', filled: true, title: '검색 결과' }
    };
    var ICON = { plus: I('plus'), back: I('back'), mic: I('mic'), clear: '<span class="cv-clear">✕</span>' };
    var CATS = [['♫', '오디오'], ['▶', '동영상'], ['▣', '사진'], ['✿', '그래픽'], ['◆', '3D'], ['☺', '애니메이션'], ['☁', '프레임'], ['▦', '그리드']];
    var TABS = [['template', '추천 템플릿', 'template'], ['elements', '요소', 'elements'], [null, '텍스트', 'text'], [null, '갤러리', 'gallery'], [null, '브랜드 센터', 'brand'], [null, '업로드', 'upload']];

    var B = !!data.board;
    var TRACK = !!data.tabs;
    var TABLIST = data.tabs || TABS;
    function sub(text, st) {
      return String(text).replace(/\{(\w+)\}/g, function (m, k) { return st[k] == null ? '' : st[k]; });
    }

    function find(list, id) {
      for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
      return null;
    }
    function abs(src) { return new URL(src, document.baseURI).href; }
    function deskBg(tpl, sticker) {
      var t = find(data.tpl, tpl);
      var s = sticker ? find(data.sticker, sticker) : null;
      return (s ? "url('" + abs(s.img) + "') 0 36% / 66% auto no-repeat, " : '') + "url('" + abs(t.img) + "') center / cover no-repeat";
    }
    function picks(kind, list, cls) {
      return list.map(function (p) {
        return '<button type="button" class="cv-pick ' + cls + '" data-kind="' + kind + '" data-pick="' + p.id + '" style="background-image:url(\'' + p.img + '\')" aria-label="' + p.label + '"></button>';
      }).join('');
    }

    function catsHtml() {
      return data.cats.map(function (c) {
        return '<div' + (c.hit ? ' data-hit="' + c.hit + '"' : '') + '><i style="background:linear-gradient(135deg,var(' + c.a + '),var(' + c.b + '))">' + c.glyph + '</i>' + c.label + '</div>';
      }).join('');
    }
    function textHtml() {
      return '<div class="cv-sheet cv-tsheet"><div class="cv-search">' + I('search') + '<span class="cv-search-text">글꼴 및 조합 검색</span></div>' +
        '<button type="button" class="cv-tbtn is-add" data-hit="textbox"><i class="cv-ic" data-icon="textbox"></i>텍스트 상자 추가</button>' +
        '<button type="button" class="cv-tbtn is-magic"><i class="cv-ic" data-icon="magic"></i>Magic Write</button>' +
        '<p class="cv-h">기본 텍스트 스타일</p><div class="cv-tstyle is-1">제목 추가</div><div class="cv-tstyle is-2">부제목 추가</div><div class="cv-tstyle is-3">약간의 본문 텍스트 추가</div></div>';
    }
    function textbarHtml() {
      return '<div class="cv-textbar"><span>💬</span><span class="is-color">A</span><span>글꼴</span><span>110 pt</span><b>B</b><i>I</i><u>U</u><span class="is-gap"></span>' +
        '<button type="button" class="cv-check" data-hit="check" aria-label="완료">' + I('check') + '</button></div>';
    }
    function voiceHtml() {
      return '<div class="cv-sheet cv-vsheet"><h4>AI 음성</h4><h5 class="is-a">텍스트 입력</h5><div class="cv-vtext"><span class="cv-vbody"></span><em>💡 예시 사용해보기</em></div>' +
        '<h5 class="is-b">음성 선택</h5><div class="cv-vlang">한국어' + I('chev') + '</div><div class="cv-voices">' +
        data.voice.voices.map(function (v) { return '<button type="button" class="cv-voice" data-voice="' + v.id + '"><img src="' + v.img + '" alt="">' + v.label + '</button>'; }).join('') +
        '</div><button type="button" class="cv-vmake" data-hit="make">AI 음성 생성</button></div>';
    }
    function startHtml() {
      var S = data.start;
      var LABELS = ['SNS', '프레젠테이션', '화이트보드', '맞춤형 크기', '동영상', '인쇄 제품', '업로드', '시트'];
      var NAV = ['홈', '디자인', '템플릿', 'Canva AI', '더 보기'];
      return '<div class="cv-app"><p class="cv-app-title">오늘은 무엇을 만들어 볼까요?</p><div class="cv-app-search">' + I('search') + '어떤 걸 만들고 싶으세요?</div>' +
        '<p class="cv-app-h is-a">디자인 계속하기<span>모두 보기</span></p><div class="cv-designs"><button type="button" class="cv-design" data-hit="design"><i><b></b></i></button></div>' +
        '<p class="cv-app-h is-b">시작 방법 선택</p><div class="cv-starts">' + LABELS.map(function (l, i) { return '<div><img src="' + S.icons[i] + '" alt="">' + l + '</div>'; }).join('') + '</div>' +
        '<div class="cv-appnav">' + NAV.map(function (l, i) { return '<span' + (i ? '' : ' class="is-on"') + '><img src="' + S.nav[i] + '" alt="">' + l + '</span>'; }).join('') + '</div></div>';
    }
    function homeHtml() {
      return '<div class="cv-home app-home is-purple"><button type="button" class="app-icon" data-hit="canva"><i><img src="' + core.legacy + 'img/app/logo_canva.png" alt=""></i>Canva</button></div>';
    }

    return {
      refs: refs,
      build: function (screen, frame) {
        var html = '<div class="cv-top">' + I('home') + I('undo', 'class="cv-undo"') + I('redo', 'class="cv-undo is-dim"') + '<span class="is-gap"></span>' + I('dotsH') + I('crownPro', 'class="is-pro"') + (B ? '<button type="button" class="cv-top-btn" data-hit="download" aria-label="다운로드">' + I('download') + '</button>' : I('expandDiag')) + I('out') + '</div>' +
          (B ? '<div class="cv-board"><div class="cv-page"></div><div class="cv-dots"><i></i><i></i></div></div>' : '<div class="cv-editor"><div class="cv-canvas">' + (data.text ? '<span class="cv-txt"></span>' : '') + '</div><div class="cv-play"><b>0:00</b><i></i><span>' + (data.total || '0:05') + '</span></div>' +
          '<div class="cv-ruler"><span>0초</span><i style="left:364px"></i><i style="left:434px"></i><i style="left:504px"></i></div><div class="cv-head"></div>' +
          '<div class="cv-row is-el">' + I('elements') + '요소 추가</div>' +
          '<div class="cv-row is-media">' + I('plus') + '<span>미디어 추가</span><b>+</b><div class="cv-clips"><i></i><i></i></div></div>' +
          '<div class="cv-row is-audio">' + I('note') + '오디오 추가</div></div>') +
          '<div class="cv-sheet"><button type="button" class="cv-search" data-hit="searchbar"><span class="cv-lead"></span><span class="cv-search-text"></span><span class="cv-end"></span></button>' +
          '<div class="cv-actions"><div class="cv-gen"><span>생성</span><i>' + I('chev') + '</i></div><button type="button" class="cv-find">검색</button></div>' +
          '<div class="cv-qbox"><div class="cv-qrow">' + I('back') + '<span class="cv-qtext"></span><span class="cv-clear">✕</span></div>' +
          '<div class="cv-qrow is-tools">' + I('plus') + I('set') + '<button type="button" class="cv-qgo" data-hit="search" aria-label="검색">' + I('forward') + '</button></div></div>' +
          '<div class="cv-sug"><p>추천</p><div>' + I('search') + '아나운서 마이크</div></div>' +
          '<div class="cv-chips"><span>전체</span><span class="is-on">그래픽</span><span>동영상</span><span>사진</span><span>오디오</span><span>도형</span><span>프레임</span></div>' +
          '<p class="cv-h"></p><div class="cv-body">' + (data.tpl ? picks('tpl', data.tpl, 'is-tpl') : '') +
          '<div class="cv-cats">' + (data.cats ? catsHtml() : CATS.map(function (c, i) { return '<div><i class="is-' + (i + 1) + '">' + c[0] + '</i>' + c[1] + '</div>'; }).join('')) + '</div>' +
          (data.sticker ? picks('sticker', data.sticker, 'is-sticker') : '') + '</div></div>' +
          (data.text ? textHtml() : '') + (data.voice ? voiceHtml() : '') + (data.text ? textbarHtml() : '') +
          core.kbdDb() +
          '<nav class="cv-tabs">' + (TRACK ? '<div class="cv-track">' : '') + TABLIST.map(function (t) { return '<button type="button" class="cv-tab"' + (t[0] ? ' data-tab="' + t[0] + '" data-hit="' + t[0] + '"' : '') + ' data-icon="' + t[2] + '"><i></i>' + t[1] + '</button>'; }).join('') + (TRACK ? '</div>' : '') + '</nav>' +
          (data.start ? startHtml() : '') + (data.home ? homeHtml() : '');
        screen.insertAdjacentHTML('beforeend', html);
        refs.frame = frame;
        if (B) frame.classList.add('is-board');
        refs.page = screen.querySelector('.cv-page');
        refs.search = screen.querySelector('.cv-search');
        refs.lead = screen.querySelector('.cv-lead');
        refs.text = screen.querySelector('.cv-search-text');
        refs.end = screen.querySelector('.cv-end');
        refs.title = screen.querySelector('.cv-h');
        refs.qbox = screen.querySelector('.cv-qbox');
        refs.qtext = screen.querySelector('.cv-qtext');
        refs.body = screen.querySelector('.cv-body');
        refs.picks = Array.prototype.slice.call(screen.querySelectorAll('.cv-pick'));
        refs.tabs = Array.prototype.slice.call(screen.querySelectorAll('.cv-tab'));
        refs.track = screen.querySelector('.cv-track');
        refs.tabbar = screen.querySelector('.cv-tabs');
        refs.txt = screen.querySelector('.cv-txt');
        refs.vtext = screen.querySelector('.cv-vtext');
        refs.vbody = screen.querySelector('.cv-vbody');
        refs.make = screen.querySelector('.cv-vmake');
        refs.voices = Array.prototype.slice.call(screen.querySelectorAll('.cv-voice'));
      },
      render: function (ctx) {
        var step = ctx.step, st = ctx.state, frame = refs.frame;
        frame.dataset.screen = step.screen;
        frame.classList.toggle('is-typed', !!step.typed);
        if (B) {
          frame.classList.add('is-edited');
        } else if (data.desk) {
          frame.classList.add('is-edited');
          frame.style.setProperty('--desk', deskBg(data.desk.tpl, data.desk.sticker));
        } else {
          frame.classList.toggle('is-edited', !!st.tpl && step.screen === 'edit');
          frame.style.setProperty('--desk', st.tpl ? deskBg(st.tpl, step.result && st.sticker) : 'var(--c-white)');
        }
        if (refs.txt) {
          frame.classList.toggle('has-text', !!step.txt);
          refs.txt.textContent = sub(step.txt || '', st);
          refs.txt.classList.toggle('is-sel', !!step.sel);
        }
        if (refs.track) refs.track.style.transform = step.tools ? 'translateX(' + data.trackEnd + 'px)' : '';
        if (refs.vtext) {
          refs.vtext.classList.toggle('is-filled', !!step.filled);
          refs.vbody.textContent = step.filled ? st.article : data.voice.sample;
          refs.make.classList.toggle('is-ready', !!step.filled);
        }
        var s = SEARCH[step.typed ? 'typed' : step.screen];
        if (s) {
          refs.lead.innerHTML = ICON[s.lead] || '';
          refs.text.textContent = s.text;
          refs.end.innerHTML = ICON[s.end];
          refs.search.classList.toggle('is-focus', !!s.focus);
          refs.search.classList.toggle('is-filled', !!s.filled);
          refs.title.textContent = s.title || '';
          refs.qtext.textContent = s.text;
          refs.qbox.classList.toggle('is-filled', !!s.filled);
          refs.qbox.classList.toggle('is-idle', step.screen === 'stickers');
        }
        if (ctx.fresh) refs.body.scrollTop = 0;
        refs.picks.forEach(function (b) { b.classList.toggle('is-selected', st[b.dataset.kind] === b.dataset.pick); });
        refs.tabs.forEach(function (t) {
          t.classList.toggle('is-on', (t.dataset.tab === 'template' && step.screen === 'list') || (t.dataset.tab === 'elements' && (step.screen === 'elements' || step.screen === 'stickers')) || (t.dataset.tab === 'text' && step.screen === 'text') || (t.dataset.tab === 'voice' && step.screen === 'voice'));
        });
      }
    };
  }
};
