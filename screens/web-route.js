/* The web editor of a route. One rule instead of modes: a point is dragged, the line takes a new point,
   the chosen finish goes on with every click on the map. A loop is closed by a click on its start. ?new opens an empty map, ?route the route of its page
   (web-route-page.html; from=form: opened from web-route-form.html), otherwise it is a walk recorded by GPS. Nothing is sent: the state lives in sessionStorage of the tab. */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const box = $('map');
  const query = new URLSearchParams(location.search), fresh = query.has('new'), own = query.has('route');
  const KEY = own ? 'ap-web-route-walk' : fresh ? 'ap-web-route-new' : 'ap-web-route';
  const PAGE = (query.get('from') === 'form' ? 'web-route-form.html' : 'web-route-page.html') + '?who=owner' + (query.get('state') ? '&state=' + encodeURIComponent(query.get('state')) : '');
  const LAKE = '#0b627c';
  const DIRS = { left: 'Ліворуч', straight: 'Прямо', right: 'Праворуч' };
  const LEAST = 100; // metres
  const mac = /Mac|iP/.test(navigator.platform);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 760px)');

  // ── Metres on a flat map: exact enough for one town
  const RAD = Math.PI / 180, R = 6371008.8, COS = Math.cos(50.616 * RAD);
  const flat = ([x, y]) => [x * RAD * R * COS, y * RAD * R];
  const shift = ([x, y], east, north) => [x + east / (RAD * R * COS), y + north / (RAD * R)];
  const metres = (a, b) => { const p = flat(a), q = flat(b); return Math.hypot(q[0] - p[0], q[1] - p[1]); };
  // The point of the segment nearest to p: [distance, share of the segment]
  const toSegment = (p, a, b) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], len = dx * dx + dy * dy;
    const k = len ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len)) : 0;
    return [Math.hypot(p[0] - a[0] - dx * k, p[1] - a[1] - dy * k), k];
  };

  // ── The recording: the walk round the park, a point every 4 m, with a GPS error made up for the demo
  const ERRORS = [{ from: 218, to: 242, by: [12, 82] }, { from: 548, to: 668, by: [-12, -88] }];
  function recording() {
    let seed = 11, x = 0, y = 0;
    const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647 - 0.5;
    const all = [];
    for (let m = 10; m < rivne.length - 22; m += 4) {
      const way = rivne.walked(m);
      x = x * 0.9 + rnd() * 1.1;
      y = y * 0.9 + rnd() * 1.1;
      let east = x, north = y;
      for (const e of ERRORS) {
        if (m <= e.from || m >= e.to) continue;
        const k = Math.sin(Math.PI * (m - e.from) / (e.to - e.from)) ** 0.7;
        east += e.by[0] * k; north += e.by[1] * k;
      }
      all.push(shift(way[way.length - 1], east, north));
    }
    return all;
  }
  // Key points only (Douglas–Peucker): hundreds of recorded points cannot be dragged one by one
  function key(all, off) {
    const f = all.map(flat), keep = new Set([0, all.length - 1]);
    const cut = (a, b) => {
      let far = off, at = 0;
      for (let i = a + 1; i < b; i++) { const d = toSegment(f[i], f[a], f[b])[0]; if (d > far) { far = d; at = i; } }
      if (at) { keep.add(at); cut(a, at); cut(at, b); }
    };
    cut(0, all.length - 1);
    return all.filter((_, i) => keep.has(i));
  }
  const point = (at, dir) => ({ at, dir: dir || 'straight' });
  const origin = own ? { pts: rivne.loop.slice(0, -1).map((at) => point(at)), loop: true, closed: true } : { pts: fresh ? [] : key(recording(), 5).map((at) => point(at)), loop: false, closed: false };

  // ── State: the points, the kind of the route (a loop or one way), whether the loop is closed: then the last
  // point goes on to the start. With them two stacks of earlier and undone states and the state as saved
  let { pts, loop, closed } = origin;
  let undone = [], done = [], saved = origin;
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY));
    const read = (x) => (Array.isArray(x) ? { pts: x, loop: false, closed: false } : x); // kept before there were loops
    if (s) {
      ({ pts, loop = false, closed = false } = s);
      done = s.done.map(read); undone = s.undone.map(read); saved = read(s.saved);
    }
  } catch (e) {}
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const state = () => ({ pts, loop, closed });
  const dirty = () => !same(state(), saved);
  const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ pts, loop, closed, done: done.slice(-50), undone: undone.slice(-50), saved, dirty: dirty() })); } catch (e) {} };

  let sel = null; // [first, last] of the chosen points
  let from = 0; // where a range starts
  let many = false; // the next point ends a range
  let hover = -1;
  let map = null;
  const last = () => pts.length - 1;
  const drawing = () => !pts.length || (!closed && !!sel && !many && sel[0] === last() && sel[1] === last());
  const closable = () => loop && !closed && pts.length > 2;
  if (fresh && pts.length && !closed) sel = [last(), last()];

  const change = (next, chosen, kind) => {
    const was = length(pts);
    done.push(state()); undone = [];
    if (kind) ({ loop, closed } = kind);
    told(length(next) - was);
    $('toast').classList.remove('on');
    pts = next; sel = chosen; many = false; hover = -1;
    keep(); draw();
  };
  const turn = (a, b) => {
    if (!a.length || drag) return;
    const tail = drawing();
    const was = length(pts);
    b.push(state());
    ({ pts, loop, closed } = a.pop());
    told(length(pts) - was);
    sel = tail && pts.length && !closed ? [last(), last()] : null;
    many = false; hover = -1;
    keep(); draw();
  };
  const undo = () => turn(done, undone);
  const redo = () => turn(undone, done);
  const replace = (i, p) => pts.map((q, j) => (j === i ? Object.assign({}, q, p) : q));
  function choose(i, range) {
    if (sel && (range || many) && i !== from) sel = [Math.min(from, i), Math.max(from, i)];
    else { sel = [i, i]; from = i; }
    many = false;
    draw();
  }
  // A press on the start, on the map or in the list: it closes an open loop, otherwise the start is only chosen
  function press(i, range) {
    if (i === 0 && closable() && !range && !many) { from = 0; change(pts, [0, 0], { loop: true, closed: true }); } else choose(i, range);
  }
  const kind = (to) => { if (to !== loop) change(pts, sel, { loop: to, closed: false }); };
  function clear() { sel = null; many = false; draw(); }
  function remove() {
    if (!sel) return;
    const [a, b] = sel, left = pts.length - (b - a + 1);
    if (closed && left < 3) return say(FEW, true);
    if (left < 2 && pts.length > 1) return say(a === b ? 'У маршруті має бути щонайменше 2 точки' : 'Після видалення в маршруті лишиться менше 2 точок', true);
    const tail = drawing();
    const next = pts.filter((_, i) => i < a || i > b);
    change(next, tail && next.length ? [next.length - 1, next.length - 1] : null);
    from = sel ? sel[0] : 0;
  }
  const aim = (dir) => change(pts.map((p, i) => (sel && i >= sel[0] && i <= sel[1] ? Object.assign({}, p, { dir }) : p)), sel);
  const FEW = 'У колі має бути щонайменше 3 точки';
  function save() {
    if (!dirty() || !pts.length) return;
    if (loop && !closed) return say(closable() ? 'Замкніть коло: натисніть на «Старт»' : FEW, true);
    if (length(pts) < LEAST) return say('Маршрут занадто короткий: щонайменше 100 м', true);
    saved = state();
    keep(); draw();
    if (own) { try { sessionStorage.setItem('ap-web-route-said', 'true'); } catch (e) {} location.href = PAGE; return; }
    say(fresh ? 'Маршрут збережено' : 'Зміни збережено');
  }
  // Back to the page of the route: what was not saved goes only after a question
  $('back').onclick = () => { if (dirty()) { $('leave').returnValue = ''; $('leave').showModal(); } else location.href = PAGE; };
  $('leave').addEventListener('close', () => {
    if ($('leave').returnValue !== 'yes') return;
    ({ pts, loop, closed } = saved); done = []; undone = [];
    keep();
    location.href = PAGE;
  });
  $('ask').addEventListener('close', () => { if ($('ask').returnValue === 'yes') change(origin.pts, null, origin); });

  // ── Words and numbers
  const length = (p) => p.reduce((s, q, i) => (i ? s + metres(p[i - 1].at, q.at) : s), closed && p.length ? metres(p[p.length - 1].at, p[0].at) : 0);
  const some = (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? 'точка' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'точки' : 'точок'}`;
  const near = (m) => (m < 999.5 ? `${Math.round(m)}\u00a0м` : rivne.km(m, 2));
  let tellT = 0, sayT = 0;
  function told(d) {
    const n = Math.round(d);
    if (!n) return;
    $('diff').textContent = `${n > 0 ? '+' : '−'}${near(Math.abs(n))}`;
    $('diff').style.opacity = 1;
    clearTimeout(tellT);
    tellT = setTimeout(() => { $('diff').style.opacity = 0; }, 3000);
  }
  function say(text, bad) {
    const t = $('toast');
    t.querySelector('span').textContent = text;
    t.querySelector('use').setAttribute('href', bad ? '#bad' : '#good');
    t.classList.toggle('bad', !!bad);
    t.classList.add('on');
    clearTimeout(sayT);
    sayT = setTimeout(() => t.classList.remove('on'), bad ? 5000 : 3000);
  }

  // ── Panels
  let rowAt = '';
  const endName = (i) => (i ? 'Фініш' : closed ? 'Старт і фініш' : 'Старт');
  function draw() {
    const n = pts.length, m = length(pts);
    $('km').textContent = rivne.km(m, 2);
    $('count').textContent = some(n);
    $('b-undo').disabled = !done.length;
    $('b-redo').disabled = !undone.length;
    $('save').disabled = !dirty() || !n;
    $('restore').disabled = same(state(), origin);
    for (const b of $('kind').children) b.setAttribute('aria-pressed', String((b.dataset.kind === 'loop') === loop));

    const list = $('list');
    while (list.children.length > n) list.lastChild.remove();
    while (list.children.length < n) {
      const li = document.createElement('li');
      li.innerHTML = '<button type="button"><span class="n"></span><span class="i"><svg width="18" height="18" aria-hidden="true"><use/></svg></span><span class="t"></span><span class="m"></span></button>';
      list.append(li);
    }
    let gone = 0;
    pts.forEach((p, i) => {
      if (i) gone += metres(pts[i - 1].at, p.at);
      const li = list.children[i], b = li.firstChild, end = i === 0 || (i === n - 1 && !closed);
      const [num, icon, text, far] = b.children;
      li.className = `${end ? 'end' : p.dir}${i === hover ? ' hover' : ''}`;
      b.setAttribute('aria-pressed', String(!!sel && i >= sel[0] && i <= sel[1]));
      num.textContent = i + 1;
      icon.firstChild.style.visibility = p.dir === 'straight' ? 'hidden' : '';
      icon.querySelector('use').setAttribute('href', '#' + p.dir);
      text.textContent = end ? endName(i) : DIRS[p.dir];
      if (end && p.dir !== 'straight') b.setAttribute('aria-label', `${i + 1}, ${endName(i)}, ${DIRS[p.dir]}, ${near(gone)}`); else b.removeAttribute('aria-label');
      far.textContent = near(gone);
    });
    // A point chosen on the map: its row comes into view
    const now = sel ? `${sel}/${from}` : '';
    if (now !== rowAt && sel && !drag) list.children[Math.min(from, last())].scrollIntoView({ block: 'nearest' });
    rowAt = now;
    bar();
    paint();
  }

  function bar() {
    const one = sel && sel[0] === sel[1];
    let tip = '';
    if (!pts.length) tip = 'Натисніть на мапу, щоб поставити «Старт»';
    else if (many) tip = 'Натисніть на останню точку';
    else if (drawing()) tip = pts.length === 1 ? 'Ставте точки по черзі вздовж маршруту' : closable() ? 'Натисніть на мапу, щоб продовжити, або на «Старт», щоб замкнути коло' : 'Натисніть на мапу, щоб продовжити маршрут';
    else if (!sel) tip = 'Перетягніть точку або натисніть на лінію, щоб додати нову' + (closed ? '' : closable() ? '\nНатисніть на «Старт», щоб замкнути коло' : '\nЩоб продовжити маршрут, виберіть «Фініш»');
    $('tip').textContent = tip;
    $('tip').hidden = !tip;
    $('which').textContent = !sel || many ? '' : !one ? `Точки\u00a0${sel[0] + 1}–${sel[1] + 1}` : sel[0] === 0 || (sel[0] === last() && !closed) ? endName(sel[0]) : `Точка\u00a0${sel[0] + 1}`;
    $('which').hidden = !$('which').textContent;
    $('dirs').hidden = !sel || many;
    if (sel) {
      const dirs = new Set(pts.slice(sel[0], sel[1] + 1).map((p) => p.dir));
      for (const d of $('dirs').children) d.setAttribute('aria-pressed', String(dirs.size === 1 && dirs.has(d.dataset.dir)));
    }
    $('many').hidden = !one || pts.length < 2;
    $('many').textContent = many ? 'Скасувати' : 'Діапазон';
    $('del').hidden = !sel || many;
    const what = one ? 'Видалити точку' : 'Видалити точки';
    $('del').setAttribute('aria-label', what);
    $('del').title = `${what} (Delete)`;
    $('bar').classList.toggle('only', !sel);
    $('bar').classList.toggle('two', !!tip && !!sel && !many);
  }

  // ── Map
  const px = (at) => { const p = map.project(at); return [p.x, p.y]; };
  const lineOf = (c) => ({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: c } });
  const group = (features) => ({ type: 'FeatureCollection', features });
  const NONE = group([]);
  const set = (id, data) => map.getSource(id).setData(data);
  let shown = []; // the points not too close to each other at this zoom
  let start = null, finish = null;

  function thin() {
    let before = null;
    shown = pts.map((p, i) => {
      const q = px(p.at);
      const must = i === 0 || (i === last() && !closed) || p.dir !== 'straight' || i === hover || (sel && i >= sel[0] && i <= sel[1]);
      const ok = must || !before || Math.hypot(q[0] - before[0], q[1] - before[1]) >= 12;
      if (ok) before = q;
      return ok;
    });
  }
  function paint() {
    if (!map) return;
    thin();
    const c = pts.map((p) => p.at), all = sel && sel[0] === 0 && sel[1] === last();
    if (closed) c.push(c[0]);
    set('way', c.length > 1 ? lineOf(c) : NONE);
    set('part', sel && sel[1] > sel[0] ? lineOf(all ? c : c.slice(sel[0], sel[1] + 1)) : NONE);
    set('dots', group(pts.map((p, i) => ({
      type: 'Feature', geometry: { type: 'Point', coordinates: p.at },
      properties: { dir: p.dir, on: !!sel && i >= sel[0] && i <= sel[1], hover: i === hover, show: shown[i] && i > 0 && (closed || i < last()) },
    })).filter((f) => f.properties.show)));
    const ends = [[start, 0], [finish, last()]];
    for (const [mark, i] of ends) {
      const is = mark === finish ? pts.length > 1 && !closed : pts.length > 0;
      if (!is) { mark.remove(); continue; }
      mark.setLngLat(pts[i].at).addTo(map);
      mark.getElement().classList.toggle('on', !!sel && i >= sel[0] && i <= sel[1]);
      const label = endName(i) + (pts[i].dir === 'straight' ? '' : `<svg width="16" height="16" aria-hidden="true"><use href="#${pts[i].dir}"/></svg>`);
      if (mark.label !== label) mark.getElement().firstChild.innerHTML = mark.label = label;
    }
    // The two labels never lie on each other: the lower end has its label below
    start.getElement().classList.toggle('both', closed);
    if (pts.length > 1 && !closed) {
      const low = pts[0].at[1] < pts[last()].at[1];
      start.getElement().classList.toggle('below', low);
      finish.getElement().classList.toggle('below', !low);
    } else if (pts.length) start.getElement().classList.remove('below');
  }

  const pad = () => (narrow.matches ? { left: 40, right: 72, top: 215, bottom: 150 } : { left: 350, right: 100, top: 100, bottom: 130 });
  const bounds = () => {
    const x = pts.map((p) => p.at[0]), y = pts.map((p) => p.at[1]);
    return [[Math.min(...x), Math.min(...y)], [Math.max(...x), Math.max(...y)]];
  };
  const MIDDLE = rivne.park().at;
  box.camera = () => (pts.length ? { bounds: bounds(), fitBoundsOptions: { padding: pad(), maxZoom: 17 } } : { center: MIDDLE, zoom: 15 });
  const whole = () => {
    if (!map) return;
    const move = calm.matches ? 0 : 400;
    if (pts.length) map.fitBounds(bounds(), { padding: pad(), maxZoom: 17, duration: move });
    else map.easeTo({ center: MIDDLE, zoom: 15, duration: move });
  };
  // The chosen row of the list: bring its point out from under the panels
  function reveal(i) {
    if (!map) return;
    const [x, y] = px(pts[i].at), p = pad();
    if (x < p.left - 20 || y < p.top - 40 || x > box.clientWidth - p.right + 20 || y > box.clientHeight - p.bottom) map.easeTo({ center: pts[i].at, offset: [(p.left - p.right) / 2, 0], duration: calm.matches ? 0 : 300 });
  }

  const icon = (w, paintIt) => {
    const c = document.createElement('canvas');
    c.width = c.height = w * 2;
    const g = c.getContext('2d');
    g.scale(2, 2);
    paintIt(g);
    return g.getImageData(0, 0, w * 2, w * 2);
  };

  box.addEventListener('map', (e) => {
    map = e.detail;
    map.doubleClickZoom.disable();
    map.boxZoom.disable();
    for (const id of ['way', 'part', 'dots', 'ghost', 'next']) map.addSource(id, { type: 'geojson', data: NONE });
    for (const dir of Object.keys(DIRS)) {
      const glyph = new Path2D(document.querySelector(`#${dir} path`).getAttribute('d'));
      map.addImage(dir, icon(16, (g) => { g.scale(1 / 16, 1 / 16); g.fillStyle = '#fff'; g.fill(glyph); }), { pixelRatio: 2 });
    }
    map.addImage('along', icon(20, (g) => { g.fillStyle = LAKE; g.strokeStyle = '#fff'; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath(); g.moveTo(5, 4); g.lineTo(16, 10); g.lineTo(5, 16); g.lineTo(7.5, 10); g.closePath(); g.stroke(); g.fill(); }), { pixelRatio: 2 });
    const round = { 'line-cap': 'round', 'line-join': 'round' };
    const add = (id, type, source, paintIt, layout, filter) => map.addLayer(Object.assign({ id, type, source, paint: paintIt, layout: layout || {} }, filter ? { filter } : {}));
    add('part', 'line', 'part', { 'line-color': LAKE, 'line-width': 24, 'line-opacity': 0.28 }, round);
    add('edge', 'line', 'way', { 'line-color': '#ffffff', 'line-width': 9 }, round);
    add('way', 'line', 'way', { 'line-color': LAKE, 'line-width': 6 }, round);
    add('along', 'symbol', 'way', {}, { 'symbol-placement': 'line', 'symbol-spacing': 110, 'icon-image': 'along', 'icon-allow-overlap': true, 'icon-ignore-placement': true });
    add('next', 'line', 'next', { 'line-color': LAKE, 'line-width': 3, 'line-dasharray': [0.4, 2] }, round);
    const hint = ['!=', ['get', 'dir'], 'straight'];
    const on = ['get', 'on'], big = ['any', ['get', 'on'], ['get', 'hover']];
    add('halo', 'circle', 'dots', { 'circle-radius': ['case', hint, 19, 14], 'circle-color': LAKE, 'circle-opacity': 0.28 }, {}, ['any', on, ['get', 'hover']]);
    add('dots', 'circle', 'dots', { 'circle-radius': ['case', hint, 12, big, 7, 5.5], 'circle-color': ['case', ['any', hint, on], LAKE, '#ffffff'], 'circle-stroke-width': 2.5, 'circle-stroke-color': ['case', ['any', hint, on], '#ffffff', LAKE] });
    add('hints', 'symbol', 'dots', {}, { 'icon-image': ['get', 'dir'], 'icon-allow-overlap': true, 'icon-ignore-placement': true }, hint);
    add('ghost', 'circle', 'ghost', { 'circle-radius': 7, 'circle-color': '#ffffff', 'circle-opacity': 0.85, 'circle-stroke-width': 2.5, 'circle-stroke-color': LAKE });
    const mark = (cls) => {
      const n = document.createElement('div');
      n.className = `end-mark ${cls}`;
      n.innerHTML = '<span></span>';
      return new maplibregl.Marker({ element: n });
    };
    start = mark('start');
    finish = mark('finish');
    map.on('zoom', () => { const was = shown.join(); thin(); if (was !== shown.join()) paint(); });
    mouse(map.getCanvasContainer());
    draw();
  });

  // ── Mouse: what is under it decides what a press does
  let drag = null; // { i, before, x, y, moved }
  function mouse(view) {
    let down = null;
    const xy = (e) => { const r = view.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const at = (p) => { const l = map.unproject(p); return [+l.lng.toFixed(6), +l.lat.toFixed(6)]; };
    const cursor = (c) => { view.style.cursor = c; };
    function under(p, touch) {
      let best = touch ? 24 : 14, i = -1;
      pts.forEach((q, j) => {
        if (!shown[j]) return;
        const s = px(q.at), d = Math.hypot(s[0] - p[0], s[1] - p[1]);
        if (d <= best) { best = d; i = j; }
      });
      // A finish put right on the start must not hide it: the press still closes the loop
      if (i === last() && closable()) {
        const s = px(pts[0].at), f = px(pts[i].at);
        if (Math.hypot(s[0] - f[0], s[1] - f[1]) < 6) return { i, start: true };
      }
      if (i >= 0) return { i, start: i === 0 };
      if (drawing()) return {};
      best = touch ? 24 : 10;
      let leg = -1, spot = null;
      for (let j = 0; j < (closed ? pts.length : last()); j++) {
        const a = px(pts[j].at), b = px(pts[(j + 1) % pts.length].at), [d, k] = toSegment(p, a, b);
        if (d <= best) { best = d; leg = j; spot = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
      }
      return leg < 0 ? {} : { leg, spot };
    }
    const quiet = () => {
      set('ghost', NONE); set('next', NONE);
      if (hover >= 0) { hover = -1; draw(); }
    };
    function look(p) {
      const u = under(p);
      set('ghost', u.spot ? { type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: at(u.spot) } } : NONE);
      const goes = u.start && closable() && !many ? pts[0].at : drawing() && pts.length && u.i === undefined ? at(p) : null;
      set('next', goes ? lineOf([pts[last()].at, goes]) : NONE);
      cursor(u.i !== undefined || u.spot ? 'pointer' : drawing() ? 'crosshair' : '');
      const h = u.i === undefined ? -1 : u.i;
      if (h !== hover) { hover = h; draw(); }
    }

    view.addEventListener('pointerdown', (e) => {
      box.classList.add('by-mouse'); // no focus ring round the map after a click
      if (e.button || !e.isPrimary) { down = null; return; }
      const p = xy(e), u = under(p, e.pointerType === 'touch');
      down = { p, u, shift: e.shiftKey };
      if (u.i === undefined && !u.spot) return;
      map.dragPan.disable(); // the press belongs to the point, not to the map
      view.setPointerCapture(e.pointerId);
    });
    view.addEventListener('pointermove', (e) => {
      const p = xy(e);
      if (!down) { if (!e.buttons && e.pointerType !== 'touch') look(p); return; }
      const { u } = down;
      if (!drag) {
        if (Math.hypot(p[0] - down.p[0], p[1] - down.p[1]) < 4) return;
        down.moved = true;
        set('ghost', NONE); set('next', NONE);
        if (u.i === undefined && !u.spot) return;
        drag = { before: pts, i: u.i };
        if (u.spot) { drag.i = u.leg + 1; pts = [...pts.slice(0, drag.i), point(at(u.spot)), ...pts.slice(drag.i)]; }
        sel = [drag.i, drag.i]; from = drag.i; many = false; hover = -1;
        cursor('grabbing');
      }
      pts = replace(drag.i, { at: at(p) });
      told(length(pts) - length(drag.before));
      draw();
    });
    const up = (e) => {
      if (!down) return;
      const { u, p, moved, shift: range } = down;
      down = null;
      map.dragPan.enable();
      if (drag) {
        const next = pts, i = drag.i;
        pts = drag.before; drag = null;
        change(next, [i, i]);
        cursor('');
        return;
      }
      if (moved || e.type === 'pointercancel') return;
      if (u.i !== undefined) { set('next', NONE); return press(u.start ? 0 : u.i, range); }
      if (many) return;
      if (u.spot) { from = u.leg + 1; set('ghost', NONE); return change([...pts.slice(0, from), point(at(u.spot)), ...pts.slice(from)], [from, from]); }
      if (drawing()) { from = pts.length; set('next', NONE); return change([...pts, point(at(p))], [from, from]); }
      clear();
    };
    view.addEventListener('pointerup', up);
    view.addEventListener('pointercancel', up);
    view.addEventListener('pointerleave', () => { if (!down) quiet(); });
  }

  // ── Buttons, list, keys
  const mod = mac ? '⌘' : 'Ctrl+';
  $('b-undo').title = `Скасувати дію (${mod}Z)`;
  $('b-redo').title = `Повторити (${mac ? '⇧⌘' : 'Ctrl+Shift+'}Z)`;
  $('save').title = `Зберегти (${mod}S)`;
  $('name').textContent = fresh ? 'Новий маршрут' : own ? rivne.walk.name : 'Парк Шевченка';
  $('restore').hidden = fresh || own; // a drawn route has no recording
  $('back').hidden = !own;
  document.querySelector('.top').classList.toggle('new', fresh);
  $('b-undo').onclick = undo;
  $('b-redo').onclick = redo;
  $('save').onclick = save;
  $('restore').onclick = () => { $('ask').returnValue = ''; $('ask').showModal(); };
  $('del').onclick = remove;
  $('many').onclick = () => { many = !many; draw(); };
  $('kind').onclick = (e) => { const b = e.target.closest('button'); if (b) kind(b.dataset.kind === 'loop'); };
  $('dirs').onclick = (e) => { const b = e.target.closest('button'); if (b && b.getAttribute('aria-pressed') !== 'true') aim(b.dataset.dir); };
  $('z-in').onclick = () => map && map.zoomIn();
  $('z-out').onclick = () => map && map.zoomOut();
  $('z-all').onclick = whole;

  const row = (e) => { const li = e.target.closest('li'); return li ? [...$('list').children].indexOf(li) : -1; };
  $('list').addEventListener('click', (e) => { const i = row(e); if (i >= 0) { press(i, e.shiftKey); reveal(i); } });
  $('list').addEventListener('pointerover', (e) => { const i = row(e); if (i !== hover) { hover = i; draw(); } });
  $('list').addEventListener('pointerleave', () => { if (hover >= 0) { hover = -1; draw(); } });

  const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
  // True when the key did something here; the page around the frame passes its keys, too
  window.routeKey = (e) => {
    if ($('ask').open || $('leave').open || drag) return false;
    // By the place of the key: with the Ukrainian layout «Z» types «я»
    if ((e.ctrlKey || e.metaKey) && !e.altKey) {
      if (e.code === 'KeyZ') { e.shiftKey ? redo() : undo(); return true; }
      if (e.code === 'KeyY') { redo(); return true; }
      if (e.code === 'KeyS') { save(); return true; }
      return false;
    }
    if (!sel || e.altKey) return false;
    if (e.code === 'Delete' || e.code === 'Backspace') { remove(); return true; }
    if (e.code === 'Escape') { if (many) { many = false; draw(); } else clear(); return true; }
    const step = ARROWS[e.code];
    if (!step) return false;
    const inList = document.activeElement && document.activeElement.closest('#list');
    if (inList) {
      const i = [...$('list').children].indexOf(document.activeElement.closest('li')) - step[1];
      if (!step[1] || i < 0 || i > last()) return !!step[1];
      $('list').children[i].firstChild.focus();
      choose(i, e.shiftKey); reveal(i);
      return true;
    }
    // Arrows move the chosen points by a metre, with Shift by ten
    const by = e.shiftKey ? 10 : 1, chosen = sel;
    const next = pts.map((p, i) => (i >= chosen[0] && i <= chosen[1] ? Object.assign({}, p, { at: shift(p.at, step[0] * by, step[1] * by).map((v) => +v.toFixed(6)) }) : p));
    change(next, chosen);
    if (e.repeat) { done.pop(); keep(); } // a held key is one action
    return true;
  };
  addEventListener('keydown', (e) => { if (e.key === 'Tab') box.classList.remove('by-mouse'); if (window.routeKey(e)) { e.preventDefault(); e.stopPropagation(); } }, true);

  draw();
})();
