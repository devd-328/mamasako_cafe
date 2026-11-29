// shortcut: images are hot-linked from the live mamasako.pk; copy them to the new host before launch
const U = 'https://mamasako.pk/wp-content/uploads/';
const pic = f => /^https?:/.test(f) ? f : U + (f.includes('/') ? f : '2025/11/' + f);
const LOGO = pic('Yellow-and-Black-Circles-Arts-and-Crafts-Creative-Agency-Logo-e1763466866479.png');
const HERO = pic('2026/02/Untitled-design-12-2.webp');
const COOKIE_IMG = pic('Untitled-design-16-300x300.png');
const WHATSAPP = '923369306306';

// shortcut: points at the local Docker Supabase for the client demo; swap in the hosted project URL + publishable key before launch
const SUPABASE_URL = 'http://127.0.0.1:55321';
const SUPABASE_KEY = 'sb_publishable_ACJWlzQHlZjBrEguHvfOxg_3BJgxAaH'; // publishable key: safe in the browser, RLS guards the data
const api = (path, opts = {}) => fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
  ...opts, signal: AbortSignal.timeout(5000),
  headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
}).then(r => r.ok ? r.json() : Promise.reject(new Error('Supabase ' + r.status)));

// Built-in copy of mamasako.pk/menu, used when the database can't be reached: [name, description, price PKR, image].
// `coffee` categories earn the free cookie. The database (supabase/seed.sql) was generated from this.
let MENU = [
  { id: 'hot', name: 'Hot Coffee', coffee: true, items: [
    ['Lotus Latte', 'Latte with Lotus Biscoff flavour.', 630, 'Gemini_Generated_Image_doxifjdoxifjdoxi-300x300.png'],
    ['Nutella Latte', 'Coffee with Nutella and milk.', 750, 'Gemini_Generated_Image_dgxbpudgxbpudgxb-300x300.png'],
    ['Tiramisu Latte', 'Coffee with tiramisu flavour.', 750, 'WhatsApp-Image-2025-11-18-at-1.40.41-PM-2-300x300.jpeg'],
    ['Pistachio Latte', 'Latte with pistachio flavour.', 750, 'WhatsApp-Image-2025-11-18-at-1.40.40-PM-3-300x300.jpeg'],
    ['Spanish Latte', 'Espresso with condensed milk.', 650, 'WhatsApp-Image-2025-11-18-at-1.40.40-PM-300x300.jpeg'],
    ['Caramel Macchiato', 'Layered espresso, milk and caramel drizzle.', 650, '14-300x300.jpg'],
    ['Mocha', 'Coffee with chocolate and milk.', 650, 'Gemini_Generated_Image_ol4wsdol4wsdol4w-1-300x300.png'],
    ['Hot Chocolate', 'Steamed milk and cocoa.', 650, '15-300x300.jpg'],
    ['Affogato', 'Espresso over vanilla ice cream.', 650, 'WhatsApp-Image-2025-11-21-at-6.03.05-PM-300x300.jpeg'],
    ['Latte', 'Espresso with steamed milk.', 630, 'WhatsApp-Image-2025-11-18-at-1.40.40-PM-300x300.jpeg'],
    ['Cappuccino', 'Espresso, airy foam and steamed milk.', 630, 'Gemini_Generated_Image_dvgk36dvgk36dvgk-300x300.png'],
    ['Flat White', 'Espresso with velvety milk.', 590, 'WhatsApp-Image-2025-11-18-at-1.40.39-PM-2-300x300.jpeg'],
    ['Macchiato', 'Rich espresso marked with silky milk.', 590, 'WhatsApp-Image-2025-11-18-at-1.40.40-PM-1-300x300.jpeg'],
    ['Cortado', 'Espresso with equal steamed milk.', 590, 'WhatsApp-Image-2025-11-18-at-1.40.39-PM-300x300.jpeg'],
    ['Americano', 'Espresso with added hot water.', 560, 'Gemini_Generated_Image_dho6o8dho6o8dho6-300x300.png'],
    ['Espresso (Double)', 'Double shot, bold and intense.', 590, 'Gemini_Generated_Image_1uao141uao141uao-300x300.png'],
    ['Espresso (Single)', 'Strong, rich single shot.', 460, 'Gemini_Generated_Image_1uao141uao141uao-300x300.png'],
  ]},
  { id: 'cold', name: 'Cold Coffee', coffee: true, items: [
    ['Iced Pistachio Latte', 'Iced coffee with pistachio.', 850, '32-300x300.jpg'],
    ['Iced Tiramisu Latte', 'Iced coffee with tiramisu taste.', 750, 'Gemini_Generated_Image_wk599gwk599gwk59-300x300.png'],
    ['Nutella Iced Latte', 'Iced latte with Nutella.', 750, 'Gemini_Generated_Image_9vzsz09vzsz09vzs-300x300.png'],
    ['Lotus Iced Latte', 'Iced coffee with Lotus syrup.', 750, '27-300x300.jpg'],
    ['Iced Mocha', 'Icy coffee and chocolate, cool and rich.', 690, 'Iced-Mocha-300x300.png'],
    ['Iced Chocolate', 'Smooth chilled chocolate over ice.', 650, '33-300x300.jpg'],
    ['Iced Spanish Latte', 'Iced coffee with condensed milk.', 650, '30-300x300.jpg'],
    ['Iced Caramel Latte', 'Iced coffee with caramel.', 650, '29-300x300.jpg'],
    ['Iced French Hazelnut Latte', 'Iced latte with hazelnut syrup.', 650, '24-300x300.jpg'],
    ['Iced French Vanilla Latte', 'Iced latte with vanilla syrup.', 650, '29-300x300.jpg'],
    ['Iced Cappuccino', 'Iced coffee with milk foam.', 650, '28-300x300.jpg'],
    ['Iced Latte', 'Chilled espresso with milk and ice.', 650, '30-300x300.jpg'],
    ['Iced Americano', 'Chilled espresso with water.', 550, 'Gemini_Generated_Image_ndqtcandqtcandqt-300x300.png'],
  ]},
  { id: 'frappes', name: 'Frappes', coffee: true, items: [
    ['Mamasako Signature Frappe', 'Our exclusive house blend. Made nowhere else.', 950, '13-300x300.jpg'],
    ['Pistachio Frappe', 'Nutty, smooth pistachio coffee frappe.', 950, '16-300x300.jpg'],
    ['Tiramisu Frappe', 'Dessert-style, cocoa and espresso.', 950, 'Gemini_Generated_Image_yao6edyao6edyao6-300x300.png'],
    ['Iced Chocolate Frappe', 'Chilled chocolate milk, blended.', 790, 'Mamasako-Menu-Images-3-300x300.png'],
    ['Nutella Frappe', 'Blended ice with Nutella creaminess.', 790, 'Mamasako-Menu-Images-3-300x300.png'],
    ['Lotus Frappe', 'Caramelised Biscoff, icy and smooth.', 790, '21-300x300.jpg'],
    ['Mocha Frappe', 'Chocolate espresso, icy and smooth.', 740, '17-300x300.jpg'],
    ['Strawberry Frappe', 'Creamy, bright and sweet.', 690, '20-300x300.jpg'],
    ['Spanish Frappe', 'Sweet, creamy, condensed-milk flavour.', 690, '18-300x300.jpg'],
    ['Caramel Frappe', 'Buttery sweet caramel blend.', 690, '22-300x300.jpg'],
    ['Cappuccino Frappe', 'Bold and creamy with cappuccino notes.', 690, 'Gemini_Generated_Image_ea8et9ea8et9ea8e-300x300.png'],
    ['Hazelnut Frappe', 'Nutty, aromatic hazelnut.', 690, 'Gemini_Generated_Image_fd9ad5fd9ad5fd9a-300x300.png'],
    ['Vanilla Frappe', 'Sweet, silky vanilla.', 690, '19-300x300.jpg'],
    ['Plain Latte Frappe', 'Smooth, balanced milk and espresso.', 690, 'Gemini_Generated_Image_qz0yfeqz0yfeqz0y-300x300.png'],
  ]},
  { id: 'shakes', name: 'Shakes', items: [
    ['Salted Chocolate Shake', 'Decadent salted chocolate.', 790, '2026/02/Untitled-design-4.png'],
    ['Chocolate Chip Cookie Shake', 'A cookie, in a shake.', 790, '2026/02/Untitled-design-4.png'],
  ]},
  { id: 'sicilian', name: 'Sicilian Specials', instore: true, items: [
    ['Granita di Caffè', 'Icy Sicilian slush of sweetened espresso.', 1200, '11-300x300.jpg'],
    ['Caffè Leccese', 'Espresso over ice with sweet almond.', 1000, '9-300x300.jpg'],
    ['Caffè Shakerato', 'Espresso shaken over ice, frothy and smooth.', 1000, '6-300x300.jpg'],
    ['Mezzo Freddo', 'Iced espresso under cold milk froth.', 1000, '7-300x300.jpg'],
  ]},
  { id: 'tea', name: 'Moroccan Tea', instore: true, items: [
    ['Original Mint Tea', 'Imported gunpowder tea and fresh mint.', 500, '5-300x300.jpg'],
    ['Cardamom Mint Tea', 'Mint tea with soft cardamom.', 550, '2-300x300.jpg'],
    ['Cinnamon Mint Tea', 'Mint tea with a warm hint of cinnamon.', 550, '8-300x300.jpg'],
    ['Clove Mint Tea', 'A bold blend with clove.', 550, '4-300x300.jpg'],
    ['Anise Seed Mint Tea', 'A soothing infusion with anise.', 550, '3-300x300.jpg'],
  ]},
  { id: 'cookies', name: 'Cookies', items: [
    ['Single Cookie', 'Freshly baked, any flavour.', 250, 'Untitled-design-16-300x300.png'],
    ['Cookie Pack (6)', 'Double Choc, Choc Chip, Coffee, Funfetti, Coconut, Cinnamon.', 1000, '39-1-300x300.png'],
  ]},
];
let POPULAR = ['frappes:Mamasako Signature Frappe', 'cold:Lotus Iced Latte', 'hot:Pistachio Latte', 'frappes:Tiramisu Frappe', 'cold:Iced Spanish Latte', 'cookies:Cookie Pack (6)'];

