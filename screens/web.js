/* Common to the pages of the website («Течія»): header, footer, the strip «Зручніше в застосунку»,
   menus under a button, a window, a toast, dates and addresses.
   A page needs: <link rel="stylesheet" href="web.css">, <body data-section="events">, an empty #dc-root,
   then kit.js, web.js, dc-lite.js. The section is one of NAV below; it is marked in the menu.
   ?who=guest — nobody is signed in, ?who=owner — the person runs this page, ?who=coach — a coach who does not (a park),
   ?state=loading|empty|error. */
window.web = (() => {
  'use strict';
  // Icons kit.js does not have
  document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute" aria-hidden="true">'
    + '<symbol id="k-list" viewBox="0 0 256 256"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></symbol>'
    + '<symbol id="k-caret-down" viewBox="0 0 256 256"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></symbol>'
    + '<symbol id="k-search" viewBox="0 0 256 256"><path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/></symbol>'
    + '<symbol id="k-sliders" viewBox="0 0 256 256"><path d="M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z"/></symbol>'
    + '<symbol id="k-plus" viewBox="0 0 256 256"><path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"/></symbol>'
    + '<symbol id="k-dots" viewBox="0 0 256 256"><path d="M140 128a12 12 0 1 1-12-12 12 12 0 0 1 12 12Zm56-12a12 12 0 1 0 12 12 12 12 0 0 0-12-12ZM60 116a12 12 0 1 0 12 12 12 12 0 0 0-12-12Z"/></symbol>'
    + '<symbol id="k-heart" viewBox="0 0 256 256"><path d="M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"/></symbol>'
    + '<symbol id="k-heart-fill" viewBox="0 0 256 256"><path d="M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z"/></symbol>'
    + '<symbol id="k-link" viewBox="0 0 256 256"><path d="M240,88.23a54.43,54.43,0,0,1-16,37L189.25,160a54.27,54.27,0,0,1-38.63,16h-.05A54.63,54.63,0,0,1,96,119.84a8,8,0,0,1,16,.45A38.62,38.62,0,0,0,150.58,160h0a38.39,38.39,0,0,0,27.31-11.31l34.75-34.75a38.63,38.63,0,0,0-54.63-54.63l-11,11A8,8,0,0,1,135.7,59l11-11A54.65,54.65,0,0,1,224,48,54.86,54.86,0,0,1,240,88.23ZM109,185.66l-11,11A38.41,38.41,0,0,1,70.6,208h0a38.63,38.63,0,0,1-27.29-65.94L78,107.31A38.63,38.63,0,0,1,144,135.71a8,8,0,0,0,16,.45A54.86,54.86,0,0,0,144,96a54.65,54.65,0,0,0-77.27,0L32,130.75A54.62,54.62,0,0,0,70.56,224h0a54.28,54.28,0,0,0,38.64-16l11-11A8,8,0,0,0,109,185.66Z"/></symbol>'
    + '<symbol id="k-sound" viewBox="0 0 256 256"><path d="M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55Zm54-106.08a40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.58,24,24,0,0,0,0-31.72,8,8,0,0,1,12-10.58ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"/></symbol>'
    + '<symbol id="k-mute" viewBox="0 0 256 256"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L73.55,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V175.09l42.08,46.29a8,8,0,1,0,11.84-10.76ZM32,96H72v64H32ZM144,207.64,88,164.09V95.89l56,61.6Zm42-63.77a24,24,0,0,0,0-31.72,8,8,0,1,1,12-10.57,40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.59Zm-80.16-76a8,8,0,0,1,1.4-11.23l39.85-31A8,8,0,0,1,160,32v74.83a8,8,0,0,1-16,0V48.36l-26.94,21A8,8,0,0,1,105.84,67.91ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"/></symbol>'
    + '<symbol id="k-minus" viewBox="0 0 256 256"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z"/></symbol>'
    + '<symbol id="k-tree" viewBox="0 0 256 256"><path d="M198.1,62.59a76,76,0,0,0-140.2,0A71.71,71.71,0,0,0,16,127.8C15.9,166,48,199,86.14,200A72.09,72.09,0,0,0,120,192.47V232a8,8,0,0,0,16,0V192.47A72.17,72.17,0,0,0,168,200l1.82,0C208,199,240.11,166,240,127.8A71.71,71.71,0,0,0,198.1,62.59ZM169.45,184a56.08,56.08,0,0,1-33.45-10v-41l43.58-21.78a8,8,0,1,0-7.16-14.32L136,115.06V88a8,8,0,0,0-16,0v51.06L83.58,120.84a8,8,0,1,0-7.16,14.32L120,156.94v17a56,56,0,0,1-33.45,10C56.9,183.23,31.92,157.52,32,127.84A55.77,55.77,0,0,1,67.11,76a8,8,0,0,0,4.53-4.67,60,60,0,0,1,112.72,0A8,8,0,0,0,188.89,76,55.79,55.79,0,0,1,224,127.84C224.08,157.52,199.1,183.23,169.45,184Z"/></symbol></svg>');
  const icon = (name, size) => `<svg class="k-i" viewBox="0 0 256 256" width="${size || 20}" height="${size || 20}" aria-hidden="true"><use href="#k-${name}"/></svg>`;
  const root = document.getElementById('dc-root');
  const who = kit.param('who') || '', guest = who === 'guest', coach = who === 'owner' || who === 'coach', state = kit.param('state') || '';

  // ── Addresses
  // Another page of the website: a guest stays a guest
  const to = (file, query) => { const q = [query, guest ? 'who=guest' : ''].filter(Boolean).join('&'); return file + (q ? '?' + q : ''); };
  // The page of a park; a coach stays a coach there
  const park = (id, query) => to('web-park.html', ['park=' + id, coach ? 'who=' + who : '', query].filter(Boolean).join('&'));
  // The page of the route, the one the demo has
  const track = () => to('web-route-page.html', coach ? 'who=' + who : '');
  // The address of this page with other parameters; null takes one away
  function here(change) {
    const p = new URLSearchParams(location.search);
    for (const k in change) if (change[k] == null) p.delete(k); else p.set(k, change[k]);
    const q = p.toString();
    return location.pathname + (q ? '?' + q : '');
  }
  // The panel of the demo repeats the address of the page in its own
  const keep = (change) => { history.replaceState(null, '', here(change)); if (parent !== window) parent.postMessage({ web: true }, '*'); };
  // «Увійти»: its page is not drawn yet, so the same page opens for a signed-in person;
  // what the person was doing (?do=…) goes on by itself
  const login = (act) => { location.href = here({ who: null, do: act || null }); };
  const act = kit.param('do');
  if (act) keep({ do: null });

  // ── Dates: the one place that writes them
  const MONTHS = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
  const NAMES = ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'];
  const DAYS = ['Неділя', 'Понеділок', 'Вівторок', 'Середа', 'Четвер', 'П’ятниця', 'Субота'];
  const TODAY = window.apEvents ? apEvents.today : '';
  const day = (iso) => new Date(iso + 'T12:00:00');
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const short = (at) => `${day(at).getDate()} ${MONTHS[day(at).getMonth()]}`;
  // \u2060 keeps «08:00–09:30» on one line
  function when(e) {
    const left = Math.round((day(e.day) - day(TODAY)) / 864e5);
    return `${left === 0 ? 'Сьогодні' : left === 1 ? 'Завтра' : DAYS[day(e.day).getDay()]}, ${short(e.day)}, ${e.from}\u2060–\u2060${e.to}`;
  }
  // «Вівторок, 1 грудня» and «вт, 1 грудня»
  const full = (at) => `${DAYS[day(at).getDay()]}, ${short(at)}`;
  const brief = (at) => `${['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'][day(at).getDay()]}, ${short(at)}`;
  // A month of a calendar, `move` months from the date `at`; o: has(day), day — the picked one, pick(day)
  function month(at, move, o) {
    const m = new Date(day(at).getFullYear(), day(at).getMonth() + move, 1, 12), days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    return {
      title: `${NAMES[m.getMonth()]} ${m.getFullYear()}`, week: ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'нд'],
      cells: Array.from({ length: (m.getDay() + 6) % 7 }, () => ({ none: true, n: '' })).concat(Array.from({ length: days }, (_, i) => {
        const d = iso(new Date(m.getFullYear(), m.getMonth(), i + 1, 12)), has = o.has(d);
        return { n: i + 1, has, none: !has, on: d === o.day, cls: d === TODAY ? 'now' : '', name: short(d), pick: () => o.pick(d) };
      })),
    };
  }
  // 1 місце, 2 місця, 5 місць
  const many = (n, one, few, lot) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? few : lot}`;

  // ── Toast: one at a time; the place for it is always there, so a screen reader hears it
  const toastBox = document.createElement('div');
  toastBox.className = 'toast';
  toastBox.setAttribute('role', 'status');
  let toastT = 0;
  function toast(text) {
    clearTimeout(toastT);
    toastBox.innerHTML = '<p></p>';
    toastBox.firstChild.textContent = text;
    toastBox.getBoundingClientRect();
    toastBox.classList.add('on');
    toastT = setTimeout(() => { toastBox.classList.remove('on'); }, 4000);
  }
  const copy = () => Promise.resolve(navigator.clipboard && navigator.clipboard.writeText(location.href)).catch(() => {}).then(() => toast('Посилання скопійовано'));

  // ── Header
  const NAV = [['map', 'Мапа'], ['clubs', 'Клуби'], ['events', 'Заходи'], ['routes', 'Маршрути'], ['video', 'Відео'], ['blog', 'Блог'], ['kb', 'База знань']];
  const section = document.body.dataset.section;
  // The lists that are drawn; a coach (?who=owner) stays a coach there
  const LISTS = { map: 'web-map.html', clubs: 'web-clubs.html', events: 'web-events.html', video: 'web-videos.html' };
  const lists = (id, query) => (LISTS[id] ? to(LISTS[id], [query, coach ? 'who=' + (id === 'map' ? who : 'owner') : ''].filter(Boolean).join('&')) : '#');
  const nav = NAV.map(([id, name]) => `<a href="${lists(id)}"${id === section ? ' aria-current="true"' : ''}>${name}</a>`).join('');
  const read = kit.load('ap-read') || [];
  const NEWS = [['Вас прийнято в клуб', '5 хв тому', 'web-club.html?in=1'], ['Завтра: Скандинавська ходьба', 'о 08:00', 'web-event.html'], ['Зміни в заході «Бокс»', 'о 18:05', 'web-event.html?e=box'], ['Пароль змінено', 'о 14:20'], ['Реєстрація на забіг відкрита', 'о 12:00']]
    .map(([title, time, href], i) => ({ title, time, href: href || '#', i, fresh: i < 3 && !read.includes(i) }));
  const fresh = NEWS.filter((n) => n.fresh).length;
  const links = (names) => names.map((n) => `<a href="${n === 'Мої клуби' ? lists('clubs', 'tab=mine') : '#'}">${n}</a>`).join('');
  const bell = `<div class="pop"><button type="button" class="round" data-pop aria-expanded="false" aria-label="Сповіщення${fresh ? `, непрочитаних: ${fresh}` : ''}">${icon('bell', 24)}${fresh ? `<span class="count" aria-hidden="true">${fresh}</span>` : ''}</button>
