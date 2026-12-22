// כלי ציור בסיסיים. אות גדולה = צורה עם קו מתאר, אות קטנה = צורה שטוחה.
let defs = new Map(), uid = 0;
export const resetDefs = () => { defs = new Map(); uid = 0; };
export const takeDefs = () => `<defs>${[...defs.values()].join('')}</defs>`;

const f1 = n => Math.round(n * 10) / 10;
const rgb = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); };
/** מבהיר (t>0) או מכהה (t<0) צבע */
export const shade = (h, t) => '#' + rgb(h).map(v => Math.round(t > 0 ? v + (255 - v) * t : v * (1 + t)).toString(16).padStart(2, '0')).join('');
export const ink = h => { const [r, g, b] = rgb(h); const l = (r * 3 + g * 6 + b) / 2550; return l < .2 ? shade(h, -.55) : shade(h, -.55); };

const key = s => s.replace(/[^a-z0-9]/gi, '_');
/** גרדיאנט אנכי (או אופקי) */
export function lg(a, b, horiz) {
  const id = 'g' + key(a + b + (horiz ? 'h' : ''));
  if (!defs.has(id)) defs.set(id, `<linearGradient id="${id}" x1="0" y1="0" x2="${horiz ? 1 : 0}" y2="${horiz ? 0 : 1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`);
  return `url(#${id})`;
}
export function rg(a, b, op = 1, op2 = op) {
  const id = 'r' + key(a + b + op + '_' + op2);
  if (!defs.has(id)) defs.set(id, `<radialGradient id="${id}"><stop offset="0" stop-color="${a}" stop-opacity="${op}"/><stop offset="1" stop-color="${b}" stop-opacity="${op2}"/></radialGradient>`);
  return `url(#${id})`;
}
export function clip(d, content) {
  const id = 'c' + (++uid);
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${content}</g>`;
}
const vol = f => f[0] === '#' ? lg(shade(f, .16), shade(f, -.1)) : f;
const out = (f, w = 3.5) => `stroke="${f[0] === '#' ? ink(f) : '#4a3a55'}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

export const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
export const e = (cx, cy, rx, ry, f, x = '') => `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${f}" ${x}/>`;
export const c = (cx, cy, r, f, x) => e(cx, cy, r, r, f, x);
export const r = (x, y, w, h, rx, f, z = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${f}" ${z}/>`;
export const P = (d, f, w) => p(d, vol(f), out(f, w));
export const E = (cx, cy, rx, ry, f, w) => e(cx, cy, rx, ry, vol(f), out(f, w));
export const C = (cx, cy, rr, f, w) => E(cx, cy, rr, rr, f, w);
export const R = (x, y, w, h, rx, f, sw) => r(x, y, w, h, rx, vol(f), out(f, sw));
/** קו */
export const l = (d, s, w = 4, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
/** קו עבה עם מתאר (גפיים, מוטות, צינורות) */
export const L = (d, s, w = 14, o = 3.5) => l(d, ink(s), w + o * 2) + l(d, s, w);
/** מיקום: x, y, קנה מידה (מספר או [sx,sy]), סיבוב */
export const at = (x, y, s, rot, ...k) => `<g transform="translate(${f1(x)} ${f1(y)})${rot ? ` rotate(${f1(rot)})` : ''}${s === 1 ? '' : ` scale(${Array.isArray(s) ? s.join(' ') : s})`}">${k.flat(9).join('')}</g>`;
export const op = (o, ...k) => `<g opacity="${o}">${k.flat(9).join('')}</g>`;
export const g = (...k) => k.flat(9).join('');

export function rng(seed) { let a = seed * 7919 + 13; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const rep = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
export const mir = pts => [...pts, ...pts.slice().reverse().filter(q => Math.abs(q[0]) > .5).map(([x, y]) => [-x, y])];

function sample(pts, n = 14) {
  const o = [], m = pts.length;
  for (let i = 0; i < m; i++) {
    const [a, b, c2, d] = [pts[(i + m - 1) % m], pts[i], pts[(i + 1) % m], pts[(i + 2) % m]];
    for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(k => .5 * (2 * b[k] + (c2[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c2[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c2[k] + d[k]) * t3))); }
  }
  return o;
}
/** קו חלק סגור דרך נקודות */
export function blob(pts) {
  const m = pts.length; let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 0; i < m; i++) {
    const [a, b, c2, q] = [pts[(i + m - 1) % m], pts[i], pts[(i + 1) % m], pts[(i + 2) % m]];
    d += `C${f1(b[0] + (c2[0] - a[0]) / 6)} ${f1(b[1] + (c2[1] - a[1]) / 6)} ${f1(c2[0] - (q[0] - b[0]) / 6)} ${f1(c2[1] - (q[1] - b[1]) / 6)} ${f1(c2[0])} ${f1(c2[1])}`;
  }
  return d + 'Z';
}
function even(pts, step) {
  const s = sample(pts), o = []; let len = 0; const cum = [0];
  for (let i = 1; i <= s.length; i++) { const a = s[i - 1], b = s[i % s.length]; len += Math.hypot(b[0] - a[0], b[1] - a[1]); cum.push(len); }
  const n = Math.max(6, Math.round(len / step)); let k = 0;
  for (let i = 0; i < n; i++) { const t = i * len / n; while (cum[k + 1] < t) k++; const a = s[k], b = s[(k + 1) % s.length], u = (t - cum[k]) / (cum[k + 1] - cum[k] || 1); o.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); }
  return o;
}
const area = q => q.reduce((s, a, i) => { const b = q[(i + 1) % q.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0);
/** מתאר פרוותי: ציציות שיער לאורך הצורה */
export function fur(pts, len = 9, step = 15, seed = 1) {
  const q = even(pts, step), sg = area(q) > 0 ? 1 : -1, R0 = rng(seed); let d = `M${f1(q[0][0])} ${f1(q[0][1])}`;
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length], dx = b[0] - a[0], dy = b[1] - a[1], h = Math.hypot(dx, dy) || 1, nx = dy / h * sg, ny = -dx / h * sg, L0 = len * (.6 + R0() * .8);
    const tx = (a[0] + b[0]) / 2 + nx * L0 + dx * .3 * (dy * 1 >= 0 ? 1 : -1), ty = (a[1] + b[1]) / 2 + ny * L0 + Math.abs(dy) * .35 + len * .15;
    d += `Q${f1(a[0] + nx * L0 * .7)} ${f1(a[1] + ny * L0 * .7)} ${f1(tx)} ${f1(ty)}Q${f1((a[0] + b[0]) / 2 + nx * 2)} ${f1((a[1] + b[1]) / 2 + ny * 2)} ${f1(b[0])} ${f1(b[1])}`;
  });
  return d + 'Z';
}
/** מתאר מתולתל */
export function curl(pts, step = 20) {
  const q = even(pts, step), sg = area(q) > 0 ? 1 : 0;
  return `M${f1(q[0][0])} ${f1(q[0][1])}` + q.map((a, i) => { const b = q[(i + 1) % q.length], h = Math.hypot(b[0] - a[0], b[1] - a[1]) * .56; return `A${f1(h)} ${f1(h)} 0 0 ${sg} ${f1(b[0])} ${f1(b[1])}`; }).join('') + 'Z';
}
/** צינור משתנה עובי סביב קו - לזנבות ולאוזניים */
export function tube(line, w) {
  const a = [], b = [];
  line.forEach((q, i) => { const u = line[Math.max(0, i - 1)], v = line[Math.min(line.length - 1, i + 1)], h = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, nx = -(v[1] - u[1]) / h, ny = (v[0] - u[0]) / h, k = w[i] / 2; a.push([q[0] + nx * k, q[1] + ny * k]); b.unshift([q[0] - nx * k, q[1] - ny * k]); });
  return [...a, ...b];
}
