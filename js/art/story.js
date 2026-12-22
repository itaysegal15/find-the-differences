// חפצים שמספרים את הסיפור של כל סצנה. הבסיס ב-(0,0), כמו props.js. הפרמטר הראשון הוא הצבע הראשי (כך כל חפץ יכול להחליף צבע)
import { p, e, c, r, P, E, C, R, l, L, at, g, op, rep, shade, ink, blob, clip } from './svg.js';
import * as A from './props.js';
import { character } from './poses.js';
const K = '#3a3142', W = '#ffffff', wood = '#c98b4a';
const mini = (s, ...x) => at(0, 0, s, 0, ...x);
/** חיה אחרת מהמשפחה כדמות משנה ברקע */
export const friend = (id, pose, o = {}) => character(id, pose, { shadow: false, ...o });
/** צופה מגבו, בקדמת התמונה */
export const fan = (col, kind = 'cat') => g(kind === 'cat' ? P('M-40 -62L-46 -112L-12 -86ZM40 -62L46 -112L12 -86Z', col) : kind === 'bun' ? E(-18, -122, 13, 42, col) + E(18, -122, 13, 42, col) : '', E(0, -48, 50, 48, col), kind === 'dog' ? E(-50, -50, 17, 34, shade(col, -.15)) + E(50, -50, 17, 34, shade(col, -.15)) : '', P('M-66 60Q-64 -6 0 -8Q64 -6 66 60Z', col), l('M-14 -76Q0 -84 14 -76', shade(col, .25), 5));

