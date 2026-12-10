/* Clubs of «Каталог» and the map of clubs, and the filter both share.
   x, y is the place on the map of Ukraine (600 × 407), roughly, by the oblast in the address;
   a club without an oblast in its address is not on the map. */
window.apClubs = (() => {
  'use strict';
  const list = [
    {"name": "АкТИвні Рівненщини (Вараська громада 2)", "type": "Клуби акТИвні", "members": 49, "img": "img/ap-group.jpg", "pos": "50% 30%", "addr": "Рівненська область, Заболоття", "oblast": "Рівненська область", "x": 127.3, "y": 62.6},
    {"name": "Клуб активних с. Війтівці", "type": "Клуби акТИвні", "members": 84, "img": "img/ap-trainer.jpg", "pos": "50% 30%", "addr": "Війтівці, Жданівська сільська громада, Хмільницький район…", "oblast": "Вінницька область", "x": 194.7, "y": 166.6},
    {"name": "Черляни", "type": "Клуби акТИвні", "members": 37, "img": "img/ap-listen.jpg", "pos": "40% 40%", "addr": "Городоцька школа №4, Львівська область, Черляни, А…", "oblast": "Львівська область", "x": 79.2, "y": 115.8},
    {"name": "Дністер", "type": "Клуби акТИвні", "members": 57, "img": "img/ap-group.jpg", "pos": "15% 50%", "addr": "Івано-Франківська область, Івано-Франківський район…", "oblast": "Івано-Франківська область", "x": 93.7, "y": 193.2},
    {"name": "Активні парки - клуб скандинавської ходьби - Ніжин", "type": "Клуби скандинавської ходьби", "members": 1, "img": "img/ap-trainer.jpg", "pos": "85% 40%"},
    {"name": "МУЛЬТИСПОРТИВНИЙ КЛУБ ЛЕВИЦІ", "type": "Клуби акТИвні", "members": 69, "img": "img/ap-listen.jpg", "pos": "70% 30%", "addr": "Гімназія №5"},
    {"name": "\"Сокіл\" Жванецька ТГ", "type": "Клуби акТИвні", "members": 62, "img": "img/ap-group.jpg", "pos": "85% 45%"},
    {"name": "Активні парки – Нестримні етап 112, м. Харків", "type": "Адаптивні клуби", "members": 9, "img": "img/ap-group.jpg", "pos": "50% 30%"},
    {"name": "АкТИвні СК Бердичів", "type": "Клуби акТИвні", "members": 32, "img": "img/ap-trainer.jpg", "pos": "50% 30%", "addr": "Житомирська область, Бердичівський район,", "oblast": "Житомирська область", "x": 217.1, "y": 120.6},
    {"name": "Чорноморська - спортивна громада.", "type": "Клуби акТИвні", "members": 47, "img": "img/ap-listen.jpg", "pos": "40% 40%", "addr": "Чорноморська ЗОШ І-ІІІ ступенів, Одеська область, Чорноморс…", "oblast": "Одеська область", "x": 282.8, "y": 302.0},
    {"name": "Активний Ямпіль", "type": "Клуби акТИвні", "members": 91, "img": "img/ap-group.jpg", "pos": "15% 50%", "addr": "Вінницька область, Ямпіль", "oblast": "Вінницька область", "x": 220.3, "y": 214.9},
    {"name": "АКТИВНІ ПАРКИ ШЕГИНІВСЬКОЇ ТГ", "type": "Клуби акТИвні", "members": 48, "img": "img/ap-trainer.jpg", "pos": "85% 40%", "addr": "Балицька загальноосвітня школа, Львівська об…", "oblast": "Львівська область", "x": 40.8, "y": 156.9},
    {"name": "Активна Липоводолинська ТГ", "type": "Клуби акТИвні", "members": 71, "img": "img/ap-listen.jpg", "pos": "70% 30%", "addr": "Сумська область, Липова Долина, 2-й Оболонської вулиці…", "oblast": "Сумська область", "x": 383.8, "y": 96.5},
    {"name": "Мультиспортивна Вознесенщина", "type": "Клуби акТИвні", "members": 116, "img": "img/ap-group.jpg", "pos": "85% 45%", "addr": "Миколаївська область, Вознесенськ, Собор…", "oblast": "Миколаївська область", "x": 306.9, "y": 241.5}
  ];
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
  return {
    list, EMPTY, get,
    set(f) { try { sessionStorage.setItem(KEY, JSON.stringify(f)); } catch (e) {} },
    // Activities, raion and hromada are not known for these clubs, so they do not narrow the list
    find(query) {
      const f = get(), q = (query || '').trim().toLowerCase();
      const found = list.filter((c) => (!f.types.length || f.types.includes(c.type)) && (!f.oblast || c.oblast === f.oblast) && (!q || c.name.toLowerCase().includes(q)));
      return sorts[f.sort] ? found.sort(sorts[f.sort]) : found;
    },
  };
})();
