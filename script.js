(function () {
  'use strict';
  var d = document, root = d.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* footer year */
  d.getElementById('yr').textContent = new Date().getFullYear();

  /* nav: solid on scroll, mobile menu */
  var nav = d.getElementById('nav'), menu = d.getElementById('menu'), burger = d.getElementById('burger');
  function onScroll() { nav.classList.toggle('solid', window.scrollY > 20); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* active link while scrolling */
  var links = [].slice.call(menu.querySelectorAll('a[href^="#"]'));
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = d.querySelector(a.getAttribute('href')); if (s) spy.observe(s); });

    /* reveal sections once */
    var rv = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); } });
    }, { threshold: 0.12 });
    d.querySelectorAll('.sec h2, .card, .feature, .timeline li, .debate, .prose').forEach(function (el) { el.classList.add('rv'); rv.observe(el); });

    /* revenue count-up */
    var num = d.querySelector('[data-count]');
    if (num && !reduce) {
      var target = +num.dataset.count, done = false;
      new IntersectionObserver(function (es, o) {
        if (!es[0].isIntersecting || done) return; done = true; o.disconnect();
        var t0 = performance.now();
        (function tick(t) {
          var p = Math.min((t - t0) / 1400, 1), v = Math.round(target * (1 - Math.pow(1 - p, 3)));
          num.textContent = (num.dataset.prefix || '') + v.toLocaleString('en-IN');
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      }, { threshold: 0.6 }).observe(num);
    }
  }

  /* morphing gold shape behind the portrait */
  var blob = d.getElementById('blob');
  if (blob) {
    var N = 8, cx = 200, cy = 240;
    var rand = function () { return 0.78 + Math.random() * 0.3; };
    var cur = [], to = [];
    for (var i = 0; i < N; i++) { cur.push(1); to.push(rand()); }
    function path(r) {
      var pts = r.map(function (k, i) {
        var a = (i / N) * Math.PI * 2;
        return [cx + Math.cos(a) * 190 * k, cy + Math.sin(a) * 225 * k];
      });
      var n = pts.length, p = 'M' + ((pts[0][0] + pts[n - 1][0]) / 2) + ',' + ((pts[0][1] + pts[n - 1][1]) / 2);
      for (var j = 0; j < n; j++) {
        var a = pts[j], b = pts[(j + 1) % n];
        p += ' Q' + a[0] + ',' + a[1] + ' ' + (a[0] + b[0]) / 2 + ',' + (a[1] + b[1]) / 2;
      }
      return p + 'Z';
    }
    blob.setAttribute('d', path(cur));
    if (!reduce) {
      var last = 0;
      (function loop(t) {
        if (t - last > 3200) { to = to.map(rand); last = t; }
        cur = cur.map(function (v, i) { return v + (to[i] - v) * 0.012; });
        blob.setAttribute('d', path(cur));
        requestAnimationFrame(loop);
      })(0);
    }
  }

})();