<div class="menu news" hidden>${NEWS.map((n) => `<a href="${n.href}" data-news="${n.i}"${n.fresh ? ' class="new"' : ''}><span>${n.title}</span><time>${n.time}</time></a>`).join('')}<hr><a href="#" class="all">Усі сповіщення</a></div></div>`;
  const me = `<div class="pop"><button type="button" class="round" data-pop aria-expanded="false" aria-label="Меню профілю"><img src="img/ap-avatar.jpg" alt=""></button>
<div class="menu" hidden>${links(['Профіль', 'Мої клуби', 'Мої заходи', 'Статистика', 'Діти', 'Обрані маршрути', 'Підтримка'])}${coach ? '<hr>' + links(['Мій звіт', 'Мої локації', 'Бібліотека треків', 'Бібліотека маршрутів']) : ''}<hr><button type="button" data-out>Вийти</button></div></div>`;
  const app = (name) => { const a = document.querySelector('.toapp a'); if (a) a.href = '../#flow/' + name; };
  root.insertAdjacentHTML('beforebegin', `${kit.load('ap-web-toapp') === 'off' ? '' : `<div class="toapp"><span>Зручніше в застосунку «Активні парки»</span><a href="../#flow/L1Home" target="_top">Відкрити в застосунку</a><button type="button" class="round" aria-label="Закрити">${icon('x')}</button></div>`}
