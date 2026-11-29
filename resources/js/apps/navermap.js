Core.apps.navermap = {
  cls: 'nm',
  create: function (data, core) {
    var refs = {};
    var LAY = data.layers || {};
    var HIT = data.hits || {};
    var IMG = data.imgBase || '../../sa/08/img/';
    var PT = 3.1;
    var LISTS = [42, 49, 50, 51, 54, 57, 63];
    var CAT = ['한식', '국수', '중식', '선착장', '국가유산'];
    var DOW = ['일', '월', '화', '수', '목', '금', '토'];
    var HOL = { 3: '개천절', 5: '대체휴일', 9: '한글날' };
    var SVG = {
      userFill: core.icon('userFill', 'width="46" height="46" style="vertical-align:-8px;margin-right:14px"'),
      calendarFill: '<svg viewBox="0 0 24 24" width="46" height="46" style="vertical-align:-8px;margin-right:14px"><rect x="3" y="4.5" width="18" height="16" rx="2" fill="#222"/><rect x="6" y="10" width="3" height="3" fill="#fff"/><rect x="10.5" y="10" width="3" height="3" fill="#fff"/><rect x="15" y="10" width="3" height="3" fill="#fff"/><rect x="6" y="14.5" width="3" height="3" fill="#fff"/><rect x="10.5" y="14.5" width="3" height="3" fill="#fff"/></svg>'
    };
    var COL = {
      '#ffffff': 'var(--c-white)',
      '#F7F7F7': 'var(--c-white)',
      '#999999': 'var(--c-gray-4)',
      '#0070C0': 'var(--c-gpt-line)'
    };

    function pct(v) { return v + '%'; }
    function col(v) { return COL[v] || v; }

    function dyn(t, s, st) {
      var o = t.replace(/〮/g, '·').replace('국특원 찜닭', st.restaurant || '국특원 찜닭');
      if (s === 49 && o === '한식' && st.restaurant === '에듀국시') o = '국수';
      if (s === 47) o = o.replace(/10\.2\.\(금\) 오후 1:00 · 4명/, st.date + ' 오후 ' + st.time + ' · ' + st.people);
      return o;
    }

    function phImg(s, k, st) {
      var noodle = st.restaurant === '에듀국시';
      if (s === 42) return ['chicken_a', 'chicken_b', 'noodle_a', 'noodle_b'][k];
      if (s === 49) return (noodle ? ['noodle_a', 'noodle_b', 'chicken_b', 'chicken_a'] : ['chicken_a', 'chicken_b', 'noodle_b', 'noodle_a'])[k];
      if (s === 43 || s === 48) return (noodle ? ['noodle_a', 'noodle_b'] : ['chicken_a', 'chicken_b'])[k];
      if (s === 44) return noodle ? 'noodle_big' : 'chicken_big';
      return ['boat_a', 'boat_b', 'dosan_a', 'dosan_b'][k];
    }

    function renderLayers(s, st) {
      var ph = 0;
      var lastName = null;
      (LAY[s] || []).forEach(function (e) {
        if (e[0] === 'p') {
          var d = core.el('div', 'nm-pic');
          d.style.cssText = 'left:' + pct(e[2]) + ';top:' + pct(e[3]) + ';width:' + pct(e[4]) + ';height:' + pct(e[5]);
          var l = e[6], t = e[7], r = e[8], b = e[9];
          var bw = 100 / (1 - l - r), bh = 100 / (1 - t - b);
          d.innerHTML = '<img src="' + IMG + 'p10_img' + e[1] + '.jpg" alt="" style="width:' + bw + '%;height:' + bh + '%;left:' + (-l * bw) + '%;top:' + (-t * bh) + '%">';
          refs.body.appendChild(d);
        } else if (e[0] === 's') {
          var sEl = core.el('div');
          if (e[6] && (s === 43 || s === 48) && ph === 0) {
            var bg = core.el('div', 'nm-shp');
            bg.style.cssText = 'left:0;top:71.8%;width:100.2%;height:23.2%;background:var(--c-white)';
            refs.body.appendChild(bg);
          }
          if (e[6]) {
            sEl.className = 'nm-ph';
            sEl.style.backgroundImage = "url('" + IMG + 'p10_ph_' + phImg(s, ph++, st) + ".png')";
          } else {
            sEl.className = 'nm-shp';
            sEl.style.background = col(e[5]);
          }
          sEl.style.left = pct(e[1]);
          sEl.style.top = pct(e[2]);
          sEl.style.width = pct(e[3]);
          sEl.style.height = pct(e[4]);
          refs.body.appendChild(sEl);
        } else {
          if (LISTS.indexOf(s) >= 0 && lastName && CAT.indexOf(e[1]) >= 0) {
            var sp = core.el('span', '', dyn(e[1], s, st));
            sp.style.cssText = 'margin-left:9px;font-weight:400;color:var(--c-gray-6);font-size:.85em';
            lastName.appendChild(sp);
            return;
          }
          var ov = core.el('div', 'nm-ov', dyn(e[1], s, st));
          if (e[9] === '#0070C0') lastName = ov;
          var dm = s === 44 && /^10\.(\d) \(.\)$/.exec(e[1]);
          if (dm) {
            var k = Number(dm[1]) - 1;
            var chip = core.el('div', 'nm-chip44');
            chip.style.left = pct(3.5 + 23.9 * k);
            refs.body.appendChild(chip);
            ov.classList.add('nm-d44');
            ov.style.left = pct(3.5 + 23.9 * k);
            refs.body.appendChild(ov);
            return;
          }
          ov.style.cssText = 'left:' + pct(e[10] === 'l' ? e[2] + 2.3 + (s === 42 ? 1.3 : 0) : e[2]) + ';top:' + pct(e[3]) + ';width:' + pct(e[4]) + ';height:' + pct(e[5]) +
            ';font-size:' + (e[7] * PT * (LISTS.indexOf(s) >= 0 && e[7] >= 8 ? 0.55 : (s === 44 && e[7] >= 6 ? 0.82 : 1))) + 'px;font-weight:' + (e[8] ? 700 : 500) +
            (e[6] ? ';background:' + col(e[6]) : '') + (e[9] ? ';color:' + col(e[9]) : '') + (e[10] === 'ctr' ? ';text-align:center' : '') + (e[6] === '#999999' ? ';color:var(--c-black)' : '');
          if (e[10] === 'ctr' && e[1] === '국특원 찜닭' && e[6] !== '#F7F7F7') {
            ov.style.textAlign = 'left';
            ov.style.whiteSpace = 'nowrap';
            var dy = s === 44 ? -1.3 : s === 47 ? 0 : (e[3] < 20 ? -1.04 : 0);
            ov.style.top = pct(e[3] + dy);
            if (dy) ov.style.height = pct(e[5] - dy);
            ov.style.paddingLeft = (s === 44 ? 7.7 : s === 47 ? 2.4 : (e[3] < 20 ? 15.7 : 8.5)) + 'px';
          }
          refs.body.appendChild(ov);
        }
      });
    }

    function addHot(name, cls, ctx, onClick) {
      var r = HIT[name];
      if (!r) return null;
      var b = core.el('button', 'nm-hot' + (cls ? ' ' + cls : ''));
      b.type = 'button';
      b.dataset.hit = name;
      b.style.cssText = 'left:' + pct(r[0]) + ';top:' + pct(r[1]) + ';width:' + pct(r[2]) + ';height:' + pct(r[3]);
      if (onClick) b.addEventListener('click', onClick);
      refs.body.appendChild(b);
      core.hitPad(b, name, ctx.page.hot);
      return b;
    }

    function renderReserve(ctx) {
      var st = ctx.state;
      var cal = DOW.map(function (d, c) { return '<div class="nm-f-wd" style="left:' + (113 + 142.4 * c) + 'px">' + d + '</div>'; }).join('');
      for (var d = 1; d <= 31; d++) {
        var c = (d + 3) % 7, r = Math.floor((d + 3) / 7);
        var red = c === 0 || HOL[d];
        cal += '<button type="button" class="nm-f-d' + (red ? ' is-red' : '') + '" data-d="' + d + '" style="left:' + (113 + 142.4 * c - 71) + 'px;top:' + (1009 + 147 * r - 73) + 'px">' + d + (HOL[d] ? '<small>' + HOL[d] + '</small>' : '') + '</button>';
      }
      var people = [2, 3, 4, 5].map(function (n, k) { return '<button type="button" class="nm-f-chip" data-p="' + n + '명" style="left:' + (42 + 177 * k) + 'px">' + n + '명</button>'; }).join('');
      var times = ['12:00', '1:00', '2:00', '3:00'].map(function (t, k) { return '<button type="button" data-t="' + t + '" style="left:' + (42 + 253 * k) + 'px">' + t + '</button>'; }).join('');
      var f = core.el('div', 'nm-f');
      var bgImg = "url('" + IMG + "p10_img28.jpg')";
      f.innerHTML =
        '<div class="nm-f-stat" style="background-image:' + bgImg + '"></div><div class="nm-f-head">예약하기<span class="nm-f-x"></span></div>' +
        '<div class="nm-f-scroll"><div class="nm-f-in" style="height:1700px">' +
        '<div class="nm-f-card nm-f-gray" style="top:60px;height:192px;border-radius:36px;padding:38px 40px"><p style="margin:0;font:400 36px var(--ff-body);color:var(--c-gray-5)">2~5명 · <span style="color:var(--c-primary)">신청후확정</span></p><p style="margin:14px 0 0;font:700 48px var(--ff-body)">예약 ›</p></div>' +
        '<p class="nm-f-t" style="top:307px">' + SVG.userFill + '인원을 선택해 주세요</p>' + people +
        '<p class="nm-f-t nm-f-head2" style="top:629px">' + SVG.calendarFill + '날짜 · 시간을 선택해 주세요</p>' +
        '<div class="nm-f-mon"><span>‹</span>2026. 10<span>›</span></div>' + cal +
        '<div class="nm-f-time is-hide"><p>오후</p>' + times + '</div>' +
        '<p class="nm-f-toast is-hide">인원을 먼저 선택해주세요.</p>' +
        '</div></div>' +
        '<div class="nm-f-bar"><button type="button" class="nm-f-btn is-sub" style="left:42px;width:491px">닫기</button><button type="button" class="nm-f-btn is-main nm-f-next" style="left:552px;width:486px" disabled>다음</button></div><div class="nm-f-nav" style="background-image:' + bgImg + '"></div>';
      refs.body.appendChild(f);

      var scrollEl = f.querySelector('.nm-f-scroll');
      var inEl = f.querySelector('.nm-f-in');
      var head2El = f.querySelector('.nm-f-head2');
      var timeEl = f.querySelector('.nm-f-time');
      var toastEl = f.querySelector('.nm-f-toast');
      var nextEl = f.querySelector('.nm-f-next');
      var toastTimer = null;

      function sel(q, target) {
        Array.prototype.forEach.call(f.querySelectorAll(q), function (b) { b.classList.toggle('is-on', b === target); });
      }
      function check() { nextEl.disabled = !(st.people && st.date && st.time); }
      function head2() {
        head2El.innerHTML = SVG.calendarFill + (st.date ? st.date.replace(/^10\.(\d+)\.\((.)\)$/, '10. $1. ($2)') : '날짜') + (st.time ? ' · 오후 ' + st.time : ' · 시간을 선택해 주세요');
        if (!st.date) head2El.innerHTML = SVG.calendarFill + '날짜 · 시간을 선택해 주세요';
      }
      Array.prototype.forEach.call(f.querySelectorAll('.nm-f-chip'), function (b) {
        b.addEventListener('click', function () {
          core.playClick();
          sel('.nm-f-chip', b);
          st.people = b.dataset.p;
          check();
        });
      });
      Array.prototype.forEach.call(f.querySelectorAll('.nm-f-d'), function (b) {
        b.addEventListener('click', function () {
          if (!st.people) {
            toastEl.classList.remove('is-hide');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(function () { toastEl.classList.add('is-hide'); }, 3000);
            return;
          }
          core.playClick();
          sel('.nm-f-d', b);
          var day = Number(b.dataset.d);
          st.date = '10.' + day + '.(' + DOW[(day + 3) % 7] + ')';
          timeEl.classList.remove('is-hide');
          inEl.style.height = '1960px';
          head2();
          check();
          setTimeout(function () { scrollEl.scrollTo({ top: 520, behavior: 'smooth' }); }, 50);
        });
      });
      Array.prototype.forEach.call(f.querySelectorAll('.nm-f-time button'), function (b) {
        b.addEventListener('click', function () {
          core.playClick();
          sel('.nm-f-time button', b);
          st.time = b.dataset.t;
          head2();
          check();
        });
      });
      nextEl.addEventListener('click', function () {
        core.playClick();
        ctx.api.advance();
      });
    }

    function renderConfirm(ctx) {
      var st = ctx.state;
      var f = core.el('div', 'nm-f');
      var bgImg = "url('" + IMG + "p10_img28.jpg')";
      f.innerHTML =
        '<div class="nm-f-stat" style="background-image:' + bgImg + '"></div><div class="nm-f-head"><span class="nm-f-back"></span>예약하기<span class="nm-f-x"></span></div>' +
        '<div class="nm-f-scroll"><div class="nm-f-in" style="height:3320px">' +
        '<div class="nm-f-card" style="top:16px;height:299px;border:3px solid var(--c-cv-mute);padding:38px 40px"><p style="margin:0;font:700 46px var(--ff-body)">예약</p>' +
        '<p style="margin:20px 0 0;font:400 40px/1.5 var(--ff-body)"><span style="color:var(--c-gray-5)">일정 · </span>' + st.date + ' 오후 ' + st.time + '</p><p style="margin:0;font:400 40px/1.5 var(--ff-body)"><span style="color:var(--c-gray-5)">인원 · </span>' + st.people + '</p></div>' +
        '<div class="nm-f-gray" style="top:401px;height:165px"><p class="nm-f-t" style="left:40px;top:50px;font-size:44px">쿠폰 2개</p><p class="nm-f-sm" style="right:115px;top:56px;font-size:40px">쿠폰 선택</p><span class="nm-f-chev" style="top:40px"></span></div>' +
        '<div class="nm-f-line" style="top:660px;height:3px;left:42px;width:996px"></div>' +
        '<p class="nm-f-t" style="top:740px;font-size:52px">예약자 정보</p>' +
        '<p class="nm-f-t" style="top:858px;font-size:44px">김누리</p><p class="nm-f-sm" style="left:42px;top:925px;font-size:40px;color:var(--c-text)">010-12**-34**</p>' +
        '<div style="position:absolute;right:42px;top:850px;width:155px;height:92px;border-radius:22px;background:var(--c-white);font:500 36px/92px var(--ff-body);text-align:center">변경</div>' +
        '<div class="nm-f-gray" style="top:1058px;height:242px"><p class="nm-f-sm" style="left:42px;top:40px;color:var(--c-gray-4)">업체에 요청하실 내용을 적어주세요.</p><p class="nm-f-sm" style="right:42px;bottom:24px;font-size:30px;color:var(--c-gray-4)">0 / 500</p></div>' +
        '<div class="nm-f-gray" style="top:1360px;height:100px;border-radius:50px;left:130px;width:820px"><p class="nm-f-sm" style="left:0;width:100%;top:26px;text-align:center;font-size:34px">실제 방문자가 다르다면 정보를 추가해주세요.<i class="nm-f-chv"></i></p></div>' +
        '<div class="nm-f-line" style="top:1540px;height:3px;left:42px;width:996px"></div>' +
        '<p class="nm-f-t" style="top:1610px;font-size:52px">예약 시 확인해 주세요.</p>' +
        '<div class="nm-f-gray" style="top:1740px;height:300px;padding:40px"><p style="margin:0;font:700 44px var(--ff-body)">주차 안내</p><p style="margin:24px 0 0;font:400 40px/1.4 var(--ff-body);color:var(--c-gray-7)">매장 전용 주차장 이용 바랍니다.</p></div>' +
        '<div class="nm-f-line" style="top:2130px"></div>' +
        '<p class="nm-f-t" style="top:2260px;font-size:52px">판매자 정보</p><span class="nm-f-chev" style="top:2236px"></span>' +
        '<div class="nm-f-line" style="top:2400px;height:3px;left:42px;width:996px"></div>' +
        '<div class="nm-f-agree" data-hit="agree"><i class="nm-f-box"></i>아래 내용에 모두 동의합니다<small style="font-size:32px;color:var(--c-primary);font-weight:500">*필수</small></div>' +
        '<div class="nm-f-gray" style="top:2650px;height:300px"><p class="nm-f-sm" style="left:42px;top:50px;font:600 40px var(--ff-body);color:var(--c-text)">개인정보 수집 및 이용 안내</p><span class="nm-f-chev" style="top:36px"></span><div style="position:absolute;left:0;top:148px;width:100%;height:2px;background:var(--c-gray-1)"></div><p class="nm-f-sm" style="left:42px;top:200px;font:600 40px var(--ff-body);color:var(--c-text)">개인정보 제3자 제공 동의</p><span class="nm-f-chev" style="top:186px"></span></div>' +
        '</div></div>' +
        '<div class="nm-f-bar"><button type="button" class="nm-f-btn is-sub" style="left:42px;width:200px">이전</button><button type="button" class="nm-f-btn is-main nm-f-book" data-hit="book" style="left:262px;width:776px" disabled>예약하기</button></div><div class="nm-f-nav" style="background-image:' + bgImg + '"></div>';
      refs.body.appendChild(f);

      var agree = f.querySelector('.nm-f-agree');
      var box = f.querySelector('.nm-f-box');
      var book = f.querySelector('.nm-f-book');
      refs.confirm = { agree: agree, box: box, book: book };

      agree.addEventListener('click', function () {
        core.playClick();
        box.classList.add('is-on');
        box.innerHTML = core.icon('check');
        book.disabled = false;
        ctx.api.say('예약하기 버튼을 클릭해<br>마무리해요!', 'main');
        ctx.api.finger('book', true);
      });
      book.addEventListener('click', function () {
        core.play('correct');
        ctx.api.advance();
      });
    }

    return {
      refs: refs,
      build: function (screen, frame) {
        var home = '<div class="app-home is-sky"><button type="button" class="app-icon is-dark" data-hit="app" aria-label="네이버 지도"><i style="background:var(--c-white)"><img src="' + core.legacy + 'img/app/logo_navermap.png" alt="" style="object-fit:contain"></i>네이버 지도</button></div>';
        var body = core.el('div', 'nm-body');
        screen.insertAdjacentHTML('beforeend', home);
        screen.appendChild(body);
        refs.frame = frame;
        refs.screen = screen;
        refs.body = body;
      },
      render: function (ctx) {
        var step = ctx.step;
        refs.frame.dataset.screen = step.screen;
        refs.body.textContent = '';
        refs.confirm = null;
        if (step.screen === 'home') return;
        if (step.screen === 'p08') {
          var p08 = core.el('div', 'nm-p08');
          if (step.map) {
            p08.classList.add('is-map');
            p08.style.backgroundImage = "url('" + IMG + step.map + "')";
          } else {
            p08.style.backgroundImage = "url('" + core.legacy + "img/app/logo_navermap.png')";
          }
          refs.body.appendChild(p08);
          return;
        }
        if (step.form === 'reserve') { renderReserve(ctx); return; }
        if (step.form === 'confirm') { renderConfirm(ctx); return; }
        renderLayers(step.s, ctx.state);
        if (step.hit) addHot(step.hit, 'hit-pulse', ctx);
        if (step.rows) {
          var hasCheck = step.rows.some(function (x) { return x.wrong || x.right; });
          step.rows.forEach(function (row) {
            var cls = row.off ? 'is-off' : (hasCheck ? '' : 'hit-pulse');
            addHot(row.r, cls, ctx, function (ev) {
              var b = ev.currentTarget;
              if (row.wrong) {
                core.play('wrong');
                b.classList.remove('is-wrong');
                void b.offsetWidth;
                b.classList.add('is-wrong');
                ctx.api.say(row.wrong, step.pose || 'main');
                return;
              }
              if (row.pick) ctx.state.restaurant = row.pick;
              if (step.last) { core.play('correct'); ctx.api.finish(); return; }
              if (row.right) core.play('correct'); else core.playClick();
              ctx.api.advance();
            });
          });
        }
      }
    };
  }
};