// --- במה ומסיבה ---
export const card = (col = '#ef4b5d') => R(-15, -22, 30, 44, 4, W, 3) + mini(.38, p(A.heartPath, col)) + c(-9, -15, 2.4, col) + c(9, 15, 2.4, col);
export const cabinet = (col = '#7a5bd6') => g(R(-48, -170, 96, 164, 5, col), P('M-58 -168L0 -200L58 -168Z', shade(col, -.15)), R(-38, -158, 34, 144, 3, shade(col, .2), 3), R(4, -158, 34, 144, 3, shade(col, .2), 3), at(-21, -100, .5, 0, p(A.starPath(), '#ffd23f')), at(21, -100, .5, 0, p(A.starPath(), '#ffd23f')), C(-8, -84, 3.5, '#ffd23f', 2), C(8, -84, 3.5, '#ffd23f', 2), R(-52, -10, 104, 10, 2, '#ffd23f', 3));
export const crystal = (col = '#a9d8ff') => P('M-20 0L-14 -16H14L20 0Z', '#ffc93d', 3) + C(0, -36, 24, col) + e(-8, -44, 7, 5, W, 'opacity=".8"') + at(5, -32, .3, 0, p(A.starPath(), W));
export const rings = (col = '#ffd23f') => [[-20, 0], [6, 14], [30, -4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="22" fill="none" stroke="${ink(col)}" stroke-width="9"/><circle cx="${x}" cy="${y}" r="22" fill="none" stroke="${col}" stroke-width="4.5"/>`).join('');
export const footlight = (col = '#ffe066') => P('M-16 0Q-16 -20 0 -20Q16 -20 16 0Z', '#4a4568', 3) + e(0, -12, 9, 6, col);
export const hangStar = (col = '#ffd23f', len = 90) => l(`M0 ${-len}V-20`, '#d9d0f0', 2) + mini(.62, A.star(col));
export const sign = (col, txt) => at(0, 0, 1, 6, L('M0 0V-52', wood, 6, 2.5), R(-34, -92, 68, 44, 5, col), at(0, -70, .5, 0, txt));
export const turntable = (col = '#4a4568') => g(P('M-110 -70H110L96 0H-96Z', col), at(0, -34, .7, 0, p(A.starPath(), '#ffd23f')), R(-118, -84, 236, 16, 4, shade(col, .2)), [-62, 62].map(x => E(x, -90, 36, 9, '#2b2833', 3) + e(x, -91, 11, 3, '#ff5d9e')), R(-16, -100, 32, 14, 3, '#8a8198', 2.5));
export const vinyl = (col = '#ff5d9e') => C(0, 0, 30, '#2b2833') + `<circle r="21" fill="none" stroke="#55506a" stroke-width="2"/><circle r="15" fill="none" stroke="#55506a" stroke-width="2"/>` + c(0, 0, 9, col) + c(0, 0, 2, W);
export const drinks = (col = '#8fd3f0') => g(R(-44, -46, 88, 46, 4, col), R(-52, -54, 104, 12, 4, W), [-32, 0, 32].map((x, i) => at(x, -54, .55, 0, P('M-16 -48H16L12 0H-12Z', ['#ff8fab', '#ffd23f', '#a6f0b0'][i], 3), L('M5 -44L13 -70', '#ef4b5d', 3, 1.5))));
export const keyboard = (col = '#ef6b57') => g(L('M-44 0L30 -52M44 0L-30 -52', '#6a6478', 6, 2.5), R(-66, -70, 132, 20, 4, col), r(-60, -66, 120, 11, 2, W), rep(9, i => r(-54 + i * 13, -66, 6, 6, 0, K)));
export const amp = (col = '#5b4a7a') => R(-34, -62, 68, 62, 6, col) + r(-26, -44, 52, 36, 3, '#cfc6e6') + l('M-20 -38v24M-8 -38v24M4 -38v24M16 -38v24', '#a79cc4', 3) + rep(4, i => c(-20 + i * 13, -53, 3, '#ffd23f'));
export const plateCake = (col = '#ff9ec4') => E(0, -4, 34, 8, W, 3) + P('M-18 -8V-28L16 -34L20 -10Z', col, 3) + l('M-17 -18L19 -22', W, 4) + C(-2, -37, 5, '#e0344a', 2);

// --- חלל ---
export const dome = (col = '#ff9f5a') => g(R(26, -34, 44, 34, 4, '#e6e8f2'), P('M-56 0Q-56 -62 0 -62Q56 -62 56 0Z', '#cfe9f7'), l('M-52 -20H52M-34 -48H34M-22 -58V0M22 -58V0', '#9fc3dd', 3), R(-14, -30, 28, 30, 10, col, 3), L('M0 -62V-84', '#8a8198', 4, 2), C(0, -88, 5, '#ff5d5d', 2));
export const rover = (col = '#ffb84a') => g(L('M20 -40V-70', '#8a8198', 5, 2), P('M4 -70Q20 -92 40 -76L22 -62Z', '#e6e8f2', 3), R(-48, -44, 96, 24, 6, col), R(-40, -56, 40, 14, 3, '#5b7fd1', 3), [-36, 0, 36].map(x => C(x, -13, 13, '#55506a') + c(x, -13, 5, '#cfc6e6')));
export const dish = (col = '#e6e8f2') => L('M-14 0L0 -34L14 0', '#8a8198', 6, 2.5) + at(0, -46, 1, -35, P('M-34 0Q0 34 34 0Z', col), L('M0 6V-18', '#8a8198', 4, 2), C(0, -20, 5, '#ff5d5d', 2));
export const footprints = (n = 4) => rep(n, i => e(i * 26, (i % 2) * 10, 8, 4.5, '#8d81bd') + e(i * 26 + 7, (i % 2) * 10, 3, 3, '#8d81bd'));
export const constel = (pts, col = '#fff7c2') => l('M' + pts.map(q => q.join(' ')).join('L'), col, 2, 'opacity=".5"') + pts.map(([x, y]) => at(x, y, .22, 0, p(A.starPath(), col))).join('');

// --- בית ---
export const photo = (id, frame = wood) => { const o = clip('M-30 -24h60v48h-60Z', r(-30, -24, 60, 48, 0, '#dff3ff') + at(0, 76, .42, 0, friend(id, 'sit'))); return R(-36, -30, 72, 60, 4, frame) + o; };
export const shelfBooks = (cols, w = 130) => g(A.shelf(w), cols.map((k, i) => at(-w / 2 + 20 + i * 17, 0, 1, 0, R(-7, -(40 + (i * 7) % 14), 14, 40 + (i * 7) % 14, 2, k, 2.5))));
export const vase = (col = '#7fc7e8', fl = '#ff8fab') => g([-12, 0, 12].map((x, i) => at(x * .4, -38, .62, x * 1.6, A.flower([fl, '#ffd23f', fl][i]))), P('M-12 -40Q-26 -18 -13 0H13Q26 -18 12 -40Z', col));
export const throwB = (col = '#ff9f7a') => P('M-34 -60Q0 -70 34 -60L38 20L26 12L14 22L0 12L-14 22L-26 12L-38 20Z', col) + l('M-34 -34Q0 -44 35 -34M-36 -8Q0 -18 37 -8', shade(col, .45), 6);
export const catTree = (col = '#cfc6d8') => g(R(-50, -16, 100, 16, 5, col), L('M-24 -16V-90M26 -16V-140', '#d9b27a', 14), l('M-31 -30h14M-31 -46h14M-31 -62h14M19 -40h14M19 -60h14M19 -80h14M19 -100h14', '#a8803f', 3), R(-54, -102, 62, 15, 6, col), R(-6, -154, 66, 15, 6, col), l('M44 -140v26', K, 2.5), C(44, -108, 8, '#ff5d73', 2.5));
export const slippers = (col = '#8ea7ff') => [-16, 18].map(x => E(x, -8, 15, 9, col, 3) + e(x - 4, -8, 7, 4, shade(col, -.35))).join('');
export const paper = () => at(0, -8, 1, -6, R(-28, -12, 56, 24, 2, '#f6f3ea', 2.6), l('M-22 -5H0M-22 2H-2', '#a7a3b5', 3), r(6, -7, 16, 13, 1, '#8fc7e8'));
export const nightstand = (col = wood) => g(R(-34, -56, 68, 56, 4, col), R(-26, -46, 52, 18, 3, shade(col, .15), 2.6), R(-26, -24, 52, 18, 3, shade(col, .15), 2.6), C(0, -37, 3, '#ffd23f', 1.6), C(0, -15, 3, '#ffd23f', 1.6));
export const lamp = (col = '#ffd166') => L('M0 0V-26', '#8a5d3c', 7, 2.5) + E(0, -2, 15, 4, '#8a5d3c', 2.5) + P('M-16 -56H16L25 -24H-25Z', col, 3);
export const toybox = (col = '#5fb8a8') => g(at(-24, -40, .5, 0, A.teddy()), at(8, -56, .7, 0, A.ball()), at(30, -36, .5, 0, A.robot()), R(-52, -44, 104, 44, 5, col), at(0, -22, .5, 0, p(A.starPath(), W)));
export const dollhouse = (col = '#ffc2d6') => g(R(-50, -90, 100, 90, 3, col), P('M-62 -88L0 -134L62 -88Z', '#8ea7ff'), l('M0 -88V0M-50 -44H50', ink(col), 4), [[-40, -80, '#fff0b3'], [10, -80, '#cfe9ff'], [-40, -36, '#d6f2dc'], [10, -36, '#fff0b3']].map(([x, y, k]) => r(x, y, 30, 30, 2, k)), at(-25, -50, .25, 0, A.lampF()), at(25, -8, .22, 0, A.teddy()));
export const track = () => `<ellipse rx="150" ry="28" fill="none" stroke="#8a5d3c" stroke-width="13" stroke-dasharray="4 11"/><ellipse rx="152" ry="31" fill="none" stroke="#8a8198" stroke-width="3"/><ellipse rx="142" ry="24" fill="none" stroke="#8a8198" stroke-width="3"/>`;
export const pins = (col = '#ef4b5d') => [-24, 0, 24].map((x, i) => at(x, i === 1 ? -6 : 0, 1, 0, P('M-8 0Q-14 -20 -5 -32Q-8 -46 0 -48Q8 -46 5 -32Q14 -20 8 0Z', W, 2.6), l('M-5 -32H5', col, 4))).join('');
export const chart = (col = '#a6e0b0') => R(-13, -70, 26, 140, 5, col, 3) + rep(8, i => l(`M-10 ${-58 + i * 17}h${i % 2 ? 9 : 14}`, K, 2.4)) + at(0, -76, .4, 0, A.star());
export const drawing = (bg = '#fff', x = A.sun()) => at(0, -8, 1, -8, R(-30, -14, 60, 28, 2, bg, 2.4), at(-8, 0, .22, 0, x), l('M8 6q6 -10 12 0', '#5fb869', 3));
export const canvases = (col = '#8fd3f0') => at(0, 0, 1, 7, R(-6, -92, 62, 92, 2, '#f6efe0'), at(-14, 0, 1, 0, R(-36, -80, 66, 80, 2, col), at(-3, -40, .8, 0, A.flowerHead('#ff8fab')), l('M-30 -12h54', '#5fb869', 6)));
export const bust = (col = '#e9e4ee') => g(R(-24, -22, 48, 22, 3, '#b9b4c8'), P('M-28 -22Q-26 -44 -10 -46L-10 -54H10L10 -46Q26 -44 28 -22Z', col), P('M-22 -92L-26 -120L-8 -106H8L26 -120L22 -92Q26 -52 0 -52Q-26 -52 -22 -92Z', col), l('M-12 -84h6M6 -84h6M-4 -70q4 5 8 0', '#8a8198', 3.4));
export const brushes = (col = '#ff9f5a') => g(l('M-8 -30L-16 -66M0 -30V-74M8 -30L18 -64', '#8a5d3c', 5), E(-17, -70, 4, 8, '#4dabf7', 2), E(0, -78, 4, 8, '#ff5d73', 2), E(19, -68, 4, 8, '#5fd068', 2), P('M-16 -36H16L13 0H-13Z', col, 3));
export const stool = (col = wood) => L('M-18 -44L-26 0M18 -44L26 0M0 -44V0', shade(col, -.15), 6, 2.5) + E(0, -46, 32, 9, col);
export const swatches = () => R(-34, -26, 68, 52, 3, W, 3) + rep(6, i => r(-28 + (i % 3) * 20, -20 + (i / 3 | 0) * 22, 16, 17, 2, ['#ff5d73', '#ffd23f', '#5fd068', '#4dabf7', '#a77be0', '#ff9f43'][i]));
export const armchair = (col = '#5f9f8a') => g(R(-54, -110, 108, 90, 24, col), R(-64, -62, 30, 58, 14, col), R(34, -62, 30, 58, 14, col), R(-38, -46, 76, 36, 10, shade(col, .15)), l('M-46 -4v8M46 -4v8', '#7a5230', 8));
export const logs = () => [[-20, -8], [4, -8], [28, -8], [-8, -24], [16, -24]].map(([x, y]) => C(x, y, 11, '#d9a86c', 3) + c(x, y, 4, '#a06d45')).join('');
export const libladder = (col = '#d9a05a') => at(0, 0, 1, 8, L('M-16 0V-250M16 0V-250', col, 6, 2.5), rep(9, i => l(`M-14 ${-22 - i * 27}H14`, ink(col), 6)));

// --- מטבח ואמבטיה ---
export const oven = (col = '#c96a4a') => g(P('M-76 0V-70Q-76 -138 0 -138Q76 -138 76 -70V0Z', col), l('M-74 -40H74M-66 -86H66M-30 -128V-86M30 -128V-86M-50 -86V-40M0 -86V-40M50 -86V-40', shade(col, -.25), 3), P('M-42 0V-44Q-42 -80 0 -80Q42 -80 42 -44V0Z', '#4a2a28'), mini(.62, A.fire()), L('M50 -132V-176', '#8a8198', 20));
export const pan = (col = '#5b5670') => l('M0 -52V-26', K, 3) + L('M0 -26V-4', col, 7, 2.5) + C(0, 18, 24, col) + c(0, 18, 16, shade(col, .2));
export const flour = (col = '#f4ead2') => P('M-24 0Q-30 -30 -22 -54L-26 -64H26L22 -54Q30 -30 24 0Z', col) + at(0, -28, .4, 0, p(A.heartPath, '#d9a05a'));
export const rollpin = (col = '#d9a05a') => at(0, -9, 1, -8, L('M-44 0H44', '#a8743a', 7, 2.5), R(-30, -9, 60, 18, 8, col));
export const dough = () => [-22, 4, 28].map((x, i) => E(x, -9, 14, 10, '#f6e3bd', 2.8)).join('');
export const bowlOf = (col = '#6fc7b5', top = '#3f6b3a') => rep(5, i => C(-18 + i * 9, -28 - (i % 2) * 5, 7, top, 2)) + P('M-32 -26H32Q28 0 12 0H-12Q-28 0 -32 -26Z', col);
export const herb = (pot = '#e2733f') => rep(6, i => E(-17 + (i % 3) * 17, -38 - (i / 3 | 0) * 14, 10, 8, '#5fb869', 2.4)) + P('M-17 -28H17L13 0H-13Z', pot, 3);
export const orders = () => l('M-76 0H76', '#8a8198', 5) + [-54, -18, 18, 54].map((x, i) => R(x - 12, 2, 24, 34 - (i % 2) * 7, 2, ['#fff', '#fff0b3', '#fff', '#ffe0ea'][i], 2.4) + l(`M${x - 7} 12h14M${x - 7} 19h10`, '#a7a3b5', 2.2)).join('');
export const towel = (col = '#ef6b57') => P('M-24 0H24V52H-24Z', col, 3) + l('M-22 38H22M-22 45H22', W, 4);
export const menu = (x, col = '#3f7f6b') => R(-42, -56, 84, 112, 5, col) + at(0, -24, .42, 0, x) + l('M-26 12H26M-26 26H14M-26 40H22', W, 4);
export const sponge = (col = '#ffd23f') => R(-22, -20, 44, 20, 6, col, 3) + c(-10, -12, 3, shade(col, -.25)) + c(4, -7, 2.5, shade(col, -.25)) + c(12, -14, 3, shade(col, -.25));
export const shampoo = (col = '#a77be0') => R(-13, -44, 26, 44, 7, col, 3) + R(-7, -56, 14, 13, 3, W, 2.6) + r(-9, -30, 18, 14, 2, W);
export const robe = (col = '#ffb3c7') => C(0, -4, 5, '#c98b4a', 2.5) + P('M-10 0Q0 8 10 0L36 24L28 66L22 60V112H-22V60L-28 66L-36 24Z', col) + l('M-10 2L0 52M10 2L0 52M-22 62H22', shade(col, -.25), 4);
export const laundry = (col = '#d9b27a') => E(-10, -60, 22, 12, '#8fc7e8', 3) + E(14, -60, 20, 11, '#ff9f9f', 3) + P('M-34 -54H34L27 0H-27Z', col) + l('M-32 -38H32M-30 -20H30M-14 -54L-11 0M14 -54L11 0', shade(col, -.25), 3);
export const paperRoll = () => R(-20, -7, 40, 7, 2, '#b9b4c8', 2.4) + R(-16, -14, 32, 28, 8, W, 3) + P('M-2 12H16V40H-2Z', W, 2.6);
export const towels = (col = '#8fd6b0') => [col, W, '#ffb3c7'].map((k, i) => R(-32, -16 - i * 15, 64, 15, 7, k, 3)).join('');

// --- עיר ---
export const skyline = (col = '#b9d3ee', n = 14) => rep(n, i => r(i * 62 - 20, -(70 + (i * 53) % 90), 54, 200, 3, i % 2 ? col : shade(col, .15)));
export const shop = (col = '#ff8fab', x = A.cupcake()) => g(R(-62, -110, 124, 110, 4, '#fff3df'), R(-50, -62, 62, 50, 3, '#bfeaff'), at(-19, -16, .55, 0, x), R(24, -62, 28, 62, 3, wood), P('M-70 -112H70L62 -78' + rep(6, () => 'q-10 12 -20.6 0') + 'Z', col), l('M-34 -110L-31 -78M0 -110V-78M34 -110L31 -78', W, 8));
export const busstop = (col = '#4d8fd1') => g(R(-60, -104, 8, 104, 2, '#8a8198', 3), R(52, -104, 8, 104, 2, '#8a8198', 3), r(-52, -92, 104, 62, 2, '#dff3ff', 'opacity=".8"'), R(-68, -114, 136, 14, 5, col), R(-42, -30, 84, 9, 3, wood, 3), l('M-32 -21V0M32 -21V0', '#6a6478', 5));
export const ramp = (col = '#ffb84a') => P('M-80 0Q-6 -6 20 -74H64V0Z', col) + l('M-52 -6Q4 -16 28 -68', shade(col, .4), 5) + R(16, -80, 54, 9, 3, '#8a8198', 3);
export const crossing = () => rep(6, i => p(`M${i * 34} 0h18l10 60h-20z`, W, 'opacity=".85"'));
export const heli = (col = '#5fb869') => g(L('M36 -2H92', col, 10), P('M84 -20L98 -20L96 8L86 4Z', col, 3), E(0, 0, 44, 28, col), P('M-42 -4Q-34 -26 -4 -26V4H-40Z', '#cfefff', 3), L('M0 -28V-40', K, 4, 1), E(0, -42, 66, 4, '#cfd6ea', 2.4), L('M-34 38H34', '#6a6478', 5, 2), l('M-18 26V36M18 26V36', '#6a6478', 5));
export const waterTower = (col = '#d98a5f') => L('M-22 0L-16 -40M22 0L16 -40M0 0V-40', '#7a5230', 5, 2) + R(-28, -88, 56, 50, 4, col) + l('M-28 -72H28M-28 -54H28', shade(col, -.3), 3) + P('M-34 -86L0 -112L34 -86Z', '#6a6478');
export const billboard = (col = '#ffe066', x = '') => L('M-34 0V-30M34 0V-30', '#6a6478', 7, 2.5) + R(-62, -96, 124, 68, 4, col) + at(0, -62, .55, 0, x);
export const tape = () => L('M-70 0V-40M70 0V-40', '#6a6478', 6, 2.5) + r(-70, -36, 140, 12, 0, '#ffd23f') + rep(7, i => p(`M${-66 + i * 20} -36h9l-6 12h-9z`, K));
export const smoke = (col = '#a7a3b5') => op(.8, C(0, 0, 16, col, 2.5), C(18, -22, 20, shade(col, .15), 2.5), C(4, -50, 25, shade(col, .3), 2.5), C(30, -76, 19, shade(col, .45), 2.5));
export const wallTires = (col = '#ef4b4b') => rep(5, i => rep(2, j => E(-72 + i * 36, -9 - j * 16, 18, 8, j ? (i % 2 ? col : '#ffffff') : '#4a4558', 2.6)));
export const grandstand = (col = '#4d76c9', n = 16, cheer = 1) => g(P('M-210 0V-96H210V0Z', shade(col, .35), 3), rep(3, j => rep(n, i => { const k = ['#ff8f8f', '#ffd98a', '#8fd0ff', '#a8e6a0', '#d9b0f5', '#ffb884'][(i * 5 + j * 2) % 6], x = -196 + i * 392 / (n - 1) + (j % 2) * 8, y = -78 + j * 28; return R(x - 9, y + 5, 18, 20, 6, k, 2) + C(x, y, 8, ['#e8b98f', '#8a6a55', '#f5efe6', '#6b6675'][(i + j) % 4], 2) + ((i + j) % 4 === 0 && cheer ? l(`M${x - 8} ${y + 8}l-6 -14M${x + 8} ${y + 8}l6 -14`, k, 4) : ''); })), P('M-222 -96L-206 -132H206L222 -96Z', col), l('M-140 -132V-96M-70 -132V-96M0 -132V-96M70 -132V-96M140 -132V-96', W, 9));
export const racer = (col = '#ff8b3d', num = '7') => g(P('M-60 -10Q-64 -26 -40 -28L-14 -30Q4 -44 24 -30L50 -26Q66 -22 64 -10Z', col), C(4, -38, 9, W, 2.6), R(-68, -40, 14, 16, 2, col, 3), C(-34, -8, 13, '#3a3644'), C(36, -8, 13, '#3a3644'), c(-34, -8, 5, '#ddd'), c(36, -8, 5, '#ddd'), c(-10, -20, 7, W));
export const gantry = (on = '#ff5d5d') => R(-64, -14, 128, 28, 6, '#3a3644') + rep(5, i => C(-46 + i * 23, 0, 8.5, on, 2));

// --- שלג ---
export const iceHole = () => e(0, -2, 48, 14, '#cfe3f2') + e(0, -1, 38, 10, '#4f8fc0') + at(8, 0, .4, -50, A.fish());
export const sled = (col = '#ef4b4b') => l('M-44 -4H40Q54 -4 52 -18', '#8a5d3c', 7) + l('M-28 -6V-18M24 -6V-18', '#8a5d3c', 5) + R(-44, -28, 86, 11, 5, col);
export const drift = (col = '#ffffff') => P('M-110 40Q-96 -16 -44 -14Q-10 -50 40 -24Q90 -26 110 40Z', col, 3) + l('M-60 6Q-36 -6 -14 2', '#c3d9ec', 5);
export const gate = (col = '#ef4b4b') => L('M-26 0V-62M26 0V-62', col, 5, 2) + r(-26, -58, 52, 26, 0, col) + at(0, -45, .3, 0, p(A.starPath(), W));
export const lift = (col = '#ef6b57') => l('M0 -30V-14', K, 4) + R(-24, -14, 48, 38, 9, col) + R(-17, -8, 14, 16, 3, '#dff3ff', 2.4) + R(3, -8, 14, 16, 3, '#dff3ff', 2.4);
export const skiRack = () => L('M-34 0V-26M34 0V-26M-40 -26H40', '#8a5d3c', 6, 2.5) + ['#ff7f3f', '#4d8fd1', '#5fd068', '#ffd23f'].map((k, i) => L(`M${-26 + i * 17} 0V-72`, k, 6, 2)).join('');

// --- טירה ומערב פרוע ---
export const armor = (col = '#aab4cc') => g(L('M34 0V-150', '#8a5d3c', 5, 2), P('M34 -178L44 -148H24Z', '#cfd6ea', 2.6), R(-17, -44, 14, 42, 5, col), R(3, -44, 14, 42, 5, col), P('M-24 -100Q0 -112 24 -100L20 -42H-20Z', col), at(0, -76, .4, 0, p(A.heartPath, '#ef4b5d')), L('M-24 -94L-32 -58M24 -94L33 -64', col, 9), P('M-18 -110Q-20 -140 0 -142Q20 -140 18 -110Q0 -102 -18 -110Z', col), r(-12, -128, 24, 6, 2, K), P('M0 -142Q6 -166 24 -158Q12 -152 6 -142Z', '#ef4b5d', 2.6));
export const pillar = (col = '#d9d3ea') => R(-22, -330, 44, 330, 2, col) + l('M-8 -310V-14M8 -310V-14', shade(col, -.15), 5) + R(-32, -346, 64, 20, 4, col) + R(-32, -14, 64, 14, 4, col);
export const castleWin = (skyc = '#bfe8ff') => P('M-32 46V-18Q-32 -54 0 -60Q32 -54 32 -18V46Z', '#8f9bc4', 5) + p('M-23 40V-16Q-23 -44 0 -50Q23 -44 23 -16V40Z', skyc) + l('M0 -48V40M-23 -4H23', '#8f9bc4', 5);
export const swords = (col = '#d94f5d') => at(0, 0, 1, 45, L('M0 -46V34', '#dfe5f2', 6, 2.4), L('M-12 24H12M0 26V42', '#ffc93d', 6, 2.4)) + at(0, 0, 1, -45, L('M0 -46V34', '#dfe5f2', 6, 2.4), L('M-12 24H12M0 26V42', '#ffc93d', 6, 2.4)) + mini(.42, at(0, 44, 1, 0, P('M-38 -86Q0 -72 38 -86Q42 -24 0 0Q-42 -24 -38 -86Z', col)));
export const candelabra = (col = '#ffc93d') => g(E(0, -4, 24, 7, col), L('M0 -4V-96M-30 -84Q-30 -64 0 -62Q30 -64 30 -84', col, 6, 2.5), [-30, 0, 30].map(x => at(x, x ? -86 : -98, .6, 0, A.candle('#fff'))));
export const feast = (col = '#8a3f5b') => g(P('M-90 -52H90L80 0H-80Z', col), R(-98, -62, 196, 13, 4, '#fff3df'), at(-52, -62, .5, 0, A.apple()), at(-24, -62, .42, 0, A.apple('#8fce4a')), at(20, -62, .55, 0, A.cake()), at(68, -62, .5, 0, A.candle()));
export const scroll = () => R(-24, -34, 48, 34, 2, '#f7e8c0', 2.6) + R(-29, -42, 58, 10, 5, '#f0d9a0', 2.6) + R(-29, -5, 58, 10, 5, '#f0d9a0', 2.6) + l('M-14 -25h28M-14 -17h20', '#b5743a', 3);
export const saloon = (col = '#c98455') => g(R(-86, -112, 172, 112, 3, col), P('M-94 -112V-160H-52V-180H52V-160H94V-112Z', shade(col, .12)), at(0, -142, .55, 0, p(A.starPath(), '#ffe066')), R(-20, -54, 19, 38, 3, '#8a4f2f'), R(1, -54, 19, 38, 3, '#8a4f2f'), R(-70, -72, 34, 32, 3, '#ffe9a8'), R(36, -72, 34, 32, 3, '#ffe9a8'), L('M-86 -92H86', '#8a4f2f', 6, 2.5));
export const wagon = (col = '#fff3df') => g(P('M-58 -44Q-62 -112 0 -112Q62 -112 58 -44Z', col), l('M-26 -108Q-34 -76 -28 -46M26 -108Q34 -76 28 -46', shade(col, -.2), 4), R(-66, -48, 132, 20, 3, '#a8693d'), [-40, 40].map(x => at(x, -20, .5, 0, A.wheel())));
export const tumble = (col = '#c9a05a') => rep(6, i => `<ellipse cy="-20" rx="${22 - i}" ry="${10 + i * 2}" fill="none" stroke="${ink(col)}" stroke-width="3" transform="rotate(${i * 30} 0 -20)"/>`);
export const horse = (col = '#a8693d') => g(L('M-34 -30V0M-20 -30V0M22 -30V0M36 -30V0', col, 9), l('M-46 -56q-14 8 -10 34', '#5a3522', 9), E(-2, -48, 48, 24, col), P('M26 -58L44 -104Q52 -112 62 -100L82 -84Q84 -72 72 -74L62 -78L52 -40Z', col), l('M30 -66Q38 -96 48 -106', '#5a3522', 9), c(62, -92, 3, K), R(-22, -76, 34, 14, 5, '#d94f45', 3));
export const cookpot = (col = '#4a4558') => L('M-30 0L0 -66L30 0', '#8a5d3c', 5, 2) + l('M0 -62V-40', K, 3) + E(0, -28, 19, 14, col) + at(0, 0, .22, 0, A.fire());
export const wanted = (x) => R(-24, -30, 48, 60, 2, '#f3dca6', 3) + l('M-15 -20H15', '#8a4f2f', 5) + at(0, 4, .3, 0, x) + l('M-12 22H12', '#8a4f2f', 3);

// --- טבע ---
export const bigLeaf = (col = '#2f8a52', n = 4) => rep(n, i => at(0, 0, 1, -52 + i * (104 / (n - 1)), P('M0 10Q-46 -60 0 -170Q46 -60 0 10Z', i % 2 ? col : shade(col, .1)), l('M0 0V-140M0 -40L-18 -62M0 -40L18 -62M0 -80L-16 -100M0 -80L16 -100', shade(col, -.25), 4)));
export const fern = (col = '#4ea253') => rep(5, i => at(0, 0, 1, -60 + i * 30, L('M0 0Q4 -30 0 -56', col, 5, 2), rep(4, j => E(-7, -14 - j * 11, 8, 4, col, 1.8) + E(7, -14 - j * 11, 8, 4, col, 1.8))));
export const falls = () => P('M-70 0V-150Q-60 -178 -30 -170H30Q62 -178 70 -150V0Z', '#a7a08f') + P('M-28 0V-168Q0 -158 28 -168V0Z', '#8fdcf5', 3) + l('M-14 -150V-10M2 -140V-6M16 -150V-14', W, 5, 'opacity=".8"') + e(0, 0, 60, 13, '#c9f0fb');
export const temple = (col = '#c9bd9a') => rep(4, i => R(-66 + i * 15, -24 - i * 24, 132 - i * 30, 24, 2, col, 3)) + R(-14, -24, 28, 24, 2, '#6b5f48', 3) + R(-20, -118, 40, 24, 2, col, 3) + P('M-28 -116L0 -136L28 -116Z', col, 3);
export const monkey = (col = '#a8703f') => g(l('M0 -70Q30 -56 14 -30', ink(col), 11), l('M0 -70Q30 -56 14 -30', col, 6), E(0, -18, 17, 20, col, 3), l('M-14 -20Q-28 -44 -16 -66', ink(col), 11), l('M-14 -20Q-28 -44 -16 -66', col, 6), C(-19, 14, 8, '#f0cfa5', 2.5), C(19, 14, 8, '#f0cfa5', 2.5), C(0, 14, 18, col, 3), E(0, 18, 13, 11, '#f0cfa5', 2), c(-5, 12, 2.6, K), c(5, 12, 2.6, K), l('M-5 20q5 5 10 0', K, 2.4));
export const snake = (col = '#8fd05a') => l('M-40 0Q-28 -26 -10 -6T24 -8T44 -28', ink(col), 17) + l('M-40 0Q-28 -26 -10 -6T24 -8T44 -28', col, 11) + E(46, -34, 13, 10, col, 3) + c(48, -37, 2.6, K) + l('M58 -32l9 2', '#ef4b5d', 3);
export const reeds = (col = '#6fa84a') => [-20, -6, 8, 22].map((x, i) => l(`M${x} 0Q${x + 3} -40 ${x + (i - 1.5) * 5} ${-78 - (i % 2) * 22}`, ink(col), 7) + l(`M${x} 0Q${x + 3} -40 ${x + (i - 1.5) * 5} ${-78 - (i % 2) * 22}`, col, 3.6) + (i % 2 ? E(x + (i - 1.5) * 5, -98, 5, 15, '#8a5230', 2.4) : '')).join('');
export const dock = (col = '#b57a45') => R(-80, -20, 160, 13, 2, col) + l('M-50 -20v13M-18 -20v13M14 -20v13M46 -20v13', ink(col), 3) + L('M-62 -8V22M-4 -8V22M56 -8V22', col, 9, 2.5);
export const heron = (col = '#dfe6f2') => l('M-4 -34V0M6 -34V0', '#e0903a', 3.4) + P('M-36 -36Q-14 -58 14 -48Q26 -60 18 -86Q18 -98 30 -98Q42 -94 30 -84Q38 -58 20 -40Q-6 -26 -36 -36Z', col, 3) + P('M36 -94L58 -90L36 -88Z', '#ffb13d', 2) + c(30, -92, 2.4, K);
export const tackle = (col = '#5fb869') => R(-26, -28, 52, 28, 4, col) + l('M-26 -16H26M-10 -28q0 -10 10 -10t10 10', ink(col), 3.6) + R(-5, -20, 10, 8, 2, '#ffd23f', 2);
export const veg = (col = '#8fd06a', n = 4) => rep(n, i => at(i * 34, 0, .5, 0, A.cabbage(col)));
export const trellis = (col = '#ef4b4b') => L('M-28 0V-84M0 0V-92M28 0V-84M-34 -34H34M-34 -64H34', '#b98352', 4, 2) + rep(7, i => E(-28 + (i * 19) % 62, -22 - (i * 23) % 60, 10, 8, '#5fb869', 2)) + [[-18, -30], [12, -48], [-10, -66], [22, -22], [26, -72]].map(([x, y]) => C(x, y, 6.5, col, 2)).join('');
export const barrow = (col = '#5fa8d8', top = A.pine) => g([-16, 2, 20].map((x, i) => at(x, -34, .5, x, [A.carrot(), A.cabbage(), A.carrot()][i])), P('M-40 -44H36L22 -14H-24Z', col), L('M22 -24L58 -38M-16 -14L-6 0', '#8a5d3c', 6, 2.5), C(-26, -9, 10, '#4a4558'));
export const scarecrow = (col = '#5b8fe0') => L('M0 0V-100M-42 -76H42', '#b98352', 6, 2.5) + P('M-20 -84H20L24 -34H-24Z', col) + l('M-42 -76l-8 6M-42 -76l-9 -2M42 -76l8 6M42 -76l9 -2', '#e0b84a', 4) + C(0, -102, 17, '#f3d9a5') + c(-6, -104, 2.6, K) + c(6, -104, 2.6, K) + l('M-6 -96q6 5 12 0', K, 2.6) + at(0, -114, .42, 0, A.strawhat('#ef4b5d'));
export const greenhouse = (col = '#dff6ee') => P('M-64 0V-50L0 -84L64 -50V0Z', col) + l('M-64 -50H64M-32 -67V0M0 -84V0M32 -67V0M-64 -24H64', '#7fb8a5', 3) + rep(4, i => e(-46 + i * 30, -10, 10, 9, '#6fc77f'));
export const gnome = (col = '#ef4b4b') => P('M-17 0Q-19 -28 0 -30Q19 -28 17 0Z', '#4d8fd1', 3) + P('M-14 -30Q0 6 14 -30Z', W, 2.6) + C(0, -34, 10, '#f5c9a0', 2.6) + P('M-15 -38L0 -78L15 -38Z', col, 3) + c(0, -32, 3.4, '#ef9a8a');
export const stones = (n = 5) => rep(n, i => E(i * 40, (i % 2) * 9, 17, 7, '#cfc6b8', 2.4));
export const sheep = (col = '#ffffff') => l('M-14 -8V0M12 -8V0', K, 5) + P('M-30 -20Q-36 -38 -18 -40Q-6 -52 8 -42Q28 -44 26 -24Q28 -8 8 -10Q-10 -4 -20 -10Q-32 -10 -30 -20Z', col, 3) + E(30, -34, 11, 12, '#4a4558', 2.6) + c(33, -36, 2.4, W) + E(20, -40, 6, 4, '#4a4558', 2);
export const sheepJump = (col, n) => mini(1, sheep(col)) + l('M-52 6q10 -22 24 -22', '#fff', 4, 'stroke-dasharray="3 9"');
export const cow = (col = '#ffffff') => g(l('M-30 -14V0M-16 -14V0M20 -14V0M34 -14V0', K, 7), l('M-46 -46q-14 10 -8 28', K, 4), R(-46, -56, 92, 42, 18, col), e(-18, -44, 14, 9, K), e(18, -28, 11, 8, K), E(-4, -10, 9, 6, '#ffb3c7', 2.4), P('M38 -66Q56 -78 74 -64Q80 -40 58 -34Q38 -40 38 -66Z', col), E(60, -42, 15, 9, '#ffb3c7', 2.6), c(50, -58, 3, K), c(66, -58, 3, K), l('M42 -68l-6 -9M70 -68l7 -9', '#c98b4a', 5));
export const pig = (col = '#ffb3c7') => l('M-18 -8V0M-6 -8V0M12 -8V0M24 -8V0', ink(col), 6) + l('M-34 -26q-10 -8 -2 -12t-4 -10', ink(col), 3.4) + E(-2, -24, 32, 20, col) + C(30, -30, 16, col) + P('M20 -42L18 -54L30 -46Z', col, 2.6) + E(40, -28, 8, 7, shade(col, -.1), 2.4) + c(38, -28, 1.7, K) + c(43, -28, 1.7, K) + c(29, -34, 2.5, K);
export const hen = (col = '#fff3df') => l('M-4 -6V2M6 -6V2', '#ff9f43', 3.4) + P('M-30 -34Q-22 -20 -8 -28Q2 -30 6 -46Q14 -58 24 -46Q30 -20 14 -6Q-22 0 -30 -34Z', col, 3) + P('M8 -52q2 -10 7 -5q4 -8 8 1z', '#ef4b4b', 2) + P('M26 -44L36 -40L26 -37Z', '#ffb13d', 2) + c(18, -45, 2.4, K);
export const tractor = (col = '#5fae4a') => g(R(-10, -86, 44, 44, 4, '#dff3ff'), R(-16, -92, 56, 10, 3, col), R(-62, -56, 104, 30, 6, col), L('M-44 -56V-80', '#6a6478', 5, 2), C(20, -24, 25, '#3a3644'), c(20, -24, 11, '#ffd23f'), C(-46, -14, 15, '#3a3644'), c(-46, -14, 6, '#ffd23f'));
export const silo = (col = '#d9d3e2') => R(-24, -130, 48, 130, 3, col) + l('M-24 -34H24M-24 -68H24M-24 -102H24', shade(col, -.2), 3) + P('M-26 -128Q0 -164 26 -128Z', '#d94f45');
export const crop = (col = '#f0cd6a', n = 7) => rep(n, i => l(`M${i * 17} 0V-34`, '#b98a35', 4) + E(i * 17, -40, 5.5, 12, col, 2));
export const lemonade = (col = '#ffe14a') => R(-44, -44, 88, 44, 3, '#fff3df') + R(-52, -52, 104, 11, 3, wood) + L('M-44 -52V-100M44 -52V-100', wood, 5, 2) + P('M-54 -98H54L46 -118H-46Z', col) + at(0, -20, .6, 0, E(0, 0, 19, 14, '#ffe14a')) + at(-18, -52, .5, 0, P('M-14 -46H14L11 0H-11Z', '#ffe98a', 3)) + at(18, -52, .4, 0, P('M-14 -46H14L11 0H-11Z', '#ffe98a', 3));
export const sprout = (n = 5) => rep(n, i => at(i * 30, 0, .8, 0, P('M0 0Q-15 -10 -13 -24Q-2 -18 0 0ZM0 0Q15 -10 13 -24Q2 -18 0 0Z', '#6fc77f', 2.2)));
export const mole = (col = '#6b5a68') => C(0, -24, 19, col, 3) + E(0, -18, 8, 5, '#ffb3c7', 2) + c(-7, -28, 2.6, K) + c(7, -28, 2.6, K) + P('M-46 6Q-38 -18 0 -14Q38 -18 46 6Z', '#8a5a35', 3);
export const crateOf = (x, col = wood) => g([-18, 0, 18].map(q => at(q, -30, .45, q, x)), R(-34, -34, 68, 34, 3, col), l('M-32 -17H32', ink(col), 3));

// --- גן שעשועים, פיקניק וקמפינג ---
export const swing = (col = '#ef4b5d') => L('M-60 0L-44 -100L-28 0M60 0L44 -100L28 0M-44 -100H44', col, 6, 2.5) + l('M-18 -98V-30M16 -98V-30', K, 2.6) + R(-23, -32, 44, 8, 3, '#ffd23f', 2.6);
export const slide = (col = '#ffd23f') => L('M-34 0V-78M-14 0V-78M-34 -20H-14M-34 -40H-14M-34 -60H-14', '#5b7fd1', 5, 2) + P('M-18 -80H4Q34 -18 66 -10V2Q24 0 -18 -66Z', col);
export const fountain = (col = '#c9c4d6') => l('M0 -60Q-26 -84 -34 -44M0 -60Q26 -84 34 -44M0 -56V-84', '#8fd6f5', 6) + P('M-8 -20L-5 -56H5L8 -20Z', col, 3) + E(0, -56, 22, 6, col, 3) + E(0, -18, 56, 12, '#8fdcf5') + P('M-58 -18Q-54 4 0 4Q54 4 58 -18Q0 0 -58 -18Z', col);
export const pond = () => E(0, 0, 90, 18, '#8fdcf5', 3) + l('M-50 -2q12 -6 24 0M18 4q12 -6 24 0', W, 3.4);
export const sandwich = (col = '#8fd06a') => P('M-26 -4L0 -34L26 -4Z', '#f6e3bd', 2.8) + l('M-22 -7H22', col, 5) + l('M-20 -1H20', '#ef6b57', 4);
export const pitcher = (col = '#ffe14a') => l('M18 -44Q38 -42 34 -22Q32 -10 18 -10', '#a9cbe0', 6) + P('M-20 -56H18L22 0H-22Z', '#eaf8ff') + p('M-18 -40H18L20 -3H-20Z', col) + E(-6, -28, 7, 6, '#fff3a8', 1.8);
export const plates = (col = '#8ea7ff') => rep(3, i => E(0, -4 - i * 6, 30, 7, i === 2 ? col : W, 2.6));
export const grapes = (col = '#a06be0') => [[-10, -26], [4, -28], [16, -24], [-4, -16], [10, -15], [3, -5]].map(([x, y]) => C(x, y, 8, col, 2)).join('') + l('M4 -34q2 -8 8 -8', '#7a5230', 4);
export const frisbee = (col = '#ff7f50') => E(0, 0, 26, 9, col) + e(0, -2, 15, 4, shade(col, .35)) + l('M-44 6H-32M-48 -4H-34', W, 4);
export const radio = (col = '#5fc7c7') => l('M12 -44L32 -70', K, 3) + R(-34, -44, 68, 44, 7, col) + C(-15, -21, 12, '#fff3df', 2.6) + C(17, -21, 12, '#fff3df', 2.6) + r(-10, -40, 20, 5, 2, W);
export const campchair = (col = '#4d8fd1') => L('M-28 0L20 -40M28 0L-20 -40', '#8a8198', 5, 2) + P('M-30 -44H30L24 -30H-24Z', col, 3) + P('M-28 -88H28L30 -46H-30Z', col, 3);
export const backpack = (col = '#ef6b57') => R(-28, -18, 56, 13, 6, '#8ea7ff', 3) + R(-24, -66, 48, 58, 14, col) + R(-16, -34, 32, 22, 5, shade(col, .2), 2.6) + l('M-8 -66q0 -10 8 -10t8 10', ink(col), 4);
export const canoe = (col = '#e2733f') => P('M-70 -22Q0 -4 70 -22Q56 6 0 6Q-56 6 -70 -22Z', col) + L('M-8 -40L20 6', '#8a5d3c', 4, 2);
export const kettle = (col = '#5fc7a8') => l('M-14 -36Q0 -62 14 -36', K, 4) + P('M-24 0Q-28 -34 0 -38Q28 -34 24 0Z', col) + P('M20 -22L40 -34L38 -24L22 -10Z', col, 2.6) + C(0, -40, 4, '#ffd23f', 2);
export const flies = (col = '#fff59a') => [[0, 0], [26, -14], [-22, -20], [12, 20]].map(([x, y]) => c(x, y, 13, col, 'opacity=".25"') + c(x, y, 4.5, col)).join('');
export const stump = (col = '#a06d45') => P('M-28 0Q-24 -16 -26 -32H26Q24 -16 28 0Z', col) + E(0, -32, 26, 8, '#e6c090') + e(0, -32, 13, 4, '#c99a62');
export const cabin = (col = '#a8703f') => R(-46, -50, 92, 50, 2, col) + l('M-46 -38H46M-46 -25H46M-46 -12H46', ink(col), 2.6) + P('M-58 -48L0 -88L58 -48Z', '#5f8f6b') + R(-11, -32, 22, 32, 2, '#6b4527', 2.6) + R(20, -36, 16, 14, 2, '#ffe9a8', 2.4) + R(22, -86, 12, 26, 2, '#a7a3b5', 2.6);
export const jars = () => ['#ff9f5a', '#ffd23f', '#a9e08a'].map((k, i) => at(-22 + i * 22, 0, .55, 0, A.lantern(k))).join('');

// --- ים ---
export const beachhut = (col = '#ff8fab') => R(-28, -54, 56, 54, 2, W) + rep(3, i => r(-22 + i * 18, -52, 9, 50, 0, col)) + P('M-36 -52L0 -84L36 -52Z', col) + R(-9, -32, 18, 32, 2, '#4d8fd1', 2.6);
export const parasol = (col = '#ff7f7f') => L('M0 0V-70', W, 5, 2) + P('M-48 -58Q-42 -100 0 -102Q42 -100 48 -58Z', col) + p('M-17 -58Q-14 -96 0 -101Q14 -96 17 -58Z', W);
export const buoy = (col = '#ef4b4b') => P('M-20 0L-10 -44H10L20 0Z', col) + p('M-15 -18L-12 -32H12L15 -18Z', W) + C(0, -50, 7, '#ffe066', 2.6) + e(0, 2, 28, 6, W, 'opacity=".6"');
export const foam = () => op(.9, rep(6, i => C(i * 30 - 75, (i % 2) * 8, 20 - (i % 3) * 4, W, 2)));
export const galleon = (col = '#7a4a30') => L('M-24 -20V-104M26 -20V-94', '#8a5d3c', 5, 2) + P('M-50 -94H0Q-6 -66 0 -44H-50Q-42 -68 -50 -94Z', '#3a3348', 3) + P('M4 -84H52Q46 -62 52 -42H4Q12 -62 4 -84Z', '#3a3348', 3) + at(-24, -68, .32, 0, E(0, -2, 17, 15, W, 2) + c(-6, -2, 4.5, K) + c(6, -2, 4.5, K)) + P('M-72 -30L-56 -18H56L74 -36Q64 12 40 12H-44Q-64 8 -72 -30Z', col) + c(-28, -4, 4, '#ffe066') + c(0, -4, 4, '#ffe066') + c(28, -4, 4, '#ffe066');
export const helm = (col = '#b57a45') => R(-16, -34, 32, 34, 3, '#8a5430') + at(0, -72, .85, 0, `<circle r="30" fill="none" stroke="${ink(col)}" stroke-width="13"/><circle r="30" fill="none" stroke="${col}" stroke-width="7"/>`, rep(4, i => at(0, 0, 1, i * 45, L('M0 -46V46', col, 4, 2))), C(0, 0, 9, '#ffd23f', 3));
export const rigging = () => l('M-50 0L-14 -330M50 0L14 -330M-18 0L-5 -330M18 0L5 -330', '#8a6a45', 4) + rep(10, i => l(`M${-46 + i * 3.5} ${-32 * i - 10}H${46 - i * 3.5}`, '#8a6a45', 3.4));
export const coins = () => [[-20, -5], [2, -5], [22, -6], [-9, -14], [12, -15], [2, -23]].map(([x, y]) => E(x, y, 11, 6, '#ffd23f', 2.2)).join('');
export const fin = (col = '#7a8fb0') => P('M-24 4Q-8 -40 18 -40Q10 -16 24 4Z', col) + l('M-40 6q12 -6 24 0t24 0t24 0', W, 4);
export const ring = (col = '#ff9ec4') => `<ellipse rx="34" ry="14" fill="none" stroke="${ink(col)}" stroke-width="23"/><ellipse rx="34" ry="14" fill="none" stroke="${col}" stroke-width="16"/><ellipse rx="34" ry="14" fill="none" stroke="#fff" stroke-width="16" stroke-dasharray="12 22"/>`;
export const lounger = (col = '#ffb84a') => P('M-60 -20H30L62 -64L74 -56L42 -8H-60Z', col) + l('M-46 -8V4M34 -8V4', '#8a8198', 6) + l('M-30 -19V-9M0 -19V-9', W, 6);
export const flops = (col = '#ff7f50') => [-12, 12].map(x => E(x, -5, 9, 6, col, 2.6) + l(`M${x - 5} -6L${x} -9L${x + 5} -6`, W, 2.6)).join('');
export const poolLadder = () => L('M-16 40V-30Q-16 -44 -4 -44M16 40V-30Q16 -44 28 -44', '#dfe5f2', 6, 2.5) + l('M-14 6H14M-14 22H14', '#8a93ad', 6);
export const wreck = (col = '#8a6a5a') => at(0, 0, 1, -10, L('M-30 -50V-130M34 -46V-104', shade(col, -.2), 8), P('M-110 -60L-90 -42H84L110 -70Q100 0 60 4H-70Q-104 -6 -110 -60Z', col), l('M-92 -24H92M-80 -8H78', ink(col), 3.4), c(-46, -30, 7, '#3a4a6a'), c(-12, -30, 7, '#3a4a6a'), c(22, -30, 7, '#3a4a6a'), P('M50 -20L70 -30L64 -8Z', '#3a4a6a', 2));
export const sub = (col = '#ffd23f') => L('M4 -30V-54H20', col, 6, 2.5) + R(-16, -44, 38, 20, 5, col) + E(0, 0, 56, 28, col) + [-28, 0, 28].map(x => C(x, -2, 9, '#bfeaff', 3)).join('') + P('M54 -14L74 -22V22L54 14Z', shade(col, -.15), 3);
export const reef = (col = '#7a86b8') => P('M-90 10Q-96 -30 -60 -40Q-44 -76 -8 -56Q24 -80 46 -44Q88 -40 90 10Z', col) + C(-46, -44, 11, '#ff8fab', 2.4) + C(30, -56, 9, '#ffd23f', 2.4) + C(4, -32, 8, '#8ce0c8', 2.4);
export const ray = (col = '#8f9fd0') => l('M30 6Q60 14 78 0', ink(col), 5) + P('M-34 -2Q-10 -30 6 -22Q34 -22 34 4Q26 16 8 14Q-16 26 -34 -2Z', col) + c(-18, -4, 2.8, K) + l('M-22 6q6 5 12 2', K, 2.4);

// --- אוויר ---
export const fields = (cols = ['#a9dc7a', '#f0dc8a', '#8fcf86', '#d9e08a', '#9ad69a']) => rep(6, i => p(`M${-440 + i * 150} 0h144l${30 - i * 10} 90h-160z`, cols[i % cols.length], 'stroke="#7fb86a" stroke-width="3"'));
export const river = () => p('M-20 0Q40 26 -10 46T60 110H130Q40 70 70 44T14 0Z', '#8fd6f2', 'stroke="#6fb8dc" stroke-width="3"');
export const tower = (col = '#ef6b57') => P('M-14 0L-10 -64H10L14 0Z', W) + P('M-28 -88L-20 -62H20L28 -88Z', '#bfeaff') + R(-30, -98, 60, 12, 4, col) + L('M0 -98V-118', K, 3, 1);
export const runway = () => p('M-60 40L-16 0H16L60 40Z', '#8a8fa8') + l('M0 4V10M0 16V24M0 30V38', W, 4.4);
export const windsock = (col = '#ff7f3f') => L('M0 0V-66', '#8a8198', 5, 2) + P('M2 -68L46 -60V-50L2 -44Z', col, 2.8) + p('M16 -65L28 -63V-47L16 -46Z', W);
export const chutist = (id, col = '#ff7f9e') => l('M-52 -120L-12 -52M52 -120L12 -52M0 -120V-60', K, 2.4) + P('M-64 -118Q-60 -180 0 -182Q60 -180 64 -118Q43 -130 21 -118Q0 -130 -21 -118Q-43 -130 -64 -118Z', col) + p('M-21 -118Q-18 -174 0 -181Q18 -174 21 -118Q0 -130 -21 -118Z', W) + at(0, 40, .42, 0, friend(id, 'stand', { hL: [-60, -200], hR: [60, -200] }));
export const cloudHouse = (col = '#ffb3c7') => mini(.5, A.house('#fff3df', col, '#8ea7ff')) + at(0, 8, .75, 0, A.cloud(1, '#e6def9'));

// --- מעבדה וכדורגל ---
export const dna = (a = '#ff6b9d') => rep(6, i => { const y = -60 + i * 22, w = Math.cos(i * 1.05) * 18; return l(`M${-w} ${y}H${w}`, '#b9b4c8', 4) + C(-w, y, 6, a, 2) + C(w, y, 6, '#4dabf7', 2); });
export const elements = () => R(-62, -40, 124, 80, 4, W, 3) + rep(24, i => r(-54 + (i % 8) * 14, -32 + (i / 8 | 0) * 22, 11, 18, 2, ['#ffb3c7', '#ffe08a', '#a9dcff', '#b8eaa0', '#d9c0f5'][(i * 3) % 5]));
export const computer = (col = '#7b8fd6') => R(-16, -12, 32, 12, 2, '#8a8198', 3) + R(-42, -72, 84, 60, 6, col) + r(-34, -64, 68, 44, 3, '#2f3f5f') + l('M-28 -42H-14L-6 -56L4 -30L12 -44H28', '#7fe0a0', 4);
export const burner = (col = '#5b7fd1') => P('M-6 -40Q0 -66 6 -40Z', '#4dabf7', 2.4) + R(-5, -40, 10, 32, 2, '#a7a3b5', 2.6) + E(0, -5, 18, 6, col, 2.8);
export const notes = () => [['#fff0a0', -22, 4, -5], ['#ffc2d6', 8, -8, 6], ['#bfe8ff', 26, 20, -4]].map(([k, x, y, a]) => at(x, y, 1, a, R(-13, -13, 26, 26, 1, k, 2), l('M-7 -5H7M-7 2H4', '#8a8198', 2))).join('');
export const scoreboard = (a = '3', col = '#2f3f7f') => { const d = { 1: 'M-5 -11L3 -17V17', 3: 'M-9 -14Q8 -20 6 -6Q4 0 -3 0Q9 0 8 9Q4 20 -10 14', 2: 'M-9 -9Q0 -22 9 -9Q9 0 -9 16H11' }; return L('M-46 40V62M46 40V62', '#6a6478', 7, 2.5) + R(-74, -42, 148, 84, 8, col) + r(-64, -18, 56, 50, 4, '#16204a') + r(8, -18, 56, 50, 4, '#16204a') + at(-36, 7, 1, 0, l(d[a], '#ffe066', 7)) + at(36, 7, 1, 0, l(d[1], '#ffe066', 7)) + rep(5, i => c(-28 + i * 14, -30, 4, i % 2 ? '#fff' : '#ffd23f')); };
export const floodlight = () => L('M0 0V-170', '#8a93ad', 8) + R(-34, -206, 68, 40, 5, '#5b6480') + rep(6, i => c(-21 + (i % 3) * 21, -196 + (i / 3 | 0) * 20, 7, '#fff7c9'));
export const net = (col = '#ffffff') => g(p('M-150 0L-128 -26V-150H128V-26L150 0V-172H-150Z', '#fff', 'opacity=".18"'), rep(13, i => l(`M${-144 + i * 24} -168L${-122 + i * 20.4} -28`, '#fff', 2, 'opacity=".85"')), rep(6, i => l(`M${-146 + i * 3} ${-160 + i * 24}H${146 - i * 3}`, '#fff', 2, 'opacity=".85"')), L('M-150 0V-172H150V0', col, 11));
export const cornerflag = (col = '#ffd23f') => L('M0 0V-84', W, 5, 2.2) + P('M2 -84L40 -70L2 -56Z', col, 3);
export const adboard = (col, x) => R(-62, -34, 124, 34, 3, col, 3) + at(-36, -17, .34, 0, x) + at(0, -17, .34, 0, x) + at(36, -17, .34, 0, x);
export const foamHand = (col = '#ffd23f') => P('M-18 0V-34Q-18 -44 -10 -44V-78Q-4 -88 4 -78V-46H18Q24 -44 22 0Z', col);
export const bottleCrate = (col = '#4dabf7') => g([-24, 0, 24].map(x => R(x - 9, -52, 18, 34, 6, col, 3) + R(x - 5, -62, 10, 11, 3, W, 2.4)), R(-42, -30, 84, 30, 4, '#5b6480'), l('M-40 -15H40', '#8a93ad', 4));
