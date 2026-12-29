/* Rivne for the map screens: parks, one walk, addresses.
   Data © OpenStreetMap contributors, Open Database License 1.0 (https://www.openstreetmap.org/copyright),
   taken 10 December 2026: parks and paths — Overpass, addresses — Nominatim. at is [longitude, latitude]. */
window.rivne = (() => {
  'use strict';
  const parks = [
    { id: 'shevchenka', name: 'Парк Шевченка', at: [26.2589, 50.6162] },
    { id: 'hidropark', name: 'Гідропарк', at: [26.2400, 50.6130] },
    { id: 'lebedynka', name: 'Парк Молоді (Лебединка)', at: [26.2459, 50.6163] },
    { id: 'dity', name: 'Парк Палацу дітей та молоді', at: [26.2650, 50.6219] },
    { id: 'palatsovyi', name: 'Палацовий сквер', at: [26.2649, 50.6266] },
    { id: 'dobrovoltsiv', name: 'Сквер Українських добровольців', at: [26.2280, 50.6201] },
    { id: 'peremohy', name: 'Парк Перемоги', at: [26.2918, 50.6161] },
    { id: 'khimikiv', name: 'Парк Хіміків', at: [26.2076, 50.6374] },
  ];
  // A closed walk along the paths of Парк Шевченка; its length is measured along these points
  const loop = [[26.2576,50.6165],[26.25779,50.61651],[26.25794,50.61651],[26.25808,50.61653],[26.2582,50.61656],[26.25832,50.6166],[26.25847,50.61666],[26.25866,50.61663],[26.25965,50.6165],[26.26026,50.61644],[26.26078,50.61643],[26.26124,50.61641],[26.26165,50.61636],[26.26213,50.61621],[26.26236,50.61606],[26.26253,50.6158],[26.2626,50.61568],[26.26271,50.61537],[26.26276,50.61523],[26.26253,50.61495],[26.26242,50.61488],[26.26178,50.61464],[26.2614,50.61457],[26.26094,50.61454],[26.2604,50.61447],[26.26012,50.61437],[26.25925,50.61447],[26.2593,50.61473],[26.25869,50.61487],[26.25813,50.61502],[26.25789,50.61493],[26.25725,50.61475],[26.25686,50.61464],[26.25638,50.61449],[26.2562,50.61475],[26.25604,50.61499],[26.25566,50.61556],[26.25543,50.61568],[26.25514,50.61584],[26.2549,50.61596],[26.25474,50.61608],[26.25436,50.61621],[26.25399,50.61643],[26.25478,50.61721],[26.2549,50.61727],[26.25512,50.61729],[26.25537,50.61744],[26.25543,50.61752],[26.25586,50.61737],[26.25629,50.61715],[26.25633,50.61718],[26.25692,50.61685],[26.25731,50.61665],[26.25751,50.61655]];
  const places = [
    { name: 'Рівне, Рівненська область, Україна', at: [26.2513, 50.6196] },
    { name: 'майдан Незалежності, Рівне, Рівненська область, 33013, Україна', at: [26.2514, 50.6196] },
    { name: 'Соборна вулиця, Басів Кут, Рівне, Рівненська область, 33014, Україна', at: [26.2673, 50.6172] },
    { name: 'проспект Миру, Північний, Рівне, Рівненська область, 33013, Україна', at: [26.2485, 50.6246] },
    { name: 'Залізничний вокзал Рівне, 1, Привокзальна площа, Північний, Рівне, Рівненська область, 33011, Україна', at: [26.2399, 50.6277] },
    { name: 'Краєзнавчий музей, 19, вулиця Драгоманова, Басів Кут, Рівне, Рівненська область, 33028, Україна', at: [26.2478, 50.6154] },
    { name: 'Парк Шевченка, Басів Кут, Рівне, Рівненська область, Україна', at: [26.2592, 50.6159] },
  ];
  // What the screens of a park and of the walk say; the facts are the same sample for every park, there are no others yet.
  // week — hours by the day of the week, Sunday is 0
  const facts = {
    type: 'Інше', city: 'Рівне', addr: 'Рівне, Рівненська область', room: 'Більше 40 осіб одночасно', light: 'Відсутнє', access: 'Безкоштовний', owner: 'Державна',
    week: { 1: ['19:00', '20:00'], 3: ['19:00', '20:00'] }, shut: 'Реконструкція',
  };
  const pics = { lebedynka: ['group', '50% 35%'], shevchenka: ['trainer', '50% 30%'], dity: ['listen', '40% 40%'], hidropark: ['group', '12% 50%'], palatsovyi: ['trainer', '88% 40%'], dobrovoltsiv: ['listen', '75% 30%'], peremohy: ['group', '88% 45%'], khimikiv: ['trainer', '30% 30%'] };
  const acts = ['Ходьба', 'Скандинавська ходьба', 'Біг', 'Велоспорт'], covers = ['Асфальт']; // other surfaces are not known yet
  // kcal: null — counted by kcal(); photo — the cover, photos — the others
  const walk = { id: 'walk', name: 'Парк Шевченка', text: '', acts: ['Ходьба', 'Біг'], level: 'Легкий', time: '', kcal: null, cover: 'Асфальт', flat: false, photo: 'trainer', photos: ['group', 'listen'], addr: 'Рівне' };
  // What its author wrote in this tab (web-route-form.html). The first activity is the main one
  try { Object.assign(walk, JSON.parse(sessionStorage.getItem('ap-web-route-text'))); } catch (e) {}
  walk.act = walk.acts[0];
  // MET × hours × kilograms, as in the knowledge base: [MET, km/h] are its values, 70 kg is the weight of its examples
  const METS = { 'Ходьба': [5 / (3.5 * 70 / 200), 5], 'Скандинавська ходьба': [4.5, 5.5], 'Біг': [7, 8], 'Велоспорт': [6, 20] };
  const kcal = (m, act) => (METS[act] ? Math.round(METS[act][0] * m / 1000 / METS[act][1] * 70) : 0);
  const here = [26.2513, 50.6196]; // «Ви тут»: майдан Незалежності, a sample

  const rad = Math.PI / 180;
  const metres = (a, b) => {
    const x = Math.sin((b[1] - a[1]) * rad / 2) ** 2 + Math.cos(a[1] * rad) * Math.cos(b[1] * rad) * Math.sin((b[0] - a[0]) * rad / 2) ** 2;
    return 2 * 6371008.8 * Math.asin(Math.sqrt(x));
  };
  const ring = loop.concat([loop[0]]);
  const legs = ring.slice(1).map((p, i) => metres(ring[i], p));
  const length = legs.reduce((s, x) => s + x, 0);
  // The way gone after so many metres along the walk, round and round: [[lng, lat], …]
  function walked(m) {
    const line = [ring[0]];
    let i = 0;
    while (m > legs[i]) { m -= legs[i]; line.push(ring[i + 1]); i = (i + 1) % legs.length; }
    const a = ring[i], b = ring[i + 1], k = m / legs[i];
    line.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
    return line;
  }
  // The route as its author saved it in the web editor (web-route.js) in this tab, else the walk itself
  function route() {
    try {
      const { pts, closed } = JSON.parse(sessionStorage.getItem('ap-web-route-walk')).saved, line = pts.map((p) => p.at);
      if (closed) line.push(line[0]);
      return { line, closed, m: line.slice(1).reduce((s, p, i) => s + metres(line[i], p), 0) };
    } catch (e) { return { line: ring, closed: true, m: length }; }
  }
  const km = (m, digits) => (m / 1000).toFixed(digits).replace('.', ',') + '\u00a0км';
  return {
    // Directions open in the maps of the viewer's phone
    way: (at) => `https://www.google.com/maps/dir/?api=1&destination=${at[1]},${at[0]}`,
    parks, loop: ring, length, route, places, here, walked, km, facts, pics, walk, acts, covers, kcal,
    park: () => parks.find((p) => p.id === new URLSearchParams(location.search).get('park')) || parks[0],
    near: () => parks.map((p) => Object.assign({ km: km(metres(here, p.at), 2), m: metres(here, p.at) }, p)).sort((a, b) => a.m - b.m),
  };
})();
