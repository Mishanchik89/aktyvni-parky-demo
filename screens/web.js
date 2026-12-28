/* Common to the pages of the website («Течія»): header, footer, the strip «Зручніше в застосунку»,
   menus under a button, a window, a toast, dates and addresses.
   A page needs: <link rel="stylesheet" href="web.css">, <body data-section="events">, an empty #dc-root,
   then kit.js, web.js, dc-lite.js. The section is one of NAV below; it is marked in the menu.
   ?who=guest — nobody is signed in, ?who=owner — the person runs this page, ?state=loading|empty|error. */
window.web = (() => {
  'use strict';
  // Two icons kit.js does not have
  document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute" aria-hidden="true">'
    + '<symbol id="k-list" viewBox="0 0 256 256"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></symbol>'
    + '<symbol id="k-caret-down" viewBox="0 0 256 256"><path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"/></symbol></svg>');
  const icon = (name, size) => `<svg class="k-i" viewBox="0 0 256 256" width="${size || 20}" height="${size || 20}" aria-hidden="true"><use href="#k-${name}"/></svg>`;
  const root = document.getElementById('dc-root');
  const who = kit.param('who') || '', guest = who === 'guest', state = kit.param('state') || '';

  // ── Addresses
  // Another page of the website: a guest stays a guest
  const to = (file, query) => { const q = [query, guest ? 'who=guest' : ''].filter(Boolean).join('&'); return file + (q ? '?' + q : ''); };
  // The address of this page with other parameters; null takes one away
  function here(change) {
    const p = new URLSearchParams(location.search);
    for (const k in change) if (change[k] == null) p.delete(k); else p.set(k, change[k]);
    const q = p.toString();
    return location.pathname + (q ? '?' + q : '');
  }
  const keep = (change) => history.replaceState(null, '', here(change));
  // «Увійти»: its page is not drawn yet, so the same page opens for a signed-in person;
  // what the person was doing (?do=…) goes on by itself
  const login = (act) => { location.href = here({ who: null, do: act || null }); };
  const act = kit.param('do');
  if (act) keep({ do: null });

  // ── Dates: the one place that writes them
  const MONTHS = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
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
  const nav = NAV.map(([id, name]) => `<a href="#"${id === section ? ' aria-current="true"' : ''}>${name}</a>`).join('');
  const read = kit.load('ap-read') || [];
  const NEWS = [['Вас прийнято в клуб', '5 хв тому', 'web-club.html?in=1'], ['Завтра: Скандинавська ходьба', 'о 08:00', 'web-event.html'], ['Зміни в заході «Бокс»', 'о 18:05', 'web-event.html?e=box'], ['Пароль змінено', 'о 14:20'], ['Реєстрація на забіг відкрита', 'о 12:00']]
    .map(([title, time, href], i) => ({ title, time, href: href || '#', i, fresh: i < 3 && !read.includes(i) }));
  const fresh = NEWS.filter((n) => n.fresh).length;
  const links = (names) => names.map((n) => `<a href="#">${n}</a>`).join('');
  const bell = `<div class="pop"><button type="button" class="round" data-pop aria-expanded="false" aria-label="Сповіщення${fresh ? `, непрочитаних: ${fresh}` : ''}">${icon('bell', 24)}${fresh ? `<span class="count" aria-hidden="true">${fresh}</span>` : ''}</button>
<div class="menu news" hidden>${NEWS.map((n) => `<a href="${n.href}" data-news="${n.i}"${n.fresh ? ' class="new"' : ''}><span>${n.title}</span><time>${n.time}</time></a>`).join('')}<hr><a href="#" class="all">Усі сповіщення</a></div></div>`;
  const me = `<div class="pop"><button type="button" class="round" data-pop aria-expanded="false" aria-label="Меню профілю"><img src="img/ap-avatar.jpg" alt=""></button>
<div class="menu" hidden>${links(['Профіль', 'Мої клуби', 'Мої заходи', 'Статистика', 'Діти', 'Обрані маршрути', 'Підтримка'])}${who === 'owner' ? '<hr>' + links(['Мій звіт', 'Мої локації', 'Бібліотека треків', 'Бібліотека маршрутів']) : ''}<hr><button type="button" data-out>Вийти</button></div></div>`;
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
    if (name && !el.open) { from = document.activeElement; el.showModal(); }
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
  function tabs(c, names) {
    const ids = Object.keys(names), asked = (c.state || {}).tab || kit.param('tab'), cur = ids.includes(asked) ? asked : ids[0];
    const pick = (id, el) => { keep({ tab: id === ids[0] ? null : id }); c.setState({ tab: id }); if (el) el.scrollIntoView({ inline: 'center', block: 'nearest', behavior: kit.calm() ? 'auto' : 'smooth' }); };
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
  // Coordinates or an address in a map service, in a new tab
  const route = (place) => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(place);

  return { who, guest, state, act, to, here, keep, login, when, short, day, iso, TODAY, MONTHS, many, toast, copy, app, win, tabs, route, retry: () => { location.href = here({ state: null }); } };
})();
