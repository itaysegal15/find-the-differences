// התנוחות: שלד אחד לכל תנוחה, שכל חיה "לובשת" עם הפרווה שלה.
import { p, e, P, E, l, L, at, g, blob, fur, curl, tube, mir, clip, shade, ink } from './svg.js';
import { ANIMALS } from './animals.js';

const edge = (A, pts, seed = 1) => A.coat === 'long' ? fur(pts, 6, 18, seed) : A.coat === 'curly' ? curl(pts, 20) : blob(pts);

/** גפה: קו עבה + כף עם אצבעות */
export function limb(A, a, b, { w = 27, bend = 0, i = 0, sleeve, sl = .62, paw = true, sock } = {}) {
  const f = A.limb[i], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], h = Math.hypot(dx, dy) || 1;
  const q = [mx - dy / h * bend, my + dx / h * bend], d = `M${a}Q${q} ${b}`; const ww = A.furLimb ? w + 5 : w;
  const st = A.limbStripe || (i === 0 && A.limbStripe0), ang = Math.atan2(b[1] - q[1], b[0] - q[0]) * 180 / Math.PI;
  const foot = paw ? at(b[0], b[1], 1, ang - 90, sock ? E(0, 2, 19, 15, sock, 3) : A.furLimb && A.coat === 'long' ? P(fur([[-15, -8], [0, -14], [15, -8], [18, 6], [0, 14], [-18, 6]], 5, 11, 2), sock || A.paw, 3) : A.coat === 'curly' ? P(curl([[-14, -8], [0, -13], [14, -8], [17, 6], [0, 13], [-17, 6]], 14), sock || A.paw, 3) : E(0, 0, 17, 14, sock || A.paw, 3), sock ? '' : l('M-6 4v8M6 4v8', shade(A.paw, -.35), 2.6)) : '';
  let s = l(d, ink(f), ww + 7) + l(d, f, ww) + (st ? `<path d="${d}" fill="none" stroke="${st}" stroke-width="${ww}" stroke-dasharray="6 13" stroke-dashoffset="-10" opacity=".75"/>` : '') + foot;
  if (sleeve) { const t = sl, m1 = [a[0] + (q[0] - a[0]) * t, a[1] + (q[1] - a[1]) * t], m2 = [q[0] + (b[0] - q[0]) * t, q[1] + (b[1] - q[1]) * t], en = [m1[0] + (m2[0] - m1[0]) * t, m1[1] + (m2[1] - m1[1]) * t], ds = `M${a}Q${m1} ${en}`; s += l(ds, ink(sleeve), ww + 15) + l(ds, sleeve, ww + 8); }
  return s;
}
function tailOf(A, line, w = 1) {
  if (A.kind === 'bun') { const x = line[0][0] + (line[1][0] - line[0][0]) * .35, y = line[0][1] + (line[1][1] - line[0][1]) * .35; return P(fur([[x - 18, y], [x, y - 18], [x + 18, y], [x, y + 18]], 7, 11, 3), A.tail, 3); }
  const k = (A.bushy || 1) * w, pts = tube(line, line.map((_, i) => (i === 0 ? 15 : i === line.length - 1 ? 14 : 20) * k));
  const d = A.coat === 'long' || A.furTail ? fur(pts, 7, 18, 4) : A.coat === 'curly' ? curl(pts, 19) : blob(pts), n = line.length, tip = line[n - 1], pr = line[n - 2];
  return P(d, A.tail) + clip(d, e(tip[0], tip[1], 24 * k, 24 * k, A.tailTip) + (A.ring ? `<path d="M${line.map(q => q.join(' ')).join('L')}" fill="none" stroke="${A.ring}" stroke-width="${60 * k}" stroke-dasharray="7 15" opacity=".7"/>` : ''));
}
const spots = (A, q) => A.freckle ? q.map(([x, y]) => e(x, y, 3, 3.6, A.freckle)).join('') : '';
const collar = (A, y, w, o) => o.neck ?? (A.collar && !o.noCollar ? L(`M${-w} ${y}Q0 ${y + 22} ${w} ${y}`, A.collar, 9, 2.5) + E(0, y + 20, 7, 7, '#ffd34d', 2.5) : '');
const headAt = (A, x, y, s, rot, o) => at(x, y, s, rot, o.hatBack || '', A.head({ eye: 'open', mouth: 'smile', look: [0, 0], ...o }), o.hat ? at(0, A.kind === 'dog' ? -62 : -56, 1, 0, o.hat) : '', o.face || '');
const shadow = (w, o) => o.shadow === false ? '' : e(0, 2, w, 12, '#1d1533', 'opacity=".18"');