// Live menu from the database; on any failure the built-in menu stays and orders go to WhatsApp only.
let ONLINE = false;
if (document.body.dataset.page !== 'story') try {
  const cats = await api('categories?select=*,items(*)&order=sort&items.order=sort');
  MENU = cats.filter(c => c.items.length).map(c => ({ id: c.id, name: c.name, coffee: c.coffee, instore: c.instore,
    items: c.items.map(i => [i.name, i.description, i.price, i.image_url, i.id]) }));
  POPULAR = cats.flatMap(c => c.items.filter(i => i.popular).map(i => c.id + ':' + i.name));
  ONLINE = true;
} catch (err) { console.warn('Using built-in menu:', err.message); }

const pkr = n => '₨ ' + n.toLocaleString('en-US');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

const ITEMS = new Map();
MENU.forEach(cat => cat.items.forEach(([name, desc, price, file, dbId]) => {
  const id = cat.id + ':' + name;
  ITEMS.set(id, { id, name, desc, price, img: pic(file), cat, dbId });
}));

// ---------- Cart (kept in this browser so it survives page changes) ----------
const KEY = 'mamasako-cart';
const cart = new Map((() => {
  try { return (JSON.parse(localStorage.getItem(KEY)) || []).filter(([id, q]) => ITEMS.has(id) && q > 0); }
  catch { return []; }
})());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify([...cart])); } catch {} };
function totals() {
  let count = 0, total = 0, coffees = 0;
  cart.forEach((q, id) => {
    const it = ITEMS.get(id);
    count += q; total += q * it.price;
    // shortcut: every drink in a `coffee` category earns a cookie (incl. Hot Chocolate); confirm the rule with the client
    if (it.cat.coffee) coffees += q;
  });
  return { count, total, coffees };
}

