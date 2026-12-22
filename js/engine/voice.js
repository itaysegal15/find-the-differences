// הקריינית: משפט אחד בכל פעם. say() קוטע את הקודם, say(id, { queue: true }) מחכה שיסתיים.
import { store } from './storage.js';
import { context } from './audio.js';
import { shuffle } from './picker.js';
const buffers = new Map(), bags = new Map();
let src = null, until = 0, token = 0;
const now = () => performance.now();
export const talking = () => now() < until;
// בגרסת הקובץ היחיד ההקלטות מוטמעות בדף (tools/build-single.mjs)
const inline = id => { const d = globalThis.VOICE_DATA?.[id]; return d && Promise.resolve(Uint8Array.from(atob(d), q => q.charCodeAt(0)).buffer); };
const load = id => buffers.get(id) || buffers.set(id, inline(id) || fetch(new URL(`../../assets/voice/${id}.mp3`, import.meta.url)).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null)).get(id);
export const preloadVoice = ids => ids.forEach(load);
const decoded = new Map();
async function clip(id) { if (decoded.has(id)) return decoded.get(id); const raw = await load(id), ac = context(); if (!ac) return null; let b = null; if (raw) try { b = await ac.decodeAudioData(raw.slice(0)); } catch { /* קובץ פגום */ } decoded.set(id, b); return b; }
export function hush() { token++; until = 0; try { src?.stop(); } catch { /* כבר נעצר */ } src = null; try { speechSynthesis.cancel(); } catch { /* אין */ } }
function device(text) { // גיבוי: קול עברי של המכשיר
  try { const u = new SpeechSynthesisUtterance(text), v = speechSynthesis.getVoices().find(q => /^(he|iw)/i.test(q.lang)); u.lang = 'he-IL'; if (v) u.voice = v; u.pitch = 1.25; u.rate = 1.02; u.onend = () => { until = 0; }; speechSynthesis.speak(u); until = now() + 700 + text.length * 95; } catch { /* אין קול */ }
}
export async function say(id, text, { queue = false } = {}) {
  if (!store.get('sound')) return;
  if (queue) { const t = token, end = now() + 6000; while (talking() && now() < end) await new Promise(r => setTimeout(r, 70)); if (t !== token) return; }
  hush(); const t = token; until = now() + 1500; const b = await clip(id); if (t !== token) return;
  if (!b) { until = 0; return device(text); }
  const ac = context(); src = ac.createBufferSource(); src.buffer = b; const g = ac.createGain(); g.gain.value = 1; src.connect(g).connect(ac.destination); src.start(); until = now() + b.duration * 1000;
}
/** משפט אקראי מתוך קבוצה, בלי חזרות עד שכולם נאמרו */
export function pickLine(group) { let bag = bags.get(group); if (!bag?.length) bags.set(group, bag = shuffle(Object.entries(group))); const [id, text] = bag.pop(); return { id, text }; }
