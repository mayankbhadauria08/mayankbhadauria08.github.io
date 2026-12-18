/* Mayank Bhadauria · portfolio. Small, dependency-free enhancements.
   Without JavaScript every section is visible and readable; these only add motion and the step picker. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  doc.classList.add('js');

  /* hero name: lines rise in once the fonts are ready */
  var hero = document.querySelector('.hero');
  if (hero) {
    var go = function () { hero.classList.add('loaded'); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
    setTimeout(go, 1200);
  }

  /* reveal on scroll */
  var targets = document.querySelectorAll('[data-reveal], .wipe, .tl, .map');
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* timeline: on narrow screens open at the present; swipe back for earlier years */
  var tl = document.querySelector('.tl');
  if (tl && tl.scrollWidth > tl.clientWidth + 160) tl.scrollLeft = tl.scrollWidth;

  /* mobile menu */
  var head = document.querySelector('.site-head');
  var btn = document.querySelector('.menu-btn');
  if (head && btn) {
    btn.addEventListener('click', function () {
      var open = head.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
    head.querySelectorAll('.navlinks a').forEach(function (a) {
      a.addEventListener('click', function () {
        head.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.textContent = 'Menu';
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && head.classList.contains('open')) { btn.click(); btn.focus(); }
    });
  }

  /* How I think: a tab list of six steps; each shows where it changed a real decision */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.track [role="tab"]'));
  var fill = document.querySelector('.track .fill');
  function select(i, focus) {
    tabs.forEach(function (t, j) {
      var on = i === j;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      t.classList.toggle('done', j < i);
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.hidden = !on;
    });
    if (fill) fill.style.setProperty('--p', ((i + 0.5) / tabs.length * 100) + '%');
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, n = tabs.length;
      if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); select((i + 1) % n, true); }
      else if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); select((i - 1 + n) % n, true); }
      else if (k === 'Home') { e.preventDefault(); select(0, true); }
      else if (k === 'End') { e.preventDefault(); select(n - 1, true); }
    });
  });
  if (tabs.length) select(1);

  /* Flow Mode strip: the line of text slides past the cursor as the page scrolls, like Still Point */
  var strips = document.querySelectorAll('.strip');
  if (strips.length && !reduce) {
    var ticking = false;
    var update = function () {
      ticking = false;
      var vh = window.innerHeight;
      strips.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var p = 1 - (r.top + r.height) / (vh + r.height);       // 0 → 1 while it crosses the screen
        s.style.setProperty('--x', (-4 - p * 30).toFixed(2) + '%');
      });
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* chapter index: mark the chapter in view */
  var links = Array.prototype.slice.call(document.querySelectorAll('.cidx a, .navlinks a[href^="#"]'));
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) {
      var id = a.getAttribute('href').split('#')[1];
      var sec = id && document.getElementById(id);
      if (sec) { (map[id] = map[id] || []).push(a); }
    });
    var current = null;
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        if (current) (map[current] || []).forEach(function (a) { a.removeAttribute('aria-current'); });
        current = e.target.id;
        (map[current] || []).forEach(function (a) {
          a.setAttribute('aria-current', 'true');
          var ol = a.closest('.cidx ol');
          if (ol) ol.scrollTo({ left: a.offsetLeft - 40, behavior: reduce ? 'auto' : 'smooth' });
        });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    Object.keys(map).forEach(function (id) { spy.observe(document.getElementById(id)); });
  }
})();