// ---------- Shared layout: header, tab bar, footer, floating UI ----------
const page = document.body.dataset.page;
const NAV = [['index.html', 'Home', 'home', 'i-home'], ['menu.html', 'Menu', 'menu', 'i-cup'], ['story.html', 'Our Story', 'story', 'i-book'], ['cart.html', 'My Cart', 'cart', 'i-cart']];
const cur = key => key === page ? ' aria-current="page"' : '';
document.body.insertAdjacentHTML('afterbegin', `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-cart" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2M10 21h.01M17 21h.01"/></symbol>
  <symbol id="i-home" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4Z"/></symbol>
  <symbol id="i-cup" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Zm12 1h1.5a2.5 2.5 0 0 1 0 5H16M8 3v3m4-3v3"/></symbol>
  <symbol id="i-book" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Zm0 16V5m4 0h7"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm9 2-4-4"/></symbol>
  <symbol id="i-wa" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></symbol>
</svg>
<header class="site-header">
  <div class="wrap hdr">
    <nav aria-label="Main">${NAV.slice(0, 3).map(([h, t, k]) => `<a href="${h}"${cur(k)}>${t}</a>`).join('')}</nav>
    <a class="brand" href="index.html"><img src="${LOGO}" alt="Mamasako Coffee &amp; Cookie" width="138" height="138"></a>
    <div class="hdr-right">
      <a class="pill" href="https://wa.me/${WHATSAPP}"><svg><use href="#i-wa"/></svg><span><small>Delivery</small><span class="num">0336 9306306</span></span></a>
      <a class="cart-btn" href="cart.html" aria-label="My cart"><svg><use href="#i-cart"/></svg><span class="badge-count" data-count></span></a>
    </div>
  </div>
</header>`);
document.body.insertAdjacentHTML('beforeend', `
<footer class="site-footer">
  <div class="wrap">
    <div class="cols">
      <div><img src="${LOGO}" alt=""><p>Born in Sicily, perfected in London, shared with Karachi. A free cookie with every cup.</p></div>
      <div><h3>Visit</h3><p><span class="todo">Address and hours: to confirm</span></p><a href="https://wa.me/${WHATSAPP}">WhatsApp 0336 9306306</a></div>
      <div><h3>Explore</h3>${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a href="https://www.instagram.com/mamasako_coffee/">Instagram</a></div>
    </div>
    <p class="legal">© Mamasako Coffee &amp; Cookie, Karachi</p>
  </div>
</footer>
<nav class="tabbar" aria-label="Quick">${NAV.map(([h, t, k, i]) => `<a href="${h}"${cur(k)}><svg><use href="#${i}"/></svg>${t}${k === 'cart' ? '<span class="badge-count" data-count></span>' : ''}</a>`).join('')}</nav>
${page === 'cart' ? '' : `<a class="cartpill" href="cart.html" data-pill><b data-count-plain>0</b>View cart <span class="t" data-total>₨ 0</span></a>`}
<a class="wa-fab" href="https://wa.me/${WHATSAPP}" aria-label="Chat on WhatsApp"><svg><use href="#i-wa"/></svg></a>
<div class="toast" role="status" aria-live="polite" data-toast></div>`);