<header class="head"><div class="wrap"><a class="logo" href="#"><img src="img/ap-logo.svg" alt="Активні парки" width="114" height="40"></a>
<nav class="nav" aria-label="Розділи">${nav}</nav>
<div class="tools">${guest ? '<button type="button" class="btn fit" data-in>Увійти</button><a href="#" class="btn main fit guest-reg">Зареєструватися</a>' : bell + me}<button type="button" class="round burger" aria-label="Відкрити меню">${icon('list', 24)}</button></div></div></header>
<dialog class="side" aria-label="Меню"><button type="button" class="round" aria-label="Закрити">${icon('x')}</button><nav aria-label="Розділи">${nav}</nav>${guest ? '<a href="#" class="btn main">Зареєструватися</a>' : ''}</dialog>`);

  // ── Footer
  const os = /iPhone|iPad|iPod/.test(navigator.userAgent) ? 'ios' : /Android/.test(navigator.userAgent) ? 'android' : '';
  const STORES = [['ios', 'App Store', 'https://apps.apple.com/ua/app/id1661291870'], ['android', 'Google Play', 'https://play.google.com/store/apps/details?id=com.technodreams.activeparks']];
  const list = (names) => `<ul>${names.map((n) => `<li><a href="#">${n}</a></li>`).join('')}</ul>`;
  root.insertAdjacentHTML('afterend', `<footer class="foot-page"><div class="wrap">
