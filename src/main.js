import '@fontsource/cormorant-garamond/400.css'; import '@fontsource/cormorant-garamond/500.css'; import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/cormorant-garamond/400-italic.css'; import '@fontsource/cormorant-garamond/500-italic.css';
import '@fontsource/jost/300.css'; import '@fontsource/jost/400.css'; import '@fontsource/jost/500.css'; import '@fontsource/jost/600.css';
import '@fontsource/pinyon-script/400.css';
import './style.css';
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'; import Lenis from 'lenis';
import { COLORS, COLOR_NAMES, CATEGORIES, ORIGINS, PRODUCTS, ORIGIN_CARDS, SHOP_COLORS, inr } from './data.js';
import { drawSaree } from './art.js';
import { initHero } from './hero.js';
import { sfx } from './audio.js';

gsap.registerPlugin(ScrollTrigger);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const qs = new URLSearchParams(location.search);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer:fine)').matches;
const dev = qs.get('section');

// ── lazy procedural photography (draws when near the viewport) ──────────────
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return; io.unobserve(e.target); const o = e.target._art; if (o) drawSaree(e.target, o);
}), { rootMargin: '600px 0px' });
const art = (cv, o) => { cv._art = o; cv.width = 8; cv.height = 8; io.observe(cv); return cv; };
const mk = (o) => art(document.createElement('canvas'), o);
let seedN = 1;

// ── state ───────────────────────────────────────────────────────────────────
const F = { q: '', cats: new Set(), colors: new Set(), max: 22000, origin: null, all: false };
let bag = {}; try { bag = JSON.parse(localStorage.getItem('hl_bag') || '{}'); } catch { bag = {}; }

// ── catalog top strip + promo ───────────────────────────────────────────────
[['Pink', 'Pink', 'floral'], ['Orange', 'Coral', 'buti'], ['Purple', 'Purple', 'jaal'], ['Yellow', 'Yellow', 'buti']].forEach(([c, label, st], i) => {
  const d = document.createElement('a'); d.className = 'strip-c'; d.href = '#grid';
  d.append(mk({ color: c, style: st, seed: 40 + i }));
  d.insertAdjacentHTML('beforeend', `<span><b>${label}</b>Handloom sarees</span>`);
  d.addEventListener('click', (e) => { e.preventDefault(); setColorFilter(c); });
  $('#catStrip').append(d);
});
const promoTxt = ['Free shipping across India', 'Silk Mark certified', 'Festive edit · extra ₹500 off above ₹10,000', 'Free blouse stitching on bridal orders', 'Easy 7-day exchange'];
$('#promoTrack').innerHTML = [...promoTxt, ...promoTxt, ...promoTxt, ...promoTxt].map((t) => `<span>${t}</span>`).join('');

// ── product card ────────────────────────────────────────────────────────────
function card(p, startColor) {
  let ci = Math.max(0, p.colors.indexOf(startColor));
  const el = document.createElement('article'); el.className = 'card';
  el.innerHTML = `<div class="card-media">${p.tag ? `<span class="tag">${p.tag}</span>` : ''}<button class="quick" aria-label="Add ${p.name} to bag">Quick add</button></div>
  <div><h3>${p.name}</h3><p class="meta">${p.cat} · ${p.origin}</p></div>
  <div class="card-foot"><span class="price">${inr(p.price)}</span><div class="sw">${p.colors.map((c, i) => `<button class="${i === ci ? 'on' : ''}" style="--c:${COLORS[c].hex}" data-i="${i}" aria-label="${c}" title="${c}"></button>`).join('')}</div></div>`;
  const media = $('.card-media', el), cv = document.createElement('canvas'); media.prepend(cv);
  const o = () => ({ color: p.colors[ci], style: p.style, seed: p.id * 7 + ci, w: 420, h: 560 });
  art(cv, o());
  $$('.sw button', el).forEach((b) => b.addEventListener('click', () => {
    ci = +b.dataset.i; $$('.sw button', el).forEach((x) => x.classList.toggle('on', x === b)); sfx.rustle(.8);
    gsap.to(cv, { opacity: 0, duration: .18, onComplete: () => { drawSaree(cv, o()); gsap.to(cv, { opacity: 1, duration: .4 }); } });
  }));
  $('.quick', el).addEventListener('click', () => addBag(p, p.colors[ci], cv));
  el.addEventListener('pointerenter', () => sfx.rustle(.5));
  return el;
}

