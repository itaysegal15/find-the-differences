// קונפטי, כוכבים וניצוצות על קנבס אחד מעל הכל
const COL = ['#ff5d73', '#ffd23f', '#4dabf7', '#5fd068', '#a77be0', '#ff9f43', '#ff8fc7'];
let cv, cx, parts = [], raf = 0, last = 0;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export function initFx(canvas) { cv = canvas; cx = cv.getContext('2d'); const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); }; addEventListener('resize', fit); fit(); }
function star(r) { cx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; cx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } cx.closePath(); cx.fill(); }
function loop(t) {
  const dt = Math.min((t - last) / 16.7, 3) || 1; last = t; cx.clearRect(0, 0, innerWidth, innerHeight);
  parts = parts.filter(p => (p.life -= dt) > 0 && p.y < innerHeight + 40);
  for (const p of parts) { p.vy += p.g * dt; p.vx *= .985; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.globalAlpha = Math.min(1, p.life / 20); cx.fillStyle = p.c; if (p.s === 'star') star(p.r); else if (p.s === 'dot') { cx.beginPath(); cx.arc(0, 0, p.r * .5, 0, 7); cx.fill(); } else cx.fillRect(-p.r / 2, -p.r * .3 * Math.abs(Math.cos(p.a * 2)), p.r, p.r * .6 * Math.abs(Math.cos(p.a * 2)) + 1); cx.restore(); }
  raf = parts.length ? requestAnimationFrame(loop) : (cx.clearRect(0, 0, innerWidth, innerHeight), 0);
}
const go = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
const R = (a, b) => a + Math.random() * (b - a);
export function burst(x, y, n = 18) { if (calm) n = 5; for (let i = 0; i < n; i++) { const a = R(0, 6.28), v = R(2, 6.5); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, g: .13, a: R(0, 6), va: R(-.2, .2), r: R(7, 13), c: COL[i % 7], s: i % 3 ? 'star' : 'dot', life: R(35, 60) }); } go(); }
export function confetti(n = 130) { if (calm) n = 24; const W = innerWidth, H = innerHeight; for (let i = 0; i < n; i++) { const L = i % 2; parts.push({ x: L ? -10 : W + 10, y: R(H * .35, H * .8), vx: (L ? 1 : -1) * R(3, 4 + W / 90), vy: R(-13, -4), g: .2, a: R(0, 6), va: R(-.25, .25), r: R(9, 17), c: COL[i % 7], s: i % 4 ? 'rect' : 'star', life: R(90, 170) }); } go(); }
export function rain(n = 120) { if (calm) n = 20; for (let i = 0; i < n; i++) parts.push({ x: R(0, innerWidth), y: R(-innerHeight * .7, -10), vx: R(-1, 1), vy: R(1, 4), g: .04, a: R(0, 6), va: R(-.2, .2), r: R(9, 17), c: COL[i % 7], s: i % 3 ? 'rect' : 'star', life: R(160, 280) }); go(); }
export const clearFx = () => { parts = []; };
