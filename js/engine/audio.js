// כל הצלילים נוצרים בזמן אמת - אין קבצי סאונד.
import { store } from './storage.js';
let ac, out;
export function unlock() { try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination); } if (ac.state !== 'running') ac.resume(); } catch { /* אין אודיו */ } }
/** הקשר האודיו המשותף (נפתח בנגיעה הראשונה) */
export const context = () => { unlock(); return ac; };
function tone(f, t, len, { type = 'triangle', v = .3, to } = {}) {
  const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t;
  o.type = type; o.frequency.setValueAtTime(f, s); if (to) o.frequency.exponentialRampToValueAtTime(to, s + len);
  g.gain.setValueAtTime(.0001, s); g.gain.exponentialRampToValueAtTime(v, s + .015); g.gain.exponentialRampToValueAtTime(.0001, s + len);
  o.connect(g); g.connect(out); o.start(s); o.stop(s + len + .05);
}
const chord = (fs, t, len, o) => fs.forEach(f => tone(f, t, len, o));
const S = {
  click: () => tone(520, 0, .09, { to: 760, v: .2 }),
  hit: n => { const b = [523, 587, 659, 740, 784][n] || 523; tone(b, 0, .16); tone(b * 1.25, .08, .16); tone(b * 1.5, .16, .32); tone(b * 3, .16, .3, { type: 'sine', v: .08 }); },
  again: () => tone(880, 0, .1, { type: 'sine', v: .12 }),
  miss: () => { tone(300, 0, .2, { type: 'sine', to: 215, v: .28 }); tone(225, .15, .24, { type: 'sine', to: 170, v: .22 }); },
  tada: () => { chord([392, 494, 587], 0, .17, { v: .17 }); chord([523, 659, 784, 1047], .2, .95, { v: .17 }); [1568, 2093, 2637].forEach((f, i) => tone(f, .32 + i * .09, .4, { type: 'sine', v: .07 })); },
  record: () => { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, i * .09, .28, { v: .22 })); chord([1047, 1319, 1568], .6, 1, { v: .15 }); },
  over: () => { [523, 494, 440].forEach((f, i) => tone(f, i * .17, .3, { type: 'sine', v: .2 })); chord([392, 523, 659], .56, .9, { v: .15 }); },
  hop: () => { tone(420, 0, .14, { type: 'sine', to: 920, v: .25 }); },
};
export const play = (name, arg) => { if (!store.get('sound')) return; unlock(); if (ac) try { S[name](arg); } catch { /* אין אודיו */ } };