// ── filters ─────────────────────────────────────────────────────────────────
$('#fCat').innerHTML = CATEGORIES.map((c) => `<label class="chk"><input type="checkbox" value="${c}"><i></i>${c}<em>${PRODUCTS.filter((p) => p.cat === c).length}</em></label>`).join('');
$('#fColor').innerHTML = COLOR_NAMES.map((c) => `<button class="dot" data-c="${c}" style="--c:${COLORS[c].hex}" aria-label="${c}" title="${c}"></button>`).join('');
$('#fOrigin').innerHTML = ORIGINS.map((o) => `<button class="pill" data-o="${o}">${o}</button>`).join('');
const passes = (p) => (!F.q || (p.name + p.cat + p.origin + p.colors.join(' ')).toLowerCase().includes(F.q)) && (!F.cats.size || F.cats.has(p.cat)) && (!F.colors.size || p.colors.some((c) => F.colors.has(c))) && p.price <= F.max && (!F.origin || p.origin === F.origin);
function render(animate = true) {
  const list = PRODUCTS.filter(passes), active = F.q || F.cats.size || F.colors.size || F.origin || F.max < 22000;
  const shown = F.all || active ? list : list.slice(0, 8);
  const g = $('#productGrid'); g.innerHTML = '';
  if (!shown.length) g.innerHTML = '<p class="empty">No sarees match — try loosening a filter.</p>';
  shown.forEach((p) => g.append(card(p, [...F.colors].find((c) => p.colors.includes(c)))));
  $('#rCount').textContent = `Showing ${shown.length} of ${PRODUCTS.length} sarees`;
  $('#moreBtn').parentElement.style.display = (!F.all && !active && list.length > 8) ? '' : 'none';
  const n = F.cats.size + F.colors.size + (F.origin ? 1 : 0) + (F.max < 22000 ? 1 : 0) + (F.q ? 1 : 0); $('#fCount').textContent = n ? `(${n})` : '';
  $('#fPriceOut').textContent = F.max < 22000 ? 'up to ' + inr(F.max) : '';
  if (animate && !reduced) gsap.from(g.children, { y: 36, opacity: 0, duration: .8, stagger: .05, ease: 'power3.out', clearProps: 'all' });
  ScrollTrigger.refresh();
}
$('#fCat').addEventListener('change', (e) => { e.target.checked ? F.cats.add(e.target.value) : F.cats.delete(e.target.value); sfx.tick(); render(); });
$('#fColor').addEventListener('click', (e) => { const b = e.target.closest('.dot'); if (!b) return; const c = b.dataset.c; F.colors.has(c) ? F.colors.delete(c) : F.colors.add(c); b.classList.toggle('on'); sfx.tick(); render(); });
$('#fOrigin').addEventListener('click', (e) => { const b = e.target.closest('.pill'); if (!b) return; F.origin = F.origin === b.dataset.o ? null : b.dataset.o; $$('#fOrigin .pill').forEach((x) => x.classList.toggle('on', x.dataset.o === F.origin)); sfx.tick(); render(); });
$('#fPrice').addEventListener('input', (e) => { F.max = +e.target.value; });
$('#fPrice').addEventListener('change', () => render());
$('#fQ').addEventListener('input', (e) => { F.q = e.target.value.trim().toLowerCase(); render(false); });
$('#fClear').addEventListener('click', clearFilters);
function clearFilters() {
  Object.assign(F, { q: '', max: 22000, origin: null }); F.cats.clear(); F.colors.clear();
  $('#fQ').value = ''; $('#fPrice').value = 22000; $$('#fCat input').forEach((i) => (i.checked = false)); $$('.dot.on,.pill.on').forEach((x) => x.classList.remove('on')); render();
}
$('#moreBtn').addEventListener('click', () => { F.all = true; render(); });
$('#filterToggle').addEventListener('click', (e) => { const o = $('#filters').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); setTimeout(() => ScrollTrigger.refresh(), 700); });
$('#searchBtn').addEventListener('click', () => { go('grid'); setTimeout(() => $('#fQ').focus({ preventScroll: true }), 900); });
function setColorFilter(c) { clearFilters(); F.colors.add(c); $(`.dot[data-c="${c}"]`)?.classList.add('on'); render(); go('grid'); }

