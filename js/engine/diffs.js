// מנגנון השינויים: כל סצנה היא פונקציה draw({d, ch}). d(id, type, level, original, alternative)
// מחזיר את הערך המקורי, או את החלופי אם השינוי פעיל. אותו קוד מצייר את שתי התמונות, ולכן אין הבדלים לא מתוכננים.
import { resetDefs, takeDefs, at } from '../art/svg.js';
import { character } from '../art/poses.js';
import { DECOR } from '../scenes/decor.js';

export const W = 800, H = 600, PER_LEVEL = 5;
export const TYPES = { gone: 'חפץ שנעלם', add: 'חפץ שנוסף', color: 'צבע חפץ', cloth: 'צבע בגד', shape: 'צורה', direction: 'כיוון', count: 'מספר פריטים', pattern: 'דוגמה', access: 'כובע או אביזר', bg: 'רקע', funny: 'שינוי בחיה', swap: 'חפץ שהתחלף' };

// ---------- תפאורה: כל חפץ בה הוא גם מועמד לשינוי ----------
const VARIANTS = { color: 'color', flip: 'direction', gone: 'gone' };
/** גודל לפי מרחק: באופק חצי גודל, בתחתית התמונה גודל מלא */
const depth = (y, h) => h == null ? 1 : .5 + .5 * Math.max(0, Math.min(1, (y - h) / (H - h)));
function drawItem([layer, x, y, size, make, col, col2], h, how) {
  if (how === 'gone') return '';
  const grounded = layer !== layer.toLowerCase(), k = size * (grounded ? depth(y, h) : 1), art = make(how === 'color' ? col2 : col);
  return (grounded ? `<ellipse cx="${x}" cy="${y + 1}" rx="${(38 * k).toFixed(1)}" ry="${(8 * k).toFixed(1)}" fill="#1d1533" opacity=".16"/>` : '') + at(x, y, how === 'flip' ? [-k, k] : k, 0, art);
}
/** מרכיב את הסצנה מהשכבות: רקע (S), מאחור (G), מאחורי הדמות (M), קדמה (F) */
function compose(scene, parts, active) {
  const dec = DECOR[scene.id], flat = parts.map(x => [x].flat(9).join(''));
  if (!dec) return flat.join('');
  const layers = { s: [], g: [], m: [], f: [] };
  dec.list.forEach((it, i) => { const how = Object.keys(VARIANTS).find(v => active.has(`e${i}:${v}`)); layers[it[0].toLowerCase()].push([it[2], drawItem(it, dec.h, how), it[0]]); });
  // בתוך כל שכבה: מה שרחוק יותר (גבוה בתמונה) מצויר קודם. שכבת הרקע נשמרת בסדר הכתיבה
  const pack = (k, sort = true) => (sort ? layers[k].map((q, i) => [...q, i]).sort((a, b) => a[0] - b[0] || a[3] - b[3]) : layers[k]).map(q => q[1]).join('');
  const [si, gi] = dec.at, me = flat.findIndex(x => x.includes('data-me')), drop = new Set(dec.drop || []);
  return flat.map((x, i) => (i === me ? pack('m') : '') + (drop.has(i) ? '' : x) + (i === si - 1 ? pack('s', false) : '') + (i === gi ? pack('g') : '')).join('') + pack('f');
}
/** כל שינויי התפאורה האפשריים. מי מהם באמת כשיר (גלוי, ברור, לא בולט מדי להיעלמות) נקבע ב-tools/check.py */
export const decorDiffs = scene => (DECOR[scene.id]?.list || []).flatMap((it, i) => Object.keys(VARIANTS).filter(v => v !== 'color' || it[6]).map(v => ({ id: `e${i}:${v}`, type: VARIANTS[v], extra: true, cloud: it[6] === '#ff9ccb', original: 'רגיל', alternative: v })));

function run(scene, active) {
  const list = [], seen = new Set();
  const d = (id, type, level, original, alternative) => {
    type = type === 'flip' ? 'direction' : type;
    if (!seen.has(id)) { seen.add(id); list.push({ id, type, level, original, alternative }); }
    return active.has(id) ? alternative : original;
  };
  d.once = d;
  d.gone = (id, lv, svg) => d(id, 'gone', lv, svg, '');
  d.add = (id, lv, svg) => d(id, 'add', lv, '', svg);
  d.col = (id, lv, a, b) => d(id, 'color', lv, a, b);
  d.flip = (id, lv, s) => d(id, 'direction', lv, [s, s], [-s, s]);
  const ch = (pose, x, y, s, o) => `<g data-me="1">${at(x, y, s, 0, character(scene.animal, pose, o))}</g>`;
  resetDefs();
  const body = compose(scene, scene.draw({ d, ch }), active);
  return { list, svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${takeDefs()}${body}</svg>` };
}
/** SVG של הסצנה עם רשימת שינויים פעילים */
export const renderScene = (scene, activeIds = []) => run(scene, new Set(activeIds)).svg;
const cache = new Map();
/** ההבדלים שכתובים בסצנה עצמה: id, type, level, original, alternative */
export const sceneDiffs = scene => cache.get(scene.id) || cache.set(scene.id, run(scene, new Set()).list).get(scene.id);
