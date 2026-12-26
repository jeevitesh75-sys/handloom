// Procedural woven-textile "photography": every saree on the site is generated here.
// To use real photos instead, put images in /public/img and set ART.useImages in config (see README).
import { COLORS } from './data.js';

const rng = (s) => () => ((s = (s * 1664525 + 1013904223) | 0), (s >>> 0) / 4294967296);
let weaveTile;
function weave() {
  if (weaveTile) return weaveTile;
  const c = document.createElement('canvas'); c.width = c.height = 6; const g = c.getContext('2d');
  g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(0, 0, 3, 1); g.fillRect(3, 3, 3, 1);
  g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(0, 1.5, 1, 1.5); g.fillRect(3, 4.5, 1, 1.5);
  return (weaveTile = c);
}

function border(g, x, y, w, h, P) {
  const gr = g.createLinearGradient(0, y, 0, y + h);
  gr.addColorStop(0, P.deep); gr.addColorStop(.5, P.base); gr.addColorStop(1, P.deep);
  g.fillStyle = gr; g.fillRect(x, y, w, h);
  g.fillStyle = P.zari; g.globalAlpha = .95;
  g.fillRect(x, y + h * .06, w, h * .045); g.fillRect(x, y + h * .895, w, h * .045);
  g.fillRect(x, y + h * .2, w, h * .02); g.fillRect(x, y + h * .78, w, h * .02);
  // temple triangles + dots
  const s = h * .42; g.beginPath();
  for (let i = x - s; i < x + w + s; i += s * 1.15) {
    g.moveTo(i, y + h * .72); g.lineTo(i + s * .5, y + h * .3); g.lineTo(i + s, y + h * .72); g.closePath();
  }
  g.fill();
  g.fillStyle = P.deep; g.globalAlpha = .75;
  for (let i = x - s; i < x + w + s; i += s * 1.15) { g.beginPath(); g.arc(i + s * .5, y + h * .58, s * .1, 0, 6.3); g.fill(); }
  g.globalAlpha = 1;
}

function buti(g, W, H, P, r, step, size) {
  g.fillStyle = P.zari;
  for (let j = 0, row = 0; j < H + step; j += step * .86, row++) for (let i = (row % 2) * step / 2; i < W + step; i += step) {
    g.globalAlpha = .55 + r() * .3; g.beginPath();
    g.moveTo(i, j - size); g.quadraticCurveTo(i + size * .7, j, i, j + size); g.quadraticCurveTo(i - size * .7, j, i, j - size); g.fill();
    g.beginPath(); g.arc(i, j, size * .2, 0, 6.3); g.fillStyle = P.deep; g.fill(); g.fillStyle = P.zari;
  }
  g.globalAlpha = 1;
}
function jaal(g, W, H, P, r, step) {
  g.strokeStyle = P.zari; g.lineWidth = Math.max(1, step * .05); g.globalAlpha = .7;
  for (let j = -step; j < H + step; j += step) for (let i = -step; i < W + step; i += step) {
    g.beginPath(); g.moveTo(i, j + step / 2); g.quadraticCurveTo(i + step * .25, j + step * .1, i + step / 2, j);
    g.quadraticCurveTo(i + step * .75, j + step * .1, i + step, j + step / 2);
    g.quadraticCurveTo(i + step * .75, j + step * .9, i + step / 2, j + step); g.quadraticCurveTo(i + step * .25, j + step * .9, i, j + step / 2); g.stroke();
    g.fillStyle = P.zari; g.beginPath(); g.arc(i + step / 2, j + step / 2, step * .07, 0, 6.3); g.fill();
  }
  g.globalAlpha = 1;
}
function floral(g, W, H, P, r, step) {
  for (let j = 0, row = 0; j < H + step; j += step * .9, row++) for (let i = (row % 2) * step / 2; i < W + step; i += step) {
    const n = 6; g.save(); g.translate(i, j); g.rotate(r() * 6);
    g.fillStyle = r() > .5 ? P.hi : P.zari; g.globalAlpha = .8;
    for (let k = 0; k < n; k++) { g.rotate(6.283 / n); g.beginPath(); g.ellipse(0, step * .2, step * .09, step * .2, 0, 0, 6.3); g.fill(); }
    g.fillStyle = P.deep; g.globalAlpha = .9; g.beginPath(); g.arc(0, 0, step * .07, 0, 6.3); g.fill(); g.restore();
  }
  g.globalAlpha = 1;
}
function peacock(g, W, H, P, r, step) {
  for (let j = step * .6, row = 0; j < H + step; j += step * 1.2, row++) for (let i = (row % 2) * step / 2 + step * .5; i < W + step; i += step) {
    g.save(); g.translate(i, j);
    g.strokeStyle = P.zari; g.fillStyle = P.hi; g.globalAlpha = .85; g.lineWidth = step * .03;
    for (let k = -2; k <= 2; k++) { g.beginPath(); g.ellipse(k * step * .13, -step * .15 + Math.abs(k) * step * .04, step * .06, step * .17, k * .35, 0, 6.3); g.fill(); g.stroke(); }
    g.fillStyle = P.zari; g.beginPath(); g.ellipse(0, step * .12, step * .07, step * .14, 0, 0, 6.3); g.fill();
    g.restore();
  }
  g.globalAlpha = 1;
}
function ikat(g, W, H, P, r) {
  const rows = 70, hh = H / rows; let off = 0;
  for (let j = 0; j < rows; j++) {
    off += (r() - .5) * 6; let x = -r() * 50 + off;
    while (x < W) {
      const w = 10 + r() * 30; g.fillStyle = r() > .45 ? P.hi : P.zari;
      // feathered ikat edge: stacked bars with a few pixels of jitter
      for (let k = 0; k < 4; k++) { g.globalAlpha = .16; g.fillRect(x - k * 2.5, j * hh, w + k * 5, hh * .92); }
      g.globalAlpha = .35; g.fillStyle = P.deep; g.fillRect(x + w * .8, j * hh, w * .2, hh * .92);
      x += w + 10 + r() * 40;
    }
  }
  g.globalAlpha = 1;
}
function stripe(g, W, H, P, r) {
  for (let i = 0; i < W; i += W / 30) {
    g.fillStyle = r() > .6 ? P.zari : P.hi; g.globalAlpha = r() > .7 ? .5 : .18; g.fillRect(i, 0, W / 90 + r() * W / 60, H);
  }
  g.globalAlpha = 1;
}
function check(g, W, H, P, r) {
  const s = W / 14; g.strokeStyle = P.zari; g.globalAlpha = .45; g.lineWidth = s * .12;
  for (let i = 0; i < W; i += s) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, H); g.stroke(); }
  for (let j = 0; j < H; j += s) { g.beginPath(); g.moveTo(0, j); g.lineTo(W, j); g.stroke(); }
  g.fillStyle = P.deep; g.globalAlpha = .25;
  for (let j = 0; j < H; j += s * 2) for (let i = 0; i < W; i += s * 2) g.fillRect(i, j, s, s);
  g.globalAlpha = 1;
}

