let ctx, wl = localStorage.getItem('szpieg-dzwiek') !== '0';
export const wlaczony = () => wl;
export const przelacz = () => { wl = !wl; localStorage.setItem('szpieg-dzwiek', wl ? '1' : '0'); };
export function odblokuj() { try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch {} }
const nuty = { karta: [[300, 0, .05, 'triangle'], [520, .05, .07, 'triangle']], ty: [[660, 0, .12, 'sine'], [880, .12, .2, 'sine']], alarm: [[220, 0, .16, 'sawtooth'], [277, .16, .16, 'sawtooth'], [330, .32, .16, 'sawtooth'], [440, .48, .4, 'sawtooth']],
  tak: [[523, 0, .12, 'triangle'], [659, .1, .12, 'triangle'], [784, .2, .12, 'triangle'], [1047, .3, .4, 'triangle']], nie: [[330, 0, .2, 'triangle'], [262, .2, .2, 'triangle'], [196, .4, .45, 'triangle']], krok: [[440, 0, .08, 'sine']] };
export function graj(n) {
  if (!wl || !ctx || ctx.state !== 'running') return;
  for (const [hz, od, ile, typ] of nuty[n]) {
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(), t = ctx.currentTime + od;
    o.type = typ; o.frequency.value = hz; f.type = 'lowpass'; f.frequency.value = 1500;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + ile);
    o.connect(f).connect(g).connect(ctx.destination); o.start(t); o.stop(t + ile + .02);
  }
}
export const wibruj = p => { try { navigator.vibrate?.(p); } catch {} };