// ── origin ──────────────────────────────────────────────────────────────────
const originOf = { Banarasi: 'Varanasi', Kanjivaram: 'Kanchipuram', Paithani: 'Paithan', Pochampally: 'Pochampally', Chanderi: 'Chanderi' };
ORIGIN_CARDS.forEach((o, i) => {
  const d = document.createElement('article'); d.className = 'o-card' + (i === 2 ? ' act' : ''); d.tabIndex = 0;
  d.append(mk({ color: o.color, style: o.style, seed: 90 + i, w: 520, h: 760 }));
  d.insertAdjacentHTML('beforeend', `<span class="o-num">0${i + 1}</span><div class="o-in"><span>${o.place}</span><b>${o.name}</b><p>${o.note}</p></div>`);
  d.addEventListener('pointerenter', () => { $$('.o-card').forEach((x) => x.classList.toggle('act', x === d)); sfx.rustle(.6); });
  d.addEventListener('click', () => { clearFilters(); F.origin = originOf[o.name]; $$('#fOrigin .pill').forEach((x) => x.classList.toggle('on', x.dataset.o === F.origin)); render(); go('grid'); });
  $('#originRow').append(d);
});

// ── shop by color ───────────────────────────────────────────────────────────
let ci = 0; const pr = $('#cPrev');
SHOP_COLORS.forEach((c, i) => {
  const b = document.createElement('button'); b.className = 'cp'; b.setAttribute('aria-label', c.name);
  b.append(mk({ color: c.name, style: ['jaal', 'temple', 'buti', 'ikat', 'floral', 'peacock', 'buti'][i], seed: 120 + i, w: 360, h: 920 }));
  b.insertAdjacentHTML('beforeend', `<span>${c.name}<small>${PRODUCTS.filter((p) => p.colors.includes(c.name)).length} weaves</small></span>`);
  b.addEventListener('click', () => pick(i)); $('#colorRow').append(b);
});
function pick(i, scroll = true) {
  ci = (i + SHOP_COLORS.length) % SHOP_COLORS.length; const c = SHOP_COLORS[ci];
  $$('.cp').forEach((x, k) => x.classList.toggle('on', k === ci));
  $('#cName').textContent = c.name; $('#cBlurb').textContent = c.blurb; $('#cGo').textContent = `Shop ${c.name} sarees →`;
  $('#cIdx').textContent = `0${ci + 1} / 0${SHOP_COLORS.length}`;
  const draw = () => { drawSaree(pr, { color: c.name, style: ['floral', 'peacock', 'buti', 'jaal'][ci % 4], seed: 200 + ci, w: 300, h: 400 }); gsap.to(pr, { opacity: 1, duration: .4 }); };
  pr._art = null; if (reduced) draw(); else gsap.to(pr, { opacity: 0, duration: .15, onComplete: draw });
  const el = $$('.cp')[ci], row = $('#colorRow');
  if (scroll) row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.clientWidth / 2, behavior: reduced ? 'auto' : 'smooth' });
  sfx.tick();
}
$('#cPrevBtn').addEventListener('click', () => pick(ci - 1)); $('#cNextBtn').addEventListener('click', () => pick(ci + 1));
$('#cGo').addEventListener('click', (e) => { e.preventDefault(); setColorFilter(SHOP_COLORS[ci].name); });
pick(0, false);
{ // drag-to-scroll
  const r = $('#colorRow'); let d = false, sx = 0, sl = 0, moved = 0;
  r.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; d = true; sx = e.clientX; sl = r.scrollLeft; moved = 0; });
  addEventListener('pointermove', (e) => { if (!d) return; moved = Math.abs(e.clientX - sx); r.scrollLeft = sl - (e.clientX - sx); });
  addEventListener('pointerup', () => { d = false; });
  r.addEventListener('click', (e) => { if (moved > 6) e.stopPropagation(); }, true);
}

