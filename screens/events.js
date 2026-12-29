/* Events the demo opens. Only what is known about each: the sample of «Липа» and four of the live
   app's calendar of 1 December 2026; no people but the owner of the demo.
   day, from, to and kind are for the web page, which writes the date itself;
   park is the place's id in rivne.js; at, oblast, raion and hromada, where the place is known, are for its calendar (OpenStreetMap). */
window.apEvents = (() => {
  'use strict';
  const list = {
    nordic: { title: 'Скандинавська ходьба', kind: 'Скандинавська ходьба', day: '2026-11-25', from: '08:00', to: '09:30', when: 'Сьогодні, середа 25 листопада, 08:00–09:30', place: 'Гідропарк, головний вхід', park: 'hidropark', about: 'Коло навколо озера. Палиці видаємо на місці.', club: 'Клуб «Липа»', clubHref: 'FLOW-Club.dc.html', coach: 'Ірина Мельник', img: 'img/ap-group.jpg', pos: '50% 40%', taken: 18, seats: 25, map: true, at: [26.2406, 50.6130], oblast: 'Рівненська область', raion: 'Рівненський район', hromada: 'Рівненська міська громада', remind: 'Нагадаємо о 07:00.' },
    swim: { title: 'плавання', day: '2026-12-01', from: '11:00', to: '12:00', when: '01/12/26, 11:00–12:00', img: 'img/ap-group.jpg', pos: '50% 40%' },
    archery: { title: 'Адаптивна стрільба з лука', day: '2026-12-01', from: '11:00', to: '12:00', when: '01/12/26, 11:00–12:00', img: 'img/ap-trainer.jpg', pos: '50% 35%' },
    gym: { title: 'Оздоровча гімнастика, настільний теніс, новус, дартс', day: '2026-12-01', from: '12:00', to: '14:00', when: '01/12/26, 12:00–14:00', img: 'img/ap-listen.jpg', pos: '45% 35%' },
    box: { title: 'Бокс', kind: 'Бокс', day: '2026-12-01', from: '19:00', to: '20:00', when: '01/12/26, 19:00–20:00', place: 'Київська область, Софіївська Борщагівка, Волошкова вулиця 38/1', about: 'Тренування з боксу для дітей 6–12 років', club: 'Total Combat [52]', clubHref: 'FLOW-Club.dc.html?club=total', clubOnly: true, img: 'img/ap-group.jpg', pos: '50% 40%', taken: 5, seats: 10, at: [30.3846, 50.4025], oblast: 'Київська область', raion: 'Бучанський район', hromada: 'Борщагівська сільська громада' },
  };
  // «Розклад» of «Липа» on the web: the same walk on the other days, Monday, Wednesday and Friday at 08:00
  for (const [id, day, more] of [['nordic20', '2026-11-20', { over: true }], ['nordic23', '2026-11-23', { over: true }], ['nordic27', '2026-11-27', { mine: true }], ['nordic30', '2026-11-30']]) list[id] = Object.assign({}, list.nordic, { day }, more);
  const id = new URLSearchParams(location.search).get('e');
  const key = list[id] ? id : 'nordic';
  const read = (k, none) => { try { return JSON.parse(sessionStorage.getItem(k)) || none; } catch (e) { return none; } };
  const save = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const load = () => read('ap-joined', {});
  return {
    key, event: list[key], list, today: '2026-11-25', now: '06:30',
    // mine: signed up from the start; k is another event than the one of the page
    joined: (k = key) => { const now = load()[k]; return now === undefined ? !!list[k].mine : !!now; },
    // goes: numbers of the children in the list below
    // On the web children may go without the person: on is false, goes is not empty
    join(on, goes, k = key) { save('ap-joined', Object.assign(load(), { [k]: on })); save('ap-kids-go', Object.assign(read('ap-kids-go', {}), { [k]: goes || [] })); },
    goes: (k = key) => read('ap-kids-go', {})[k] || [],
    // Children of the profile: a sample added on the event itself, kept till the end of the session
    kids: () => read('ap-kids', []),
    addKid(k) { const all = read('ap-kids', []); all.push(k); save('ap-kids', all); return all.length - 1; },
  };
})();
