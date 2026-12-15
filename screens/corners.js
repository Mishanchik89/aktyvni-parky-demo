/* The «Кути» switch of the demo page: every rounded corner of the screen becomes a quarter of a superellipse
   (CSS corner-shape: squircle), circles stay circles. Only browsers with corner-shape draw it (Chrome, Edge).
   index.html loads this into each phone screen and calls apCorners(on). */
(() => {
  'use strict';
  if (window.apCorners) return;
  const style = document.createElement('style');
  style.textContent = 'html.ap-se body *{corner-shape:squircle}html.ap-se [data-ap-round]{corner-shape:round}';
  document.head.append(style);

  const CORNERS = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'];
  const px = (v, size) => (v.endsWith('%') ? parseFloat(v) / 100 * size : parseFloat(v)) || 0;
  const rounded = (cs) => CORNERS.some((c) => parseFloat(cs[`border${c}Radius`]) > 0);

  // A circle (an avatar, the record button, the folded menu) keeps round corners: a squircle would be a rounded square
  const check = (el) => {
    const w = el.offsetWidth, h = el.offsetHeight;
    if (!w || !h) return;
    const cs = getComputedStyle(el);
    const half = Math.min(w, h) / 2 - 0.5;
    el.toggleAttribute('data-ap-round', Math.abs(w - h) < 1.5 && CORNERS.every((c) => px(cs[`border${c}Radius`].split(' ')[0], w) >= half));
  };
  const sizes = new ResizeObserver((list) => list.forEach((e) => check(e.target)));
  const seen = new WeakSet();
  const scan = (el) => {
    if (!(el instanceof HTMLElement) || seen.has(el) || !rounded(getComputedStyle(el))) return;
    seen.add(el);
    sizes.observe(el); // reports the size at once, and again when it changes
  };
  let watching = null;
  window.apCorners = (on) => {
    document.documentElement.classList.toggle('ap-se', on);
    if (!on || watching) return;
    document.body.querySelectorAll('*').forEach(scan);
    // Screens add and restyle parts as they are used: lists, sheets, dialogs
    watching = new MutationObserver((records) => {
      for (const r of records) {
        if (r.type === 'attributes') { scan(r.target); if (seen.has(r.target)) check(r.target); continue; }
        for (const n of r.addedNodes) if (n instanceof HTMLElement) { scan(n); n.querySelectorAll('*').forEach(scan); }
      }
    });
    watching.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  };
})();
