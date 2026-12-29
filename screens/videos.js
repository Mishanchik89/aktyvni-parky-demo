/* Videos of «Відеотренування»: the titles and lengths seen in the live app; for the other rubrics
   the title is the rubric and the level. The player only plays the clock, there is no video. */
window.apVideos = (() => {
  'use strict';
  const RUBRICS = ['Гнучкість', 'Тонус м’язів', 'Координація', 'Сила', 'Фітнес', 'Витривалість'];
  const LEVELS = ['Початківець', 'Досвідчений', 'Професіонал'];
  const KNOWN = {
    '0-0': [['Гнучкість із Лілією Ребрик', 185, 'trainer'], ['Гнучкість з Аліною Блажкевич', 161, 'group'], ['Гнучкість із Ганною Різатдіновою', 153, 'listen'], ['Гнучкість з Юлією Левченко', 181, 'group'], ['Гнучкість із Марією Крушинською', 151, 'trainer']],
    warmup: [['Розминка з Іллею Квашою', 111, 'trainer'], ['Розминка з Юрієм Великим', 167, 'group']],
    doctor: [['Поради від лікаря Вадима Арістова', 190, 'trainer']],
  };
  const q = new URLSearchParams(location.search);
  const r = RUBRICS[q.get('r')] ? +q.get('r') : 0, l = LEVELS[q.get('l')] ? +q.get('l') : 0;
  const set = KNOWN[q.get('set')] ? q.get('set') : `${r}-${l}`;
  const pics = ['trainer', 'group', 'listen'];
  const list = KNOWN[set] || LEVELS.map((name, i) => [`${RUBRICS[r]}, ${name.toLowerCase()}`, 0, pics[(r + i) % 3]]);
  const n = KNOWN[set] ? Math.min(list.length - 1, +q.get('v') || 0) : l;
  const link = (i) => (KNOWN[set] ? `set=${set}&v=${i}` : `r=${r}&l=${i}`);
  const two = (x) => String(x).padStart(2, '0');
  const len = (s) => `${Math.floor(s / 60)}:${two(s % 60)}`;
  const all = list.map(([title, sec, pic], i) => ({ title, sec, len: sec ? len(sec) : '', img: `img/ap-${pic}.jpg`, query: link(i) }));
  // The clock of a player: goes on by itself, ±10 seconds, stops at the end
  function player(c) {
    const v = all[n], end = v.sec || 180;
    const t = Math.min(end, c.state && c.state.t != null ? c.state.t : +q.get('t') || 1), on = !(c.state && c.state.off) && t < end;
    if (!c._clock) c._clock = setInterval(() => c.tick && c.tick(), 1000);
    c.tick = () => { if (on) c.setState({ t: t + 1 }); };
    const to = (x) => c.setState({ t: Math.max(0, Math.min(end, x)) });
    return {
      now: `${two(Math.floor(t / 60))}:${two(t % 60)}`, total: v.sec ? `${two(Math.floor(v.sec / 60))}:${two(v.sec % 60)}` : '', done: (t / end * 100).toFixed(1),
      playLabel: on ? 'Пауза' : 'Відтворити', playIcon: on ? '#k-pause-fill' : '#k-play-fill',
      toggle: () => c.setState(t >= end ? { t: 0, off: false } : { off: on }), back10: () => to(t - 10), fwd10: () => to(t + 10),
      here: `?${v.query}&t=${t}`,
    };
  }
  // ── The website: every video by itself. TRX and «Тонус» — titles and lengths from the live catalogue;
  // where nothing is known the title is the rubric and the level, as above. gear — made for the equipment of a playground
  const SETS = { warmup: 'Розминка', cooldown: 'Заминка', doctor: 'Поради лікаря' }, SUBS = { trx: 'TRX', bars: 'Бруси та турник' };
  const MORE = {
    '1-2': [['Тонус м’язів із Сергієм Конюшком', 183]],
    '3-1-trx': [['TRX із Ольгою Атанасовою', 147], ['TRX із директором ВЦФЗН «Спорт для всіх» Андрієм Ребриною', 162]],
  };
  const shelf = [], put = (key, more, plain) => (KNOWN[key] || MORE[key] || [[plain, 0]]).filter(([title]) => title).forEach(([title, sec], i) => shelf.push(Object.assign({ id: `${key}-${i}`, title, sec, len: sec ? len(sec) : '', img: `img/ap-${['group', 'trainer', 'listen'][i % 3]}.jpg` }, more)));
  RUBRICS.forEach((name, r) => LEVELS.forEach((level, l) => (r === 3 ? Object.keys(SUBS) : ['']).forEach((sub) => put(`${r}-${l}${sub && '-' + sub}`, { r, l, sub, gear: r === 0 || sub === 'bars' }, `${sub ? SUBS[sub] : name}, ${level.toLowerCase()}`))));
  for (const set in SETS) put(set, { set }, '');
  return { shelf, RUBRICS, LEVELS, SETS, SUBS, two, all, n, video: all[n], player, others: all.map((v, i) => Object.assign({ href: 'FLOW-L3Player.dc.html?' + v.query }, v)).filter((v, i) => i !== n), level: `FLOW-L2VideoLevel.dc.html?r=${r}` };
})();
