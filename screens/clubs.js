/* Clubs of «Каталог» and the map of clubs, and the filter both share.
   x, y is the place on the map of Ukraine (600 × 407), roughly, by the oblast in the address;
   a club without an oblast in its address is not on the map, the four in Kyiv are moved apart.
   at, raion and hromada are for the web page: the place in the address, found in OpenStreetMap;
   a club without a settlement in its address has no at.
   The way in sets the filter: ?type=workout — only that type, ?all — every club. */
window.apClubs = (() => {
  'use strict';
  const list = [
    {"name": "АкТИвні Рівненщини (Вараська громада 2)", "type": "Клуби акТИвні", "members": 49, "img": "img/ap-group.jpg", "pos": "50% 30%", "addr": "Рівненська область, Заболоття", "oblast": "Рівненська область", "x": 127.3, "y": 62.6, "raion": "Вараський район", "hromada": "Вараська міська громада", "at": [25.9396, 51.3079]},
    {"name": "Клуб активних с. Війтівці", "type": "Клуби акТИвні", "members": 84, "img": "img/ap-trainer.jpg", "pos": "50% 30%", "addr": "Війтівці, Жданівська сільська громада, Хмільницький район…", "oblast": "Вінницька область", "x": 194.7, "y": 166.6, "raion": "Хмільницький район", "hromada": "Жданівська сільська громада", "at": [27.893, 49.6228]},
    {"name": "Черляни", "type": "Клуби акТИвні", "members": 37, "img": "img/ap-listen.jpg", "pos": "40% 40%", "addr": "Городоцька школа №4, Львівська область, Черляни, А…", "oblast": "Львівська область", "x": 79.2, "y": 115.8, "raion": "Львівський район", "hromada": "Городоцька міська громада", "at": [23.6682, 49.7488]},
    {"name": "Дністер", "type": "Клуби акТИвні", "members": 57, "img": "img/ap-group.jpg", "pos": "15% 50%", "addr": "Івано-Франківська область, Івано-Франківський район…", "oblast": "Івано-Франківська область", "x": 93.7, "y": 193.2, "raion": "Івано-Франківський район"},
    {"name": "Активні парки - клуб скандинавської ходьби - Ніжин", "type": "Клуби скандинавської ходьби", "members": 1, "img": "img/ap-trainer.jpg", "pos": "85% 40%"},
    {"name": "МУЛЬТИСПОРТИВНИЙ КЛУБ ЛЕВИЦІ", "type": "Клуби акТИвні", "members": 69, "img": "img/ap-listen.jpg", "pos": "70% 30%", "addr": "Гімназія №5"},
    {"name": "\"Сокіл\" Жванецька ТГ", "type": "Клуби акТИвні", "members": 62, "img": "img/ap-group.jpg", "pos": "85% 45%"},
    {"name": "Активні парки – Нестримні етап 112, м. Харків", "type": "Адаптивні клуби", "members": 9, "img": "img/ap-group.jpg", "pos": "50% 30%"},
    {"name": "АкТИвні СК Бердичів", "type": "Клуби акТИвні", "members": 32, "img": "img/ap-trainer.jpg", "pos": "50% 30%", "addr": "Житомирська область, Бердичівський район,", "oblast": "Житомирська область", "x": 217.1, "y": 120.6, "raion": "Бердичівський район", "hromada": "Бердичівська міська громада", "at": [28.5815, 49.894]},
    {"name": "Чорноморська - спортивна громада.", "type": "Клуби акТИвні", "members": 47, "img": "img/ap-listen.jpg", "pos": "40% 40%", "addr": "Чорноморська ЗОШ І-ІІІ ступенів, Одеська область, Чорноморс…", "oblast": "Одеська область", "x": 282.8, "y": 302.0, "raion": "Одеський район", "hromada": "Чорноморська міська громада", "at": [30.6549, 46.3013]},
    {"name": "Активний Ямпіль", "type": "Клуби акТИвні", "members": 91, "img": "img/ap-group.jpg", "pos": "15% 50%", "addr": "Вінницька область, Ямпіль", "oblast": "Вінницька область", "x": 220.3, "y": 214.9, "raion": "Могилів-Подільський район", "hromada": "Ямпільська міська громада", "at": [28.2853, 48.2456]},
    {"name": "АКТИВНІ ПАРКИ ШЕГИНІВСЬКОЇ ТГ", "type": "Клуби акТИвні", "members": 48, "img": "img/ap-trainer.jpg", "pos": "85% 40%", "addr": "Балицька загальноосвітня школа, Львівська об…", "oblast": "Львівська область", "x": 40.8, "y": 156.9, "raion": "Яворівський район", "hromada": "Шегинівська сільська громада", "at": [23.0249, 49.7654]},
    {"name": "Активна Липоводолинська ТГ", "type": "Клуби акТИвні", "members": 71, "img": "img/ap-listen.jpg", "pos": "70% 30%", "addr": "Сумська область, Липова Долина, 2-й Оболонської вулиці…", "oblast": "Сумська область", "x": 383.8, "y": 96.5, "raion": "Роменський район", "hromada": "Липоводолинська селищна громада", "at": [33.799, 50.5638]},
    {"name": "Мультиспортивна Вознесенщина", "type": "Клуби акТИвні", "members": 116, "img": "img/ap-group.jpg", "pos": "85% 45%", "addr": "Миколаївська область, Вознесенськ, Собор…", "oblast": "Миколаївська область", "x": 306.9, "y": 241.5, "raion": "Вознесенський район", "hromada": "Вознесенська міська громада", "at": [31.3339, 47.568]},
    {"name": "— КРОСФІТ — (R)", "type": "WorkOut клуби", "members": 4, "img": "img/ap-group.jpg", "pos": "50% 30%", "addr": "Київ, Дружби Народів бульвар 32", "oblast": "м. Київ", "x": 266, "y": 76, "at": [30.5464, 50.4182]},
    {"name": "Smart Sport Club", "type": "WorkOut клуби", "members": 9, "img": "img/ap-trainer.jpg", "pos": "50% 30%", "addr": "Київ, Труханівська вулиця", "oblast": "м. Київ", "x": 314, "y": 76, "at": [30.5484, 50.4663]},
    {"name": "SUPboard клуб", "type": "WorkOut клуби", "members": 19, "img": "img/ap-listen.jpg", "pos": "40% 40%", "addr": "Київ, Михайла Омеляновича-Павленка вулиця 4", "oblast": "м. Київ", "x": 266, "y": 124, "at": [30.5478, 50.439]},
    {"name": "Smart Club", "type": "WorkOut клуби", "members": 13, "img": "img/ap-group.jpg", "pos": "15% 50%", "addr": "Київ, Євгена Коновальця вулиця 44", "oblast": "м. Київ", "x": 314, "y": 124, "at": [30.542, 50.4244]}
  ];
  // The directories of the filter, as in «Фільтр пошуку клубів» of the app
  const ACTS = ['WorkOut', 'Бадмінтон', 'Баскетбол', 'Біг', 'Бокс', 'Боротьба', 'Велоспорт', 'Веслування', 'Грепплінг', 'Дартс', 'Джиу-джитсу', 'Дзюдо', 'Доджбол', 'Йога', 'Кікбоксинг', 'Кросфіт', 'Настільний теніс', 'Настільні ігри', 'Панкратіон', 'Панна футбол', 'Пауерліфтинг', 'Петанк', 'Плавання', 'Регбі-5', 'Самбо', 'Скандинавська ходьба', 'Скелелазіння', 'Спортивне орієнтування', 'Спортивний туризм', 'Стретчинг', 'Стрільба з лука', 'Теніс', 'Фітнес', 'Флорбол', 'Функціональний тренінг', 'Футбол', 'Черлідинг', 'Шахи', 'Шашки'];
  const OBLASTS = ['Автономна Республіка Крим', 'Вінницька область', 'Волинська область', 'Дніпропетровська область', 'Донецька область', 'Житомирська область', 'Закарпатська область', 'Запорізька область', 'Івано-Франківська область', 'м. Київ', 'Київська область', 'Кіровоградська область', 'Луганська область', 'Львівська область', 'Миколаївська область', 'Одеська область', 'Полтавська область', 'Рівненська область', 'м. Севастополь', 'Сумська область', 'Тернопільська область', 'Харківська область', 'Херсонська область', 'Хмельницька область', 'Черкаська область', 'Чернівецька область', 'Чернігівська область'];
  const TYPES = { workout: 'WorkOut клуби', adaptive: 'Адаптивні клуби', running: 'Бігові клуби', aktyvni: 'Клуби акТИвні', nordic: 'Клуби скандинавської ходьби' };
  const KEY = 'ap-clubs-filter';
  const EMPTY = { sort: '', types: [], acts: [], oblast: '', raion: '', hromada: '' };
  const sorts = {
    'За назвою (А - Я)': (a, b) => a.name.localeCompare(b.name, 'uk'),
    'За назвою (Я - А)': (a, b) => b.name.localeCompare(a.name, 'uk'),
    'За кількістю учасників (зростання)': (a, b) => a.members - b.members,
    'За кількістю учасників (спадання)': (a, b) => b.members - a.members,
  };
  const get = () => {
    try { return Object.assign({}, EMPTY, JSON.parse(sessionStorage.getItem(KEY))); } catch (e) { return Object.assign({}, EMPTY); }
  };
  const set = (f) => { try { sessionStorage.setItem(KEY, JSON.stringify(f)); } catch (e) {} };
  list.forEach((c, i) => { c.href = `FLOW-Club.dc.html?club=${i}`; });
  const way = new URLSearchParams(location.search);
  // The club of the screen «Клуб»: from the catalogue, the organiser of the «Бокс» event or the sample «Липа»
  // The club a coach creates on «Новий клуб»: the sample, or what was typed there before «Опублікувати»
  const SAMPLE = { name: 'Ранкова пробіжка в Гідропарку', slogan: 'Бігаємо разом тричі на тиждень', about: 'Бігаємо 5–8 км алеями Гідропарку. Темп підбираємо під групу, новачкам раді.', addr: 'Гідропарк, Рівне' };
  const made = () => { try { return JSON.parse(sessionStorage.getItem('ap-new-club')); } catch (e) { return null; } };
  const mine = Object.assign({}, SAMPLE, made(), { type: '', members: 1, own: true, href: 'FLOW-Club.dc.html?club=new' });
  const total = { name: 'Total Combat [52]', type: '', img: 'img/ap-group.jpg', pos: '50% 40%', href: 'FLOW-Club.dc.html?club=total' };
  const club = way.get('club') === 'new' ? mine : list[way.get('club')] || (way.get('club') === 'total' ? total : { name: 'Липа', href: 'FLOW-Club.dc.html', sample: true });
  const stands = () => { try { return JSON.parse(sessionStorage.getItem('ap-club')) || {}; } catch (e) { return {}; } };
  if (way.has('all') || TYPES[way.get('type')]) {
    set(Object.assign({}, EMPTY, { types: way.has('all') ? [] : [TYPES[way.get('type')]] }));
    history.replaceState(null, '', location.pathname);
  }
  return {
    list, EMPTY, TYPES, ACTS, OBLASTS, get, set, club, total, SAMPLE, mine,
    made: () => !!made(),
    make(c) { try { sessionStorage.setItem('ap-new-club', JSON.stringify(c)); } catch (e) {} },
    // '' | 'asked' | 'in'; the club asked last is the one the notification says «Вас прийнято» about
    // c is another club than the one of the page: the organiser of an event
    standing: (c = club) => stands()[c.name] || '',
    stand(how, c = club) {
      try {
        sessionStorage.setItem('ap-club', JSON.stringify(Object.assign(stands(), { [c.name]: how })));
        if (how === 'asked') sessionStorage.setItem('ap-asked', JSON.stringify({ name: c.name, href: c.href }));
        else sessionStorage.removeItem('ap-asked');
      } catch (e) {}
    },
    // The chosen types as chips, × takes one off
    chips: (then) => get().types.map((name) => ({ name, off: () => { const f = get(); set(Object.assign(f, { types: f.types.filter((t) => t !== name) })); then(); } })),
    // Activities, raion and hromada are not known for these clubs, so they do not narrow the list
    find(query) {
      const f = get(), q = (query || '').trim().toLowerCase();
      const found = list.filter((c) => (!f.types.length || f.types.includes(c.type)) && (!f.oblast || c.oblast === f.oblast) && (!q || c.name.toLowerCase().includes(q)));
      return sorts[f.sort] ? found.sort(sorts[f.sort]) : found;
    },
  };
})();
