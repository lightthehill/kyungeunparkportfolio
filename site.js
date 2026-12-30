/* The machinery. You should not need to edit this: your texts are in content.js */
{
const main = document.querySelector('main'), nav = document.querySelector('nav');

// Star icons traced from the design. box = left, top, width, height on the 2000-wide design.
const STARS = [
  { id: 'works', box: [104, 400, 71, 69], label: [119, 442.5], points: '140.6,402.6 146.6,422.5 172.7,422.5 151.6,437.4 151.6,467 130.7,449 114.7,467 114.7,434.8 105.4,418 130.7,422.6' },
  { id: 'statement', box: [104, 516, 76, 63], label: [108, 552], points: '127.4,518.5 136.3,530.8 152.7,518.6 148,538.1 178.3,538.1 152.7,549.1 152.7,567.7 142.9,557.4 141.6,576.6 136.3,561.5 127.4,576.9 127.4,559.2 109.3,558.7 122.3,544.6 105.3,533.6 127.4,534.2' },
  { id: 'cv', text: 'CV', box: [104, 624, 65, 74], label: [123.5, 668], points: '123.5,626.2 137.8,646.9 159,638.6 150.9,659.3 166.9,659.3 154.9,669.1 150.9,686.7 140.6,675.2 132.1,695.3 132.1,671.3 105.4,670.4 123.5,650.9' },
  { id: 'contact', box: [104, 725, 87, 98], label: [123.5, 779], points: '152.1,727.2 157.4,759.7 188.7,759.7 167.6,768.2 167.6,797.2 152.1,782.7 136.3,820.2 136.3,791.1 110.6,791.6 125.4,773.6 105.4,767.1 131.2,758 131.2,738.6 146.7,759.7' },
];

// make an element: el('a', {class:'x'}, 'text' or children...)
function el(tag, attrs = {}, ...kids) {
  const svg = ['svg', 'polygon', 'text', 'ellipse', 'line'].includes(tag);
  const e = svg ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
  for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
  e.append(...kids.filter(k => k != null));
  return e;
}
const slug = t => t.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
const flat = t => t.replace(/\s+/g, ' ').trim();
// [words](address) inside a text becomes a link
const link = (text, href) => el('a', { href, ...(/^http/i.test(href) ? { target: '_blank', rel: 'noopener' } : {}) }, text);
const rich = t => (t || '').split(/(\[[^\[\]]+\]\([^()\s]+(?:\([^()\s]*\)[^()\s]*)*\))/).map((part, i) => {
  if (i % 2 === 0) return part;
  const cut = part.indexOf(']('), words = part.slice(1, cut), to = part.slice(cut + 2, -1);
  return link(words, /^(https?:|mailto:|tel:|#)/i.test(to) ? to : to.includes('@') && !to.includes('/') ? 'mailto:' + to : 'https://' + to);
});
const both = (tag, cls, l, r) => el('div', { class: 'row ' + cls }, el(tag, { class: 'left' }, ...rich(l)), el(tag, { class: 'right' }, ...rich(r)));
const picture = (src, alt, cls) => src ? el('img', { src, alt, class: cls }) : el('div', { class: 'empty ' + (cls || '') });

if (typeof CONTENT === 'undefined') {
  document.body.prepend(el('p', { class: 'problem' }, 'There is a small typing mistake in content.js, so the site cannot read it. Usually it is a missing comma or quote mark near your last change. Undo that change, save and refresh.'));
} else {

document.querySelector('.name').textContent = document.title = CONTENT.name;
for (const s of STARS) {
  const [x, y, w, h] = s.box, n = v => `calc(${v} * var(--n))`;
  const a = el('a', { href: '#' + s.id, style: `left:${n(x - 102)};top:${n(y - 228)};width:${n(w)};height:${n(h)}` },
    el('svg', { viewBox: s.box.join(' ') }, el('polygon', { points: s.points }), el('text', { x: s.label[0], y: s.label[1] }, s.text || s.id)));
  a.dataset.id = s.id;
  nav.append(a);
}

const all = CONTENT.works.flatMap(c => (c.artworks || []).map(a => ({ ...a, category: c.category, color: c.color })));
let redraw = null;

/* ---------- works map ---------- */
function worksPage(openName) {
  const map = el('div', { class: 'map' },
    el('svg', { class: 'orbit', viewBox: '0 0 857 184' }, el('ellipse', { cx: 428.5, cy: 92, rx: 428.5, ry: 92 })),
    el('span', { class: 'spot centre', style: '--x:1156;--y:602' }, 'works'));
  const spot = (e, p) => { e.style.setProperty('--x', p[0]); e.style.setProperty('--y', p[1]); };
  const groups = [], used = CONTENT.works.filter(c => c.place).map(c => c.place);

  for (const c of CONTENT.works) {
    // a category without a place goes to the emptiest part of the orbit
    let place = c.place;
    if (!place) {
      let best = -1;
      for (let i = 0; i < 24; i++) {
        const t = i * Math.PI / 12, p = [1084 + 428 * Math.cos(t), 599 + 92 * Math.sin(t)];
        const d = Math.min(9999, ...used.map(q => Math.hypot(p[0] - q[0], (p[1] - q[1]) * 2)));
        if (d > best) { best = d; place = p; }
      }
      used.push(place);
    }
    const button = el('a', { class: 'spot category', href: '#works/' + slug(c.category), 'aria-expanded': 'false' }, c.category);
    spot(button, place);
    const box = el('div', { class: 'group', style: c.color ? '--accent:' + c.color : null }), lines = el('svg', { class: 'lines' });
    const seen = new Set();
    const items = (c.artworks || []).map(a => {
      // a copied block still has the old place: ignore it so titles never overlap
      if (a.place && seen.has(String(a.place))) a = { ...a, place: null };
      if (a.place) seen.add(String(a.place));
      const e = el('a', { class: 'spot title', href: '#work/' + slug(a.title) }, a.title);
      if (a.place) spot(e, a.place);
      box.append(e);
      return { a, e };
    });
    box.append(lines);
    const g = { c, button, box, lines, items, place };
    groups.push(g);
    button.addEventListener('mouseenter', () => open(g));
    button.addEventListener('focus', () => open(g));
    button.addEventListener('click', ev => { ev.preventDefault(); open(g); });
    map.append(box, button);
  }

  function open(g) {
    for (const o of groups) {
      o.box.classList.toggle('open', o === g);
      o.button.setAttribute('aria-expanded', o === g);
    }
    history.replaceState(null, '', '#works/' + slug(g.c.category)); // so Back returns here
  }

  // find free spots for titles without a place, then draw the thin lines
  redraw = () => {
    const base = map.getBoundingClientRect(), u = innerWidth / 2000;
    if (innerWidth <= 820) return;
    const rect = e => { const r = e.getBoundingClientRect(); return { l: r.left - base.left, t: r.top - base.top, r: r.right - base.left, b: r.bottom - base.top }; };
    const fixed = [...map.querySelectorAll('.category, .centre')].map(rect);
    for (const g of groups) {
      const taken = [...fixed, ...g.items.filter(i => i.a.place).map(i => rect(i.e))];
      for (const i of g.items.filter(i => !i.a.place)) {
        const w = i.e.offsetWidth, h = i.e.offsetHeight;
        search: for (let ring = 0; ring < 30; ring++) for (let k = 0; k < 16; k++) {
          const t = k * Math.PI * 5 / 8 + ring;
          const x = g.place[0] + (130 + ring * 28) * Math.cos(t), y = g.place[1] + (60 + ring * 13) * Math.sin(t);
          const b = { l: x * u, t: y * u, r: x * u + w, b: y * u + h };
          if (x < 290 || b.r > 1950 * u || y < 300 || y > 960) continue;
          if (taken.some(o => b.l < o.r + 14 && b.r > o.l - 14 && b.t < o.b + 8 && b.b > o.t - 8)) continue;
          spot(i.e, [x, y + h / 2 / u]); taken.push(b);
          break search;
        }
      }
      g.lines.replaceChildren();
      for (const i of g.items) {
        const to = i.a.lineTo && g.items.find(j => flat(j.a.title) === flat(i.a.lineTo));
        if (!to) continue;
        const p = rect(i.e), q = rect(to.e), c = r => [(r.l + r.r) / 2, (r.t + r.b) / 2], [ax, ay] = c(p), [bx, by] = c(q);
        // stop short of both titles
        const cut = r => Math.min(((r.r - r.l) / 2 + 8) / (Math.abs(bx - ax) || 1e-6), ((r.b - r.t) / 2 + 8) / (Math.abs(by - ay) || 1e-6));
        const s = cut(p), e = 1 - cut(q);
        if (s < e) g.lines.append(el('line', { x1: ax + (bx - ax) * s, y1: ay + (by - ay) * s, x2: ax + (bx - ax) * e, y2: ay + (by - ay) * e }));
      }
    }
  };
  const start = groups.find(g => slug(g.c.category) === openName);
  if (start) open(start);
  return map;
}

/* ---------- other pages ---------- */
// the main picture, without the white space given in "crop" (% top, right, bottom, left)
function mainPicture(w, title) {
  if (!w.image) return picture('', title, 'main-image');
  const [t, r, b, l] = [0, 1, 2, 3].map(i => Math.min(49, Math.max(0, Number(w.crop?.[i]) || 0)) / 100);
  const img = picture(w.image, title), frame = el('div', { class: 'main-image frame' }, img);
  frame.style.setProperty('--size', Math.min(120, Math.max(10, Number(w.size) || 100)) / 100);
  img.style.cssText = `width:${100 / (1 - l - r)}%;height:${100 / (1 - t - b)}%;left:${-100 * l / (1 - l - r)}%;top:${-100 * t / (1 - t - b)}%`;
  img.onload = () => frame.style.setProperty('--ratio', img.naturalWidth * (1 - l - r) / (img.naturalHeight * (1 - t - b)));
  return frame;
}
function artworkPage(id) {
  const w = all.find(a => slug(a.title) === id);
  if (!w) return worksPage();
  const title = flat(w.title), views = w.installationViews || [];
  return el('div', { class: 'columns artwork', style: w.color ? '--accent:' + w.color : null },
    both('h1', '', title, w.koreanTitle),
    both('p', 'caption', w.captionLeft, w.captionRight),
    mainPicture(w, title),
    w.textLeft || w.textRight ? both('p', 'about', w.textLeft, w.textRight) : null,
    views.length ? both('h2', 'views-title', 'installation view', '전시 전경') : null,
    views.length ? el('div', { class: 'views' }, ...views.map(v => picture(v, title + ', installation view'))) : null);
}
function textPage(cls, left, right) {
  const col = (side, [heading, title, text]) => el('div', { class: side },
    el('h1', {}, heading || ''), el('h2', {}, ...rich(title)), el('p', {}, ...(Array.isArray(text) ? text : rich(text))));
  return el('div', { class: 'columns text ' + cls }, el('div', { class: 'row' }, col('left', left), right ? col('right', right) : null));
}
const sides = (cls, c) => textPage(cls, [c.headingLeft, c.titleLeft, c.textLeft], [c.headingRight, c.titleRight, c.textRight]);
const PAGES = {
  works: worksPage,
  work: artworkPage,
  statement: () => sides('statement', CONTENT.statement),
  cv: () => sides('cv', CONTENT.cv),
  contact: () => textPage('contact', [CONTENT.contact.heading, '', CONTENT.contact.lines.map(c => c.link
    ? link(c.text, c.link)
    : el('span', {}, c.text))]),
};

function show() {
  let [page, id] = location.hash.slice(1).split('/');
  try { id = id && decodeURIComponent(id); } catch { id = ''; }
  redraw = null;
  main.replaceChildren(...(PAGES[page] ? [PAGES[page](id)] : []));
  for (const a of nav.children) {
    if (a.dataset.id === (page === 'work' ? 'works' : page)) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  scrollTo(0, 0);
  redraw?.();
}
addEventListener('hashchange', show);
addEventListener('resize', () => redraw?.());
document.fonts?.ready.then(() => redraw?.());
document.fonts?.addEventListener('loadingdone', () => redraw?.());
show();
}
}
