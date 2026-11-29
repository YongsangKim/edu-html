Core.kbdCj = function () {
  var I = Core.icons;
  function key(cls, inner, num) {
    return '<div class="kbd-cj-key' + (cls ? ' ' + cls : '') + '">' + (num != null ? '<small>' + num + '</small>' : '') + inner + '</div>';
  }
  function row(keys) { return '<div class="kbd-cj-row">' + keys.join('') + '</div>'; }
  return '<div class="kbd-cj"><div class="kbd-cj-tools"><i>' + I.kbEmoji + '</i><i>' + I.kbTranslate + '</i><i>' + I.kbClip + '</i><i>' + I.kbGear + '</i><i class="is-bare">' + I.kbDots + '</i></div><div class="kbd-cj-rows">' +
    row([key('', 'ㅣ', 1), key('', '·', 2), key('', 'ㅡ', 3), key('is-dk', I.kbBackspace)]) +
    row([key('', 'ㄱㅋ', 4), key('', 'ㄴㄹ', 5), key('', 'ㄷㅌ', 6), key('is-dk kbd-enter', I.kbEnter.replace('<svg ', '<svg class="ke-ent" ') + I.kbFind.replace('<svg ', '<svg class="ke-find" '))]) +
    row([key('', 'ㅂㅍ', 7), key('', 'ㅅㅎ', 8), key('', 'ㅈㅊ', 9), key('is-dk is-pun', '.,?!')]) +
    row([key('is-s', '!#1'), key('is-s2', '<em>한 &nbsp; &nbsp; &nbsp;<br>&nbsp; &nbsp; &nbsp; <span>영</span></em>'), key('', 'ㅇㅁ', 0), key('is-dk', I.kbSpace), key('is-dk is-hanja', '한자')]) +
    '</div></div>';
};