// ---------- Cards ----------
const qtyHTML = it => {
  if (it.cat.instore) return `<span class="instore-only">Order<br>at the café</span>`;
  const q = cart.get(it.id) || 0;
  return q
    ? `<div class="stepper"><button type="button" data-dec="${esc(it.id)}" aria-label="Remove one ${esc(it.name)}">−</button><span>${q}</span><button type="button" data-inc="${esc(it.id)}" aria-label="Add one more ${esc(it.name)}">+</button></div>`
    : `<button class="add" type="button" data-inc="${esc(it.id)}" aria-label="Add ${esc(it.name)} to cart">+</button>`;
};
const card = it => `
  <article class="item" data-id="${esc(it.id)}" data-name="${esc(it.name.toLowerCase())}">
    <div class="item-art">${it.cat.instore ? '<span class="tag">In store</span>' : ''}<img src="${esc(it.img)}" alt="${esc(it.name)}" loading="lazy" width="300" height="300"></div>
    <h3>${esc(it.name)}</h3>
    <p>${esc(it.desc)}</p>
    <div class="item-foot"><span class="price">${pkr(it.price)}</span><div class="qty">${qtyHTML(it)}</div></div>
  </article>`;

// ---------- Cart actions ----------
let toastTimer;
function toast(msg) {
  const t = $('[data-toast]');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}
