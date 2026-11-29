Core.kbdDb = function (dark) {
  var tools = ['kbSpark', 'kbEmoji', 'kbTranslate', 'kbClip', 'kbGear', 'dotsH'].map(function (n) { return Core.icons[n]; });
  function sp(s, c) { return '<span' + (c ? ' class="' + c + '"' : '') + '>' + s + '</span>'; }
  function row(a) { return '<div class="kbd-db-row">' + a.join('') + '</div>'; }
  function ch(s) { return s.split('').map(function (c) { return sp(c); }); }
  return '<div class="kbd-db' + (dark ? ' is-dark' : '') + '" aria-hidden="true"><div class="kbd-db-tools is-around">' + tools.map(function (s) { return '<i>' + s + '</i>'; }).join('') + '</div><div class="kbd-db-rows">' +
    row(ch('1234567890')) + row(ch('ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ')) + row(ch('ㅁㄴㅇㄹㅎㅗㅓㅏㅣ')) +
    row([sp('⇧', 'is-fn')].concat(ch('ㅋㅌㅊㅍㅠㅜㅡ'), [sp('⌫', 'is-fn')])) +
    row([sp('!#1', 'is-fn'), sp('한/영', 'is-fn'), sp('한국어', 'is-wide'), sp('.'), sp('↵', 'is-fn')]) + '</div></div>';
};