export function drawSaree(canvas, { color = 'Maroon', style = 'buti', seed = 1, w = 480, h = 640 } = {}) {
  const P = COLORS[color] || COLORS.Maroon, r = rng(seed * 977 + 13);
  canvas.width = w; canvas.height = h; const g = canvas.getContext('2d');
  // base
  const bg = g.createLinearGradient(0, 0, w, h); bg.addColorStop(0, P.hi); bg.addColorStop(.35, P.base); bg.addColorStop(1, P.deep);
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  // motif field
  const step = w / (style === 'peacock' ? 4.2 : style === 'floral' ? 6 : style === 'jaal' ? 5 : 7.5);
  if (style === 'buti' || style === 'temple') buti(g, w, h, P, r, step, step * .22);
  else if (style === 'jaal') jaal(g, w, h, P, r, step);
  else if (style === 'floral') floral(g, w, h, P, r, step);
  else if (style === 'peacock') peacock(g, w, h, P, r, step);
  else if (style === 'ikat') ikat(g, w, h, P, r);
  else if (style === 'stripe') stripe(g, w, h, P, r);
  else if (style === 'check') check(g, w, h, P, r);
  // pallu: diagonal border band crossing the drape
  g.save(); g.translate(w * .15, h * .32); g.rotate(-.42);
  border(g, -w * .4, 0, w * 1.6, h * .085, P); g.restore();
  // hem border
  border(g, 0, h * .9, w, h * .1, P);
  // drape folds (light/shadow strips)
  const ph = r() * 6, k = 5 + r() * 3;
  for (let x = -h; x < w + h; x += 3) {
    const s = Math.sin(x / w * k * 3.14 + ph) * .6 + Math.sin(x / w * k * 7.7 + ph * 2) * .25;
    g.strokeStyle = s > 0 ? `rgba(255,236,200,${s * .2})` : `rgba(10,0,0,${-s * .38})`;
    g.lineWidth = 3.4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x - h * .38, h); g.stroke();
  }
  // weave grain
  g.globalAlpha = .13; g.globalCompositeOperation = 'overlay'; g.fillStyle = g.createPattern(weave(), 'repeat'); g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  // soft vignette
  const v = g.createRadialGradient(w / 2, h * .45, h * .2, w / 2, h * .5, h * .85); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.38)');
  g.fillStyle = v; g.fillRect(0, 0, w, h);
  return canvas;
}
