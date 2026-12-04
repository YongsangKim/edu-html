Templates.end = function (page, main, core) {
  var el = core.el;
  var char = el('div', 'end-character');
  var img = el('img');
  img.src = page.character ? core.src(page.character) : core.defaultCharacter(page.subject);
  img.alt = '';
  char.appendChild(img);
  main.appendChild(char);

  main.appendChild(el('p', 'end-title', page.heading));
  var panel = el('div', 'end-panel');
  var lead = el('p', 'end-lead');
  core.lines(lead, page.lead);
  if (page.leadSize) lead.classList.add('is-' + page.leadSize);
  if (page.leadTight) lead.classList.add('is-tight');
  panel.appendChild(lead);
  if (page.desc) {
    var desc = el('p', 'end-desc');
    core.lines(desc, page.desc);
    panel.appendChild(desc);
  }
  main.appendChild(panel);

  var row = el('div', 'end-buttons');
  var retry = el('button', 'card-btn is-start', '다시 하기');
  retry.type = 'button';
  retry.addEventListener('click', function () { core.go(page.retry); });
  var quit = el('button', 'card-btn is-start is-auto', '학습 종료하기');
  quit.type = 'button';
  quit.addEventListener('click', function () { core.go(page.gate); });
  row.appendChild(retry);
  row.appendChild(quit);
  main.appendChild(row);

  if (page.after) page.after(panel, main, core);
};
