// הגרלת 5 הבדלים מתוך המאגר הכשיר של הסצנה, ואזורי לחיצה סלחניים.
import { BOXES } from '../data/hitboxes.js';
import { sceneDiffs, decorDiffs, PER_LEVEL, W, H } from './diffs.js';
const PAD = 16, MIN = 108; // יחידות תמונה (800 רוחב). בטלפון ברוחב 390 זה כ-52 פיקסלים
export const comboKey = ids => [...ids].sort().join('|');
export const shuffle = (a, rnd = Math.random) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ON_ANIMAL = new Set(['cloth', 'access', 'funny', 'pattern']);

/** כל ההבדלים הכשירים של הסצנה (המקוריים והתפאורה) עם מיקום ו-hitbox */
export function fullDiffs(scene) {
  return [...sceneDiffs(scene), ...decorDiffs(scene)].filter(d => BOXES[scene.id]?.[d.id]).map(d => {
    const [x0, y0, x1, y1] = BOXES[scene.id][d.id], w = Math.max(x1 - x0 + PAD * 2, MIN), h = Math.max(y1 - y0 + PAD * 2, MIN);
    const x = Math.max(w / 2, Math.min(W - w / 2, (x0 + x1) / 2)), y = Math.max(h / 2, Math.min(H - h / 2, (y0 + y1) / 2));
    const area = (x1 - x0) * (y1 - y0);
    return { ...d, level: d.level || (area > 9000 ? 1 : area > 3500 ? 2 : 3), box: [x0, y0, x1, y1], x: (x0 + x1) / 2, y: (y0 + y1) / 2, hit: { x: x - w / 2, y: y - h / 2, w, h } };
  });
}
const touch = (a, b) => a[0] < b[2] + 4 && b[0] < a[2] + 4 && a[1] < b[3] + 4 && b[1] < a[3] + 4;
/** מגריל קומבינציה: מגוון רמות קושי, לפחות אחד על החיה, מפוזר, ושונה מהפעם הקודמת */
export function pick(scene, { last = '', maxHard = 3, rnd = Math.random } = {}) {
  const all = fullDiffs(scene);
  for (let t = 0; t < 600; t++) {
    const c = shuffle(all, rnd).slice(0, PER_LEVEL);
    if (comboKey(c.map(d => d.id)) === last) continue;
    const relax = t > 400;
    if (!relax) {
      if (c.filter(d => d.level === 3).length > maxHard || !c.some(d => d.level === 1)) continue;
      if (!c.some(d => ON_ANIMAL.has(d.type)) || c.filter(d => ON_ANIMAL.has(d.type)).length > 2) continue;
    }
    if (c.filter(d => d.cloud).length > 1) continue;
    if (c.some((a, i) => c.some((b, j) => j > i && touch(a.box, b.box)))) continue;
    if (c.some((a, i) => c.some((b, j) => j > i && Math.hypot(a.x - b.x, a.y - b.y) < (relax ? 60 : 150)))) continue;
    return c;
  }
  throw new Error('no combination for ' + scene.id);
}
/** איזה הבדל נמצא בנקודה (קואורדינטות תמונה)? במקרה של כמה - הקרוב ביותר */
export function hitTest(diffs, x, y) {
  let best = null, bd = 1e9;
  for (const d of diffs) {
    const { hit: q } = d; if (x < q.x || y < q.y || x > q.x + q.w || y > q.y + q.h) continue;
    const [x0, y0, x1, y1] = d.box, dx = Math.max(x0 - x, 0, x - x1), dy = Math.max(y0 - y, 0, y - y1);
    const v = Math.hypot(dx, dy) * 1000 + Math.hypot(d.x - x, d.y - y) + (d.found ? .5 : 0);
    if (v < bd) { bd = v; best = d; }
  }
  return best;
}
