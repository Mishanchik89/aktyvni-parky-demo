/* Events the demo opens. Only what is known about each: the sample of «Липа» and four of the live
   app's calendar of 1 December 2026; no people but the owner of the demo. */
window.apEvents = (() => {
  'use strict';
  const list = {
    nordic: { title: 'Скандинавська ходьба', when: 'Сьогодні, середа 25 листопада, 08:00–09:30', place: 'Гідропарк, головний вхід', about: 'Коло навколо озера. Палиці видасть на місці.', club: 'Клуб «Липа»', clubHref: 'FLOW-Club.dc.html', coach: 'Ірина Мельник', img: 'img/ap-group.jpg', pos: '50% 40%', taken: 18, seats: 25, map: true, remind: 'Нагадаємо о 07:00.' },
    swim: { title: 'плавання', when: '01/12/26, 11:00–12:00', img: 'img/ap-group.jpg', pos: '50% 40%' },
    archery: { title: 'Адаптивна стрільба з лука', when: '01/12/26, 11:00–12:00', img: 'img/ap-trainer.jpg', pos: '50% 35%' },
    gym: { title: 'Оздоровча гімнастика, настільний теніс, новус, дартс', when: '01/12/26, 12:00–14:00', img: 'img/ap-listen.jpg', pos: '45% 35%' },
    box: { title: 'Бокс', when: '01/12/26, 19:00–20:00', place: 'Київська область, Софіївська Борщагівка, Волошкова вулиця 38/1', about: 'Тренування з боксу для дітей 6–12 років', club: 'Total Combat [52]', clubHref: 'FLOW-Club.dc.html?club=total', clubOnly: true, img: 'img/ap-group.jpg', pos: '50% 40%', taken: 5, seats: 10 },
  };
  const id = new URLSearchParams(location.search).get('e');
  const key = list[id] ? id : 'nordic';
  const read = (k, none) => { try { return JSON.parse(sessionStorage.getItem(k)) || none; } catch (e) { return none; } };
  const save = (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const load = () => read('ap-joined', {});
  return {
    key, event: list[key],
    joined: () => !!load()[key],
    // goes: numbers of the children in the list below
    join(on, goes) { save('ap-joined', Object.assign(load(), { [key]: on })); save('ap-kids-go', Object.assign(read('ap-kids-go', {}), { [key]: on ? goes || [] : [] })); },
    goes: () => read('ap-kids-go', {})[key] || [],
    // Children of the profile: a sample added on the event itself, kept till the end of the session
    kids: () => read('ap-kids', []),
    addKid(k) { const all = read('ap-kids', []); all.push(k); save('ap-kids', all); return all.length - 1; },
  };
})();
