(function () {
  if (!window.Core) return;
  Core.checkRow = function (root, onChange) {
    var scope = typeof root === 'string' ? document.querySelector(root) : (root || document);
    if (!scope) return;
    Array.prototype.forEach.call(scope.querySelectorAll('.check-row'), function (btn) {
      if (btn.dataset.checkBound) return;
      btn.dataset.checkBound = '1';
      btn.addEventListener('click', function () {
        Core.playClick();
        btn.classList.toggle('is-on');
        if (onChange) onChange(btn, btn.classList.contains('is-on'));
      });
    });
  };
})();
