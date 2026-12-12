/* "Last shipped" log and "View tokens" panel. Mounts into <div id="build"> in the contact band.
   Commits come live from the public GitHub API (first line of each message), with a static fallback.
   Token values are read from the page's own CSS, so they can never drift from the real system. */
(function () {
  var mount = document.getElementById('build');
  if (!mount) return;
  var REPO = 'AngelDes/portfolioUpdate';
  var FALLBACK = [
    ['1a2a681', 'Hero subline from resume summary; Banorte marked freelance'],
    ['e030e2b', 'Match site to resume: 12+ years, JumpCloud from 2022'],
    ['3d8eb08', 'Hero: Enterprise design thinking that ships code'],
    ['42f6769', 'Case studies: Problem / What I did / Result strip'],
    ['53ba2b7', 'UI v3: warm paper, Bricolage, Instrument Serif, Plex Mono']
  ];
  var TOKENS = ['--chalk', '--chalk-deep', '--ink', '--cobalt', '--marigold', '--slate', '--mid'];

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
  render(FALLBACK);

  try {
    var cached = JSON.parse(sessionStorage.getItem('build-log') || 'null');
    if (cached && cached.length) render(cached);
  } catch (e) {}
  if (window.fetch) {
    fetch('https://api.github.com/repos/' + REPO + '/commits?per_page=5', { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (list) {
        var rows = list.map(function (c) { return [c.sha.slice(0, 7), String(c.commit.message).split('\n')[0]]; });
        if (!rows.length) return;
        render(rows);
        try { sessionStorage.setItem('build-log', JSON.stringify(rows)); } catch (e) {}
      })
      .catch(function () {});
  }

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