function setQty(id, q) {
  const it = ITEMS.get(id);
  if (!it || it.cat.instore) return;
  q > 0 ? cart.set(id, q) : cart.delete(id);
  save();
  $$(`.item[data-id="${CSS.escape(id)}"] .qty`).forEach(el => {
    el.innerHTML = qtyHTML(it);
    el.firstElementChild?.classList.add('pop');
  });
  refresh();
}
function refresh() {
  const { count, total } = totals();
  $$('[data-count]').forEach(el => { el.textContent = count; el.toggleAttribute('data-zero', !count); });
  $$('[data-count-plain]').forEach(el => el.textContent = count);
  $$('[data-total]').forEach(el => el.textContent = pkr(total));
  $('[data-pill]')?.classList.toggle('show', count > 0);
  renderCartPage();
}
document.addEventListener('click', e => {
  const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]'), rm = e.target.closest('[data-remove]');
  if (inc) {
    const id = inc.dataset.inc, first = !cart.has(id);
    setQty(id, (cart.get(id) || 0) + 1);
    if (first) toast(`${ITEMS.get(id).name} added to cart`);
  }
  if (dec) setQty(dec.dataset.dec, (cart.get(dec.dataset.dec) || 0) - 1);
  if (rm) setQty(rm.dataset.remove, 0);
});

// ---------- Home ----------
if (page === 'home') {
  $('[data-popular]').innerHTML = POPULAR.map(id => card(ITEMS.get(id))).join('');
  $('[data-tiles]').innerHTML = MENU.map(c => `
    <a class="tile" href="menu.html#${esc(c.id)}"><img src="${esc(pic(c.items[0][3]))}" alt="" loading="lazy"><b>${esc(c.name)}</b><small>${c.items.length} items${c.instore ? ' · in store' : ''}</small></a>`).join('');
  $$('[data-hero-bg]').forEach(el => el.style.backgroundImage = `url("${HERO}")`);

  const slidesEl = $('.slides'), slides = slidesEl.querySelectorAll('.slide'), dots = slidesEl.querySelectorAll('.dots button');
  let current = 0, paused = false;
  const go = i => {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, j) => { s.classList.toggle('active', j === current); s.inert = j !== current; });
    dots.forEach((d, j) => d.setAttribute('aria-current', j === current));
    slidesEl.dataset.slide = current;
  };
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  ['mouseenter', 'focusin'].forEach(ev => slidesEl.addEventListener(ev, () => paused = true));
  ['mouseleave', 'focusout'].forEach(ev => slidesEl.addEventListener(ev, () => paused = false));
  go(0);
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches) setInterval(() => { if (!paused && !document.hidden) go(current + 1); }, 5500);
}

