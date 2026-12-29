/* The real map of Rivne (MapLibre GL JS, OpenFreeMap tiles) in every <div data-map="…" data-own>.
   The drawn map of the screen (.map-drawn) stays as the spare one: without WebGL or network
   it is shown instead. Data — rivne.js. */
window.apMap = (() => {
  'use strict';
  const box = document.querySelector('[data-map]');
  const none = { run() {} };
  if (!box) return none;
  const mode = box.dataset.map; // parks | park | route | here | run | club | track | edit | clubs | places
  const root = document.documentElement;
  const LAKE = '#0b627c';
  const BOUNDS = [[26.08, 50.55], [26.42, 50.69]];
  const POINT = (box.dataset.at || '').split(',').map(Number); // data-at="26.24,50.613": another place for the mode club
  const CLUB = POINT[1] ? POINT : [26.2406, 50.6130]; // Гідропарк

  const css = document.createElement('style');
  css.textContent = `
[data-map]{display:none;background:#e6e9e4}
.map-try [data-map]{display:block}
.map-try .map-drawn{visibility:hidden!important}
[data-map] .maplibregl-canvas-container{opacity:0;transition:opacity 220ms ease}
.map-on [data-map] .maplibregl-canvas-container{opacity:1}
.map-credit{position:absolute;left:12px;right:12px;z-index:2;pointer-events:none;display:flex;justify-content:center}
.map-credit span{pointer-events:auto;max-width:100%;padding:1px 7px;border-radius:8px;background:rgba(255,255,255,0.75);color:#53636b;font:500 10px/14px -apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,'Segoe UI',Roboto,sans-serif;white-space:nowrap}
.map-credit a,.map-credit a:hover{color:inherit;text-decoration:none}
[data-map] .fl-pin,[data-map] .fl-rpin{transition:opacity 220ms ease}
[data-map][data-parks=false] .fl-pin,[data-map][data-routes=false] .fl-rpin{opacity:0!important;pointer-events:none;visibility:hidden}
.map-pin-on{z-index:3}
.map-pin-on .fl-pin-head{background:${LAKE};color:#ffffff;box-shadow:0 0 0 3px #ffffff,0 4px 10px rgba(15,28,34,0.22)}
.map-me{width:40px;height:40px;border-radius:20px;background:rgba(11,98,124,0.18);display:flex;align-items:center;justify-content:center;pointer-events:none}
.map-me::after{content:"";width:16px;height:16px;border-radius:8px;background:${LAKE};box-shadow:0 0 0 3px #ffffff,0 2px 6px rgba(15,28,34,0.3)}
.map-dot{width:20px;height:20px;border-radius:10px;background:${LAKE};box-shadow:0 0 0 3px #ffffff,0 2px 6px rgba(15,28,34,0.3);pointer-events:none}`;
  document.head.append(css);

  const webgl = () => {
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl2') || c.getContext('webgl');
      const ok = !!gl;
      const ext = gl && gl.getExtension('WEBGL_lose_context');
      if (ext) ext.loseContext();
      return ok;
    } catch (e) { return false; }
  };
  if (!webgl() || navigator.onLine === false) return none;
  root.classList.add('map-try');

  // ── OpenFreeMap Liberty in the colours of «Течія» (design/techiia, group «Мапа»)
  const RU_CRIMEA = ['Республика Крым', 'Севастополь'];
  const DROP = /^(natural_earth|landuse_(residential|hospital|school)|landcover_(ice|wetland)|aeroway|building-3d|poi_|highway-shield|road_shield|road_one_way|airport|label_city)|hatching$/;
  function ours(style) {
    const drop = (id) => DROP.test(id) && !(/^(clubs|places)$/.test(mode) && /^label_city/.test(id)); // the map of the whole country needs its cities
    const b3 = style.layers.find((l) => l.id === 'boundary_3');
    style.layers = style.layers.filter((l) => !drop(l.id));
    for (const l of style.layers) {
      const id = l.id, p = l.paint || (l.paint = {}), o = l.layout || (l.layout = {});
      // Crimea: Ukraine's own oblast line instead of the disputed ones, no Russian names
      if (id === 'boundary_disputed' && b3) {
        l.filter = ['all', ['!=', ['get', 'maritime'], 1], ['==', ['get', 'disputed'], 1], ['==', ['get', 'claimed_by'], 'UA']];
        l.paint = JSON.parse(JSON.stringify(b3.paint));
        l.layout = JSON.parse(JSON.stringify(b3.layout || {}));
        l.minzoom = b3.minzoom;
        continue;
      }
      if (l.type === 'symbol') {
        const t = o['text-field'];
        if (t && !JSON.stringify(t).includes('"ref"')) {
          const uk = ['coalesce', ['get', 'name:uk'], ['get', 'name']];
          o['text-field'] = /state/.test(id) ? ['match', ['get', 'name'], RU_CRIMEA, '', uk] : uk;
        }
        delete o['icon-image'];
        p['text-color'] = /water/.test(id) ? '#245b6f' : '#3f4f56';
        p['text-halo-color'] = 'rgba(255,255,255,0.8)';
        p['text-halo-width'] = 1.2;
        continue;
      }
      delete p['fill-pattern'];
      delete p['fill-outline-color'];
      const key = l.type + '-color';
      if (l.type === 'background') p[key] = '#e6e9e4';
      else if (/^water/.test(id)) p[key] = '#b9d6e1';
      else if (id === 'building') { p[key] = '#dadfd9'; delete l.maxzoom; }
      else if (/^landcover_(wood|grass)|^park$/.test(id)) { p[key] = '#d3e5d2'; p['fill-opacity'] = 1; }
      else if (/pitch|track$/.test(id) && l.type === 'fill') p[key] = '#c6dcc6';
      else if (id === 'park_outline') p['line-opacity'] = 0;
      else if (id === 'landuse_cemetery') p[key] = '#dbe4d6';
      else if (id === 'landcover_sand') p[key] = '#ecebdd';
      else if (/rail/.test(id)) p[key] = '#d0d6d0';
      else if (/casing/.test(id)) p[key] = '#dce1da';
      else if (/path_pedestrian/.test(id)) { p[key] = '#f7f9f5'; delete p['line-dasharray']; }
      else if (/^(road|bridge|tunnel)/.test(id)) p[key] = '#ffffff';
    }
    delete style.sprite;
    delete style.sources.ne2_shaded;
    return style;
  }

  let map = null, failed = false;
  function fail() {
    if (failed || root.classList.contains('map-on')) return;
    failed = true;
    root.classList.remove('map-try');
    if (map) { try { map.remove(); } catch (e) {} map = null; }
    box.textContent = '';
  }
  const wait = setTimeout(fail, 10000);

  const script = () => new Promise((ok, no) => {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'vendor/maplibre/maplibre-gl.css';
    document.head.append(l);
    const s = document.createElement('script');
    s.src = 'vendor/maplibre/maplibre-gl.js';
    s.onload = ok;
    s.onerror = no;
    document.head.append(s);
  });
  const style = fetch('https://tiles.openfreemap.org/styles/liberty').then((r) => { if (!r.ok) throw r; return r.json(); }).then(ours);

  const el = (cls, html, href, label) => {
    const n = document.createElement(href ? 'a' : 'span');
    n.className = cls;
    n.innerHTML = html || '';
    if (href) n.href = href;
    if (label) n.setAttribute('aria-label', label);
    return n;
  };
  const line = (pts) => ({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: pts } });

  const load = (k) => { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } };
  // Where the map of parks was left, so that the sheets open over the same place
  function camera() {
    const R = rivne;
    if (/^(edit|clubs|places)$/.test(mode)) return box.camera(); // the web editor of routes frames its own line, the web maps of clubs and parks the country
    const small = 'small' in box.dataset; // a map in a card, not behind a sheet
    if (mode === 'park') return { center: R.park().at, zoom: 13.4 };
    if (mode === 'route') return { bounds: around(R.loop), fitBoundsOptions: { padding: 34 } };
    if (mode === 'track') return { bounds: around(R.walked(+box.dataset.m)), fitBoundsOptions: { padding: 44, maxZoom: 17 } };
    if (mode === 'club' && POINT[1]) return { center: CLUB, zoom: 14 };
    if (mode === 'club' && small) return { center: [26.2406, 50.6120], zoom: 12.6 };
    if (mode === 'club') return { center: [26.2435, 50.6072], zoom: 12.1 };
    if (mode === 'here') return { center: R.loop[0], zoom: 15.6 };
    if (mode === 'run') return { center: R.loop[0], zoom: 17 };
    const at = (new URLSearchParams(location.search).get('at') || '').split(',').map(Number);
    if (at.length === 2 && at.every(Boolean)) return { center: at, zoom: 15 };
    return load('ap-map') || { center: [26.2550, 50.6180], zoom: 12.7 };
  }
  const around = (pts) => {
    const x = pts.map((p) => p[0]), y = pts.map((p) => p[1]);
    return [[Math.min(...x), Math.min(...y)], [Math.max(...x), Math.max(...y)]];
  };

  let runTo = null;
  Promise.all([style, script()]).then(([st]) => {
    if (failed) return;
    const live = box.dataset.still === undefined;
    map = new maplibregl.Map(Object.assign({
      container: box, style: st, interactive: live, attributionControl: false, maxBounds: BOUNDS, minZoom: 10.5, maxZoom: 18,
      dragRotate: false, pitchWithRotate: false, touchPitch: false, renderWorldCopies: false, fadeDuration: 120,
      locale: { 'Map.Title': 'Мапа' },
    }, camera()));
    if (live) { map.touchZoomRotate.disableRotation(); map.keyboard.disableRotation(); }
    map.on('error', () => fail());
    map.once('load', () => { clearTimeout(wait); root.classList.add('map-on'); ready(); });

    const pad = box.dataset.pad; // how much of the bottom a sheet or a button covers
    if (pad && mode !== 'route') map.jumpTo({ padding: { top: 0, right: 0, left: 0, bottom: +pad } });

    const credit = el('map-credit', '<span><a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> · <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">© OpenMapTiles</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a></span>');
    credit.style.top = box.dataset.credit;
    box.append(credit);
    const near = document.querySelector('[data-map-near]');
    if (near) near.append(credit.cloneNode(true));
    if (!live) credit.querySelectorAll('a').forEach((a) => { a.tabIndex = -1; });
  }).catch(fail);

  const marker = (element, at, anchor, offset) => new maplibregl.Marker({ element, anchor: anchor || 'center', offset }).setLngLat(at).addTo(map);

  function ready() {
    const R = rivne;
    const font = ['Noto Sans Bold'];
    const to = (url) => ('small' in box.dataset ? '' : url); // the map in a card is one link itself
    if (mode === 'parks' || mode === 'park') {
      const chosen = mode === 'park' ? R.park().id : '';
      map.addSource('parks', { type: 'geojson', data: { type: 'FeatureCollection', features: R.parks.map((p) => ({ type: 'Feature', properties: { name: p.name }, geometry: { type: 'Point', coordinates: p.at } })) } });
      map.addLayer({
        id: 'parks', type: 'symbol', source: 'parks',
        layout: { 'text-field': ['get', 'name'], 'text-font': font, 'text-size': 12, 'text-anchor': 'top', 'text-offset': [0, 0.5], 'text-max-width': 9 },
        paint: { 'text-color': '#2c4a33', 'text-halo-color': 'rgba(255,255,255,0.85)', 'text-halo-width': 1.4 },
      });
      for (const p of R.parks) {
        marker(el('fl-pin' + (p.id === chosen ? ' map-pin-on' : ''), '<span class="fl-pin-tail"></span><span class="fl-pin-head"><span class="fl-i-tree"></span></span>', to(`FLOW-L3Park.dc.html?park=${p.id}`), p.name), p.at, 'bottom', [0, 6]);
      }
    }
    if (mode === 'parks' || mode === 'park' || mode === 'route') marker(el('map-me', '', '', 'Ви тут'), R.here);
    if (mode === 'parks' || mode === 'route') {
      map.addSource('route', { type: 'geojson', data: line(R.loop) });
      map.addLayer({ id: 'route', type: 'line', source: 'route', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': LAKE, 'line-width': 4, 'line-dasharray': [0.4, 2] } });
      marker(el('fl-rpin', '<svg viewBox="0 0 256 256" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M200,168a32.06,32.06,0,0,0-31,24H72a32,32,0,0,1,0-64h96a40,40,0,0,0,0-80H72a8,8,0,0,0,0,16h96a24,24,0,0,1,0,48H72a48,48,0,0,0,0,96h97a32,32,0,1,0,31-40Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,200,216Z"/></svg>', to('FLOW-L3Route.dc.html'), 'Активний маршрут'), R.loop[0]);
      const show = () => {
        if (map.getLayer('parks')) map.setLayoutProperty('parks', 'visibility', box.dataset.parks === 'false' ? 'none' : 'visible');
        map.setLayoutProperty('route', 'visibility', box.dataset.routes === 'false' ? 'none' : 'visible');
      };
      show();
      new MutationObserver(show).observe(box, { attributes: true, attributeFilter: ['data-parks', 'data-routes'] });
    }
    if (mode === 'here') marker(el('map-me', '', '', 'Ви тут'), R.loop[0]);
    if (mode === 'club') marker(el('map-dot'), CLUB);
    // The web page of a club has a second, closer map of the same place
    const near = document.querySelector('[data-map-near]');
    if (near) {
      const m = new maplibregl.Map({ container: near, style: map.getStyle(), center: CLUB, zoom: 14.4, interactive: false, attributionControl: false, fadeDuration: 0 });
      new maplibregl.Marker({ element: el('map-dot') }).setLngLat(CLUB).addTo(m);
    }
    if (mode === 'run') ready.run();
    if (mode === 'track') {
      const way = R.walked(+box.dataset.m);
      map.addSource('track', { type: 'geojson', data: line(way) });
      map.addLayer({ id: 'track-edge', type: 'line', source: 'track', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': 8 } });
      map.addLayer({ id: 'track', type: 'line', source: 'track', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': LAKE, 'line-width': 5 } });
      marker(el('map-dot'), way[way.length - 1]);
    }
    if (/^(edit|clubs|places)$/.test(mode)) box.dispatchEvent(new CustomEvent('map', { detail: map }));
    if (mode === 'parks') {
      map.on('moveend', () => { const c = map.getCenter(); try { sessionStorage.setItem('ap-map', JSON.stringify({ center: [c.lng, c.lat], zoom: map.getZoom() })); } catch (e) {} });
    }
  }

  // ── «Тренування триває»: the dot walks the loop and leaves a line; metres come from the screen
  let target = 0, shown = 0;
  ready.run = () => {
    const R = rivne;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    map.addSource('track', { type: 'geojson', data: line([R.loop[0], R.loop[0]]) });
    map.addLayer({ id: 'track-edge', type: 'line', source: 'track', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': 8 } });
    map.addLayer({ id: 'track', type: 'line', source: 'track', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': LAKE, 'line-width': 5 } });
    const me = marker(el('map-me', '', '', 'Ви тут'), R.loop[0]);
    let heldAt = -1e9; // the viewer moved the map: leave it for a while, then follow again
    for (const t of ['dragstart', 'zoomstart']) map.on(t, (e) => { if (e.originalEvent) heldAt = performance.now(); });
    let last = performance.now();
    const step = (now) => {
      if (!map) return;
      const dt = Math.min(1, (now - last) / 1000);
      last = now;
      if (Math.abs(target - shown) > 0.02) {
        shown = calm || Math.abs(target - shown) > 20 ? target : shown + (target - shown) * Math.min(1, dt * 1.6);
        const way = R.walked(shown), at = way[way.length - 1];
        map.getSource('track').setData(line(way));
        me.setLngLat(at);
        if (now - heldAt > 8000 && !map.isMoving()) map.jumpTo({ center: at });
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  return { run: (m) => { target = m; } };
})();