<div class="f1"><img src="img/ap-logo.svg" alt="Активні парки" width="114" height="40"><p class="small" style="margin-top:12px">© ${new Date().getFullYear()} Агенція масового спорту</p></div>
<div class="f2"><h2>Проєкт</h2>${list(['Про проєкт', 'База знань', 'Підтримка'])}</div>
<div class="f3"><h2>Документи</h2>${list(['Умови використання', 'Політика конфіденційності', 'Обробка персональних даних', 'Правова інформація', 'Видалити обліковий запис'])}</div>
<div class="f4"><h2>Контакти</h2><ul><li><a href="mailto:info@sportforall.gov.ua">info@sportforall.gov.ua</a></li><li class="soc"><a href="#">Facebook</a><a href="#">Instagram</a></li></ul>
<h2>Застосунок «Активні парки»</h2><div class="stores">${STORES.map(([id, name, url]) => `<a class="store${os && os !== id ? ' other' : ''}" href="${url}" target="_blank" rel="noopener"><span><img src="img/qr-${id}.svg" alt="" width="96" height="96">Завантажити в ${name}</span></a>`).join('')}</div><p class="small">Наведіть камеру телефона, щоб завантажити</p></div>
</div></footer>`);
  document.body.append(toastBox);

  // ── Menus under a button: Esc, a press outside and a chosen item close them
  const shut = (focus) => {
    const b = document.querySelector('[data-pop][aria-expanded=true]');
    if (!b) return false;
    b.setAttribute('aria-expanded', 'false');
    b.nextElementSibling.hidden = true;
    if (focus) b.focus();
    return true;
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pop]');
    if (b) {
      const open = b.getAttribute('aria-expanded') === 'true';
      shut();
      b.setAttribute('aria-expanded', String(!open));
      b.nextElementSibling.hidden = open;
      if (!open) b.nextElementSibling.scrollIntoView({ block: 'nearest' });
      return;
    }
    const item = e.target.closest('.menu a,.menu button');
    if (item || !e.target.closest('.menu')) shut(!!item);
    const news = e.target.closest('[data-news]');
    if (news && !read.includes(+news.dataset.news)) { read.push(+news.dataset.news); kit.save('ap-read', read); }
    if (e.target.closest('[data-in]')) login();
    if (e.target.closest('[data-out]')) location.href = here({ who: 'guest' });
  });
  document.addEventListener('keydown', (e) => {
    const pop = document.querySelector('[data-pop][aria-expanded=true]');
    if (!pop) return;
    if (e.key === 'Escape') { shut(true); return; }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const items = Array.from(pop.nextElementSibling.querySelectorAll('a,button')), at = items.indexOf(document.activeElement);
    e.preventDefault();
    items[at < 0 ? (e.key === 'ArrowDown' ? 0 : items.length - 1) : (at + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
  });
  document.addEventListener('focusin', (e) => { if (!e.target.closest('.pop')) shut(); });

  // The menu from the side and the strip above the header
  const side = document.querySelector('.side');
  document.querySelector('.burger').onclick = () => side.showModal();
  side.addEventListener('click', (e) => { if (e.target === side || e.target.closest('button,a')) side.close(); });
  matchMedia('(min-width:1024px)').addEventListener('change', () => { if (side.open) side.close(); });
  const strip = document.querySelector('.toapp');
  if (strip) strip.querySelector('button').onclick = () => { strip.remove(); kit.save('ap-web-toapp', 'off'); };

  // ── The one window of a page: <dialog class="win"> with its parts by state.win. Call it after every render
  let from = null;
  function win(c) {
    const el = document.querySelector('.win'), name = (c.state || {}).win || '';
    if (!el) return;
    if (!el.__win) {
      el.__win = true;
      const tab = document.querySelector('.tabs [aria-selected=true]'); // the tab from the address may be off a narrow screen
      if (tab) tab.parentNode.scrollLeft = tab.offsetLeft - tab.parentNode.offsetLeft - 60;
      const close = () => c.setState({ win: '' });
      el.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
      el.addEventListener('pointerdown', (e) => { el.__out = e.target === el; });
      el.addEventListener('click', (e) => { if (e.target === el && el.__out) close(); });
    }
    if (name && !el.open) { from = document.activeElement; const menu = from.closest('.menu'); if (menu) from = menu.previousElementSibling; el.showModal(); }
    if (name && el.__name !== name) { const h = el.querySelector('h2'); if (h) h.focus({ preventScroll: true }); el.scrollTop = 0; }
    if (!name && el.open) {
      el.close();
      // The button that opened it may be gone by now
      const back = from && from.isConnected ? from : document.querySelector('.cols>aside button');
      if (back) back.focus({ preventScroll: true });
    }
    el.__name = name;
  }

  // Tabs: the chosen one is in the address, arrows move between them
  // guard(id) is true when the tab may not be opened
  function tabs(c, names, guard) {
    const ids = Object.keys(names), asked = (c.state || {}).tab || kit.param('tab'), cur = ids.includes(asked) ? asked : ids[0];
    const pick = (id, el) => { if (guard && guard(id)) return; keep({ tab: id === ids[0] ? null : id }); c.setState({ tab: id }); if (el) el.scrollIntoView({ inline: 'center', block: 'nearest', behavior: kit.calm() ? 'auto' : 'smooth' }); };
    return {
      cur,
      list: ids.map((id, i) => ({
        id: 'tab-' + id, label: names[id], on: id === cur, stop: id === cur ? '0' : '-1', pick: (e) => pick(id, e.currentTarget),
        key: (e) => {
          const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: ids.length - 1 }[e.key];
          if (n === undefined) return;
          e.preventDefault();
          const next = ids[(n + ids.length) % ids.length], el = document.getElementById('tab-' + next);
          pick(next, el);
          el.focus({ preventScroll: true });
        },
      })),
    };
  }
  // ── The place of the person
  // Kilometres in a straight line; no place — null
  const far = (a, b) => {
    if (!a || !b) return null;
    const r = Math.PI / 180;
    return 12742 * Math.asin(Math.sqrt(Math.sin((b[1] - a[1]) * r / 2) ** 2 + Math.cos(a[1] * r) * Math.cos(b[1] * r) * Math.sin((b[0] - a[0]) * r / 2) ** 2));
  };
  // «530 м», «3,2 км», «48 км»
  const dist = (km) => (km < 0.995 ? `${Math.max(10, Math.round(km * 100) * 10)} м` : `${km < 9.95 ? km.toFixed(1).replace('.', ',') : Math.round(km)} км`);
  // What the browser already knows, without a question: yes() — allowed, no(forbidden) — not
  const allowed = (yes, no) => { if (navigator.permissions) navigator.permissions.query({ name: 'geolocation' }).then((p) => { if (p.state === 'granted') yes(); else no(p.state === 'denied'); }).catch(() => {}); };

  // ── A page with a list («Календар заходів», «Клуби»): search, filter, sorting, place of the person.
  // What is chosen is in the address, but never the place. The markup of these parts is here too:
  // the page puts <i data-part="search">, "filter", "open" (the button of a narrow screen) and "place" in its template.
  const PARTS = {
    search: `<div class="find"><span class="field">${icon('search')}<input type="search" aria-label="{{ cat.ask }}" placeholder="{{ cat.ask }}" value="{{ cat.text }}" autocomplete="off" enterkeyhint="search" aria-describedby="find-hint" onInput="{{ cat.type }}"><sc-if value="{{ cat.text }}"><button type="button" class="round" aria-label="Очистити пошук" onClick="{{ cat.clear }}">${icon('x')}</button></sc-if></span><p class="note" id="find-hint" role="status">{{ cat.hint }}</p></div>`,
    open: `<button type="button" class="btn fit press narrow" onClick="{{ cat.open }}">${icon('sliders')}{{ cat.button }}</button>`,
    place: `<sc-if value="{{ cat.asks }}"><div class="card place" role="status"><span>{{ cat.why }}</span><sc-if value="{{ cat.canAsk }}"><button type="button" class="btn soft fit press" onClick="{{ cat.allow }}">Дозволити</button></sc-if></div></sc-if>`,
    filter: `<dialog class="filter" aria-label="{{ cat.title }}"><div class="narrow filter-top"><h2 class="h2">{{ cat.title }}</h2><button type="button" class="round" aria-label="Закрити" onClick="{{ cat.drop }}">${icon('x')}</button></div>