/**
 * character(id, pose, options) – החיה בקואורדינטות מקומיות, הרצפה ב-y=0.
 * אפשרויות: eye, mouth, tilt, hat/hatBack/face (מערכת הצירים של הראש), neck/torso/over/behind (של הגוף), hL/hR/fL/fR (כפות), holdL/holdR
 */
export function character(id, pose, o = {}) {
  const A = ANIMALS[id], M = A.marks[pose] || '';
  const body = (pts, extra = '') => { const d = edge(A, pts, 7); return P(d, A.base) + clip(d, M + (o.torso || '') + extra) + l(d, ink(A.base), 3.5); };
  if (pose === 'sit') {
    const pts = mir([[0, -168], [36, -152], [54, -110], [72, -60], [74, -20], [44, -2], [0, 0]]);
    return g(shadow(96, o), o.behind || '', tailOf(A, o.tail || [[58, -20], [96, -18], [112, -56], [94, -88]]), body(pts), E(-52, -10, 27, 14, A.paw, 3), E(52, -10, 27, 14, A.paw, 3), limb(A, [-20, -100], o.hL || [-22, -10], { i: 0, w: 28, bend: 3, sleeve: o.sleeve }), limb(A, [20, -100], o.hR && !o.armFront ? o.hR : [22, -10], { i: 1, w: 28, bend: -3, sleeve: o.sleeve, paw: true }),
      spots(A, [[-24, -40], [18, -56], [26, -34]]), o.over || '', headAt(A, 0, -212, 1, o.tilt || 0, o), collar(A, -152, 34, o), o.holdR ? at(...(o.hR || [22, -10]), 1, 0, o.holdR) : '', o.top || '');
  }
  if (pose === 'stand') {
    const sh = 36, sy = -128, fL = o.fL || [-28, -10], fR = o.fR || [28, -10], hL = o.hL || [-70, -70], hR = o.hR || [70, -70], pts = mir([[0, -156], [32, -144], [48, -108], [56, -66], [46, -34], [0, -24]]);
    const arm = (s, h, i, hold) => g(hold ? at(h[0], h[1], 1, 0, hold) : '', limb(A, [s * sh, sy], h, { i, w: 24, bend: (o['b' + (s < 0 ? 'L' : 'R')] ?? 12) * (h[1] < sy ? -s : s) * -1, sleeve: o.sleeve, sock: o.glove }));
    return g(shadow(74, o), o.behind || '', o.noTail ? '' : tailOf(A, o.tail || [[34, -44], [78, -40], [104, -72], [98, -112]]), o.noLegs ? '' : limb(A, [-24, -46], fL, { i: 2, w: 29, bend: o.kL || 0, sleeve: o.pants, sock: o.shoe }), o.noLegs ? '' : limb(A, [24, -46], fR, { i: 3, w: 29, bend: o.kR || 0, sleeve: o.pants, sock: o.shoe }), body(pts), o.over || '', o.armsBehindHead === false ? '' : arm(-1, hL, 0, o.holdL) + arm(1, hR, 1, o.holdR),
      headAt(A, 0, -206, .98, o.tilt || 0, o), collar(A, -146, 30, o), o.armsBehindHead === false ? arm(-1, hL, 0, o.holdL) + arm(1, hR, 1, o.holdR) : '', o.top || '');
  }
  if (pose === 'side') { // הולך / רץ / עף, הפנים לימין
    const legs = o.legs || [[-82, -8], [-46, -8], [44, -8], [80, -8]], pts = [[-100, -104], [-70, -138], [-10, -140], [50, -146], [84, -136], [90, -96], [62, -62], [0, -56], [-64, -60], [-96, -76]];
    return g(shadow(120, o), o.behind || '', tailOf(A, o.tail || [[-92, -112], [-126, -132], [-134, -172], [-112, -198]]), limb(A, [-60, -84], legs[1], { i: 3, w: 28, bend: 6, sock: o.shoe }), limb(A, [66, -88], legs[3], { i: 1, w: 26, sock: o.shoe }), body(pts), limb(A, [-74, -86], legs[0], { i: 2, w: 30, bend: 8, sock: o.shoe }), limb(A, [48, -88], legs[2], { i: 0, w: 27, sock: o.shoe }),
      o.legs ? '' : spots(A, [[54, -40], [-70, -36]]), o.over || '', headAt(A, 92, -178, .98, o.tilt || 0, o), at(92, -118, 1, 0, collar(A, 0, 34, o)), o.top || '');
  }
  if (pose === 'lie') { // שכיבת ספינקס
    const pts = [[-130, -30], [-116, -72], [-60, -94], [10, -96], [58, -100], [76, -60], [70, -12], [0, -2], [-110, -2]];
    return g(shadow(150, o), o.behind || '', tailOf(A, o.tail || [[-116, -20], [-156, -18], [-176, -48], [-160, -78]]), body(pts), limb(A, [52, -24], o.hR || [122, -14], { i: 1, w: 26 }), P(edge(A, [[-118, -34], [-88, -64], [-50, -46], [-46, -8], [-80, 0], [-114, -4]], 3), A.marks.lie && ['zarkor'].includes(id) ? '#2e2b36' : ['cavalier'].includes(id) ? '#b85e25' : A.base, 3), E(-44, -9, 28, 12, A.paw, 3), limb(A, [34, -22], o.hL || [96, -8], { i: 0, w: 27 }), o.over || '', headAt(A, 66, -138, 1, o.tilt || 0, o), at(64, -78, 1, 0, collar(A, 0, 34, o)), o.top || '');
  }
  if (pose === 'back') { // ישן על הגב, רגליים באוויר
    const pts = [[-116, -30], [-90, -56], [-20, -60], [60, -60], [96, -40], [92, -4], [0, 2], [-100, 0]];
    return g(shadow(130, o), tailOf(A, o.tail || [[-108, -14], [-146, -10], [-172, -26], [-184, -50]]), limb(A, [-78, -34], [-112, -90], { i: 2, w: 28, bend: 10 }), limb(A, [52, -40], [44, -108], { i: 1, w: 25, bend: -12 }), body(pts), o.over || '', limb(A, [-56, -30], [-48, -98], { i: 3, w: 29, bend: 10 }), limb(A, [28, -36], [8, -92], { i: 0, w: 25, bend: -14 }), headAt(A, 128, -52, 1, o.tilt ?? 62, o), o.top || '');
  }
}
/** שתי כפות נשענות על שפה (מכונית, סל, אמבטיה) */
export const pawsOn = (id, dx = 50, y = 0) => { const A = ANIMALS[id]; return [-1, 1].map(s => at(s * dx, y, 1.1, 0, A.coat === 'long' ? P(fur([[-17, -10], [0, -16], [17, -10], [18, 8], [0, 14], [-18, 8]], 5, 11, 2), A.paw, 3) : E(0, 0, 18, 15, A.paw, 3), l('M-6 4v8M6 4v8', shade(A.paw, -.35), 2.6))).join(''); };
