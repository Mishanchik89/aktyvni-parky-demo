/* A finished workout, for «Збереження тренування», its card and «Усі тренування».
   What the demo does not know (calories, steps, height) is «—»; opened directly, the screens show
   the sample of the live app of 1 December 2026. Saved workouts live in sessionStorage of the tab. */
window.apTraining = (() => {
  'use strict';
  const load = (k) => { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } };
  const save = (k, v) => { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const SAMPLE = {
    sample: true, act: 0, t0: new Date(2026, 11, 1, 15, 0).getTime(), t1: new Date(2026, 11, 1, 15, 2).getTime(), sec: 104, full: 117, km: 0.17, feel: 'Відмінно',
    known: { 'Всього калорій': '2 ккал', 'Активні калорії': '0 ккал', 'Калорії спокою': '2 ккал', 'Кроків': '0', 'Середня швидкість': '6 км/год', 'Середній темп': '08:53 хв/км', 'Найкращий темп': '08:53 хв/км' },
  };
  const two = (n) => String(n).padStart(2, '0');
  const MON = ['січ.', 'лют.', 'бер.', 'квіт.', 'трав.', 'черв.', 'лип.', 'серп.', 'вер.', 'жовт.', 'лист.', 'груд.'];
  const clock = (ms) => { const d = new Date(ms); return `${two(d.getHours())}:${two(d.getMinutes())}`; };
  const day = (ms) => { const d = new Date(ms); return `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`; };
  const hms = (s) => `${two(Math.floor(s / 3600))}:${two(Math.floor(s % 3600 / 60))}:${two(Math.floor(s % 60))}`;
  const num = (x, n) => x.toFixed(n).replace('.', ',');
  const pace = (s) => `${two(Math.floor(s / 60))}:${two(Math.round(s) % 60)} хв/км`;

  function stats(t) {
    const k = t.known || {}, moved = t.km >= 0.01;
    const own = moved && !t.sample ? { 'Середня швидкість': num(t.km / t.sec * 3600, 1) + ' км/год', 'Середній темп': pace(t.sec / t.km) } : {};
    const v = Object.assign({
      'Час початку': clock(t.t0), 'Час закінчення': clock(t.t1), 'Повна тривалість': hms(t.full), 'Активна тривалість': hms(t.sec),
      'Дистанція': t.km == null ? '—' : num(t.km, 2) + ' км',
    }, own, k);
    return ['Час початку', 'Час закінчення', 'Всього калорій', 'Повна тривалість', 'Активні калорії', 'Активна тривалість', 'Калорії спокою', 'Кроків',
      'Середня швидкість', 'Макс. швидкість', 'Середній темп', 'Найкращий темп', 'Максимальна висота', 'Мінімальна висота', 'Дистанція']
      .map((name) => ({ name, value: v[name] || '—' }));
  }
  // Everything the screens show of a workout
  const view = (t) => Object.assign({}, t, {
    act: apActivity.list[t.act].name, icon: apActivity.list[t.act].icon,
    when: `${day(t.t0)}, ${clock(t.t0)}`, date: day(t.t0),
    dist: t.km == null ? '—' : num(t.km, 2) + ' км', kcal: (t.known && t.known['Всього калорій']) || '—', time: hms(t.sec),
    stats: stats(t), metres: t.km == null ? 0 : Math.round(t.km * 1000), outdoors: t.km != null, weather: t.sample ? 'Уривчасті хмари, −2 °C' : '',
    title: t.name || apActivity.list[t.act].name,
  });
  const all = () => load('ap-done') || [];
  return {
    SAMPLE, view, all,
    fresh: () => load('ap-last') || SAMPLE,
    finish: (t) => save('ap-last', t),
    drop: () => save('ap-last', null),
    keep(t) { const id = Date.now(); save('ap-done', [Object.assign({}, t, { id })].concat(all())); save('ap-last', null); return id; },
    get: (id) => all().find((t) => String(t.id) === id) || all()[0] || SAMPLE,
    change: (id, patch) => save('ap-done', all().map((t) => (t.id === id ? Object.assign({}, t, patch) : t))),
    remove: (id) => save('ap-done', all().filter((t) => t.id !== id)),
  };
})();