<div class="filter-sum"><span role="status">Обрано: {{ cat.count }}</span><sc-if value="{{ cat.count }}"><button type="button" class="act" onClick="{{ cat.reset }}">Скинути фільтр</button></sc-if></div>
<div class="filter-in"><sc-for list="{{ cat.groups }}" as="g"><sc-if value="{{ g.head }}"><h2 class="fg-head">{{ g.head }}</h2></sc-if><div class="fg" role="{{ g.role }}" aria-label="{{ g.title }}"><sc-if value="{{ g.title }}"><h3>{{ g.title }}</h3></sc-if>
<sc-if value="{{ g.one }}"><div class="picks"><sc-for list="{{ g.one }}" as="o"><button type="button" class="chip" role="{{ g.kind }}" aria-checked="{{ o.on }}" disabled="{{ g.off }}" onClick="{{ o.flip }}">{{ o.name }}</button></sc-for></div></sc-if>
<sc-if value="{{ g.off }}"><p class="note">{{ cat.why }}</p><sc-if value="{{ cat.canAsk }}"><button type="button" class="act" onClick="{{ g.allow }}">Дозволити</button></sc-if></sc-if>
<sc-if value="{{ g.from }}"><div class="dates"><label><span class="cap">від</span><input type="date" class="field" value="{{ g.from.v }}" max="{{ g.to.v }}" onChange="{{ g.from.set }}"></label><label><span class="cap">до</span><input type="date" class="field" value="{{ g.to.v }}" min="{{ g.from.v }}" onChange="{{ g.to.set }}"></label></div></sc-if>
<sc-if value="{{ g.find }}"><span class="field low">${icon('search', 16)}<input type="search" aria-label="{{ g.find.ask }}" placeholder="{{ g.find.ask }}" value="{{ g.find.text }}" autocomplete="off" onInput="{{ g.find.type }}"></span></sc-if>
<sc-for list="{{ g.many }}" as="o"><button type="button" class="opt" role="checkbox" aria-checked="{{ o.on }}" onClick="{{ o.flip }}"><span class="tick">${icon('check', 14)}</span><span>{{ o.name }}</span></button></sc-for>
<sc-if value="{{ g.more }}"><button type="button" class="act" onClick="{{ g.all }}">{{ g.more }}</button></sc-if>
<sc-if value="{{ g.flip }}"><div class="flip"><span id="fg-{{ g.id }}">{{ g.name }}</span><button type="button" class="sw" role="switch" aria-checked="{{ g.on }}" aria-labelledby="fg-{{ g.id }}" onClick="{{ g.flip }}"></button></div></sc-if>
<sc-for list="{{ g.selects }}" as="x"><label class="sel"><span class="cap">{{ x.name }}</span><select class="field" data-own data-v="{{ x.v }}" data-list="{{ x.list }}" disabled="{{ x.off }}" onChange="{{ x.set }}"></select>${icon('caret-down', 16)}</label></sc-for>
</div></sc-for></div>
<div class="narrow filter-foot"><button type="button" class="btn main press" onClick="{{ cat.apply }}">{{ cat.show }}</button></div></dialog>`,
    // One photo on the whole screen, see album()
    show: `<dialog class="show" aria-label="{{ gallery }}"><sc-if value="{{ shot }}"><p role="status">{{ shot.n }}</p><img src="{{ shot.img }}" alt=""><button type="button" class="round prev" aria-label="Попереднє фото" onClick="{{ shot.prev }}">${icon('caret-left')}</button><button type="button" class="round next" aria-label="Наступне фото" onClick="{{ shot.next }}">${icon('caret-right')}</button><button type="button" class="round x" aria-label="Закрити" onClick="{{ shot.close }}">${icon('x')}</button></sc-if></dialog>`,
  };
  const tpl = document.getElementById('dc-tpl');
  if (tpl) for (const el of tpl.content.querySelectorAll('[data-part]')) el.outerHTML = PARTS[el.dataset.part];

  // Case and the kind of the apostrophe do not matter
  const plain = (text) => (text || '').toLowerCase().replace(/[’ʼ`´]/g, '\'');
  // o: keys — the groups of the filter, each a list of values; ask, title, button — texts;
  // live — a choice in the panel of a narrow screen works at once, not after its button;
  // sort — the first way of sorting; changed() — before what is chosen goes to the address
  function catalog(c, o) {
    const param = (k) => (kit.param(k) || '').split(',').filter(Boolean);
    const q = (kit.param('q') || '').trim(), none = () => Object.fromEntries(o.keys.map((k) => [k, []]));
    const me = {
      q: q.length > 2 ? q : '', text: q, short: false, at: null, asks: '', barred: false,
      f: Object.fromEntries(o.keys.map((k) => [k, param(k)])), draft: null, sort: kit.param('sort') || o.sort,
    };
    const look = {}, whole = {}; // what is typed inside a group, the groups shown whole
    let timer = 0, then = null;
    const cur = () => me.draft || me.f;
    const put = () => {
      if (o.changed) o.changed();
      const p = { q: me.q || null, sort: me.sort === o.sort ? null : me.sort };
      for (const k of o.keys) p[k] = me.f[k].join(',') || null;
      keep(p);
      c.forceUpdate();
    };
    const set = (k, v) => { cur()[k] = v; if (me.draft) c.forceUpdate(); else put(); };
    const count = (f) => o.keys.reduce((n, k) => n + (k === 'from' || k === 'to' || (f[k][0] === 'period' && !f.from[0] && !f.to[0]) ? 0 : f[k].length), 0);

    // Forbidden — asking again shows nothing, so the button goes
    const known = (yes) => allowed(() => { me.barred = false; yes(); }, (barred) => { me.barred = barred; c.forceUpdate(); });
    // The place of the person: the browser asks, the answer stays on this page.
    // lost() — allowed, but the place cannot be found
    const locate = (next, where, lost) => {
      if (me.at) { next(); return; }
      then = next;
      const no = (e) => { if (lost && e && e.code !== 1) { lost(); return; } me.asks = where || 'list'; c.forceUpdate(); known(() => {}); };
      if (!navigator.geolocation) no();
      else navigator.geolocation.getCurrentPosition((p) => { me.at = [p.coords.longitude, p.coords.latitude]; me.asks = ''; then(); c.forceUpdate(); }, no, { timeout: 10000, maximumAge: 6e5 });
    };
    // An address with a distance opened by a person whose place is not known
    if (me.sort === 'dist' || (me.f.near || []).length) {
      const near = me.f.near, sort = me.sort;
      if (near) me.f.near = [];
      me.sort = o.sort;
      then = () => { if (near) me.f.near = near; me.sort = sort; put(); };
      me.asks = 'list';
    }
    // The place was allowed before: no question then
    known(() => locate(then || (() => {}), me.asks));

    const panel = () => document.querySelector('.filter');
    const drop = () => { me.draft = null; if (panel().open) panel().close(); c.forceUpdate(); };
    matchMedia('(min-width:1024px)').addEventListener('change', () => { if (panel().open) drop(); });
    const clear = () => { clearTimeout(timer); me.text = me.q = ''; me.short = false; };

    Object.assign(me, {
      put, set, count, locate, far: (at) => far(me.at, at), has: (text) => !me.q || plain(text).includes(plain(me.q)),
      active: () => !!me.q || count(me.f) > 0,
      by: (sort) => { const go = () => { me.sort = sort; me.asks = ''; put(); }; if (sort === 'dist') locate(go); else go(); },
      reset: () => { clear(); me.f = none(); put(); },
      // «3,2 км від вас»
      away: (km) => (km == null ? '' : `${(km < 10 ? Math.max(0.1, km).toFixed(1).replace('.', ',') : Math.round(km))} км від вас`),
      // Groups. One answer: pressed again, it is taken off
      one: (id, title, names) => ({ title, role: 'radiogroup', kind: 'radio', one: Object.keys(names).map((v) => ({ name: names[v], on: cur()[id][0] === v, flip: () => set(id, cur()[id][0] === v ? [] : [v]) })) }),
      // Several answers as chips; none of them means the first chip, `any`
      chips: (id, title, names, any) => ({
        title, role: 'group', kind: 'checkbox',
        one: (any ? [{ name: any, on: !cur()[id].length, flip: () => set(id, []) }] : []).concat(Object.keys(names).map((v) => ({ name: names[v], on: cur()[id].includes(v), flip: () => set(id, cur()[id].includes(v) ? cur()[id].filter((x) => x !== v) : cur()[id].concat(v)) }))),
      }),
      many(id, title, names, ask) {
        const on = cur()[id], text = look[id] || '', ids = Object.keys(names), found = ids.filter((v) => plain(names[v]).includes(plain(text.trim())));
        const shown = !ask || text || whole[id] ? found : found.filter((v, i) => i < 8 || on.includes(v));
        return {
          title, role: 'group', many: shown.map((v) => ({ name: names[v], on: on.includes(v), flip: () => set(id, cur()[id].includes(v) ? cur()[id].filter((x) => x !== v) : cur()[id].concat(v)) })),
          find: ask && { ask, text, type: (e) => { look[id] = e.target.value; c.forceUpdate(); } },
          more: shown.length < found.length ? `Показати всі (${ids.length})` : '', all: () => { whole[id] = true; c.forceUpdate(); },
        };
      },
      near: (title, names) => {
        const g = me.one('near', title, names), ask = (v) => locate(() => set('near', v), 'near');
        g.one = [...Object.keys(names).map((v) => ({ name: names[v], on: cur().near[0] === v, flip: () => ask([v]) })), { name: 'Будь-яка', on: !cur().near.length, flip: () => set('near', []) }];
        return Object.assign(g, { off: me.asks === 'near', allow: () => locate(then, 'near') });
      },
      flag: (id, name) => ({ id, name, role: 'group', on: !!cur()[id].length, flip: () => set(id, cur()[id].length ? [] : ['1']) }),
      // Область → Район → Громада: only the names the places of the list have
      region(places, oblasts) {
        const f = cur(), of = (k, over) => [...new Set(places.filter((x) => over.every((y) => x[y] === f[y][0])).map((x) => x[k]).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'uk'));
        const pick = (k, below) => (e) => { for (const x of below) cur()[x] = []; set(k, e.target.value ? [e.target.value] : []); };
        const row = (name, k, list, below, off) => ({ name, v: f[k][0] || '', list: JSON.stringify(list), off: !!off, set: pick(k, below) });
        return { title: 'Регіон пошуку', role: 'group', selects: [row('Область', 'oblast', oblasts, ['raion', 'hromada']), row('Район', 'raion', of('raion', ['oblast']), ['hromada'], !f.oblast[0]), row('Громада', 'hromada', of('hromada', ['oblast', 'raion']), [], !f.raion[0])] };
      },
      fits: (x) => ['oblast', 'raion', 'hromada'].every((k) => !me.f[k][0] || x[k] === me.f[k][0]),
      view: (groups) => ({
        ask: o.ask, title: o.title, groups, count: count(cur()), button: o.button + (count(me.f) ? ` (${count(me.f)})` : ''),
        show: 'Застосувати фільтр', text: me.text, hint: me.short ? 'Введіть щонайменше 3 символи' : '',
        type: (e) => {
          me.text = e.target.value;
          clearTimeout(timer);
          timer = setTimeout(() => { const t = me.text.trim(), was = me.q; me.short = t.length > 0 && t.length < 3; me.q = t.length > 2 ? t : ''; if (me.q !== was) put(); else c.forceUpdate(); }, 400);
          c.forceUpdate();
        },
        clear: () => { clear(); put(); document.querySelector('.find input').focus(); },
        reset: () => { if (me.draft) { me.draft = none(); c.forceUpdate(); } else { me.f = none(); put(); } },
        asks: me.asks === 'list', allow: () => locate(then), canAsk: !me.barred,
        why: me.barred ? 'Доступ до місцезнаходження вимкнено. Увімкніть його в налаштуваннях браузера' : 'Щоб показати, що поруч, дозвольте доступ до місцезнаходження',
        open: () => { if (!o.live) me.draft = JSON.parse(JSON.stringify(me.f)); c.forceUpdate(); panel().showModal(); },
        apply: () => { me.f = me.draft || me.f; drop(); put(); }, drop,
      }),
      // After every render: lists get their names and the chosen value; the panel closes with Esc and a press outside
      after() {
        for (const s of document.querySelectorAll('select[data-v]')) {
          if (s.dataset.list !== undefined && s.__list !== s.dataset.list) { s.__list = s.dataset.list; s.replaceChildren(new Option('Усі', ''), ...JSON.parse(s.__list).map((n) => new Option(n, n))); }
          if (s.value !== s.dataset.v) s.value = s.dataset.v;
        }
        const el = panel();
        if (el.__panel) return; // not __on: dc-lite.js keeps its own there
        el.__panel = true;
        el.addEventListener('cancel', (e) => { e.preventDefault(); drop(); });
        el.addEventListener('click', (e) => { if (e.target === el && el.open && e.clientX < el.getBoundingClientRect().left) drop(); });
      },
    });
    return me;
  }

  // ── The page of a place (a park, a route)
  // Photos: the small ones open one on the whole screen, <i data-part="show">; after() is for every render
  const pic = (x) => (x.includes('/') ? x : `img/ap-${x}.jpg`); // a photo of the demo, or one taken in the form of a route
  function album(c, gallery, files) {
    const n = files.length, turn = (by) => c.setState({ shot: (c.state.shot + by + n) % n }), i = c.state.shot;
    return {
      gallery, photos: files.map((x, k) => ({ img: pic(x), name: `Фото ${k + 1} з ${n}`, see: () => c.setState({ shot: k }) })),
      shot: files[i] && { img: pic(files[i]), n: `${i + 1} / ${n}`, prev: () => turn(-1), next: () => turn(1), close: () => document.querySelector('.show').close() },
      after() {
        const el = document.querySelector('.show');
        if (!el) return;
        if (!el.__show) {
          el.__show = true;
          el.addEventListener('close', () => c.setState({ shot: -1 }));
          el.addEventListener('keydown', (e) => { const by = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (by) { e.preventDefault(); turn(by); } });
          let x = null;
          el.addEventListener('touchstart', (e) => { x = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
          el.addEventListener('touchend', (e) => { const by = x == null ? 0 : x - e.changedTouches[0].clientX; if (Math.abs(by) > 40) turn(by > 0 ? 1 : -1); });
        }
        if (c.state.shot >= 0 && !el.open) el.showModal();
      },
    };
  }
  // ref of the card of actions: a card higher than the window goes up until its end is seen, then stays
  function stick() {
    let size = null;
    return (el) => {
      if (size) size.disconnect();
      if (!el) return;
      const fit = () => { el.style.top = Math.min(88, innerHeight - el.offsetHeight - 16) + 'px'; };
      size = new ResizeObserver(fit);
      size.observe(el);
      size.observe(document.documentElement);
      addEventListener('resize', fit);
    };
  }

  // ── A big map of a page, <div data-map="…" data-own>: map.js comes when the map is needed.
  // camera — how it opens; ready(map); without WebGL or network state.noMap is set, and the page says so
  function world(c, camera, ready) {
    const box = document.querySelector('[data-map]'), html = document.documentElement, s = document.createElement('script');
    box.camera = () => camera;
    box.addEventListener('map', (e) => ready(e.detail));
    s.src = 'map.js';
    s.onload = () => {
      const look = () => { if (!html.classList.contains('map-try') && !c.state.noMap) c.setState({ noMap: true }); };
      new MutationObserver(look).observe(html, { attributes: true, attributeFilter: ['class'] });
      look();
    };
    document.body.append(s);
  }
  // Things closer than a button to each other become one group: { p — the point on the screen, at, list }
  function groups(map, things) {
    const all = [];
    for (const x of things) {
      const p = map.project(x.at), g = all.find((y) => Math.hypot(y.p.x - p.x, y.p.y - p.y) < 48);
      if (g) g.list.push(x); else all.push({ p, list: [x] });
    }
    for (const g of all) g.at = [0, 1].map((i) => g.list.reduce((n, x) => n + x.at[i], 0) / g.list.length);
    return all;
  }
  // A route on a map: its edge, line and arrows as in the editor (web-route.js), then its ends. way is from rivne.route()
  function line(map, { line: at, closed }) {
    const g = document.createElement('canvas').getContext('2d'), round = { 'line-cap': 'round', 'line-join': 'round' };
    g.canvas.width = g.canvas.height = 40;
    g.scale(2, 2);
    Object.assign(g, { fillStyle: '#0b627c', strokeStyle: '#fff', lineWidth: 3, lineJoin: 'round' });
    for (const [x, y] of [[5, 4], [16, 10], [5, 16], [7.5, 10]]) g.lineTo(x, y);
    g.closePath(); g.stroke(); g.fill();
    map.addImage('along', g.getImageData(0, 0, 40, 40), { pixelRatio: 2 });
    map.addSource('way', { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: at } } });
    map.addLayer({ id: 'edge', type: 'line', source: 'way', layout: round, paint: { 'line-color': '#ffffff', 'line-width': 9 } });
    map.addLayer({ id: 'way', type: 'line', source: 'way', layout: round, paint: { 'line-color': '#0b627c', 'line-width': 6 } });
    map.addLayer({ id: 'along', type: 'symbol', source: 'way', layout: { 'symbol-placement': 'line', 'symbol-spacing': 110, 'icon-image': 'along', 'icon-allow-overlap': true, 'icon-ignore-placement': true } });
    const end = (p, name, cls) => {
      const n = document.createElement('div');
      n.className = 'end-mark ' + cls;
      n.innerHTML = `<span>${name}</span>`;
      n.setAttribute('role', 'img');
      n.setAttribute('aria-label', name);
      new maplibregl.Marker({ element: n }).setLngLat(p).addTo(map);
    };
    // One mark for both ends of a loop; the labels of two ends never lie on each other: the lower end has its label below
    const a = at[0], b = at[at.length - 1], low = a[1] < b[1];
    if (closed) { end(a, 'Старт і фініш', 'both'); return; }
    end(a, 'Старт', low ? 'below' : '');
    end(b, 'Фініш', 'finish' + (low ? '' : ' below'));
  }
  const bounds = (at) => { const x = at.map((p) => p[0]), y = at.map((p) => p[1]); return [[Math.min(...x), Math.min(...y)], [Math.max(...x), Math.max(...y)]]; };
  // The map comes to these things
  function closer(map, things) {
    const x = things.map((c) => c.at[0]), y = things.map((c) => c.at[1]);
    map.fitBounds([[Math.min(...x), Math.min(...y)], [Math.max(...x), Math.max(...y)]], { padding: 90, maxZoom: 16, duration: kit.calm() ? 0 : 900 });
  }

  // Coordinates or an address in a map service, in a new tab
  const route = (place) => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(place);

  return { who, guest, coach, state, act, to, park, track, here, keep, login, when, short, full, brief, day, iso, month, TODAY, DAYS, many, plain, far, dist, allowed, catalog, album, pic, stick, stores: STORES.map(([, name, url]) => ({ name: 'Завантажити в ' + name, url })), world, line, bounds, groups, closer, toast, copy, app, win, tabs, route, retry: () => { location.href = here({ state: null }); } };
})();
