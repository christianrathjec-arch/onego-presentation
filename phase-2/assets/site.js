/* ONEGO · PHASE 2 · behaviour shared by every page.
   Logo, map and pictures are drawn by ../../shared/shared.js (loaded before this file). */
(function () {
  'use strict';
  var root = document.documentElement, base = root.getAttribute('data-base') || '../';

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* moving water behind every [data-video] block */
  document.querySelectorAll('[data-video]').forEach(function (el) {
    el.style.backgroundImage = 'url(' + base + 'shared/video/sea-loop.jpg)';
    var v = document.createElement('video');
    v.className = 'vbg'; v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    v.poster = base + 'shared/video/sea-loop.jpg'; v.src = base + 'shared/video/sea-loop.mp4';
    el.appendChild(v);
  });

  /* water colour: a tool for us while the choice is open (blue as in concept 3, or brown) */
  var pick = document.querySelector('.water-pick');
  if (pick && window.name === 'onego-thumb') { pick.remove(); pick = null; }   /* not in the small preview on the overview page */
  function water(w) {
    root.setAttribute('data-water', w);
    if (pick) pick.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-w') === w); });
  }
  water(store('onego-p2-water') === 'brown' ? 'brown' : 'blue');
  if (pick) pick.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    water(b.getAttribute('data-w')); store('onego-p2-water', b.getAttribute('data-w'));
  });

  /* menu on small screens */
  var top = document.querySelector('.top'), btn = document.querySelector('.menu-btn');
  if (btn) btn.addEventListener('click', function () {
    var open = top.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Close' : 'Menu';
  });

  /* light a port on the map */
  function light(name) {
    document.querySelectorAll('.omap-ports').forEach(function (ports) {
      ports.classList.toggle('has-hot', !!name);
      ports.querySelectorAll('.omap-port').forEach(function (g) {
        var on = g.getAttribute('data-port') === name;
        g.classList.toggle('is-hot', on);
        if (on && g !== ports.lastElementChild) ports.appendChild(g);
      });
    });
    document.querySelectorAll('.port-list tr').forEach(function (tr) { tr.classList.toggle('is-hot', tr.getAttribute('data-port') === name); });
    document.querySelectorAll('.ticker .track').forEach(function (t) {
      t.classList.toggle('has-hot', !!name);
      t.querySelectorAll('span').forEach(function (s) { s.classList.toggle('is-hot', s.textContent === name); });
    });
  }
  document.querySelectorAll('.port-list tr').forEach(function (tr) {
    tr.addEventListener('mouseenter', function () { light(tr.getAttribute('data-port')); });
    tr.addEventListener('mouseleave', function () { light(''); });
  });

  /* port bar: hover slows it to a stop and lights the port */
  (function () {
    var bar = document.querySelector('.ticker'), track = bar && bar.querySelector('.track');
    if (!track) return;
    var rate = 1, goal = 1, raf = 0;
    function step() {
      rate += (goal - rate) * .12;
      if (Math.abs(goal - rate) < .01) rate = goal;
      var a = track.getAnimations ? track.getAnimations()[0] : null; if (a) a.playbackRate = rate;
      raf = rate === goal ? 0 : requestAnimationFrame(step);
    }
    function speed(to) { goal = to; if (!raf) raf = requestAnimationFrame(step); }
    bar.addEventListener('mouseenter', function () { speed(0); });
    bar.addEventListener('mouseleave', function () { speed(1); light(''); });
    track.addEventListener('mouseover', function (e) { var s = e.target.closest('span'); if (s) light(s.textContent); });
  })();

  /* cargo cards turn on tap as well as on hover */
  document.querySelectorAll('.flip').forEach(function (f) { f.addEventListener('click', function () { f.classList.toggle('is-on'); f.blur(); }); });

  /* enquiry form: not connected yet in this preview */
  var form = document.querySelector('.form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.querySelector('.form-note').textContent = 'Thank you. In this preview the form does not send anything yet.';
  });
})();
