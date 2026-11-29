Core.apps.chat = {
  cls: 'cf-phone',
  create: function (data, core) {
    var I = core.icon;
    var IMG = data.imgBase || '../../sa/04/img/';
    var refs = {};
    var SMILE = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="var(--c-gray-3)"/><circle cx="8.6" cy="10" r="1.3" fill="var(--c-black)"/><circle cx="15.4" cy="10" r="1.3" fill="var(--c-black)"/><path d="M7.5 14c1.2 2.6 7.8 2.6 9 0" fill="none" stroke="var(--c-black)" stroke-width="1.8" stroke-linecap="round"/></svg>';
    var LOCK = '<svg class="lk" viewBox="0 0 16 16"><path d="M4 7V5a4 4 0 0 1 8 0v2h1v8H3V7zm2 0h4V5a2 2 0 0 0-4 0z"/></svg>';
    var SEND = '<svg viewBox="0 0 24 24"><path d="M3 20.5L22 12 3 3.5v6.7l12 1.8-12 1.8z"/></svg>';
    var PHONE = '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>';

    function barHtml(send) {
      return '<div class="cf-bar"><i class="cf-plus">+</i><span class="cf-ph">메시지 입력</span>' +
        (send ? '<i class="cf-kbd">' + I('keyboard') + '</i><i class="cf-go" data-hit="send">' + SEND + '</i>'
              : '<i class="cf-smile" data-hit="open">' + SMILE + '</i><i class="cf-hash">#</i>') + '</div>';
    }
    function tabsHtml(on) {
      return '<div class="cf-tabs">' + ['검색', '이모티콘', '미니', '발견'].map(function (t, i) {
        return '<span' + (i === on ? ' class="on"' : '') + (i === 1 ? ' data-hit="tab"' : '') + '>' + t + '</span>';
      }).join('') + '</div>';
    }
    function searchSheetHtml() {
      return '<div class="cf-sheet"><i class="cf-handle"></i>' + tabsHtml(0) +
        '<div class="cf-sfield">' + LOCK + '모든 이모티콘을 자유롭게!<b>›</b></div><div class="cf-mag" data-hit="search">' + I('search') + '</div>' +
        '<span class="cf-lab" style="top:146px">추천 키워드</span>' +
        '<div class="cf-chips" style="top:172px">' + ['ㅠㅠ', '감사합니다', '화이팅', 'ㅋㅋㅋㅋㅋ', '네', 'ㅎㅎ'].map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>' +
        '<span class="cf-lab" style="top:236px">많이 검색하는 이모티콘</span>' +
        '<div class="cf-rank"><p style="left:16px;top:0"><em style="background-image:url(' + IMG + 'rank_1.png)"></em><b>1</b>안원잘부 ›</p><p style="left:220px;top:0"><em style="background-image:url(' + IMG + 'rank_2.png)"></em><b>2</b>우땅이 ›</p>' +
        '<p style="left:16px;top:40px"><em style="background-image:url(' + IMG + 'rank_3.png)"></em><b>3</b>44교시 생존수업 ›</p><p style="left:220px;top:40px"><em style="background-image:url(' + IMG + 'rank_4.png)"></em><b>4</b>면작귀 ›</p></div></div>';
    }
    function resultSheetHtml() {
      return '<div class="cf-sheet"><i class="cf-handle"></i>' + tabsHtml(0) +
        '<div class="cf-chips" style="top:90px"><span class="back">‹</span><span class="dark">잠금 해제</span><span class="light">감사</span><span class="light">감사합니다</span></div></div><div class="cf-result"></div>';
    }
    function emojiSheetHtml() {
      return '<div class="cf-sheet"><i class="cf-handle"></i>' + tabsHtml(1) +
        '<div class="cf-cats"><i class="on" style="background-image:url(' + IMG + 'cat_recent.png)"></i><i class="all">ALL</i>' +
        [1, 2, 3, 4, 5, 6].map(function (n) { return '<i style="background-image:url(' + IMG + 'cat_' + n + '.png)"></i>'; }).join('') +
        '</div><span class="cf-lab" style="top:132px">최근사용</span></div>' +
        '<div class="cf-recent">' + (data.used || []).map(function (n) { return '<img src="' + IMG + n + '.png" alt="">'; }).join('') + '</div>';
    }
    function lineHtml(who, html, me, isImg, face, isNew) {
      var faceEl = (!me && face) ? '<span class="cf-face" style="background-image:url(' + IMG + 'face_' + face + '.png)"></span>' : '';
      var body = isImg ? '<img class="cf-stk" src="' + IMG + html + '.png" alt="">' : '<span class="cf-bubble">' + html + '</span>';
      return '<div class="cf-line' + (isNew ? ' is-new' : '') + (me ? ' is-me' : '') + '">' + faceEl + '<span>' + (me ? '' : '<span class="cf-who">' + who + '</span>') + body + '</span></div>';
    }

    if (data.mode === 'group') {
      return {
        refs: refs,
        build: function (screen, frame) {
          frame.classList.add('p14-phone');
          var job = 'store', gender = 'm';
          try {
            job = sessionStorage.getItem('sa01_job') || job;
            gender = sessionStorage.getItem('sa01_gender') || gender;
          } catch (e) {}
          var base = data.imgBase || '../../sa/01/img/';
          var msgs = (data.messages || []).map(function (m) {
            return '<div class="p14-msg ' + m.cls + '">' + m.html + '</div>';
          }).join('');
          screen.insertAdjacentHTML('beforeend',
            '<div class="p14-title">' + I('back') + (data.title || '') + '</div>' +
            '<img class="p14-photo" src="' + base + 'p15_result_' + job + '_' + gender + '.jpg" alt="' + (data.photoAlt || '') + '">' +
            '<span class="p14-share">' + I('share') + '</span>' +
            msgs +
            '<div class="p14-in"><i>+</i></div>');
          refs.frame = frame;
          refs.photo = screen.querySelector('.p14-photo');
          refs.share = screen.querySelector('.p14-share');
          refs.msgs = Array.prototype.slice.call(screen.querySelectorAll('.p14-msg'));
        },
        render: function (ctx) {
          var show = ctx.step.show || 0;
          refs.photo.classList.toggle('is-on', show >= 1);
          refs.share.classList.toggle('is-on', show >= 1);
          refs.msgs.forEach(function (el, i) { el.classList.toggle('is-on', show >= i + 2); });
        }
      };
    }

    return {
      refs: refs,
      build: function (screen, frame) {
        screen.insertAdjacentHTML('beforeend',
          '<div class="cf-head">' + I('back') + '<span class="nm"></span>' + I('search') + PHONE + I('menu') + '</div>' +
          '<div class="cf-chat is-tall"></div>' +
          '<div class="cf-prev is-off"><svg class="st" viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7-6.2-3.6-6.2 3.6 1.4-7L2 9.3l7-.8z"/></svg><svg class="cl" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg><img alt=""></div>' +
          '<div class="cf-input is-bottom">' + barHtml(false) + '</div>' +
          '<div class="cf-panel is-off"></div>' +
          '<div class="cf-find is-off"><i class="cf-handle"></i><div class="cf-ffield">' + I('back') + '찾고싶은 이모티콘을 검색해보세요.</div>' + core.kbdCj() + '</div>');
        refs.frame = frame;
        refs.headName = screen.querySelector('.cf-head .nm');
        refs.chat = screen.querySelector('.cf-chat');
        refs.prev = screen.querySelector('.cf-prev');
        refs.prevImg = refs.prev.querySelector('img');
        refs.input = screen.querySelector('.cf-input');
        refs.panel = screen.querySelector('.cf-panel');
        refs.find = screen.querySelector('.cf-find');
      },
      render: function (ctx) {
        var stage = ctx.step.stage;
        if (!stage) {
          var mode = ctx.step.panel || '';
          var open = !!mode;
          refs.chat.classList.toggle('is-tall', !open);
          refs.input.classList.toggle('is-bottom', !open);
          refs.panel.classList.toggle('is-off', !open);
          if (mode === 'kb') refs.panel.innerHTML = core.kbdCj();
          else if (mode === 'search') refs.panel.innerHTML = searchSheetHtml();
          else if (mode === 'emoji') refs.panel.innerHTML = emojiSheetHtml();
          else refs.panel.innerHTML = '';
          return;
        }
        var roundIdx = ctx.step.round || 0;
        var rData = (data.rounds && data.rounds[roundIdx]) || {};
        var isDone = stage === 'done';
        var picked = ctx.state.pickedImg || (rData.stickers && rData.stickers[0]) || '';
        refs.headName.textContent = rData.friend || '';
        var lines = [lineHtml(rData.friend, rData.friendMsg, false, false, rData.face, stage === 'emotion')];
        if (stage !== 'emotion') lines.push(lineHtml('나', rData.myMsg, true, false, '', stage === 'sent'));
        if (isDone) lines.push(lineHtml('나', picked, true, true, '', true));
        refs.chat.innerHTML = lines.join('');
        refs.chat.classList.toggle('is-tall', isDone);
        refs.input.classList.toggle('is-bottom', isDone);
        var sendBar = stage === 'send';
        refs.input.innerHTML = barHtml(sendBar);
        if (ctx.api) {
          if (sendBar) ctx.api.hitPad(refs.input.querySelector('[data-hit="send"]'), 'send');
          else ctx.api.hitPad(refs.input.querySelector('[data-hit="open"]'), 'open');
        }
        refs.prev.classList.toggle('is-off', stage !== 'send');
        if (stage === 'send') refs.prevImg.src = IMG + picked + '.png';
        refs.find.classList.toggle('is-off', stage !== 'keyword');
        refs.panel.classList.toggle('is-off', isDone);
        if (stage === 'emotion' || stage === 'sent' || stage === 'open' || stage === 'keyword') {
          refs.panel.innerHTML = core.kbdCj();
        } else if (stage === 'search') {
          refs.panel.innerHTML = searchSheetHtml();
          if (ctx.api) ctx.api.hitPad(refs.panel.querySelector('[data-hit="search"]'), 'search');
        } else if (stage === 'pick' || stage === 'send') {
          refs.panel.innerHTML = resultSheetHtml();
          var box = refs.panel.querySelector('.cf-result');
          (rData.stickers || []).forEach(function (name) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.innerHTML = '<img src="' + IMG + name + '.png" alt="">';
            if (stage === 'send') {
              btn.disabled = true;
            } else {
              if (ctx.state.pickedImg === name) btn.classList.add('is-selected');
              btn.addEventListener('click', function () {
                if (core.editMode) return;
                core.playClick();
                Array.prototype.forEach.call(box.querySelectorAll('button'), function (b) { b.classList.remove('is-selected'); });
                btn.classList.add('is-selected');
                ctx.state.pickedImg = name;
                if (ctx.api) ctx.api.reveal();
              });
            }
            box.appendChild(btn);
          });
          if (stage === 'pick' && ctx.state.pickedImg && ctx.api) ctx.api.reveal();
        } else {
          refs.panel.innerHTML = '';
        }
      }
    };
  }
};