// ---------- Menu ----------
if (page === 'menu') {
  $('[data-menu]').innerHTML = MENU.map(cat => `
    <section class="cat" id="${esc(cat.id)}">
      <div class="cat-head"><h2>${esc(cat.name)}</h2>${cat.instore ? '<span class="note">In store only</span>' : ''}</div>
      <div class="grid">${cat.items.map(([n]) => card(ITEMS.get(cat.id + ':' + n))).join('')}</div>
    </section>`).join('');
  const tabsNav = $('[data-tabs]');
  tabsNav.innerHTML = MENU.map(c => `<a href="#${esc(c.id)}">${esc(c.name)}</a>`).join('');
  const tabs = tabsNav.querySelectorAll('a');
  const spy = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    tabs.forEach(t => {
      const on = t.hash === '#' + en.target.id;
      t.classList.toggle('active', on);
      if (on) tabsNav.scrollTo({ left: t.offsetLeft - tabsNav.clientWidth / 2 + t.clientWidth / 2, behavior: 'smooth' });
    });
  }), { rootMargin: '-35% 0px -60% 0px' });
  $$('.cat').forEach(s => spy.observe(s));
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });

  $('[data-search]').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    let any = false;
    $$('.cat').forEach(sec => {
      let shown = 0;
      sec.querySelectorAll('.item').forEach(it => { const hit = it.dataset.name.includes(q); it.hidden = !hit; shown += hit; });
      sec.hidden = !shown;
      any ||= shown > 0;
    });
    $('[data-nomatch]').hidden = any;
  });
}

// ---------- My Cart ----------
function renderCartPage() {
  const box = $('[data-cart-page]');
  if (!box) return;
  const { count, total, coffees } = totals();
  if (!count) {
    box.innerHTML = `<div class="panel empty-cart" style="grid-column:1/-1">
      <img src="${COOKIE_IMG}" alt=""><h2>Your cart is empty</h2>
      <p>A free cookie is waiting for your first coffee.</p><a class="btn" href="menu.html">Browse the menu</a></div>`;
    return;
  }
  const lines = [...cart].map(([id, q]) => {
    const it = ITEMS.get(id);
    return `<div class="cline"><img src="${it.img}" alt="">
      <div><b>${esc(it.name)}</b><small>${pkr(it.price)} each</small><div class="qty" style="margin-top:8px">${qtyHTML(it)}</div></div>
      <div class="right"><span class="line-total">${pkr(q * it.price)}</span><button class="remove" type="button" data-remove="${esc(id)}">Remove</button></div></div>`;
  }).join('');
  const list = box.querySelector('[data-lines]');
  if (list) {
    // keep the form (and anything typed in it) — only redraw the list and totals
    list.innerHTML = lines;
    box.querySelector('[data-free]').outerHTML = freeHTML(coffees);
    box.querySelector('[data-sub]').textContent = pkr(total);
    box.querySelector('[data-grand]').textContent = pkr(total);
    return;
  }
  box.innerHTML = `
    <section class="panel"><h2>Your order</h2><div data-lines>${lines}</div>
      <p style="margin-top:14px"><a class="link-arrow" href="menu.html">+ Add more items</a></p></section>
    <aside class="panel summary">
      <h2>Checkout</h2>
      ${freeHTML(coffees)}
      <form class="form" data-checkout novalidate>
        <div class="seg" role="radiogroup" aria-label="Order type">
          <label><input type="radio" name="mode" value="Delivery" checked>Delivery</label>
          <label><input type="radio" name="mode" value="Pick-up">Pick-up</label>
        </div>
        <div><label for="f-name">Your name</label><input class="field" id="f-name" name="name" autocomplete="name"></div>
        <div><label for="f-phone">Phone</label><input class="field" id="f-phone" name="phone" type="tel" autocomplete="tel" placeholder="03xx xxxxxxx"></div>
        <div data-addr><label for="f-addr">Delivery address</label><input class="field" id="f-addr" name="address" autocomplete="street-address" placeholder="House, street, block / society"></div>
        <div><label for="f-note">Note (optional)</label><input class="field" id="f-note" name="note" placeholder="Less sugar, extra shot…"></div>
        <div>
          <div class="sum-row"><span>Subtotal</span><span data-sub>${pkr(total)}</span></div>
          <div class="sum-row"><span>Delivery</span><span>Confirmed on WhatsApp</span></div>
          <div class="sum-row total"><span>Total</span><span data-grand>${pkr(total)}</span></div>
        </div>
        <button class="btn block" type="submit"><svg><use href="#i-wa"/></svg> Place order on WhatsApp</button>
        <p class="fine">Your order opens in WhatsApp, ready to send to Mamasako.</p>
      </form>
    </aside>`;
  const form = box.querySelector('[data-checkout]');
  const addr = box.querySelector('[data-addr]');
  form.addEventListener('change', () => { addr.hidden = form.mode.value !== 'Delivery'; });
  form.addEventListener('input', e => { e.target.removeAttribute('aria-invalid'); e.target.parentNode.querySelector('.err')?.remove(); });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    form.querySelectorAll('.err').forEach(x => x.remove());
    const v = Object.fromEntries(new FormData(form));
    const problems = [];
    if (!v.name.trim()) problems.push(['name', 'Enter your name']);
    if (!/^\+?[\d\s-]{10,15}$/.test(v.phone.trim())) problems.push(['phone', 'Enter a valid phone number']);
    if (v.mode === 'Delivery' && !v.address.trim()) problems.push(['address', 'Enter your delivery address']);
    problems.forEach(([n, msg]) => {
      form[n].setAttribute('aria-invalid', 'true');
      form[n].insertAdjacentHTML('afterend', `<p class="err">${msg}</p>`);
    });
    if (problems.length) { form[problems[0][0]].focus(); return; }
    const btn = form.querySelector('[type=submit]');
    if (btn.disabled) return;
    btn.disabled = true;
    const win = window.open('', '_blank'); // opened before the await so popup blockers still allow it
    let orderNo;
    // A failed save must not lose the order: WhatsApp still opens, just without an order number.
    if (ONLINE) try {
      orderNo = await api('rpc/place_order', { method: 'POST', body: JSON.stringify({
        p_mode: v.mode, p_name: v.name, p_phone: v.phone, p_note: v.note,
        p_address: v.mode === 'Delivery' ? v.address : '',
        p_lines: [...cart].map(([id, qty]) => ({ item_id: ITEMS.get(id).dbId, qty })),
      }) });
    } catch (err) { console.warn('Order not saved:', err.message); }
    btn.disabled = false;
    const link = orderLink(v, orderNo);
    if (win) { win.opener = null; win.location = link; } else location.href = link;
  });
}
const freeHTML = n => n
  ? `<div class="free" data-free><img src="${COOKIE_IMG}" alt="">+ ${n} free cookie${n > 1 ? 's' : ''} with your coffee${n > 1 ? 's' : ''}</div>`
  : `<div data-free hidden></div>`;
