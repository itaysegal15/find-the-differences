// מוזיקת 8 ביט קלילה ומקורית, מנוגנת בקוד (בלי קבצים). נחלשת כשהקריינית מדברת.
import { store } from './storage.js';
import { context } from './audio.js';
import { talking } from './voice.js';
const N = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, hz = n => { const m = /^([A-G])(#?)(\d)$/.exec(n); return 440 * 2 ** ((N[m[1]] + (m[2] ? 1 : 0) + (+m[3] - 4) * 12 - 9) / 12); };
// כל תו = שמינית, "-" = שקט, "." = המשך התו הקודם. 8 שמיניות בתיבה
const SONGS = {
  home: { bpm: 116, lead: 'E5 . G5 . C6 . G5 . | A5 . G5 E5 G5 . - - | F5 . A5 . G5 . E5 . | D5 . E5 F5 D5 . - - | E5 . G5 . C6 . G5 . | A5 . C6 A5 G5 . - - | F5 E5 D5 . G5 . B4 . | C5 . E5 . C5 . - -', chords: 'C F F G C F G C' },
  game: { bpm: 96, lead: 'G5 . - E5 . - C5 . | D5 . E5 . G5 . - - | A5 . - F5 . - D5 . | E5 . D5 . C5 . - - | - - E5 G5 A5 . G5 . | F5 . E5 . D5 . - - | - - D5 E5 F5 . D5 . | E5 . D5 . C5 . - - | C6 . - A5 . - G5 . | E5 . G5 . A5 . - - | F5 . - A5 . - G5 . | E5 . C5 . D5 . - - | - - G5 . E5 . C5 . | A4 . C5 . D5 . - - | F5 . E5 . D5 . B4 . | C5 . . . - - - -', chords: 'C G F C C F G C A C F G C F G C' }
};
const TRI = { C: ['C', 'E', 'G'], F: ['F', 'A', 'C'], G: ['G', 'B', 'D'], A: ['A', 'C', 'E'] };
let song = null, step = 0, next = 0, timer = 0, out = null, wave = null, noise = null;
const prep = s => s.steps || (s.steps = s.lead.replace(/\|/g, ' ').trim().split(/\s+/), s.ch = s.chords.split(' '), s.steps);
function setup(ac) {
  out = ac.createGain(); out.gain.value = 0; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3400; out.connect(lp).connect(ac.destination);
  const n = 24, re = new Float32Array(n), im = new Float32Array(n); for (let k = 1; k < n; k++) im[k] = 2 / (k * Math.PI) * Math.sin(k * Math.PI * .25); wave = ac.createPeriodicWave(re, im); // גל פולס 25%
  noise = ac.createBuffer(1, 2000, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
function note(ac, f, t, len, v, tri) { const o = ac.createOscillator(), g = ac.createGain(); if (tri) o.type = 'triangle'; else o.setPeriodicWave(wave); o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.setTargetAtTime(v * .55, t + .03, .07); g.gain.setTargetAtTime(0, t + len * .85, .03); o.connect(g).connect(out); o.start(t); o.stop(t + len + .15); }
function hat(ac, t, v) { const s = ac.createBufferSource(), g = ac.createGain(), h = ac.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = 6000; s.buffer = noise; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + .035); s.connect(h).connect(g).connect(out); s.start(t); s.stop(t + .05); }
function tick() {
  const ac = context(); if (!ac || ac.state !== 'running' || !song) return;
  if (!out) setup(ac);
  const on = store.get('sound') && store.get('music') !== false && !document.hidden;
  out.gain.setTargetAtTime(on ? (talking() ? .028 : .085) : 0, ac.currentTime, .12);
  if (!on) { next = 0; return; }
  if (next < ac.currentTime) next = ac.currentTime + .06;
  const s = SONGS[song], st = prep(s), e = 30 / s.bpm;
  while (next < ac.currentTime + .3) {
    const i = step % st.length, c = TRI[s.ch[Math.floor(i / 8)]], k = i % 8, x = st[i];
    if (x !== '-' && x !== '.') { let len = 1; while (st[i + len] === '.') len++; note(ac, hz(x), next, e * len, .5); }
    if (k % 4 === 0) note(ac, hz(c[k ? 2 : 0] + '3'), next, e * 1.6, .85, true);
    if (k % 2 === 1) note(ac, hz(c[(k >> 1) % 3] + '4'), next, e * .8, .13);
    if (k % 4 === 2) hat(ac, next, .16);
    next += e; step++;
  }
}
/** מחליף מנגינה: 'home' או 'game' */
export function music(name) { if (song !== name) { song = name; step = 0; } if (!timer) timer = setInterval(tick, 90); }
