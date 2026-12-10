/* dc-lite: renders one design-canvas screen (.dc.html export) without the canvas.
   Covers what the screens use: {{ path }} holes, <sc-for list as>, <sc-if value>, onX handlers,
   ref callbacks, batched setState, componentDidMount / DidUpdate / WillUnmount.
   Nodes are patched in place by key, so styles that code sets on them survive re-renders. */
(() => {
  'use strict';
  const HTML = 'http://www.w3.org/1999/xhtml';
  const tpl = document.getElementById('dc-tpl');
  const root = document.getElementById('dc-root');

  let queued = false;
  const schedule = () => { if (!queued) { queued = true; queueMicrotask(render); } };

  class DCLogic {
    constructor() { this.props = {}; this.state = null; }
    setState(patch) {
      const next = typeof patch === 'function' ? patch(this.state || {}, this.props) : patch;
      this.state = Object.assign({}, this.state, next);
      schedule();
    }
    forceUpdate() { schedule(); }
  }
  const Component = new Function('DCLogic', document.getElementById('dc-logic').textContent + '\nreturn Component;')(DCLogic);
  const app = new Component();

  // Template nodes get stable ids; a rendered node's key is its template id plus its loop indices.
  const ids = new WeakMap();
  let uid = 0;
  const idOf = (n) => { let v = ids.get(n); if (!v) { v = ++uid; ids.set(n, v); } return v; };

  const look = (expr, scope, vals) => {
    const p = expr.trim();
    if (p === 'true') return true;
    if (p === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(p)) return +p;
    const parts = p.split('.');
    let cur = parts[0] in scope ? scope[parts[0]] : vals[parts[0]];
    for (const k of parts.slice(1)) cur = cur == null ? undefined : cur[k];
    return cur;
  };
  const interp = (str, scope, vals) => {
    const whole = str.match(/^\{\{([^}]+)\}\}$/);
    if (whole) return look(whole[1], scope, vals);
    return str.replace(/\{\{([^}]+)\}\}/g, (_, p) => { const v = look(p, scope, vals); return v == null ? '' : String(v); });
  };
  const text = (str, scope, vals) => {
    if (str.indexOf('{{') < 0) return str;
    const v = interp(str, scope, vals);
    return v == null ? '' : String(v);
  };

  function build(node, scope, vals, pre, out) {
    if (node.nodeType === 3) { out.push({ k: pre + 't' + idOf(node), text: text(node.data, scope, vals) }); return; }
    if (node.nodeType !== 1) return;
    const tag = node.localName;
    if (tag === 'helmet' || tag === 'script') return;
    if (tag === 'sc-for') {
      const list = interp(node.getAttribute('list') || '', scope, vals);
      const as = node.getAttribute('as') || 'item';
      const p = pre + 'f' + idOf(node) + '.';
      (Array.isArray(list) ? list : []).forEach((item, i) => {
        const sc = Object.assign({}, scope, { [as]: item, $index: i });
        for (const c of node.childNodes) build(c, sc, vals, p + i + '/', out);
      });
      return;
    }
    if (tag === 'sc-if') {
      if (interp(node.getAttribute('value') || '', scope, vals)) {
        for (const c of node.childNodes) build(c, scope, vals, pre + 'i' + idOf(node) + '/', out);
      }
      return;
    }
    const v = { k: pre + 'e' + idOf(node), tag, ns: node.namespaceURI, attrs: {}, on: {}, ref: null, kids: [] };
    for (const a of node.attributes) {
      const name = a.name;
      const val = a.value.indexOf('{{') >= 0 ? interp(a.value, scope, vals) : a.value;
      if (name === 'ref') { if (typeof val === 'function') v.ref = val; continue; }
      if (name.length > 2 && name.startsWith('on')) { if (typeof val === 'function') v.on[name.slice(2)] = val; continue; }
      if (val == null || typeof val === 'function') continue;
      if (typeof val === 'boolean') {
        if (/^(aria|data)-/.test(name)) v.attrs[name] = String(val);
        else if (val) v.attrs[name] = '';
        continue;
      }
      v.attrs[name] = String(val);
    }
    for (const c of node.childNodes) build(c, scope, vals, '', v.kids);
    out.push(v);
  }

  let attach = [];
  let detach = [];
  function dropRefs(node) {
    if (node.nodeType !== 1) return;
    if (node.__v && node.__v.ref) detach.push(node.__v.ref);
    for (const c of node.childNodes) dropRefs(c);
  }

  function patchEl(el, v) {
    const old = el.__v || { attrs: {}, ref: null };
    for (const n in v.attrs) {
      if (old.attrs[n] === v.attrs[n]) continue;
      el.setAttribute(n, v.attrs[n]);
      if (n === 'value' && 'value' in el && el.value !== v.attrs[n]) el.value = v.attrs[n];
    }
    for (const n in old.attrs) if (!(n in v.attrs)) el.removeAttribute(n);
    const on = el.__on || (el.__on = {});
    for (const t in v.on) {
      if (!(t in on)) el.addEventListener(t, (e) => { const f = on[t]; if (f) f(e); });
      on[t] = v.on[t];
    }
    for (const t in on) if (!(t in v.on)) on[t] = null;
    if (old.ref !== v.ref) {
      if (old.ref) detach.push(old.ref);
      if (v.ref) attach.push([v.ref, el]);
    }
    el.__v = v;
    if (!('data-own' in v.attrs)) patchKids(el, v.kids); // data-own: code fills it itself
  }

  function patchKids(parent, kids) {
    const seen = new Map();
    for (const v of kids) { const n = seen.get(v.k) || 0; seen.set(v.k, n + 1); if (n) v.k += '#' + n; }
    const want = new Map(kids.map((v) => [v.k, v]));
    const have = new Map();
    for (const c of Array.from(parent.childNodes)) {
      const v = want.get(c.__v ? c.__v.k : null);
      const same = v && (v.text !== undefined
        ? c.nodeType === 3
        : c.nodeType === 1 && c.__v.tag === v.tag && c.__v.ns === v.ns);
      if (same && !have.has(v.k)) have.set(v.k, c);
      else { dropRefs(c); parent.removeChild(c); }
    }
    kids.forEach((v, i) => {
      let c = have.get(v.k);
      if (v.text !== undefined) {
        if (!c) c = document.createTextNode(v.text);
        else if (c.data !== v.text) c.data = v.text;
        c.__v = v;
      } else {
        if (!c) c = v.ns && v.ns !== HTML ? document.createElementNS(v.ns, v.tag) : document.createElement(v.tag);
        patchEl(c, v);
      }
      const at = parent.childNodes[i] || null;
      if (at !== c) parent.insertBefore(c, at);
    });
  }

  let mounted = false;
  let prevState = null;
  function render() {
    queued = false;
    const vals = app.renderVals() || {};
    const kids = [];
    for (const n of tpl.content.childNodes) build(n, {}, vals, '', kids);
    attach = [];
    detach = [];
    patchKids(root, kids);
    detach.forEach((f) => f(null));
    attach.forEach(([f, el]) => f(el));
    const rendered = app.state;
    if (!mounted) { mounted = true; if (app.componentDidMount) app.componentDidMount(); }
    else if (app.componentDidUpdate) app.componentDidUpdate(app.props, prevState);
    prevState = rendered;
  }

  for (const n of tpl.content.childNodes) {
    if (n.nodeType === 1 && n.localName === 'helmet') {
      for (const c of n.children) document.head.appendChild(document.importNode(c, true));
    }
  }

  // Links to screens that are not drawn yet do nothing; data-go turns a button into a link.
  document.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) { e.preventDefault(); location.href = go.getAttribute('data-go'); return; }
    if (e.target.closest('a[href="#"]')) e.preventDefault();
  });

  render();
})();
