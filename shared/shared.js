/* Shared by all concepts: logo, Atlantic map, placeholder pictures and the switch bar.
   Each page needs: <html data-theme="1" data-palette="onego"> and this script at the end of <body>. */
(function () {
  'use strict';

  var THEMES = [
    { id: '1', name: 'Lighthouse (current site, modernised)', path: '1-lighthouse' },
    { id: '2', name: 'Flat map panels', path: '2-flat-map-panels' },
    { id: '3', name: 'Chart room', path: '3-chart-room' }
  ];
  var root = document.documentElement;
  var theme = root.getAttribute('data-theme') || '';
  var base = root.getAttribute('data-base') || '../';
  var uid = 0;

  /* ---------- Logo ---------- */
  var ICON = '<svg viewBox="0 0 100 100" aria-hidden="true">' +
    '<circle cx="50" cy="50" r="48.2" fill="none" stroke="var(--logo-bronze)" stroke-width="1.7"/>' +
    '<path fill="var(--logo-bronze)" fill-rule="evenodd" d="M50 15.5 58 42 84.5 50 58 58 50 84.5 42 58 15.5 50 42 42ZM59 50a9 9 0 1 0-18 0a9 9 0 1 0 18 0Z"/>' +
    '<g fill="currentColor">' + [0, 90, 180, 270].map(function (a) {
      return '<g transform="rotate(' + a + ' 50 50)"><rect x="48.73" y="4.97" width="2.55" height="7.35"/><path d="M40.3 33.8 25.2 25.2 33.8 40.3 38.3 38.3Z"/></g>';
    }).join('') + '</g></svg>';
  function logos() {
    document.querySelectorAll('[data-logo]').forEach(function (el) {
      el.classList.add('ologo');
      el.setAttribute('aria-label', 'Onego Shipping');
      el.innerHTML = ICON + '<span class="ologo-word"><span class="ologo-name">ONEGO</span><span class="ologo-sub">' +
        'SHIPPING'.split('').map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</span></span>';
    });
  }

  /* ---------- Atlantic map ---------- */
  function maps() {
    var M = window.ONEGO_MAP;
    if (!M) return;
    document.querySelectorAll('[data-map]').forEach(function (el) {
      var view = el.getAttribute('data-map') || ('0 0 ' + M.w + ' ' + M.h);
      var s = '<svg class="omap" viewBox="' + view + '" role="img" aria-label="Map of the North Atlantic with the liner ports Houston, New Orleans, Baltimore, Bilbao, Rotterdam and Bremen">';
      s += '<g class="omap-grat">';
      M.grat.lon.forEach(function (g) {
        s += '<line x1="' + g[1] + '" y1="0" x2="' + g[1] + '" y2="' + M.h + '"/><text x="' + (g[1] + 5) + '" y="' + (M.h - 8) + '">' + Math.abs(g[0]) + '°' + (g[0] < 0 ? 'W' : g[0] > 0 ? 'E' : '') + '</text>';
      });
      M.grat.lat.forEach(function (g) {
        s += '<line x1="0" y1="' + g[1] + '" x2="' + M.w + '" y2="' + g[1] + '"/><text x="8" y="' + (g[1] - 6) + '">' + g[0] + '°N</text>';
      });
      s += '</g><path class="omap-land" d="' + M.land + '"/><g class="omap-routes">';
      M.routes.forEach(function (r) { s += '<path class="omap-route" d="' + r + '"/>'; });
      s += '</g>';
      if (el.hasAttribute('data-map-fade')) {
        var v = view.split(' ').map(Number), fid = 'mf' + (++uid), fk = (el.getAttribute('data-map-fade') || '').split(' ').map(Number), fx = v[2] * (fk[0] || 0.11), fy = v[3] * (fk[1] || 0.16), c = 'var(--map-fade, var(--bg))';
        s += '<defs><linearGradient id="' + fid + 'x"><stop offset="0" stop-color="' + c + '"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></linearGradient>' +
          '<linearGradient id="' + fid + 'y" x2="0" y2="1"><stop offset="0" stop-color="' + c + '"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></linearGradient></defs>' +
          '<rect x="' + v[0] + '" y="' + v[1] + '" width="' + fx + '" height="' + v[3] + '" fill="url(#' + fid + 'x)"/>' +
          '<rect x="' + (v[0] + v[2] - fx) + '" y="' + v[1] + '" width="' + fx + '" height="' + v[3] + '" fill="url(#' + fid + 'x)" transform="rotate(180 ' + (v[0] + v[2] - fx / 2) + ' ' + (v[1] + v[3] / 2) + ')"/>' +
          '<rect x="' + v[0] + '" y="' + v[1] + '" width="' + v[2] + '" height="' + fy + '" fill="url(#' + fid + 'y)"/>' +
          '<rect x="' + v[0] + '" y="' + (v[1] + v[3] - fy) + '" width="' + v[2] + '" height="' + fy + '" fill="url(#' + fid + 'y)" transform="rotate(180 ' + (v[0] + v[2] / 2) + ' ' + (v[1] + v[3] - fy / 2) + ')"/>';
      }
      s += '<g class="omap-ports">';
      M.ports.forEach(function (p) {
        var w = p.name.length * 8.4 + 22, tx = p.anchor === 'end' ? p.dx - w + 11 : p.dx - 11;
        s += '<g class="omap-port" data-port="' + p.name + '" transform="translate(' + p.x + ' ' + p.y + ')">' +
          '<line class="omap-pole" x1="0" y1="0" x2="0" y2="' + (p.dy - 4) + '"/>' +
          '<circle class="omap-halo" r="10"/><circle class="omap-dot" r="4.5"/>' +
          '<rect class="omap-tag" x="' + tx + '" y="' + (p.dy - 17) + '" width="' + w + '" height="25" rx="12.5"/>' +
          '<text class="omap-label" x="' + p.dx + '" y="' + p.dy + '" text-anchor="' + p.anchor + '">' + p.name + '</text>' +
          '<text class="omap-coord" x="' + p.dx + '" y="' + (p.dy + 13) + '" text-anchor="' + p.anchor + '">' + p.coord + '</text></g>';
      });
      el.innerHTML = s + '</g></svg>';
    });
  }

  /* ---------- Placeholder pictures (drawn, so they follow the colour set) ---------- */
  function ship(id) {
    return '<clipPath id="h' + id + '"><path d="M6 66H118V74H486L494 58H596L566 102Q561 110 550 110H34Q22 110 19 100Z"/></clipPath>' +
      '<g class="ship"><path d="M6 66H118V74H486L494 58H596L566 102Q561 110 550 110H34Q22 110 19 100Z"/>' +
      '<rect x="0" y="99" width="600" height="12" fill="var(--accent)" clip-path="url(#h' + id + ')"/>' +
      '<rect x="30" y="26" width="74" height="40"/><rect x="24" y="26" width="86" height="9"/><rect x="44" y="14" width="40" height="12"/>' +
      '<rect x="86" y="4" width="14" height="22"/><rect x="86" y="9" width="14" height="5" fill="var(--accent)"/>' +
      '<rect x="62" y="-8" width="3" height="22"/><rect x="54" y="-3" width="19" height="2.5"/>' +
      '<rect x="130" y="64" width="350" height="10"/><rect x="560" y="40" width="2.5" height="18"/>' +
      [205, 365].map(function (x) {
        return '<rect x="' + (x - 7) + '" y="34" width="14" height="32"/><rect x="' + (x - 12) + '" y="22" width="24" height="14"/>' +
          '<path d="M' + (x + 8) + ' 22L' + (x + 120) + ' 38V43L' + (x + 8) + ' 30Z"/><rect x="' + (x + 116) + '" y="43" width="1.5" height="14"/>';
      }).join('') + '</g>';
  }
  function scene(kind) {
    var id = ++uid, close = kind === 'close', hz = close ? 400 : 470;
    var sx = close ? 165 : 520, sc = close ? 1.45 : 0.62, sy = (close ? 474 : 500) - 110 * sc;
    var s = '<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>' +
      '<linearGradient id="sk' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky-1)"/><stop offset="1" stop-color="var(--sky-2)"/></linearGradient>' +
      '<linearGradient id="se' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sea-1)"/><stop offset="1" stop-color="var(--sea-2)"/></linearGradient>' +
      '<radialGradient id="su' + id + '"><stop offset="0" stop-color="var(--sun)" stop-opacity=".95"/><stop offset=".35" stop-color="var(--sun)" stop-opacity=".5"/><stop offset="1" stop-color="var(--sun)" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="gl' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sun)" stop-opacity=".55"/><stop offset="1" stop-color="var(--sun)" stop-opacity="0"/></linearGradient>' +
      '<filter id="bl' + id + '" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>' + ship(id) + '</defs>';
    var sunx = close ? 930 : 840;
    s += '<rect width="1200" height="' + hz + '" fill="url(#sk' + id + ')"/>' +
      '<circle cx="' + sunx + '" cy="' + (hz - 30) + '" r="330" fill="url(#su' + id + ')"/>' +
      '<g fill="#fff" opacity=".4" filter="url(#bl' + id + ')"><ellipse cx="260" cy="' + (hz - 250) + '" rx="300" ry="16"/><ellipse cx="760" cy="' + (hz - 330) + '" rx="380" ry="14"/><ellipse cx="1040" cy="' + (hz - 190) + '" rx="220" ry="10"/></g>' +
      '<rect y="' + hz + '" width="1200" height="' + (800 - hz) + '" fill="url(#se' + id + ')"/>' +
      '<path d="M' + (sunx - 70) + ' ' + hz + 'h140l170 ' + (800 - hz) + 'h-480z" fill="url(#gl' + id + ')"/>' +
      '<rect y="' + (hz - 1) + '" width="1200" height="2" fill="#fff" opacity=".35"/>';
    for (var i = 0; i < 9; i++) {
      var y = hz + 18 + i * i * 4 + i * 6, w = 120 + i * 50, x = (i * 397) % 1000;
      s += '<path d="M' + x + ' ' + y + 'q' + w / 4 + ' -5 ' + w / 2 + ' 0t' + w / 2 + ' 0" fill="none" stroke="#fff" stroke-opacity="' + (0.1 + i * 0.012) + '" stroke-width="' + (1 + i * 0.25) + '"/>';
    }
    var t = 'translate(' + sx + ' ' + sy + ') scale(' + sc + ')';
    s += '<g transform="' + t + ' translate(0 220) scale(1 -1)" opacity=".16" filter="url(#bl' + id + ')" fill="var(--deep)"><use href="#h' + id + '"/><path d="M6 66H596L566 110H19Z"/></g>' +
      '<g transform="' + t + '" fill="var(--deep)">' + ship(id + 'b').replace(/<clipPath.*?<\/clipPath>/, '').replace('#h' + id + 'b', '#h' + id) + '</g>';
    return s + '</svg>';
  }
  var PHOTOS = { horizon: 'sea', close: 'ship', sea: 'sea', ship: 'ship', port: 'port', deck: 'deck', lift: 'lift', bulk: 'bulk', lighthouse: 'lighthouse', shipsun: 'shipsun' };
  function pictureMode() { return store('onego-pictures') === 'drawn' ? 'drawn' : 'photo'; }
  function scenes() {
    var photo = pictureMode() === 'photo';
    document.querySelectorAll('[data-scene]').forEach(function (el) {
      el.classList.add('scene');
      el.querySelectorAll(':scope > svg, :scope > img.scene-photo').forEach(function (n) { n.remove(); });
      el.classList.remove('has-photo');
      el.insertAdjacentHTML('afterbegin', scene(el.getAttribute('data-scene')));
      if (!photo) return;
      var img = new Image();
      img.className = 'scene-photo'; img.alt = ''; img.decoding = 'async';
      if (el.getAttribute('data-pos')) img.style.objectPosition = el.getAttribute('data-pos');
      img.onload = function () { el.classList.add('has-photo'); };
      img.onerror = function () { img.remove(); };
      img.src = base + 'shared/photos/' + (PHOTOS[el.getAttribute('data-photo') || el.getAttribute('data-scene')] || 'sea') + '.jpg';
      el.querySelector('svg').insertAdjacentElement('afterend', img);
    });
  }

  /* ---------- Switch bar ---------- */
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  }
  function switcher() {
    if (root.hasAttribute('data-noswitch')) return;
    var framed = window.name === 'onego-thumb';
    if (framed) { document.body.style.paddingBottom = '0'; return; }
    var bar = document.createElement('div');
    bar.className = 'osw';
    bar.setAttribute('role', 'toolbar');
    bar.setAttribute('aria-label', 'Concept switch');
    var h = '<div class="osw-group"><span class="osw-cap">Concept</span>';
    THEMES.forEach(function (t) {
      h += '<a href="' + base + t.path + '/index.html" title="' + t.id + ' · ' + t.name + '"' + (t.id === theme ? ' aria-current="page"' : '') + '>' + t.id + '</a>';
    });
    h += '</div><span class="osw-sep"></span><a class="osw-link" href="' + base + 'index.html#phase-1">All concepts</a><a class="osw-link" href="' + base + 'brand/index.html#' + theme + '">Brand in use</a><button class="osw-link osw-col" title="Onego colours only, or with Light Green or Light Blue as a new background colour"></button><button class="osw-link osw-pic" title="Switch between photos and drawn pictures"></button><button class="osw-min" title="Hide or show this bar">–</button>';
    bar.innerHTML = h;
    document.body.appendChild(bar);
    var pic = bar.querySelector('.osw-pic');
    function picLabel() { pic.textContent = pictureMode() === 'photo' ? 'Photos: on' : 'Photos: off'; }
    picLabel();
    var col = bar.querySelector('.osw-col');
    var COLS = [['none', 'Onego'], ['green', '+ Light Green'], ['sky', '+ Light Blue']], colAt = 0;
    function colSet(n) { colAt = n; if (n) root.setAttribute('data-second', COLS[n][0]); else root.removeAttribute('data-second'); col.textContent = 'Colours: ' + COLS[n][1]; }
    if (root.hasAttribute('data-nocolour')) col.remove();   /* concept 3 keeps its water: no colour versions there */
    else colSet(Math.max(0, COLS.map(function (c) { return c[0]; }).indexOf(store('onego-second'))));
    bar.addEventListener('click', function (e) {
      if (e.target.closest('.osw-col')) { colSet((colAt + 1) % COLS.length); store('onego-second', COLS[colAt][0]); }
      if (e.target.closest('.osw-pic')) { store('onego-pictures', pictureMode() === 'photo' ? 'drawn' : 'photo'); picLabel(); scenes(); }
      if (e.target.closest('.osw-min')) { bar.classList.toggle('is-min'); e.target.closest('.osw-min').textContent = bar.classList.contains('is-min') ? '+' : '–'; }
    });
  }

  window.ONEGO = { themes: THEMES };
  logos(); maps(); scenes(); switcher();
})();
