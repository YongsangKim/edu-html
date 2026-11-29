Core.chartSvg = function (data, opts) {
  var o = { type: 'bar', width: 900, height: 480, max: 35, step: 5, unit: '', xTitle: '', title: '', fs: 22, fsUnit: 20 };
  Object.keys(opts || {}).forEach(function (k) { o[k] = opts[k]; });
  var pad = o.pad || { l: 80, r: 30, t: o.title ? 70 : 40, b: 70 };
  var w = o.width - pad.l - pad.r;
  var h = o.height - pad.t - pad.b;
  var gap = w / data.length;
  function y(v) { return pad.t + h - (v / o.max) * h; }
  function x(i) { return pad.l + gap * i + gap / 2; }
  var s = '<svg viewBox="0 0 ' + o.width + ' ' + o.height + '" class="chart-svg" aria-hidden="true">';
  if (o.title) s += '<text class="chart-title" x="' + o.width / 2 + '" y="38" text-anchor="middle" font-size="30">' + o.title + '</text>';
  for (var v = 0; v <= o.max; v += o.step) {
    s += '<line class="chart-grid" x1="' + pad.l + '" x2="' + (pad.l + w) + '" y1="' + y(v) + '" y2="' + y(v) + '"/>';
    s += '<text class="chart-sub" x="' + (pad.l - 12) + '" y="' + (y(v) + 8) + '" text-anchor="end" font-size="' + o.fs + '">' + v + '</text>';
  }
  s += '<text class="chart-sub" x="' + (pad.l - 12) + '" y="' + (pad.t - 14) + '" text-anchor="end" font-size="' + o.fsUnit + '">' + o.unit + '</text>';
  s += '<line class="chart-axis" x1="' + pad.l + '" x2="' + pad.l + '" y1="' + pad.t + '" y2="' + (pad.t + h) + '"/>';
  s += '<line class="chart-axis" x1="' + pad.l + '" x2="' + (pad.l + w) + '" y1="' + (pad.t + h) + '" y2="' + (pad.t + h) + '"/>';
  data.forEach(function (d, i) {
    s += '<text class="chart-label" x="' + x(i) + '" y="' + (pad.t + h + 34) + '" text-anchor="middle" font-size="' + o.fs + '">' + d.label + '</text>';
    if (o.type === 'bar') s += '<rect class="chart-bar"' + (o.color ? ' style="fill:' + o.color + '"' : '') + ' x="' + (x(i) - gap * 0.3) + '" y="' + y(d.value) + '" width="' + gap * 0.6 + '" height="' + (pad.t + h - y(d.value)) + '"/>';
  });
  if (o.type === 'line') {
    s += '<polyline class="chart-line"' + (o.color ? ' style="stroke:' + o.color + '"' : '') + ' points="' + data.map(function (d, i) { return x(i) + ',' + y(d.value); }).join(' ') + '"/>';
    data.forEach(function (d, i) { s += '<circle class="chart-dot"' + (o.color ? ' style="fill:' + o.color + '"' : '') + ' cx="' + x(i) + '" cy="' + y(d.value) + '" r="8"/>'; });
  }
  if (o.xTitle) s += '<text class="chart-sub" x="' + (pad.l + w) + '" y="' + (pad.t + h + 62) + '" text-anchor="end" font-size="' + o.fsUnit + '">' + o.xTitle + '</text>';
  return s + '</svg>';
};

Core.waveSvg = function (amp, cycles, opts) {
  var o = { width: 600, height: 200, color: '#2f6fed', stroke: 6, axis: false, extra: 0, fill: null };
  Object.keys(opts || {}).forEach(function (k) { o[k] = opts[k]; });
  var mid = o.height / 2;
  var a = amp * (o.height / 2 - o.stroke);
  var total = o.width + (o.width / cycles) * o.extra;
  var d = 'M0 ' + mid;
  for (var x = 2; x <= total; x += 2) d += ' L' + x + ' ' + (mid - a * Math.sin((x / o.width) * cycles * 2 * Math.PI)).toFixed(1);
  var axis = o.axis ? '<line x1="0" y1="' + mid + '" x2="' + o.width + '" y2="' + mid + '" stroke="#c4c9d4" stroke-width="2" stroke-dasharray="8 8"/>' : '';
  var water = '';
  if (o.fill) {
    var id = 'waveFill' + Math.random().toString(36).slice(2, 8);
    water = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + o.fill[0] + '"/><stop offset="1" stop-color="' + o.fill[1] + '"/></linearGradient></defs>' +
      '<path d="' + d + ' L' + total + ' ' + o.height + ' L0 ' + o.height + ' Z" fill="url(#' + id + ')"/>';
  }
  return '<svg viewBox="0 0 ' + o.width + ' ' + o.height + '" preserveAspectRatio="none" aria-hidden="true">' + water + axis +
    '<path d="' + d + '" fill="none" stroke="' + o.color + '" stroke-width="' + o.stroke + '" stroke-linecap="round" stroke-linejoin="round"/></svg>';
};