// ── best sellers + contact art ──────────────────────────────────────────────
[['Yellow', 'temple'], ['Pink', 'floral'], ['Green', 'peacock']].forEach(([c, s], i) => { const d = document.createElement('div'); d.className = 'bc'; d.append(mk({ color: c, style: s, seed: 300 + i, w: 520, h: 700 })); $('#collage').append(d); });
const best = [...PRODUCTS.filter((p) => p.tag === 'Bestseller'), ...PRODUCTS.filter((p) => p.tag !== 'Bestseller')].slice(0, 4);
best.forEach((p) => $('#bestGrid').append(card(p)));
art($('#ctA'), { color: 'Green', style: 'floral', seed: 410, w: 520, h: 640 }); art($('#ctB'), { color: 'Purple', style: 'peacock', seed: 411, w: 520, h: 640 });

art($('#hf1'), { color: 'Maroon', style: 'temple', seed: 501, w: 440, h: 760 }); art($('#hf2'), { color: 'Black', style: 'jaal', seed: 502, w: 380, h: 640 });

// ── forms ───────────────────────────────────────────────────────────────────
$('#contactForm').addEventListener('submit', (e) => {
  e.preventDefault(); const f = e.target; let ok = true;
  $$('input,textarea', f).forEach((i) => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.classList.toggle('invalid', bad); if (bad) ok = false; });
  $('#formOk').textContent = ok ? 'Thank you — a weaver\'s family will write back within a day.' : 'Please fill in every field.';
  if (ok) { f.reset(); sfx.chime(); }
});
$('#newsForm').addEventListener('submit', (e) => { e.preventDefault(); $('#newsOk').textContent = 'Welcome to the loom ✦'; e.target.reset(); sfx.chime(); });

// ── bag ─────────────────────────────────────────────────────────────────────
const saveBag = () => { try { localStorage.setItem('hl_bag', JSON.stringify(bag)); } catch {} };
function addBag(p, color, srcCv) { const k = p.id + '|' + color; bag[k] = (bag[k] || 0) + 1; saveBag(); renderBag(); sfx.chime(); gsap.fromTo('#bagCount', { scale: 1.8 }, { scale: 1, duration: .5, ease: 'back.out(3)' }); }
function renderBag() {
  const ks = Object.keys(bag).filter((k) => bag[k] > 0); let n = 0, t = 0;
  const L = $('#bagLines'); L.innerHTML = ks.length ? '' : '<p class="bp-empty">Your bag is empty.</p>';
  ks.forEach((k) => {
    const [id, color] = k.split('|'), p = PRODUCTS.find((x) => x.id === +id); if (!p) return; n += bag[k]; t += bag[k] * p.price;
    const d = document.createElement('div'); d.className = 'bl';
    const cv = document.createElement('canvas'); drawSaree(cv, { color, style: p.style, seed: p.id * 7, w: 120, h: 160 }); d.append(cv);
    d.insertAdjacentHTML('beforeend', `<div><b>${p.name}</b><small>${color} · ${inr(p.price)}</small></div><span class="q"><button data-d="${k}" aria-label="Less">−</button>${bag[k]}<button data-i="${k}" aria-label="More">+</button></span>`); L.append(d);
  });
  $('#bagCount').textContent = n; $('#bagBtn').classList.toggle('has', n > 0); $('#bagTotal').textContent = inr(t);
}
$('#bagLines').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.d || b.dataset.i; bag[k] = Math.max(0, bag[k] + (b.dataset.d ? -1 : 1)); saveBag(); renderBag(); });
const bagOpen = (v) => { document.body.classList.toggle('bag-open', v); $('#bagPanel').setAttribute('aria-hidden', !v); v ? lenis?.stop() : lenis?.start(); };
$('#bagBtn').addEventListener('click', () => bagOpen(true)); $('#bagClose').addEventListener('click', () => bagOpen(false)); $('#scrim').addEventListener('click', () => bagOpen(false));
addEventListener('keydown', (e) => e.key === 'Escape' && bagOpen(false));
$('#checkout').addEventListener('click', (e) => { const b = $('span', e.currentTarget); b.textContent = Object.values(bag).some((v) => v > 0) ? 'Demo only — nothing charged' : 'Add a saree first'; setTimeout(() => (b.textContent = 'Demo checkout'), 1800); });
renderBag();

