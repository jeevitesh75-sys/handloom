# HANDLOOM — Fresh Weaves, Timeless Grace

A scroll-driven editorial e-commerce site for handloom sarees. Vite + vanilla JS, GSAP + ScrollTrigger, Lenis, WebGL, Web Audio.

## Run
```
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview
```
Deploys as-is on Netlify and Vercel (`netlify.toml`, `vercel.json` included).

## Dev jump
`/?section=hero|catalog|grid|origin|color|best|contact|footer` skips the loader and jumps straight to that band.

## What's inside
- `src/hero.js` — WebGL brocade-silk shader (warped drape, zari lattice, amber rim light, pointer-driven sheen, grain, vignette). Pauses when off-screen, renders ~30fps at capped resolution; a static frame under `prefers-reduced-motion`.
- `src/art.js` — procedural woven-saree "photography" (zari borders, pallu band, drape folds, weave grain) in 7 weave styles x 10 colours.
- `src/data.js` — products, categories, origins, colours, prices (₹).
- `src/main.js` — filters (category / colour / price / origin / search), cards with live colour swatches, bag (localStorage), scroll choreography, custom cursor states, forms.
- `src/audio.js` — generative fabric rustle + zari chime. Muted until you press SOUND.

## Using real photography
Every picture comes from `drawSaree()` in `src/art.js`. To use real photos, put images in `public/img/` and, in `main.js`, replace `art(canvas, opts)` with drawing the image into the canvas (e.g. `ctx.drawImage(img, 0, 0, w, h)`), or swap the `<canvas>` elements for `<img>`. Cards keep fixed aspect ratios, so layout will not shift.

## Notes
- Pixel ratio is capped; hero shader resolution is capped; art draws lazily as it nears the viewport.
- Reduced motion: no Lenis smoothing, no scroll animation, no marquee, static hero frame.
- The bag and checkout are a demo; nothing is charged or sent.
