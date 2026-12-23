// Quiet, tactile interface sounds. Each cue is rendered once as a short,
// damped acoustic pulse and reused. No looping audio or network requests.
let ctx, master, enabled = false, volume = .6, gaming = () => false;
const buffers = new Map();
let lastNav = -Infinity, lastClick = -Infinity, clickTimer;

// Each voice is [frequency, start seconds, decay rate, level].
const cues = {
  nav:   { length: .115, noise: .055, voices: [[520, 0, 48, .17], [778, .018, 55, .075], [1042, 0, 85, .025]] },
  back:  { length: .105, noise: .045, voices: [[610, 0, 52, .14], [457, .018, 58, .07]] },
  click: { length: .055, noise: .075, voices: [[690, 0, 85, .11], [1382, 0, 110, .025]] },
  ok:    { length: .19,  noise: .025, voices: [[587, 0, 35, .13], [880, .055, 34, .10]] },
  bad:   { length: .15,  noise: .035, voices: [[300, 0, 35, .13], [253, .045, 40, .075]] },
  play:  { length: .18,  noise: .035, voices: [[392, 0, 34, .13], [587, .035, 35, .09], [784, .07, 38, .06]] },
  stop:  { length: .13,  noise: .035, voices: [[494, 0, 42, .12], [370, .035, 45, .075]] }
};

export function configureSound(settings, isGaming) {
  enabled = false;
  volume = ({ low: .3, medium: .6, high: 1 })[settings?.soundVolume] || .6;
  if (isGaming) gaming = isGaming;
  if (master && ctx) master.gain.setTargetAtTime(enabled ? volume : 0, ctx.currentTime, .008);
}

function render(cue) {
  if (buffers.has(cue)) return buffers.get(cue);
  const spec = cues[cue], rate = ctx.sampleRate;
  const buffer = ctx.createBuffer(1, Math.ceil(spec.length * rate), rate);
  const data = buffer.getChannelData(0);
  let seed = 19371, low = 0;
  for (let i = 0; i < data.length; i++) {
    const t = i / rate;
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const white = (seed / 2147483648) - 1;
    low += .23 * (white - low);
    let sample = spec.noise * low * Math.exp(-t * 115);
    for (const [hz, start, decay, level] of spec.voices) {
      const x = t - start;
      if (x < 0) continue;
      const attack = 1 - Math.exp(-x * 1700);
      sample += level * attack * Math.exp(-x * decay) * Math.sin(2 * Math.PI * hz * x);
    }
    // A short tail fade prevents clicks at the buffer boundary.
    data[i] = sample * Math.min(1, (spec.length - t) / .012);
  }
  buffers.set(cue, buffer);
  return buffer;
}

function playCue(cue) {
  if (cue !== 'click') { clearTimeout(clickTimer); clickTimer = undefined; }
  if (!enabled || gaming()) return;
  const now = performance.now();
  if ((cue === 'nav' || cue === 'back') && now - lastNav < 85) return;
  if (cue === 'click' && now - lastClick < 65) return;
  if (cue === 'nav' || cue === 'back') lastNav = now;
  if (cue === 'click') lastClick = now;
  try {
    if (!ctx) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      ctx = new Audio({ latencyHint: 'interactive' });
      master = ctx.createGain();
      master.gain.value = volume;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const source = ctx.createBufferSource();
    source.buffer = render(cue);
    source.connect(master);
    source.onended = () => source.disconnect();
    source.start();
  } catch { /* Audio is optional. */ }
}

export const sfx = {
  nav: () => playCue('nav'), back: () => playCue('back'),
  click: () => { clearTimeout(clickTimer); clickTimer = setTimeout(() => playCue('click'), 35); }, ok: () => playCue('ok'),
  bad: () => playCue('bad'), play: () => playCue('play'), stop: () => playCue('stop')
};
