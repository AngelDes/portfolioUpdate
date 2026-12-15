/* Hero orbit reacts to the cursor: dots near the pointer swell, then settle back.
   Pointer devices only (not touch), and off when the visitor prefers reduced motion.
   Loads after orbit.js, which builds the dots. */
(function () {
  if (!window.matchMedia) return;
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var g = document.getElementById('orbit-dots');
  if (!g) return;
  var svg = g.ownerSVGElement, hero = document.querySelector('.hero');
  if (!svg || !hero) return;

  var dots = Array.prototype.map.call(g.querySelectorAll('circle'), function (c) {
    var r = parseFloat(c.getAttribute('r'));
    return { el: c, x: parseFloat(c.getAttribute('cx')), y: parseFloat(c.getAttribute('cy')), base: r, now: r, want: r };
  });
  var RADIUS = 80, GAIN = 1.1, EASE = 0.2, raf = 0, ptr = null;

  function toSvg(e) {
    var m = svg.getScreenCTM(); if (!m) return null;
    var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    return pt.matrixTransform(m.inverse());
  }
  function targets() {
    dots.forEach(function (d) {
      var f = 0;
      if (ptr) {
        var dx = d.x - ptr.x, dy = d.y - ptr.y, k = 1 - Math.sqrt(dx * dx + dy * dy) / RADIUS;
        if (k > 0) f = k * k;
      }
      d.want = d.base * (1 + GAIN * f);
    });
  }
  function tick() {
    var moving = false;
    dots.forEach(function (d) {
      var diff = d.want - d.now;
      if (Math.abs(diff) > 0.02) { d.now += diff * EASE; moving = true; } else { d.now = d.want; }
      d.el.setAttribute('r', d.now.toFixed(2));
    });
    raf = moving ? requestAnimationFrame(tick) : 0;
  }
  function kick() { targets(); if (!raf) raf = requestAnimationFrame(tick); }

  hero.addEventListener('pointermove', function (e) { ptr = toSvg(e); kick(); }, { passive: true });
  hero.addEventListener('pointerleave', function () { ptr = null; kick(); });
})();