// ── sound toggle ────────────────────────────────────────────────────────────
$('#sfxBtn').addEventListener('click', (e) => { const on = sfx.toggle(); e.currentTarget.setAttribute('aria-pressed', on); });

// ── smooth scroll ───────────────────────────────────────────────────────────
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
}
function go(id, immediate) {
  const el = document.getElementById(id) || $(`[data-section="${id}"]`); if (!el) return;
  const y = el.getBoundingClientRect().top + scrollY - (id === 'hero' ? 0 : 56);
  if (lenis) lenis.scrollTo(id === 'hero' ? 0 : y, { duration: immediate ? 0 : 1.4, immediate: !!immediate }); else scrollTo({ top: y, behavior: 'auto' });
}
$$('[data-go]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); go(a.dataset.go); }));
$('.logo').addEventListener('click', (e) => { e.preventDefault(); go('hero'); });

// ── cursor ──────────────────────────────────────────────────────────────────
if (fine && !reduced) {
  const cur = $('#cursor'); document.body.classList.add('has-cursor'); let x = 0, y = 0, tx = -100, ty = -100;
  addEventListener('pointermove', (e) => {
    tx = e.clientX; ty = e.clientY; const t = e.target;
    const k = t.closest('.pills-row') && !t.closest('.cp') ? 'drag' : t.closest('.sw button,.dot,.cp') ? 'swatch' : t.closest('.card-media,.strip-c,.o-card,.bc') ? 'card' : t.closest('a,button,.pill,.chk,input,textarea') ? 'link' : '';
    cur.className = k;
  }, { passive: true });
  gsap.ticker.add(() => { x += (tx - x) * .22; y += (ty - y) * .22; cur.style.transform = `translate3d(${x}px,${y}px,0)`; });
}

// ── scroll choreography ─────────────────────────────────────────────────────
const hero = initHero($('#heroGl'), { reduced });
function choreo() {
  // simpler & robust nav state
  ScrollTrigger.create({ start: () => innerHeight * .85, end: 'max', onUpdate: () => {}, onToggle: (s) => $('#nav').classList.toggle('solid', s.isActive) });
  // fabric hem wave rising from the hero into the ivory page
  const wf = $('#waveFill'), wg = $('#waveGold'); let wt = 0;
  const wpts = (amp, ph) => { const o = []; for (let x = 0; x <= 1440; x += 30) o.push(`${x} ${(80 + Math.sin(x / 1440 * 9.4 + ph) * amp + Math.sin(x / 1440 * 20 - ph * 1.6) * amp * .35).toFixed(1)}`); return o; };
  const drawWave = (p) => { const pts = wpts(34 * (1 - p * .85), wt + p * 5); wf.setAttribute('d', 'M0 160 L' + pts.join(' L') + ' L1440 160 Z'); wg.setAttribute('d', 'M' + pts.join(' L')); };
  drawWave(0);
  if (reduced) { hero.setProg(0); return; }
  gsap.ticker.add((t) => { if (scrollY < innerHeight * 1.1) { wt = t * .7; drawWave(Math.min(1, scrollY / innerHeight)); } });
  gsap.to('.hf1', { yPercent: -14, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hf2', { yPercent: 22, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  addEventListener('pointermove', (e) => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; gsap.to('.hero-figs', { x: x * -26, y: y * -18, duration: 1.2, ease: 'power3.out', overwrite: 'auto' }); }, { passive: true });
  gsap.to('.hero-in', { yPercent: -18, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom 20%', scrub: true } });
  gsap.to('#heroGl', { scale: 1.12, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  ScrollTrigger.create({ trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true, onUpdate: (s) => hero.setProg(s.progress) });
  gsap.to('.hero-foot,.hero-meta', { opacity: 0, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: '30% top', scrub: true } });
  // reveals
  $$('.sec-head,.cat-copy,.b-right,.ct-form,.c-left').forEach((el) => gsap.from(el.children, { y: 40, opacity: 0, duration: 1, stagger: .09, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 82%' } }));
  gsap.from('.strip-c', { y: 90, opacity: 0, duration: 1.1, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.cat-strip', start: 'top 88%' } });
  gsap.from('.o-card', { y: 120, opacity: 0, duration: 1.1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.o-row', start: 'top 88%' } });
  gsap.from('.cp', { x: 120, opacity: 0, duration: 1, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.pills-row', start: 'top 90%' } });
  gsap.from('.bc', { y: 100, opacity: 0, scale: .94, duration: 1.2, stagger: .15, ease: 'power3.out', scrollTrigger: { trigger: '.b-collage', start: 'top 85%' } });
  gsap.from('.ct-a1,.ct-a2,.ct-quote', { y: 80, opacity: 0, duration: 1.1, stagger: .14, ease: 'power3.out', scrollTrigger: { trigger: '.ct-art', start: 'top 85%' } });
  gsap.from('.filters', { x: -30, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.shop', start: 'top 85%' } });
  gsap.from('.ft-giant', { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#footer', start: 'top 60%', end: 'bottom bottom', scrub: true } });
  gsap.from('.charminar path', { strokeDasharray: 600, strokeDashoffset: 600, duration: 2.4, ease: 'power2.inOut', stagger: .05, scrollTrigger: { trigger: '.charminar', start: 'top 85%' } });
  // marquee + parallax of the ivory sheet's art
  const tr = $('#promoTrack'); gsap.to(tr, { x: () => -tr.scrollWidth / 4, duration: 36, ease: 'none', repeat: -1 });
  gsap.utils.toArray('.strip-c canvas,.o-card canvas').forEach((c) => gsap.fromTo(c, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: c.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  ScrollTrigger.create({ trigger: '#footer', start: 'top 60%', onToggle: (st) => st.isActive && $$('.links a').forEach((a) => a.classList.remove('on')) });
  // active link
  $$('[data-section]').filter((s) => ['hero', 'catalog', 'origin', 'color', 'best', 'contact'].includes(s.dataset.section)).forEach((s) => ScrollTrigger.create({ trigger: s, start: 'top 55%', end: 'bottom 55%', onToggle: (st) => st.isActive && $$('.links a').forEach((a) => a.classList.toggle('on', a.dataset.go === s.dataset.section)) }));
}

// ── loader → intro ──────────────────────────────────────────────────────────
function intro() {
  document.body.classList.remove('loading'); choreo();
  if (!reduced && !dev) {
    gsap.from('.ht-l span', { yPercent: 110, duration: 1.4, ease: 'power4.out', delay: .15 });
    gsap.from('.hero-in > *:not(.hero-title)', { y: 26, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', delay: .5 });
    gsap.from('.nav', { y: -40, opacity: 0, duration: 1, delay: .8, ease: 'power3.out' });
  }
  if (dev) setTimeout(() => { go(dev, true); ScrollTrigger.refresh(); }, 350);
  window.__ready = true;
}
function runLoader() {
  const L = $('#loader'), num = $('.ld-num'), o = { v: 0 }, cv = $('#ldCloth');
  if (dev || reduced) { L.remove(); intro(); return; }
  // brocade cloth that is pulled up off the page with a rippling hem
  drawSaree(cv, { color: 'Maroon', style: 'jaal', seed: 77, w: 720, h: 1000 });
  const edge = { y: 112, ph: 0 };
  const clip = () => { const pts = ['0% 0%', '100% 0%']; for (let i = 20; i >= 0; i--) { const x = i * 5; pts.push(`${x}% ${(edge.y + Math.sin(x * .13 + edge.ph) * 7 * Math.min(1, edge.y / 40)).toFixed(2)}%`); } cv.style.clipPath = `polygon(${pts.join(',')})`; };
  clip();
  const tl = gsap.timeline({ onComplete: () => L.remove() });
  tl.fromTo('.ld-mid > *', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .12, ease: 'power3.out' })
    .to(o, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => (num.textContent = Math.round(o.v)) }, .2)
    .to('.ld-mid', { opacity: 0, y: -30, duration: .5, ease: 'power2.in' })
    .to(edge, { y: -12, ph: 9, duration: 1.7, ease: 'power3.inOut', onUpdate: clip }, '>-.05')
    .add(intro, '<.55');
}
(document.fonts?.ready || Promise.resolve()).then(() => { render(false); runLoader(); });
