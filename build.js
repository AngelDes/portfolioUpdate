/* "Last shipped" list and "View tokens" panel. Mounts into <div id="build"> in the contact band.
   The list is hand-written on purpose: only public-safe lines, nothing pulled from the git history.
   Token values are read from the page's own CSS, so they can never drift from the real system. */
(function () {
  var mount = document.getElementById('build');
  if (!mount) return;
  var ROWS = [
    ['2026-12-27', 'JumpCloud: short case study, full version on its own page'],
    ['2026-12-14', 'Proof strip, results charts and folded long sections'],
    ['2026-12-14', 'Resume PDF download; hero dots react to the cursor'],
    ['2026-12-14', 'New palette: brighter paper, mint and signal orange'],
    ['2026-12-14', 'Selected work: "Two problems, solved in production"'],
    ['2026-12-12', 'Hero: "Enterprise design thinking that ships code"'],
  ];
  var TOKENS = ['--chalk', '--chalk-deep', '--ink', '--mint', '--signal', '--cobalt', '--slate'];

  mount.className = 'build';
  mount.innerHTML =
    '<div class="build-head"><span class="build-k">Last shipped</span>' +
    '<button type="button" class="tok-btn" aria-expanded="false" aria-controls="build-toks">View tokens</button></div>' +
    '<ul class="log" aria-label="Recent changes to this site"></ul>' +
    '<div class="toks" id="build-toks" hidden></div>';

  var log = mount.querySelector('.log');
  function render(rows) {
    log.textContent = '';
    rows.forEach(function (r) {
      var li = document.createElement('li'), h = document.createElement('span');
      h.className = 'h'; h.textContent = r[0];
      li.appendChild(h); li.appendChild(document.createTextNode(r[1]));
      log.appendChild(li);
    });
  }
  render(ROWS);

  var btn = mount.querySelector('.tok-btn'), toks = mount.querySelector('.toks');
  btn.addEventListener('click', function () {
    var open = toks.hidden;
    if (open && !toks.children.length) {
      var cs = getComputedStyle(document.documentElement);
      TOKENS.forEach(function (t) {
        var v = cs.getPropertyValue(t).trim(); if (!v) return;
        var d = document.createElement('div'), i = document.createElement('i'), c = document.createElement('code');
        d.className = 'tk'; i.style.background = v; c.textContent = t;
        d.appendChild(i); d.appendChild(c); d.appendChild(document.createTextNode(v));
        toks.appendChild(d);
      });
    }
    toks.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.textContent = open ? 'Hide tokens' : 'View tokens';
  });
})();
