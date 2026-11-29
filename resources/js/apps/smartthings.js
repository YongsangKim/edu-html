Core.apps.smartthings = {
  cls: 'st',
  create: function (data, core) {
    var ITEMS = data.items || {};
    var ROUTINES = data.routines || {};
    var iconBase = data.iconBase || '';
    var refs = {};

    function icon(key) {
      return '<i style="background-image:url(\'' + iconBase + key + '.png\')"></i>';
    }
    function itemHtml(key) {
      var d = ITEMS[key];
      return '<div class="st-item">' + icon(d.icon) + '<div>' + d.name + '<small>' + d.sub + '</small></div></div>';
    }
    function routineHtml(v) {
      return '<div class="st-head"><span>루틴 만들기</span><b data-hit="save">저장</b></div>' +
        '<p class="st-sec">조건</p>' + (v.and ? '<div class="st-and">모든 조건 충족 (AND)</div>' : '') +
        (v.conds || []).map(itemHtml).join('') + '<div class="st-add">조건 추가</div>' +
        '<p class="st-sec">동작</p>' + (v.acts || []).map(itemHtml).join('') + '<div class="st-add" data-hit="add">동작 추가</div>';
    }
    function deviceHtml(v) {
      var d = ITEMS[v.key];
      return '<div class="st-head"><span>' + d.name + '</span><b data-hit="done">완료</b></div>' +
        '<div class="st-dev">' + icon(d.icon) + d.name + '</div>' +
        '<p class="st-sec">동작 설정</p>' +
        '<div class="st-power">전원<div class="st-power-row"><div data-hit="on">켜기</div><div>끄기</div></div><p>' + d.name + '의 전원을 켭니다.</p></div>';
    }
    function listHtml(v) {
      return (v.alert ? '<div class="st-alert">경보 알림<small>낯선 움직임 감지!</small></div>' : '') +
        '<div class="st-head"><span>루틴</span></div><p class="st-sec">저장된 루틴</p>' +
        (v.rows || []).map(function (r) {
          var d = ROUTINES[r[0]];
          return '<div class="st-row" data-routine="' + r[0] + '">' + icon(d.icon) + '<div>' + d.name + (r[2] ? '<em>비활성화</em>' : '') + '<br>' + d.sub + '</div><span class="st-toggle' + (r[1] ? ' is-on' : '') + '"></span></div>';
        }).join('') +
        (v.done ? '<div class="st-alert is-done">스마트 홈 시스템 구축 완료!</div>' : '');
    }

    return {
      refs: refs,
      build: function (screen, frame) {
        var box = core.el('div', 'st-screen');
        screen.appendChild(box);
        refs.frame = frame;
        refs.screen = screen;
        refs.box = box;
      },
      render: function (ctx) {
        var v = ctx.step.view;
        if (!v) return;
        if (v.type === 'routine') refs.box.innerHTML = routineHtml(v);
        else if (v.type === 'device') refs.box.innerHTML = deviceHtml(v);
        else refs.box.innerHTML = listHtml(v);
      }
    };
  }
};
