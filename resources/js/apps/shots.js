Core.apps.shots = {
  cls: 'sh-phone',
  create: function (data, core) {
    var refs = {};
    var HIT = data.hits || {};
    var cur = null;

    function place(el, r) {
      el.style.left = r[0] + '%';
      el.style.top = r[1] + '%';
      el.style.width = r[2] + '%';
      el.style.height = r[3] + '%';
      if (r[4]) el.style.borderRadius = r[4] + 'px';
    }

    return {
      refs: refs,
      build: function (screen, frame) {
        var H = data.home || {};
        screen.insertAdjacentHTML('beforeend',
          '<img class="sh-img" alt="" draggable="false">' +
          '<div class="sh-home' + (H.round ? ' is-round' : '') + '">' +
          '<div class="phone-status is-dark"><span>' + (H.time || data.time || '13:13') + '</span><span class="sys">' + core.icon('mute') + core.icon('wifi') + core.icon('sig') + '<em>' + (data.battery || '64') + '</em></span></div>' +
          '<img src="' + (H.icon || '') + '" alt=""><span>' + (H.label || '') + '</span>' +
          '<div class="phone-nav is-light"><i></i><b></b><u></u></div></div>' +
          '<div class="sh-over"></div><div class="sh-hots"></div>');
        refs.frame = frame;
        refs.screen = screen;
        refs.img = screen.querySelector('.sh-img');
        refs.home = screen.querySelector('.sh-home');
        refs.over = screen.querySelector('.sh-over');
        refs.hots = screen.querySelector('.sh-hots');
        refs.status = screen.querySelector('.phone-screen > .phone-status');
        refs.nav = screen.querySelector('.phone-screen > .phone-nav');
      },
      render: function (ctx) {
        cur = ctx;
        var s = ctx.step;
        refs.hots.textContent = '';
        refs.screen.onclick = null;
        refs.home.style.display = s.home ? '' : 'none';
        refs.img.style.display = s.home ? 'none' : '';
        if (!s.home && s.img !== undefined) refs.img.src = (data.imgPrefix || '') + s.img + (data.imgExt || '.jpg');
        if (refs.status) refs.status.classList.toggle('is-off', !s.status);
        var nav = refs.nav || (refs.nav = refs.screen.querySelector('.phone-screen > .phone-nav'));
        if (nav) {
          nav.classList.toggle('is-off', !s.nav);
          nav.classList.toggle('is-light', s.nav === 'light');
        }
        if (!s.hit || !HIT[s.hit]) return;
        var b = core.el('button', 'sh-hot');
        b.type = 'button';
        place(b, HIT[s.hit]);
        b.dataset.hit = s.hit;
        if (s.pulse) b.style.setProperty('--pulse-c', s.pulse);
        refs.hots.appendChild(b);
        core.hitPad(b, s.hit, ctx.page.hot);
        if (s.hint && !core.editMode) {
          refs.screen.onclick = function (e) {
            if (e.target.isConnected && !refs.hots.contains(e.target)) {
              core.play('wrong');
              b.classList.add('hit-pulse');
              ctx.api.finger(b, s.hit);
            }
          };
        }
      }
    };
  }
};