function orderLink(v, orderNo) {
  const { total, coffees } = totals();
  const msg = [
    `Hi Mamasako! New ${v.mode.toLowerCase()} order${orderNo ? ' #' + orderNo : ''}:`, '',
    ...[...cart].map(([id, q]) => `${q} × ${ITEMS.get(id).name} (${pkr(q * ITEMS.get(id).price)})`), '',
    `Subtotal: ${pkr(total)}`,
    coffees && `Plus ${coffees} free cookie${coffees > 1 ? 's' : ''}`,
    `Name: ${v.name.trim()}`, `Phone: ${v.phone.trim()}`,
    v.mode === 'Delivery' && `Address: ${v.address.trim()}`,
    v.note.trim() && `Note: ${v.note.trim()}`,
  ].filter(l => l !== false && l !== 0 && l !== undefined).join('\n');
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

refresh();

// ---------- Cards rise in as they scroll into view ----------
if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const reveal = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    el.style.transitionDelay = ([...el.parentNode.children].indexOf(el) % 4) * 70 + 'ms';
    el.classList.remove('pre');
    el.addEventListener('transitionend', () => { el.style.transitionDelay = ''; }, { once: true });
    reveal.unobserve(el);
  }), { rootMargin: '0px 0px -8% 0px' });
  // only cards starting below the fold animate, so nothing already on screen can stay hidden
  $$('.grid .item, .row .item, .tile').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('pre');
    reveal.observe(el);
  });
}
