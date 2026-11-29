Core.apps.canvaCard = {
  cls: 'cv',
  create: function (data, core) {
    var I = core.icon;
    var refs = {};
    var cur = null;
    var btns = {};
    var F = data.flow;
    var GLYPH = {
      font: '<span class="cvc-ff">Ff</span>',
      style: '<span class="cvc-hh">H</span>',
      size: '<span class="cvc-aa">A<small>A</small></span>',
      color: '<u class="cvc-ul">A</u>',
      B: '<b>B</b>', I: '<i>I</i>', U: '<u>U</u>', S: '<s>S</s>', aA: 'aA'
    };
    var FMT = {
      B: ['fB', 'fontWeight', '800'],
      I: ['fI', 'fontStyle', 'italic'],
      U: ['fU', 'textDecoration', 'underline']
    };

    function paintCard() {
      var st = cur.state;
      refs.card.style.backgroundColor = st.bg || '';
      refs.text.style.color = st.ink || '';
      refs.text.style.fontFamily = st.font || '';
      refs.text.style.fontSize = st.size ? st.size + 'px' : '';
      refs.text.style.fontWeight = st.fB ? '800' : '';
      refs.text.style.fontStyle = st.fI ? 'italic' : '';
      refs.text.style.textDecoration = st.fU ? 'underline' : '';
      refs.frame.classList.toggle('is-edited', !!st.bg || !!st.edited || !!cur.step.edited);
    }
    function toolBtn(label, glyph, key, fn) {
      var b = core.el('button', 'cvc-tool');
      b.type = 'button';
      b.innerHTML = '<i>' + glyph + '</i><span>' + label + '</span>';
      if (key) { b.dataset.hit = key; btns[key] = b; }
      if (cur.step.free) b.addEventListener('click', function () { core.playClick(); if (fn) fn(b); else cur.api.warn(data.learn, { html: true }); });
      return b;
    }
    function edited() {
      if (cur.step.free) {
        cur.state.edited = '1';
        refs.frame.classList.add('is-edited');
        cur.api.showBtn();
      } else cur.api.reveal();
    }
    function deselect() {
      refs.bar.classList.add('is-off');
      refs.sub.classList.add('is-off');
      refs.fmt.classList.add('is-off');
      refs.frame.classList.remove('is-fmt', 'has-sel');
      refs.text.classList.remove('is-picked');
      refs.card.classList.remove('is-picked');
    }
    function showBar(list, page2) {
      refs.row.textContent = '';
      list.forEach(function (b) {
        refs.row.appendChild(b);
        if (b.dataset.hit) cur.api.hitPad(b, b.dataset.hit);
      });
      refs.bar.classList.remove('is-off', 'is-page2');
      refs.sub.classList.add('is-off');
      refs.frame.classList.add('has-sel');
      refs.frame.classList.remove('is-fmt');
      if (page2) refs.bar.classList.add('is-page2');
    }
    function pickTool(b) {
      Array.prototype.forEach.call(refs.row.children, function (x) { x.classList.toggle('is-on', x === b); });
    }
    function bgBar() {
      showBar([toolBtn('도형', I('shape')), toolBtn('편집', I('edit')), toolBtn('색상', '<b class="cvc-dot" style="background:' + (cur.state.bg || 'var(--c-white)') + '"></b>', 'color', function (b) { pickTool(b); palette(); }), toolBtn('스타일', I('style')), toolBtn('모서리', I('corner'))]);
    }
    function freeBg() {
      refs.text.classList.remove('is-picked');
      refs.card.classList.add('is-picked');
      bgBar();
    }
    function freeText() {
      refs.text.classList.add('is-picked');
      refs.card.classList.remove('is-picked');
      showBar([
        toolBtn('글꼴', GLYPH.font, null, function (b) { pickTool(b); fonts(); }),
        toolBtn('텍스트 스타일', GLYPH.style),
        toolBtn('글꼴 크기', GLYPH.size, null, function (b) { pickTool(b); sizePanel(); }),
        toolBtn('색상', GLYPH.color),
        toolBtn('형식', I('format'), null, function () { refs.bar.classList.add('is-off'); refs.sub.classList.add('is-off'); refs.frame.classList.add('is-fmt'); formatPanel(); })
      ]);
    }
    function textBar(page2) {
      showBar([toolBtn('편집', I('edit')), toolBtn('글꼴', GLYPH.font, 'font'), toolBtn('텍스트 스타일', GLYPH.style), toolBtn('글꼴 크기', GLYPH.size, 'size'), toolBtn('색상', GLYPH.color), toolBtn('형식', I('format'), 'fmt')], page2);
    }
    function showSub(cls) {
      refs.sub.textContent = '';
      refs.sub.className = 'cvc-sub' + (cls ? ' ' + cls : '');
    }
    function palette() {
      showSub();
      data.colors.forEach(function (c) {
        var sw = core.el('button', 'cvc-swatch');
        sw.type = 'button';
        sw.title = c.name;
        sw.style.background = c.bg || c.value;
        sw.disabled = !!c.off;
        if (c.value && cur.state.bg === c.value) sw.classList.add('is-on');
        sw.addEventListener('click', function () {
          core.playClick();
          Array.prototype.forEach.call(refs.sub.querySelectorAll('.cvc-swatch'), function (x) { x.classList.toggle('is-on', x === sw); });
          cur.state.bg = c.value;
          cur.state.ink = c.ink;
          paintCard();
          var dot = refs.row.querySelector('.cvc-dot');
          if (dot) dot.style.background = c.value;
          edited();
        });
        refs.sub.appendChild(sw);
      });
    }
    function fonts() {
      showSub();
      data.fonts.forEach(function (f) {
        var b = core.el('button', 'cvc-chip', f.name);
        b.type = 'button';
        b.style.fontFamily = f.family;
        if (cur.state.font === f.family) b.classList.add('is-on');
        b.addEventListener('click', function () {
          core.playClick();
          Array.prototype.forEach.call(refs.sub.querySelectorAll('.cvc-chip'), function (x) { x.classList.toggle('is-on', x === b); });
          cur.state.font = f.family;
          paintCard();
          edited();
        });
        refs.sub.appendChild(b);
      });
    }
    function sizePanel() {
      showSub('is-size');
      var Z = data.size || { min: 24, max: 72, gap: 1 };
      refs.sub.innerHTML = '<p>글꼴 크기</p><div><input type="range" min="' + Z.min + '" max="72" value="40"><span><button type="button" data-d="-2">−</button><b>40</b><button type="button" data-d="2">+</button></span></div>';
      var range = refs.sub.querySelector('input');
      var num = refs.sub.querySelector('b');
      var text = refs.text;
      function fits(v) {
        text.style.fontSize = v + 'px';
        return text.offsetTop + text.offsetHeight <= (Z.limit || text.parentNode.clientHeight);
      }
      var prev = text.style.fontSize;
      var top;
      if (data.size) {
        top = Z.min;
        for (var s = Z.min; s <= Z.max; s += Z.gap) { if (fits(s)) top = s; else break; }
      } else {
        top = Z.max;
        while (top > Z.min && !fits(top)) top -= Z.gap;
      }
      text.style.fontSize = prev;
      range.max = top;
      function apply(v) {
        v = Math.max(Z.min, Math.min(top, v));
        range.value = v;
        num.textContent = v;
        cur.state.size = v;
        text.style.fontSize = v + 'px';
        if (data.size) edited();
      }
      if (cur.state.size) { range.value = cur.state.size; num.textContent = cur.state.size; }
      else if (data.size) {
        var now = Math.min(top, parseInt(getComputedStyle(text).fontSize, 10));
        range.value = now;
        num.textContent = now;
        cur.state.size = now;
        text.style.fontSize = now + 'px';
      }
      range.addEventListener('input', function () { apply(+range.value); });
      Array.prototype.forEach.call(refs.sub.querySelectorAll('button'), function (b) {
        b.addEventListener('click', function () { core.playClick(); apply(+range.value + +b.dataset.d); });
      });
    }
    function formatPanel() {
      refs.fmt.classList.remove('is-off');
      var rows = [['B', 'I', 'U', 'S', 'aA', 'dir'], ['l', 'c', 'r', 'j'], ['ul', 'ol']];
      var icon = { dir: I('textDir'), l: I('alignL'), c: I('alignC'), r: I('alignR'), j: I('alignJ'), ul: I('listUl'), ol: I('listOl') };
      rows.forEach(function (keys, i) {
        var box = refs.rows[i];
        box.textContent = '';
        keys.forEach(function (k) {
          var b = core.el('button');
          b.type = 'button';
          b.innerHTML = GLYPH[k] || icon[k];
          if (i === 1 && k === 'c') b.classList.add('is-sel');
          if (FMT[k]) {
            var f = FMT[k];
            if (!cur.step.free) b.classList.add('cvc-pulse');
            b.classList.toggle('is-on', !!cur.state[f[0]]);
            b.addEventListener('click', function () {
              core.playClick();
              var now = !b.classList.contains('is-on');
              b.classList.toggle('is-on', now);
              cur.state[f[0]] = now ? '1' : '';
              paintCard();
              edited();
            });
          } else {
            b.addEventListener('click', function () { cur.api.warn(cur.step.free ? data.learn : data.oops, { html: true }); });
          }
          box.appendChild(b);
        });
      });
    }

    function flowHtml() {
      var LABELS = ['SNS', '프레젠테이션', '화이트보드', '맞춤형 크기', '동영상', '인쇄 제품', '업로드', '시트'];
      var THEME = ['프레젠테이션', '인스타그램 게시물', '모바일 동영상', '전단지'];
      var NAV = ['홈', '디자인', '템플릿', 'Canva AI', '더 보기'];
      function nav(on, hit) {
        return '<div class="cv-appnav">' + NAV.map(function (l, i) { return '<span' + (i === on ? ' class="is-on"' : '') + (hit && i === on ? ' data-hit="' + hit + '"' : '') + '><img src="' + F.nav[i] + '" alt="">' + l + '</span>'; }).join('') + '</div>';
      }
      var navApp = '<div class="cv-appnav">' + NAV.map(function (l, i) { return '<span' + (i === 0 ? ' class="is-on"' : '') + (i === 1 ? ' data-hit="design"' : '') + '><img src="' + F.nav[i] + '" alt="">' + l + '</span>'; }).join('') + '</div>';
      return '<div class="cv-home app-home is-purple"><button type="button" class="app-icon" data-hit="canva"><i><img src="' + core.legacy + 'img/app/logo_canva.png" alt=""></i>Canva</button></div>' +
        '<div class="cv-app is-flow"><p class="cv-app-title">오늘은 무엇을 만들어 볼까요?</p><div class="cv-app-search">' + I('search') + '어떤 걸 만들고 싶으세요?</div>' +
        '<p class="cv-app-h is-a">시작 방법 선택</p><div class="cv-starts">' + LABELS.map(function (l, i) { return '<div><img src="' + F.icons[i] + '" alt="">' + l + '</div>'; }).join('') + '</div>' +
        '<p class="cv-app-h is-c">Canva 인기 디자인</p><div class="cv-starts is-th">' + THEME.map(function (l, i) { return '<div><img src="' + F.th[i] + '" alt="">' + l + '</div>'; }).join('') + '</div>' +
        '<p class="cv-app-h is-d">기능 바로가기</p>' + navApp + '</div>' +
        '<div class="cvc-proj"><p class="cvc-proj-title">모든 프로젝트<i class="cvc-down"></i></p>' +
        '<div class="cvc-proj-search">' + I('search') + '디자인, 폴더, 업로드 항목을 검색해 보세요</div>' +
        '<div class="cvc-chips"><span>유형<i class="cvc-down"></i></span><span>카테고리<i class="cvc-down"></i></span><span>소유자<i class="cvc-down"></i></span></div>' +
        '<p class="cvc-proj-h is-a">최근</p>' +
        '<button type="button" class="cvc-proj-card" data-hit="project"><i>' + I('grid4') + '</i>마음 카드<small>방금 전 편집함</small></button>' +
        '<span class="cvc-more">최근 디자인 모두 보기</span><p class="cvc-proj-h is-b">모든 항목</p>' + nav(1) + '</div>';
    }
    function snapshot(box, w) {
      var c = refs.card.cloneNode(true);
      c.removeAttribute('data-hit');
      c.classList.remove('is-picked', 'is-empty');
      c.style.cssText += ';position:absolute;left:0;top:0;transform-origin:0 0;transform:scale(' + (w / 440) + ');z-index:auto;letter-spacing:-0.02em';
      c.querySelector('.cvc-text').classList.remove('is-picked');
      c.querySelector('.cvc-text').removeAttribute('data-hit');
      box.textContent = '';
      box.appendChild(c);
    }

    return {
      refs: refs,
      snapshot: snapshot,
      build: function (screen, frame) {
        screen.insertAdjacentHTML('beforeend', (F ? flowHtml() : '') +
          '<div class="cv-top">' + I('home') + I('undo', 'class="cv-undo"') + I('redo', 'class="cv-undo is-dim"') + '<span class="is-gap"></span>' + I('dotsH') + I('crownPro', 'class="is-pro"') + (F ? '<button type="button" class="cvc-top-btn" data-hit="save" aria-label="저장">' + I('download') + '</button>' : I('expandDiag')) + I('out') + '</div>' +
          '<div class="cvc-body"><div class="cvc-card is-empty" data-hit="card"><div class="cvc-illust is-off"></div><p class="cvc-text is-off" data-hit="text"></p></div></div>' +
          (F ? '<nav class="cv-tabs">' + [['template', '추천 템플릿'], ['elements', '요소'], ['text', '텍스트'], ['gallery', '갤러리'], ['brand', '브랜드 센터'], ['upload', '업로드']].map(function (t) { return '<button type="button" class="cv-tab" data-icon="' + t[0] + '"><i></i>' + t[1] + '</button>'; }).join('') + '</nav>' : '') +
          '<div class="cvc-sub is-off"></div>' +
          '<div class="cvc-bar is-off"><div class="cvc-view"><div class="cvc-row"></div></div><button type="button" class="cvc-check" aria-label="완료">' + I('check') + '</button></div>' +
          '<div class="cvc-fmt is-off"><h4>형식' + I('check') + '</h4><div class="cvc-fr"></div><div class="cvc-fr is-align"></div><div class="cvc-fr"></div></div>' +
          (F ? '<div class="cvc-saving"></div><div class="cvc-saved"><div class="cvc-sheet"><h4><b>✓</b>다운로드 완료<em>✕</em></h4><div class="cvc-thumb"><div class="cvc-snap"></div></div><p class="cvc-tit">마음 카드</p><small>카메라 롤에 저장했어요</small><button type="button" class="cvc-share" data-hit="share">공유</button><button type="button" class="cvc-open">열기</button></div></div>' : ''));
        refs.frame = frame;
        if (F) frame.classList.add('has-nav');
        refs.card = screen.querySelector('.cvc-card');
        if (F) refs.card.classList.add('is-flow');
        refs.illust = screen.querySelector('.cvc-illust');
        refs.text = screen.querySelector('.cvc-text');
        refs.sub = screen.querySelector('.cvc-sub');
        refs.bar = screen.querySelector('.cvc-bar');
        refs.row = screen.querySelector('.cvc-row');
        refs.fmt = screen.querySelector('.cvc-fmt');
        refs.rows = Array.prototype.slice.call(screen.querySelectorAll('.cvc-fr'));
        refs.thumb = screen.querySelector('.cvc-snap');
        if (F) {
          refs.card.addEventListener('click', function (e) {
            if (!cur.step.free) return;
            core.playClick();
            if (e.target.closest('.cvc-text')) freeText(); else freeBg();
          });
          refs.bar.querySelector('.cvc-check').addEventListener('click', function () {
            if (cur.step.free) { core.playClick(); deselect(); }
          });
          refs.fmt.querySelector('h4 svg').addEventListener('click', function () {
            if (!cur.step.free) return;
            core.playClick();
            refs.fmt.classList.add('is-off');
            refs.frame.classList.remove('is-fmt');
            freeText();
          });
        }
      },
      render: function (ctx) {
        cur = ctx;
        var step = ctx.step, st = ctx.state;
        var chosen = !!st.type;
        refs.card.classList.toggle('is-empty', !chosen);
        refs.illust.classList.toggle('is-off', !chosen);
        refs.text.classList.toggle('is-off', !chosen);
        if (chosen) {
          refs.illust.style.backgroundImage = "url('" + data.types[st.type].illust + "')";
          refs.text.textContent = data.types[st.type].text;
        }
        refs.text.classList.toggle('is-picked', !!step.picked);
        refs.frame.classList.toggle('is-fmt', !!step.format);
        if (F) {
          refs.frame.dataset.screen = step.screen;
          refs.frame.classList.toggle('is-saving', !!step.saving);
          refs.frame.classList.toggle('is-free', !!step.free);
          refs.frame.classList.remove('has-sel');
          refs.card.classList.remove('is-picked');
          if (step.screen === 'saved') snapshot(refs.thumb, 150);
        }
        paintCard();
        refs.bar.classList.add('is-off');
        refs.sub.classList.add('is-off');
        refs.fmt.classList.add('is-off');
        btns = {};
        if (step.bar === 'bg') bgBar();
        if (step.bar === 'text') textBar(!!step.page2);
        if (step.on && btns[step.on]) btns[step.on].classList.add('is-on');
        if (step.sub === 'palette') palette();
        if (step.sub === 'fonts') fonts();
        if (step.sub === 'size') sizePanel();
        if (step.format) { refs.bar.classList.add('is-off'); formatPanel(); }
      }
    };
  }
};
