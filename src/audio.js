// Generative micro-sounds — no audio files. Muted until the visitor turns SOUND on.
let ctx = null, master = null, on = false;
const ensure = () => {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
  ctx = new AC(); master = ctx.createGain(); master.gain.value = .5; master.connect(ctx.destination); return ctx;
};
let noiseBuf;
const noise = () => {
  if (noiseBuf) return noiseBuf;
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * .6, ctx.sampleRate); const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return noiseBuf;
};
export const sfx = {
  get on() { return on; },
  toggle() { if (!ensure()) return false; on = !on; if (on) { ctx.resume(); this.chime(); } return on; },
  rustle(v = 1) {           // fabric rustle: band-passed noise swish
    if (!on) return; const t = ctx.currentTime, s = ctx.createBufferSource(); s.buffer = noise();
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(2600, t); f.frequency.exponentialRampToValueAtTime(5200, t + .22); f.Q.value = .7;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09 * v, t + .05); g.gain.exponentialRampToValueAtTime(.0008, t + .3);
    s.connect(f).connect(g).connect(master); s.start(t, Math.random() * .2, .32);
  },
  chime() {                 // zari bell: stacked inharmonic sines
    if (!on) return; const t = ctx.currentTime;
    [880, 1318.5, 1760, 2637].forEach((fq, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = fq * (1 + i * .002);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12 / (i + 1), t + .01); g.gain.exponentialRampToValueAtTime(.0005, t + 1.4 - i * .2);
      o.connect(g).connect(master); o.start(t + i * .03); o.stop(t + 1.5);
    });
  },
  tick() { if (!on) return; const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 1500; g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.0005, t + .06); o.connect(g).connect(master); o.start(t); o.stop(t + .07); },
};
