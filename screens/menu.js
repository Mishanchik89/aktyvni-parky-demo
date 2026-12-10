/* One menu for every screen of the app («Течія», design/techiia): a capsule, a red record button
   and a burger list. A swipe or scroll up the screen folds the capsule into its current icon (the burger,
   if none is current), down or a tap unfolds it; a moved map folds it too. The menu is a trial, so all of it lives here: to go back, restore this file.
   Also: links home lead to the Home variant seen last, and <a data-back="A B"> returns to A or B
   when the visitor came from there. */
(() => {
  'use strict';
  const HOMES = ['L1Home', 'Home', 'Home2'];
  const TABS = [
    ['home', 'Головна', 'L1Home',
      'M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z',
      'M224,120v96a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V164a4,4,0,0,0-4-4H108a4,4,0,0,0-4,4v52a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V120a16,16,0,0,1,4.69-11.31l80-80a16,16,0,0,1,22.62,0l80,80A16,16,0,0,1,224,120Z'],
    ['profile', 'Профіль', 'L1Profile',
      'M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z',
      'M230.93,220a8,8,0,0,1-6.93,4H32a8,8,0,0,1-6.92-12c15.23-26.33,38.7-45.21,66.09-54.16a72,72,0,1,1,73.66,0c27.39,8.95,50.86,27.83,66.09,54.16A8,8,0,0,1,230.93,220Z'],
    ['scan', 'QR-сканер', 'L2QR',
      'M224,40V80a8,8,0,0,1-16,0V48H176a8,8,0,0,1,0-16h40A8,8,0,0,1,224,40ZM80,208H48V176a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H80a8,8,0,0,0,0-16Zm136-40a8,8,0,0,0-8,8v32H176a8,8,0,0,0,0,16h40a8,8,0,0,0,8-8V176A8,8,0,0,0,216,168ZM40,88a8,8,0,0,0,8-8V48H80a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8V80A8,8,0,0,0,40,88ZM80,72h96a8,8,0,0,1,8,8v96a8,8,0,0,1-8,8H80a8,8,0,0,1-8-8V80A8,8,0,0,1,80,72Zm8,96h80V88H88Z',
      'M224,40V80a8,8,0,0,1-16,0V48H176a8,8,0,0,1,0-16h40A8,8,0,0,1,224,40ZM80,208H48V176a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H80a8,8,0,0,0,0-16Zm136-40a8,8,0,0,0-8,8v32H176a8,8,0,0,0,0,16h40a8,8,0,0,0,8-8V176A8,8,0,0,0,216,168ZM40,88a8,8,0,0,0,8-8V48H80a8,8,0,0,0,0-16H40a8,8,0,0,0-8,8V80A8,8,0,0,0,40,88Zm32-8v96a8,8,0,0,0,8,8h96a8,8,0,0,0,8-8V80a8,8,0,0,0-8-8H80A8,8,0,0,0,72,80Z'],
    ['menu', 'Меню', '',
      'M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z',
      'M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128ZM40,76H216a12,12,0,0,0,0-24H40a12,12,0,0,0,0,24ZM216,180H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Z']
  ];
  const BURGER = [
    ['L2Notifications', 'Сповіщення',
      'M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z'],
    ['L1Map', 'Мапа',
      'M228.92,49.69a8,8,0,0,0-6.86-1.45L160.93,63.52,99.58,32.84a8,8,0,0,0-5.52-.6l-64,16A8,8,0,0,0,24,56V200a8,8,0,0,0,9.94,7.76l61.13-15.28,61.35,30.68A8.15,8.15,0,0,0,160,224a8,8,0,0,0,1.94-.24l64-16A8,8,0,0,0,232,200V56A8,8,0,0,0,228.92,49.69ZM104,52.94l48,24V203.06l-48-24ZM40,62.25l48-12v127.5l-48,12Zm176,131.5-48,12V78.25l48-12Z'],
    ['L2Clubs', 'Клуби',
      'M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1-7.37-4.89,8,8,0,0,1,0-6.22A8,8,0,0,1,192,112a24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.84,8,57,57,0,0,0-98.16,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51,67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z'],
    ['L2Events', 'Календар заходів',
      'M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z'],
    ['L1Video', 'Відеотренування',
      'M164.44,105.34l-48-32A8,8,0,0,0,104,80v64a8,8,0,0,0,12.44,6.66l48-32a8,8,0,0,0,0-13.32ZM120,129.05V95l25.58,17ZM216,40H40A16,16,0,0,0,24,56V168a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,128H40V56H216V168Zm16,40a8,8,0,0,1-8,8H32a8,8,0,0,1,0-16H224A8,8,0,0,1,232,208Z'],
    ['L2Blog', 'Блоги',
      'M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM184,96a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h96A8,8,0,0,1,184,96Zm0,32a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h96A8,8,0,0,1,184,128Zm0,32a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h96A8,8,0,0,1,184,160Z']
  ];
  const RECORD = 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm72-88a72,72,0,1,1-72-72A72.08,72.08,0,0,1,200,128Z';
  // Which screens have the menu and what is current on them; the rest have none.
  const CURRENT = {
    home: ['L1Home', 'Home', 'Home2', 'Personal', 'Clubs'],
    profile: ['L1Profile', 'L2WhoHint', 'L2MonthPicker'],
    scan: ['L2QR'],
    record: ['L1Workout'],
    menu: ['L2Notifications', 'L1Map', 'L2Clubs', 'L2ClubsMap', 'Club', 'L2Events', 'L1Video', 'L2VideoLevel', 'L2Blog'],
  };
  const PART_OF = { L2ClubsMap: 'L2Clubs', Club: 'L2Clubs', L2VideoLevel: 'L1Video' };
  const UNDER = ['L2WhoHint', 'L2MonthPicker']; // a dialog is open over the screen

  const file = (s) => `FLOW-${s}.dc.html`;
  const nameOf = (url) => (String(url).match(/FLOW-(\w+)\.dc\.html/) || [])[1];
  const here = nameOf(location.pathname);

  // The three Home variants
  let home = HOMES[0];
  try {
    if (HOMES.includes(here)) sessionStorage.setItem('ap-home', here);
    const seen = sessionStorage.getItem('ap-home');
    if (HOMES.includes(seen)) home = seen;
  } catch (e) {}

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented) return;
    const from = nameOf(document.referrer);
    const back = a.dataset.back && from && a.dataset.back.split(' ').includes(from) ? from : null;
    const to = back || (nameOf(a.getAttribute('href')) === HOMES[0] ? home : null);
    if (!to) return;
    e.preventDefault();
    location.href = file(to);
  });

  // Sheets are dragged by a handle that is a link: no native link dragging
  document.addEventListener('dragstart', (e) => e.preventDefault());

  const tab = Object.keys(CURRENT).find((t) => CURRENT[t].includes(here));
  if (!tab) return;
  const style = document.createElement('style');
  style.textContent = `
.ap-glass{background:rgba(255,255,255,0.9);-webkit-backdrop-filter:blur(20px) saturate(180%);backdrop-filter:blur(20px) saturate(180%);
  box-shadow:inset 0 0.5px 0 rgba(255,255,255,0.9),inset 0 0 0 0.5px rgba(15,28,34,0.08),0 10px 30px rgba(15,28,34,0.14)}
.ap-menu,.ap-pop{font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text',system-ui,'Segoe UI',Roboto,sans-serif}
.ap-menu{position:absolute;left:16px;top:756px;width:286px;height:64px;box-sizing:border-box;padding:6px;border-radius:32px;display:flex;z-index:22;transition:width 360ms cubic-bezier(0.2,0.8,0.2,1)}
.ap-menu.min{width:64px}
.ap-tab,.ap-tab:hover{all:unset;box-sizing:border-box;flex:1 1 0;min-width:0;overflow:hidden;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-radius:26px;color:#53636b;font-size:10px;line-height:13px;font-weight:600;transition:transform 140ms ease-out,flex-grow 360ms cubic-bezier(0.2,0.8,0.2,1),opacity 200ms ease}
.ap-lbl{max-height:13px;transition:opacity 160ms ease,max-height 240ms ease}
.ap-menu.min .ap-tab:not(.ap-face){flex-grow:0;opacity:0;visibility:hidden}
.ap-menu.min .ap-lbl{opacity:0;max-height:0}
.ap-tab:active,.ap-rec:active{transform:scale(0.96);transition:transform 60ms ease-out}
.ap-tab[aria-current],.ap-tab[aria-current]:hover,.ap-tab[aria-expanded=true],.ap-tab[aria-expanded=true]:hover{background:rgba(11,98,124,0.10);color:#0b627c}
.ap-rec,.ap-rec:hover{position:absolute;left:310px;top:756px;width:64px;height:64px;border-radius:32px;display:flex;align-items:center;justify-content:center;color:#c4312a;z-index:18;transition:transform 140ms ease-out}
.ap-tab:focus-visible,.ap-rec:focus-visible,.ap-pop a:focus-visible{outline:2px solid #0b627c;outline-offset:2px}
.ap-dim{position:absolute;left:0;top:0;width:390px;height:844px;z-index:20;background:rgba(8,24,30,0.28);opacity:0;visibility:hidden;transition:opacity 200ms ease,visibility 0s linear 200ms}
.ap-dim.on{opacity:1;visibility:visible;transition:opacity 200ms ease}
.ap-pop{position:absolute;left:16px;top:430px;width:286px;height:316px;box-sizing:border-box;padding:8px;border-radius:28px;z-index:21;touch-action:none;
  opacity:0;visibility:hidden;transform:scale(0.92);transform-origin:248px 100%;transition:transform 240ms cubic-bezier(0.2,0.8,0.2,1),opacity 180ms ease,visibility 0s linear 240ms}
.ap-pop.on{opacity:1;visibility:visible;transform:none;transition:transform 320ms cubic-bezier(0.2,0.8,0.2,1),opacity 160ms ease}
.ap-pop.drag{transition:none}
.ap-pop a,.ap-pop a:hover{display:grid;grid-template-columns:24px minmax(0,1fr);column-gap:14px;align-items:center;height:50px;padding:0 14px;border-radius:20px;color:#0f1c22;text-decoration:none;font-size:17px;line-height:22px;letter-spacing:-0.008em;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.ap-pop a svg{color:#0b627c}
.ap-pop a:active{background:rgba(15,28,34,0.06)}
.ap-pop a[aria-current],.ap-pop a[aria-current]:hover{background:rgba(11,98,124,0.10);color:#0b627c;font-weight:600}
@media (prefers-reduced-motion: reduce){.ap-menu,.ap-lbl,.ap-tab,.ap-tab:active,.ap-rec,.ap-rec:active{transition:none;transform:none}.ap-pop,.ap-pop.on{transform:none;transition:opacity 160ms ease}}
@media (prefers-reduced-transparency: reduce){.ap-glass{background:#ffffff;-webkit-backdrop-filter:none;backdrop-filter:none}}
@media (prefers-contrast: more){.ap-glass{background:#ffffff;box-shadow:inset 0 0 0 1px #0f1c22}}`;
  document.head.append(style);

  const svg = (d, size) => `<svg viewBox="0 0 256 256" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
  const el = (tag, cls, attrs) => {
    const n = document.createElement(tag);
    n.className = cls;
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    document.body.append(n);
    return n;
  };
  const current = (on) => (on ? ' aria-current="page"' : '');

  const nav = el('nav', 'ap-menu ap-glass', { 'aria-label': 'Основне меню' });
  nav.innerHTML = TABS.map(([id, title, scr, line, fill]) => {
    const on = id === tab;
    const inner = svg(on ? fill : line, 24) + `<span class="ap-lbl">${title}</span>`;
    const cls = on || (id === 'menu' && tab === 'record') ? 'ap-tab ap-face' : 'ap-tab'; // what the folded capsule shows
    return scr
      ? `<a class="${cls}" href="${file(scr)}"${current(on)}>${inner}</a>`
      : `<button type="button" class="${cls}" id="ap-burger" aria-expanded="false" aria-controls="ap-pop"${current(on)}>${inner}</button>`;
  }).join('');
  const dim = el('div', 'ap-dim');
  const pop = el('nav', 'ap-pop ap-glass', { id: 'ap-pop', 'aria-label': 'Меню' });
  pop.innerHTML = BURGER.map(([scr, title, d]) => `<a href="${file(scr)}${scr === 'L2Clubs' ? '?all' : ''}"${current((PART_OF[here] || here) === scr)}>${svg(d, 24)}${title}</a>`).join('');
  const rec = el('a', 'ap-rec ap-glass', { href: file('L1Workout'), 'aria-label': 'Записати тренування' });
  rec.innerHTML = svg(RECORD, 30);
  if (tab === 'record') rec.setAttribute('aria-current', 'page');
  if (UNDER.includes(here)) { nav.inert = true; rec.inert = true; }

  // The burger list: tap the burger or the background, swipe down or press Esc to close
  const burger = nav.querySelector('#ap-burger');
  const links = [...pop.children];
  let open = false;
  function toggle(on) {
    open = on;
    pop.classList.toggle('on', on);
    dim.classList.toggle('on', on);
    pop.inert = !on;
    rec.inert = on;
    burger.setAttribute('aria-expanded', String(on));
    pop.style.transform = '';
  }
  toggle(false);
  rec.inert = UNDER.includes(here);
  burger.onclick = (e) => {
    toggle(!open);
    if (open && e.detail === 0) (pop.querySelector('[aria-current]') || links[0]).focus(); // opened from the keyboard
  };
  dim.onclick = () => toggle(false);
  document.addEventListener('keydown', (e) => {
    if (!open) return;
    const i = links.indexOf(document.activeElement);
    if (e.key === 'Escape') { toggle(false); burger.focus(); }
    else if (e.key === 'Tab' && i >= 0) { toggle(false); burger.focus(); }
    else if (e.key === 'ArrowDown') links[(i + 1) % links.length].focus();
    else if (e.key === 'ArrowUp') links[(i < 0 ? links.length : i + links.length - 1) % links.length].focus();
    else return;
    if (e.key !== 'Tab') e.preventDefault();
  });

  let drag = null, dragged = false;
  pop.addEventListener('pointerdown', (e) => {
    dragged = false;
    if (!e.button) drag = { id: e.pointerId, y0: e.clientY, on: false, h: [[e.clientY, e.timeStamp]] };
  });
  pop.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.on) {
      if (Math.abs(e.clientY - drag.y0) < 8) return; // a tap stays a tap
      drag.on = dragged = true;
      drag.y0 = e.clientY;
      pop.setPointerCapture(e.pointerId);
      pop.classList.add('drag');
    }
    drag.h.push([e.clientY, e.timeStamp]);
    while (drag.h.length > 2 && e.timeStamp - drag.h[0][1] > 100) drag.h.shift();
    const y = e.clientY - drag.y0;
    drag.y = y > 0 ? y : y * 100 / (100 - 2 * y); // resists upwards
    pop.style.transform = `translate3d(0,${drag.y.toFixed(1)}px,0)`;
  });
  const drop = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    if (!d.on) return;
    const a = d.h[0], b = d.h[d.h.length - 1];
    const speed = e.timeStamp - b[1] < 80 && b[1] > a[1] ? (b[0] - a[0]) / (b[1] - a[1]) * 1000 : 0;
    pop.classList.remove('drag');
    const close = e.type === 'pointerup' && d.y + speed * 0.099 > 100;
    toggle(!close);
    if (close) pop.style.transform = `translate3d(0,${Math.max(140, d.y + 60).toFixed(0)}px,0)`; // leaves the way it was thrown
  };
  pop.addEventListener('pointerup', drop);
  pop.addEventListener('pointercancel', drop);
  pop.addEventListener('transitionend', (e) => { if (!open && e.propertyName === 'transform') pop.style.transform = ''; });
  pop.addEventListener('click', (e) => { if (dragged && e.detail) { e.preventDefault(); e.stopPropagation(); } }, true);

  // Scrolling down folds the capsule, scrolling up unfolds it; under an open window it stays as it is
  const busy = () => open || nav.inert || !!document.querySelector('.k-dim.on,.k-dlg.on,.k-sheet.on,.cl-tip.on');
  const fold = (on) => { if (!busy()) nav.classList.toggle('min', on); };
  const LITTLE = 120; // px: a screen that scrolls less is left to the swipe below
  const lastY = new WeakMap();
  document.addEventListener('scroll', (e) => {
    const box = e.target;
    if (!(box instanceof Element) || box.clientHeight < 400 || box.scrollHeight - box.clientHeight <= LITTLE) return;
    const y = Math.max(0, Math.min(box.scrollTop, box.scrollHeight - box.clientHeight));
    const dy = y - (lastY.get(box) || 0);
    if (Math.abs(dy) < 8) return;
    lastY.set(box, y);
    fold(dy > 0 && y > 60);
  }, { capture: true, passive: true });
  // Where there is nothing to scroll, the swipe itself does it: up folds, down unfolds. A map that is
  // moved folds. Short moves, sideways ones and taps do nothing.
  const MAP = '[data-map]:not([data-still]),.map-drawn,.cm-pin,[aria-label="Клуби на мапі України"]';
  const OWN = '.ap-menu,.ap-pop,.ap-dim,.ap-rec,input,textarea,select';
  const scrolls = (n) => {
    for (; n && n !== document.body; n = n.parentElement) {
      if (n.scrollHeight - n.clientHeight > LITTLE && /auto|scroll/.test(getComputedStyle(n).overflowY)) return true;
    }
    return false;
  };
  let swipe = null, swiped = false;
  const begin = (t, x, y) => {
    swipe = null;
    if (!(t instanceof Element) || t.closest(OWN) || busy()) return;
    const map = !!t.closest(MAP);
    if (map || !scrolls(t)) swipe = { map, x, y };
  };
  const follow = (x, y) => {
    if (!swipe) return;
    const dx = x - swipe.x, dy = y - swipe.y;
    if (swipe.map ? Math.hypot(dx, dy) < 12 : Math.abs(dy) < 28 || Math.abs(dy) < Math.abs(dx) * 1.3) return;
    swipe.x = x;
    swipe.y = y;
    if (!swipe.map) swiped = true;
    fold(swipe.map || dy < 0);
  };
  const quiet = { capture: true, passive: true };
  document.addEventListener('touchstart', (e) => begin(e.target, e.touches[0].clientX, e.touches[0].clientY), quiet);
  document.addEventListener('touchmove', (e) => follow(e.touches[0].clientX, e.touches[0].clientY), quiet);
  for (const t of ['touchend', 'touchcancel']) document.addEventListener(t, (e) => { if (!e.touches.length) { swipe = null; swiped = false; } }, quiet);
  // The same with a mouse: a drag that has folded the menu does not press what it began on
  document.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') { swiped = false; swipe = null; if (!e.button) begin(e.target, e.clientX, e.clientY); } }, quiet);
  document.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && e.buttons) follow(e.clientX, e.clientY); }, quiet);
  document.addEventListener('pointerup', (e) => { if (e.pointerType === 'mouse') swipe = null; }, quiet);
  document.addEventListener('click', (e) => { if (swiped && e.detail) { e.preventDefault(); e.stopPropagation(); } swiped = false; }, true);
  let wheel = 0, wheelAt = 0;
  document.addEventListener('wheel', (e) => {
    const t = e.target;
    if (!(t instanceof Element) || t.closest(OWN)) return;
    if (t.closest(MAP)) { fold(true); return; }
    if (e.ctrlKey || scrolls(t)) return;
    if (e.timeStamp - wheelAt > 250) wheel = 0;
    wheelAt = e.timeStamp;
    wheel += e.deltaY;
    if (Math.abs(wheel) >= 40) { fold(wheel > 0); wheel = 0; }
  }, quiet);
  nav.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) fold(false); });
  nav.addEventListener('click', (e) => {
    if (!nav.classList.contains('min')) return;
    e.preventDefault();
    e.stopPropagation();
    fold(false);
  }, true);
})();
