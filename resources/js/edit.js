(function () {
  var Core = window.Core;
  var Edit = { on: true };

  function selOf(node) {
    if (node._sel) return node._sel;
    if (node.id) return '#' + node.id;
    var c = Array.prototype.slice.call(node.classList).filter(function (x) { return !/^(is-|js-)/.test(x); })[0];
    return node.tagName.toLowerCase() + (c ? '.' + c : '');
  }
  function num(v) { return Math.round(v * 1000) / 1000; }

  Edit.line = function (node) {
    var r = node._ref;
    var arr = '[' + r.map(num).join(', ') + ']';
    if (node._hot) return node._hot + ': ' + arr + ',';
    if (node._base) return node._fg && /^FG./.test(node._fg) ? node._fg.slice(3) + ': ' + arr + ',' : (node._fg || 'FG.' + selOf(node)) + ' = ' + arr + ';';
    if (r.length === 4) return selOf(node) + ' { left:' + num(r[0]) + 'px; top:' + num(r[1]) + 'px; width:' + num(r[2]) + 'px; height:' + num(r[3]) + 'px; }';
    return selOf(node) + ' = [' + r.map(num).join(', ') + '];';
  };
  Edit.keyOf = function (node) { return node._base ? (node._fg || node._name || selOf(node)) : selOf(node); };

  Edit.syncStep = function (n) {
    var q = location.search;
    history.replaceState(null, '', /[?&]step=[0-9]+/.test(q) ? q.replace(/([?&])step=[0-9]+/, '$1step=' + n) : q + (q ? '&' : '?') + 'step=' + n);
  };

  Edit.init = function (o) {
    var STORE_KEY = 'boxedit:' + location.pathname;
    var saved = {};
    try { saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || '{}'); } catch (e) { saved = {}; }
    function persist() { try { sessionStorage.setItem(STORE_KEY, JSON.stringify(saved)); } catch (e) {} }
    function copyText(s, done) {
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = s;
        ta.style.cssText = 'position:fixed;left:-999px;top:0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        ta.remove();
        done();
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done, fallback);
      else fallback();
    }
    function apply(node) {
      if (node._hot) { Core.padApply(node); return; }
      var r = node._ref;
      if (node._base) { node.style.left = (node._base[0] + r[0]) + 'px'; node.style.top = (node._base[1] + r[1]) + 'px'; }
    }
    function nameOf(node) { return node._hot ? '[클릭 영역 → HOT.' + node._hot + '] ' : '[손가락 → ' + node._fg + '] '; }

    var style = document.createElement('style');
    style.textContent = '.is-box-edit [data-box]{outline:2px dashed #e5342f}.is-box-edit .finger-guide[data-box]{animation:none !important}.is-box-edit [data-box].is-box-sel{outline:3px solid #2fbf71}.is-box-edit :not(.hit-pulse):not(.is-fg-target)>hit-pad{display:none !important}';
    document.head.appendChild(style);
    document.body.classList.add('is-box-edit');

    var bar = document.createElement('div');
    bar.style.cssText = 'position:fixed;left:10px;top:10px;z-index:9999;display:flex;align-items:center;gap:10px;padding:8px 14px;border-radius:8px;background:#111;color:#ff0;font:600 18px Pretendard,sans-serif';
    var txt = document.createElement('span');
    function mkBtn(label, fn) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.style.cssText = 'padding:4px 12px;border:0;border-radius:6px;background:#ff0;color:#111;font:700 18px Pretendard,sans-serif;cursor:pointer';
      b.addEventListener('click', fn);
      return b;
    }
    bar.appendChild(mkBtn('◀ 이전', function () { move(-1); }));
    bar.appendChild(txt);
    bar.appendChild(mkBtn('다음 ▶', function () { move(1); }));
    var cnt = document.createElement('span');
    cnt.style.cssText = 'color:#9f9;font-size:15px';
    function flash(b, t) { var o0 = b.textContent; b.textContent = t; setTimeout(function () { b.textContent = o0; }, 1200); }
    var copyOne = mkBtn('복사', function () { if (sel) copyText(Edit.line(sel), function () { flash(copyOne, '복사됨'); }); });
    var copyAll = mkBtn('전체 복사', function () {
      var keys = Object.keys(saved);
      if (!keys.length) { flash(copyAll, '모은 값 없음'); return; }
      copyText('/* ' + location.pathname.split('/').slice(-2).join('/') + ' */' + String.fromCharCode(10) + keys.map(function (k) { return saved[k]; }).join(String.fromCharCode(10)), function () { flash(copyAll, '복사됨'); });
    });
    var clearAll = mkBtn('지우기', function () { saved = {}; persist(); showCount(); });
    [cnt, copyOne, copyAll, clearAll].forEach(function (x) { bar.appendChild(x); });
    document.body.appendChild(bar);
    function showCount() { cnt.textContent = '모은 값 ' + Object.keys(saved).length + '개'; }
    showCount();

    var m = location.search.match(/[?&]step=([0-9]+)/);
    if (m) o.step.set(Math.max(1, Math.min(+m[1], o.step.count)));

    var sel = null;
    function say(s) { txt.textContent = o.step.label(o.step.get()) + '  ' + s; }
    function refresh() {
      apply(sel);
      sel.dataset.box = sel._ref.join(',');
      saved[Edit.keyOf(sel)] = Edit.line(sel);
      persist();
      showCount();
      say(nameOf(sel) + Edit.line(sel));
    }
    function move(d) {
      var n = o.step.get() + d;
      if (n < 1 || n > o.step.count) return;
      if (sel) sel.classList.remove('is-box-sel');
      sel = null;
      o.step.go(n);
      say('박스를 클릭하세요');
    }
    say('박스를 클릭하세요 (방향키 이동, Shift 10px, Alt+방향키 크기, ] / [ 또는 PageDown / PageUp 단계 이동)');

    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-box]');
      if (!t) return;
      e.stopPropagation();
      e.preventDefault();
      if (sel) sel.classList.remove('is-box-sel');
      sel = t;
      t.classList.add('is-box-sel');
      refresh();
    }, true);

    document.addEventListener('keydown', function (e) {
      var dir = (e.code === 'BracketRight' || e.key === 'PageDown') ? 1 : (e.code === 'BracketLeft' || e.key === 'PageUp') ? -1 : 0;
      if (dir) { e.preventDefault(); move(dir); return; }
      if (!sel || !sel.isConnected || e.key.indexOf('Arrow') !== 0) return;
      e.preventDefault();
      var d = e.shiftKey ? 10 : 1;
      var k = e.altKey
        ? { ArrowLeft: [2, -d], ArrowRight: [2, d], ArrowUp: [3, -d], ArrowDown: [3, d] }
        : { ArrowLeft: [0, -d], ArrowRight: [0, d], ArrowUp: [1, -d], ArrowDown: [1, d] };
      if (e.ctrlKey && sel._hot) {
        if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
        while (sel._ref.length < 5) sel._ref.push(0);
        sel._ref[4] = Math.max(0, sel._ref[4] + (e.key === 'ArrowUp' ? d : -d));
        refresh();
        return;
      }
      if (k[e.key][0] >= sel._ref.length) return;
      sel._ref[k[e.key][0]] = Math.round((sel._ref[k[e.key][0]] + k[e.key][1]) * 1000) / 1000;
      refresh();
    });

    posePicker(o);
  };

  function posePicker(o) {
    var srcAttr = o.img.getAttribute('src') || '';
    var pm = srcAttr.match(/(?:^|\/)(sa|gwa)_[^/]*$/);
    var pre = (pm ? pm[1] : 'sa') + '_';
    var POSES = pre === 'gwa_'
      ? ['main', 'main_point', 'smile_point', 'smile_present', 'wink_point', 'wink_point2', 'wink_point3', 'wink_point4', 'wink_present', 'wink_present2', 'wink_walk']
      : ['main', 'main_wave', 'wink_open', 'wink_point', 'wink_point2', 'wink_point3', 'wink_point4', 'wink_present', 'smile_present', 'point_front', 'wink_jump', 'happy_jump'];
    var dir = srcAttr.replace(/(sa|gwa)_[^/]*$/, '');
    var pp = document.createElement('div');
    pp.style.cssText = 'position:fixed;right:8px;bottom:8px;z-index:99999;display:flex;flex-direction:column;gap:4px;max-width:calc(100vw - 16px);padding:8px;border-radius:8px;background:rgba(0,0,0,.82);color:#fff;font:13px sans-serif';
    pp.innerHTML = '<div data-info>캐릭터 포즈 — 눌러서 바꾸기 (표시된 이름을 steps 의 pose: 뒤에 옮겨 적음)</div><div style="display:flex;flex-wrap:nowrap;gap:4px;overflow-x:auto">' +
      POSES.map(function (n) { return '<button type="button" data-pose="' + n + '" style="flex:0 0 auto;width:70px;padding:2px;border:2px solid transparent;border-radius:6px;background:#fff;cursor:pointer;font-size:10px"><img src="' + dir + pre + n + '.png" alt="" style="display:block;width:100%;height:56px;object-fit:contain">' + n + '</button>'; }).join('') + '</div>';
    pp.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pose]');
      if (!b) return;
      o.say(o.bubble.innerHTML, b.dataset.pose);
      pp.querySelectorAll('[data-pose]').forEach(function (x) { x.style.borderColor = x === b ? '#e8317f' : 'transparent'; });
      var t = b.dataset.pose;
      pp.querySelector('[data-info]').textContent = '단계 ' + o.step.get() + ' → ' + t + '  (복사됨)';
      try { navigator.clipboard.writeText(t); } catch (err) {}
    });
    document.body.appendChild(pp);
  }

  Core.edit = Edit;
})();
