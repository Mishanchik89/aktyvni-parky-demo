/* Shared logic of the newer screens («Течія»): icons, sample fields, code, dialogs, sheet, toast.
   This page is public, so there are no real inputs: a field is a button, a tap types a sample into it,
   the next tap shows the error, if the field has one. Nothing is entered or sent; the demo state
   (a deactivated or deleted account, read notifications, switches) lives in sessionStorage. */
window.kit = (() => {
  'use strict';
  const ICONS = {
    'caret-left': 'M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z',
    'caret-right': 'M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z',
    'eye': 'M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z',
    'eye-slash': 'M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z',
    'check': 'M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z',
    'check-circle': 'M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z',
    'circle': 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Z',
    'warning-circle': 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z',
    'warning': 'M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM222.93,203.8a8.5,8.5,0,0,1-7.48,4.2H40.55a8.5,8.5,0,0,1-7.48-4.2,7.59,7.59,0,0,1,0-7.72L120.52,44.21a8.75,8.75,0,0,1,15,0l87.45,151.87A7.59,7.59,0,0,1,222.93,203.8ZM120,144V104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,180Z',
    'info': 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z',
    'bell': 'M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z',
    'gear-six': 'M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A112.1,112.1,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.62a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.08,8.08,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8.08,8.08,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z',
    'trash': 'M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z',
    'lock-simple': 'M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z',
    'google-logo': 'M224,128a96,96,0,1,1-21.95-61.09,8,8,0,1,1-12.33,10.18A80,80,0,1,0,207.6,136H128a8,8,0,0,1,0-16h88A8,8,0,0,1,224,128Z',
    'apple-logo': 'M223.3,169.59a8.07,8.07,0,0,0-2.8-3.4C203.53,154.53,200,134.64,200,120c0-17.67,13.47-33.06,21.5-40.67a8,8,0,0,0,0-11.62C208.82,55.74,187.82,48,168,48a72.2,72.2,0,0,0-40,12.13,71.56,71.56,0,0,0-90.71,9.09A74.63,74.63,0,0,0,16,123.4a127.06,127.06,0,0,0,40.14,89.73A39.8,39.8,0,0,0,83.59,224h87.68a39.84,39.84,0,0,0,29.12-12.57,125,125,0,0,0,17.82-24.6C225.23,174,224.33,172,223.3,169.59Zm-34.63,30.94a23.76,23.76,0,0,1-17.4,7.47H83.59a23.82,23.82,0,0,1-16.44-6.51A111.14,111.14,0,0,1,32,123,58.5,58.5,0,0,1,48.65,80.47,54.81,54.81,0,0,1,88,64h.78A55.45,55.45,0,0,1,123,76.28a8,8,0,0,0,10,0A55.44,55.44,0,0,1,168,64a70.64,70.64,0,0,1,36,10.35c-13,14.52-20,30.47-20,45.65,0,23.77,7.64,42.73,22.18,55.3A105.82,105.82,0,0,1,188.67,200.53ZM128.23,30A40,40,0,0,1,167,0h1a8,8,0,0,1,0,16h-1a24,24,0,0,0-23.24,18,8,8,0,1,1-15.5-4Z',
    'map-pin': 'M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z',
    'device-mobile': 'M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z',
    'envelope-simple': 'M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z',
  };
  document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute" aria-hidden="true">'
    + Object.entries(ICONS).map(([n, d]) => `<symbol id="k-${n}" viewBox="0 0 256 256"><path d="${d}"/></symbol>`).join('') + '</svg>');

  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const load = (k) => { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } };
  const save = (k, v) => { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const go = (name) => { location.href = `FLOW-${name}.dc.html`; };
  const home = () => {
    let h = 'L1Home';
    try { h = sessionStorage.getItem('ap-home') || h; } catch (e) {}
    go(h);
  };

  // Toast: one at a time, at the top
  let toastEl = null, toastT = 0;
  function toast(text, opt) {
    const o = opt || {};
    if (toastEl) toastEl.remove();
    clearTimeout(toastT);
    const el = toastEl = document.createElement('div');
    el.className = 'k-toast';
    el.setAttribute('role', 'status');
    el.innerHTML = '<span></span>';
    el.firstChild.textContent = text;
    const hide = () => { clearTimeout(toastT); el.classList.remove('on'); setTimeout(() => el.remove(), 320); };
    if (o.action) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = o.action;
      b.onclick = () => { hide(); o.run(); };
      el.append(b);
    }
    document.body.append(el);
    el.getBoundingClientRect();
    el.classList.add('on');
    toastT = setTimeout(hide, o.ms || 4000);
  }
  // A toast for the next screen
  const later = (text) => save('ap-toast', text);
  addEventListener('load', () => { const t = load('ap-toast'); if (t) { save('ap-toast', null); toast(t); } });

  // ── Sample fields. c is the screen's component, its state holds { v, st: '' | typing | ok | bad }
  let owner = null;
  document.addEventListener('pointerdown', (e) => {
    if (owner && owner.state && owner.state.focus && !e.target.closest('.k-f,.k-code')) owner.setState({ focus: null });
  });
  function type(c, key, text, end) {
    const timers = c._typing || (c._typing = {});
    clearInterval(timers[key]);
    owner = c;
    if (calm()) { c.setState({ focus: key, [key]: { v: text, st: end } }); return; }
    let n = 0;
    c.setState({ focus: key, [key]: { v: '', st: 'typing' } });
    timers[key] = setInterval(() => {
      n++;
      if (n >= text.length) clearInterval(timers[key]);
      c.setState({ [key]: { v: text.slice(0, n), st: n >= text.length ? end : 'typing' } });
    }, 26);
  }
  const at = (c, key, start) => (c.state && c.state[key]) || (start ? { v: start, st: 'ok' } : { v: '', st: '' });
  // o: good, bad, err, ph (placeholder), start, secret, off
  function field(c, key, o) {
    const s = at(c, key, o.start), st = c.state || {};
    const shown = st['eye-' + key];
    return {
      v: s.v, ok: s.st === 'ok', bad: s.st === 'bad', err: s.st === 'bad' ? o.err : '',
      text: s.v ? (o.secret && !shown ? '•'.repeat(s.v.length) : s.v) : (o.ph || ' '),
      cls: 'k-f' + (s.v ? '' : ' empty') + (o.off ? ' off' : st.focus === key ? ' focus' : '') + (s.st === 'bad' ? ' bad' : '') + (o.secret ? ' eye' : ''),
      off: !!o.off,
      tap: () => {
        if (o.off || s.st === 'typing') return;
        const wrong = s.st === 'ok' && o.bad;
        if (s.st === 'ok' && !wrong) { owner = c; c.setState({ focus: key }); return; }
        type(c, key, wrong ? o.bad : o.good, wrong ? 'bad' : 'ok');
      },
      eyeIcon: shown ? '#k-eye-slash' : '#k-eye', eyeOn: !!shown, eyeLabel: shown ? 'Приховати пароль' : 'Показати пароль',
      eye: () => c.setState({ ['eye-' + key]: !shown }),
    };
  }
  // Six cells; the sixth digit starts the check by itself
  function code(c, key) {
    const s = at(c, key), focus = (c.state || {}).focus === key;
    return {
      ok: s.st === 'ok', err: s.st === 'bad' ? 'Неправильний код. Залишилось спроб: 4' : '',
      cells: [0, 1, 2, 3, 4, 5].map((i) => ({
        d: s.v[i] || '',
        cls: 'k-cell' + (s.st === 'ok' ? ' ok' : s.st === 'bad' ? ' bad' : focus && i === s.v.length || !s.v && i === 0 ? ' on' : ''),
      })),
      tap: () => { if (s.st !== 'typing') type(c, key, s.st === 'ok' ? '000000' : '123456', s.st === 'ok' ? 'bad' : 'ok'); },
    };
  }
  // Countdown to «Надіслати код повторно»
  function timer(c, key) {
    const k = key + 'Left';
    const left = c.state && c.state[k] != null ? c.state[k] : 59;
    return { wait: left > 0, done: left <= 0, text: '0:' + String(left).padStart(2, '0') };
  }
  function count(c, key) {
    const k = key + 'Left', t = c._left || (c._left = {});
    clearInterval(t[key]);
    c.setState({ [k]: 59 });
    t[key] = setInterval(() => {
      const n = c.state[k] - 1;
      if (n <= 0) clearInterval(t[key]);
      c.setState({ [k]: n });
    }, 1000);
  }
  // «Отримати код»: a short wait, then the cells
  function send(c, key, to) {
    c.setState({ [key + 'Step']: 'busy', focus: null });
    setTimeout(() => {
      c.setState({ [key + 'Step']: 'sent', [key + 'Code']: { v: '', st: '' }, focus: key + 'Code' });
      owner = c;
      count(c, key);
      toast('Код надіслано на ' + to);
    }, 700);
  }
  // A phone or an e-mail with its code. o: field options + mask, allow, keep (cells stay after success)
  function contact(c, key, o) {
    const step = (c.state || {})[key + 'Step'];
    const sent = step === 'sent', busy = step === 'busy';
    const cd = code(c, key + 'Code'), ok = sent && cd.ok;
    const f = field(c, key, Object.assign({}, o, { off: o.off || sent || busy }));
    return {
      f, code: cd, sent, ok, busy, idle: !busy, ask: !sent, cells: sent && !(ok && !o.keep), open: sent && !ok, done: ok,
      left: timer(c, key),
      askOff: !f.ok || o.allow === false || busy || !!o.off,
      send: () => send(c, key, o.mask),
      again: () => { count(c, key); toast('Код надіслано на ' + o.mask); },
      change: () => { clearInterval((c._left || {})[key]); c.setState({ [key + 'Step']: '', [key + 'Code']: { v: '', st: '' }, focus: key }); },
    };
  }
  const PHONE = { good: '+380 67 000 00 00', bad: '+380 67 000', err: 'Перевірте номер телефону', ph: '+380 __ ___ __ __', mask: '+380 67 *** ** 00' };
  const MAIL = { good: 'park.user@example.com', bad: 'park.user@', err: 'Перевірте адресу пошти', mask: 'p***@example.com' };
  const NICK = { good: 'park.user', bad: 'park', err: 'Нікнейм уже зайнятий' };
  // A new password, its four rules and the repeat
  function password(c, off) {
    const p = field(c, 'pass', { good: 'Zrazok2026', bad: 'zrazok', secret: true, off });
    const r = field(c, 'pass2', { good: 'Zrazok2026', bad: 'Zrazok202', err: 'Паролі не збігаються', secret: true, off });
    const rule = (text, met) => ({ text, cls: met ? 'ok' : p.bad ? 'no' : '', icon: met ? '#k-check-circle' : p.bad ? '#k-warning-circle' : '#k-circle' });
    const reqs = [
      rule('8–100 символів', p.v.length >= 8 && p.v.length <= 100), rule('велика літера', /[A-Z]/.test(p.v)),
      rule('мала літера', /[a-z]/.test(p.v)), rule('цифра', /\d/.test(p.v)),
    ];
    return { p, r, reqs, ok: p.ok && r.ok };
  }

  // ── A deactivated or deleted account: signing in asks first
  const two = (n) => String(n).padStart(2, '0');
  const date = (d) => `${two(d.getDate())}.${two(d.getMonth() + 1)}.${d.getFullYear()}`;
  const account = {
    off: () => save('ap-account', { st: 'off' }),
    remove() { const d = new Date(); d.setDate(d.getDate() + 14); save('ap-account', { st: 'del', date: date(d) }); },
  };
  function gate(c) {
    const a = load('ap-account');
    const open = (c.state || {}).gate && a;
    const back = (text) => { save('ap-account', null); later(text); home(); };
    const close = () => c.setState({ gate: false });
    return {
      enter: (then) => { if (a) c.setState({ gate: true }); else then(); },
      on: !!open, shut: !open, dim: open ? 'k-dim on' : 'k-dim',
      offCls: open && a.st === 'off' ? 'k-dlg on' : 'k-dlg', offShut: !(open && a.st === 'off'),
      delCls: open && a.st === 'del' ? 'k-dlg on' : 'k-dlg', delShut: !(open && a.st === 'del'),
      date: a && a.date,
      restore: () => back('Обліковий запис відновлено'),
      keep: () => back('Видалення скасовано'),
      close, out: () => { close(); go('L2Welcome'); },
    };
  }

  // Esc closes; the first button gets the focus when a dialog opens
  function dialogs(c, close) {
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.querySelector('.k-dlg.on,.k-sheet.on')) close(); });
  }
  function focusOpen() {
    const d = document.querySelector('.k-dlg.on,.k-sheet.on');
    if (d && !d.contains(document.activeElement)) setTimeout(() => { const b = d.querySelector('[data-first]') || d.querySelector('button'); if (b) b.focus({ preventScroll: true, focusVisible: false }); }, 30);
  }

  // A sheet is dragged 1:1 from wherever it is and closes when thrown down
  function sheet(el, close) {
    if (!el || el.__sheet) return;
    el.__sheet = true;
    let d = null, moved = false;
    el.addEventListener('pointerdown', (e) => {
      moved = false;
      if (e.button) return;
      const m = getComputedStyle(el).transform.match(/matrix\(([^)]+)\)/);
      d = { id: e.pointerId, y0: e.clientY, from: m ? +m[1].split(',')[5] : 0, on: false, h: [[e.clientY, e.timeStamp]] };
    });
    el.addEventListener('pointermove', (e) => {
      if (!d || e.pointerId !== d.id) return;
      if (!d.on) {
        if (Math.abs(e.clientY - d.y0) < 10) return;
        d.on = moved = true;
        d.y0 = e.clientY;
        el.setPointerCapture(e.pointerId);
        el.classList.add('drag');
      }
      d.h.push([e.clientY, e.timeStamp]);
      while (d.h.length > 2 && e.timeStamp - d.h[0][1] > 100) d.h.shift();
      const y = d.from + e.clientY - d.y0;
      d.y = y > 0 ? y : y * 100 / (100 - 2 * y);
      el.style.transform = `translate3d(0,${d.y.toFixed(1)}px,0)`;
    });
    const drop = (e) => {
      if (!d || e.pointerId !== d.id) return;
      const g = d;
      d = null;
      if (!g.on) return;
      const a = g.h[0], b = g.h[g.h.length - 1];
      const speed = e.timeStamp - b[1] < 80 && b[1] > a[1] ? (b[0] - a[0]) / (b[1] - a[1]) * 1000 : 0;
      el.classList.remove('drag');
      el.style.transform = '';
      if (e.type === 'pointerup' && g.y + speed * 0.499 > el.offsetHeight * 0.45) close();
    };
    el.addEventListener('pointerup', drop);
    el.addEventListener('pointercancel', drop);
    el.addEventListener('click', (e) => { if (moved && e.detail) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  return { calm, load, save, go, home, toast, later, type, field, code, contact, password, account, gate, dialogs, focusOpen, sheet, PHONE, MAIL, NICK };
})();
