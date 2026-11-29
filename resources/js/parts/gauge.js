(function () {
  if (!window.Core) return;
  Core.gauge = function (target, value) {
    var el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;
    var fill = el.querySelector('.gauge-fill');
    if (!fill) return;
    var pct = Math.max(0, Math.min(100, Number(value) || 0)) + '%';
    if (el.classList.contains('is-vertical')) fill.style.height = pct;
    else fill.style.width = pct;
  };
})();
