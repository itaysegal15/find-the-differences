// "דברים שקורים": יצורים קטנים, תפאורה רחוקה ופרטים שממלאים את התמונה. אותן מוסכמות כמו props.js
import { p, e, c, r, P, E, C, R, l, L, at, g, op, rep, shade, rng, ink, blob, fur, tube } from './svg.js';
import * as A from './props.js';
const K = '#3a3142', eye = (x, y, s = 3.2) => c(x, y, s, K) + c(x + s * .35, y - s * .4, s * .35, '#fff');

// --- שמיים ---
export const flock = (n = 5, col = '#5b6a94') => rep(n, i => at([0, 34, -36, 64, -70, 96][i], [0, 14, 16, -8, 34, 26][i], [1, .8, .85, .7, .75, .6][i], 0, l('M-15 -5Q-8 -13 0 0Q8 -13 15 -5', col, 4)));
export const cloudLong = (s = 1, col = '#ffffff') => at(0, 0, s, 0, p('M-110 14Q-126 4 -108 -6Q-100 -24 -74 -16Q-56 -38 -28 -22Q-6 -44 22 -26Q48 -40 66 -18Q96 -24 104 -4Q124 4 108 14Z', col), p('M-110 14Q-114 11 -114 8Q0 12 113 6Q112 11 108 14Z', shade(col, -.08)));
export const cloudPuff = (s = 1, col = '#ffffff') => at(0, 0, s, 0, p('M-40 16Q-58 10 -48 -6Q-42 -28 -16 -24Q0 -46 22 -26Q48 -26 46 -4Q58 12 40 16Z', col), p('M-40 16Q-47 13 -49 8Q0 14 49 6Q48 13 40 16Z', shade(col, -.08)));
export const cloudy = (list, col, o = .9) => op(o, list.map(([x, y, s, k]) => at(x, y, 1, 0, (k === 1 ? cloudLong : k === 2 ? cloudPuff : A.cloud)(s, col))));
export const bannerPlane = (col = '#ff8b5c', b = '#ffe066') => g(l('M-60 0H-84', K, 2.5), P('M-84 -15Q-112 -24 -138 -14T-186 -14L-176 0L-186 16Q-160 6 -138 16T-84 15Z', b, 3), [-104, -132, -160].map((x, i) => at(x, 0, .26, 0, p(i % 2 ? A.starPath() : A.heartPath, '#ff5d73'))), at(0, 0, .8, 0, A.plane(col)));
export const paperPlane = () => g(l('M-30 14q-26 20 -40 2t-34 8', '#8fa3c8', 3, 'stroke-dasharray="7 8"'), P('M-28 8L42 -16L-6 22L-10 10Z', '#ffffff', 3), P('M-10 10L42 -16L-2 30Z', '#dfe7f5', 3));
export const parachute = (a = '#ff7f9e', b = '#fff', box = '#8e7bff') => g(l('M-34 -26L-6 20M34 -26L6 20M0 -26V20', K, 2), P('M-40 -26Q-38 -66 0 -66Q38 -66 40 -26Q27 -34 14 -26Q0 -34 -14 -26Q-27 -34 -40 -26Z', a, 3), p('M-14 -27Q-12 -62 0 -65Q12 -62 14 -27Q0 -34 -14 -27Z', b), at(0, 44, .42, 0, A.gift(box, '#ffd23f')));
export const dragonfly = (col = '#4dbfb0') => at(0, 0, 1, -18, E(-8, -12, 20, 6, '#e2f7ff', 2), E(-8, 12, 20, 6, '#e2f7ff', 2), E(12, -12, 18, 6, '#e2f7ff', 2), E(12, 12, 18, 6, '#e2f7ff', 2), L('M-36 0H12', col, 6, 2.5), C(20, 0, 8, col, 2.5), c(23, -3, 2.4, K));
export const starsBunch = (cols = ['#ffe066', '#ff9ec4', '#8ce0ff']) => cols.map((k, i) => at([0, 32, 12][i], [0, 12, 36][i], [.55, .4, .32][i], i * 12, A.star(k))).join('');
export const sparkles = (col = '#fff7c2') => [[0, 0, 1], [26, 16, .6], [8, 32, .45]].map(([x, y, s]) => at(x, y, s, 0, p('M0 -16Q3 -3 16 0Q3 3 0 16Q-3 3 -16 0Q-3 -3 0 -16Z', col))).join('');
export const satellite = () => at(0, 0, 1, -20, R(-54, -12, 34, 24, 3, '#5b7fd1', 3), R(20, -12, 34, 24, 3, '#5b7fd1', 3), l('M-37 -12V12M37 -12V12', '#a9c7ff', 3), R(-15, -17, 30, 34, 6, '#e6e8f2'), l('M0 -17V-32', K, 3), C(0, -35, 5, '#ff5d5d', 2));

// --- מרחק ---
export const mountains = (col = '#b9cbe8', snow = '#fff', y = 0) => g(p(`M-420 ${y}L-300 -130L-210 ${y - 40}L-110 -170L20 ${y}Z`, col), p(`M-40 ${y}L90 -120L170 ${y - 50}L270 -160L420 ${y}Z`, shade(col, -.06)), snow ? p('M-300 -130L-324 -104Q-300 -112 -280 -102ZM-110 -170L-138 -124Q-112 -136 -84 -128ZM90 -120L66 -98Q90 -104 108 -96ZM270 -160L240 -122Q268 -132 296 -128Z', snow) : '');
export const village = (cols = ['#ffd9b0', '#ffe9c4', '#f7c9d2', '#d9e6ff']) => [[-150, .5], [-96, .42], [-40, .55], [26, .44], [84, .5], [140, .4]].map(([x, s], i) => at(x, 0, s, 0, A.house(cols[i % cols.length], ['#e2836f', '#8ba0d8', '#6fb59a'][i % 3], '#a5745a'))).join('');
export const forest = (col = '#7fc58b', n = 9, w = 90) => rep(n, i => at((i - (n - 1) / 2) * w, (i % 2) * 6, .55 + (i * 7 % 4) * .08, 0, i % 3 === 1 ? A.pine(shade(col, -.08)) : A.tree(shade(col, (i % 3) * .06))));
export const windmill = (col = '#ffe3c2') => g(P('M-22 0L-14 -86H14L22 0Z', col), P('M-18 -84L0 -108L18 -84Z', '#ef6b57', 3), R(-7, -22, 14, 22, 5, '#8a5d3c', 3), at(0, -84, 1, 18, rep(4, i => at(0, 0, 1, i * 90, R(-3, -52, 6, 50, 1, '#8a5d3c', 2), R(3, -50, 14, 38, 2, '#fff', 2.5)))), C(0, -84, 6, '#ffd23f', 2.5));
export const lighthouse = () => g(P('M-60 0Q-50 -22 -20 -24H22Q52 -20 60 0Z', '#a7a3b5', 3), P('M-19 -20L-12 -118H12L19 -20Z', '#ffffff'), p('M-17 -44L-15 -68H15L17 -44ZM-13 -92L-12 -112H12L13 -92Z', '#ef5b5b'), R(-13, -138, 26, 20, 3, '#ffe89a', 3), P('M-18 -138L0 -158L18 -138Z', '#ef5b5b', 3));
export const isle = () => g(e(0, 0, 64, 12, '#f2d79a'), at(6, -2, .5, 0, A.palm()), at(-28, -2, .4, 0, A.rock()));

// --- יצורים קטנים שעושים משהו ---
export const squirrel = (col = '#c9773a') => g(P(blob([[-16, -4], [-44, -14], [-52, -52], [-34, -74], [-18, -62], [-28, -46], [-20, -24]]), shade(col, .12), 3), E(0, -20, 18, 21, col, 3), e(4, -16, 10, 14, '#ffe3bf'), C(8, -48, 15, col, 3), P('M-2 -58L0 -74L9 -61Z', col, 2.5), eye(13, -51, 3), C(23, -45, 3, K, 0), E(16, -24, 8, 10, '#8a5230', 2.5), R(8, -36, 16, 7, 3, '#6b3c20', 2), E(-4, -2, 13, 6, col, 2.5));
export const mouse = (col = '#b4afc2', item = A.cheese()) => g(l('M-24 -8q-22 4 -26 -12t-16 -8', shade(col, -.2), 4), at(44, 0, .55, 0, item), P('M-26 0Q-30 -30 0 -30Q14 -30 32 -10Q34 0 26 0Z', col, 3), C(2, -32, 11, col, 2.5), c(2, -32, 6, '#ffc2d0'), eye(16, -16, 3), c(33, -8, 3.6, '#ff8fab'), l('M20 -8l10 8', shade(col, -.3), 3));
export const ants = (n = 5, load = '#ffd76a') => rep(n, i => at(i * 32 - n * 16 + 16, 0, 1, 0, l('M-6 -4l-4 6M0 -4v6M6 -4l4 6', K, 2.2), c(-8, -7, 6, K), c(0, -7, 4.6, K), c(8, -9, 5, K), l('M10 -13l5 -6', K, 2), i % 2 ? '' : P('M-9 -13L8 -13L0 -26Z', load, 2.2)));
export const chick = (col = '#ffe066') => g(l('M-6 -2v6M6 -2v6', '#ff9f43', 3.5), C(0, -20, 19, col, 3), P('M-16 -20Q-10 -8 2 -16Q-4 -28 -16 -20Z', shade(col, -.1), 2.2), eye(8, -26, 3), P('M17 -26L28 -21L17 -17Z', '#ff9f43', 2), l('M-2 -38l-4 -8M2 -39l3 -8', shade(col, -.25), 3));
export const chicks = () => at(0, 0, 1, 0, chick()) + at(40, 2, .75, 0, chick('#fff0a0')) + at(72, 0, .7, 0, chick());
export const caterpillar = (col = '#8fd05a') => g([0, 1, 2, 3].map(i => C(-36 + i * 17, -12 - (i % 2) * 7, 12, i % 2 ? shade(col, .25) : col, 2.5)), C(34, -20, 15, col, 3), eye(38, -23, 3), l('M30 -34l-4 -10M39 -34l5 -9', K, 2.5), c(26, -45, 3, '#ff5d73'), c(45, -44, 3, '#ff5d73'), l('M33 -13q6 4 10 -1', K, 2.4));
export const spider = (len = 70, col = '#6a5a8c') => g(l(`M0 ${-len}V-14`, '#b9b4c8', 2.2), l('M-10 -4q-18 -10 -22 6M-11 2q-16 0 -16 14M10 -4q18 -10 22 6M11 2q16 0 16 14', K, 3), C(0, 0, 15, col, 3), c(-5, -2, 4.4, '#fff'), c(5, -2, 4.4, '#fff'), c(-4, -1, 2.3, K), c(6, -1, 2.3, K), l('M-4 7q4 3 8 0', K, 2));
export const frogJump = () => g(l('M-74 0Q-54 -60 -10 -44', '#7fb36a', 4, 'stroke-dasharray="3 11"'), at(14, -14, .8, -14, A.frog('#7fcf58')));
export const birdLetter = (col = '#7ab8ff') => g(A.bird(col), at(42, 14, 1, 8, R(-13, -9, 26, 18, 2, '#fff', 2.5), l('M-12 -8L0 3L12 -8', '#ef5b5b', 2.5)));
export const branchBirds = (cols = ['#ff8b5c', '#4dabf7', '#ffd23f']) => g(L('M-90 10Q-20 -4 90 6', '#8a5d3c', 8, 3), at(-70, 2, .5, -40, A.leaf('#5fb869')), at(78, 0, .5, 40, A.leaf('#5fb869')), cols.map((k, i) => at(-46 + i * 46, -14, .55, 0, A.bird(k))));
export const nest = () => g(chickHead(-14, -22), chickHead(12, -24), P('M-36 -16Q-32 12 0 12Q32 12 36 -16Q0 -4 -36 -16Z', '#a87a4a', 3), l('M-30 -8l18 12M-14 -6l18 12M4 -6l18 8M30 -8l-20 14', '#7a5230', 2.5));
const chickHead = (x, y) => C(x, y, 11, '#ffe066', 2.5) + c(x - 3, y - 2, 2, K) + c(x + 4, y - 2, 2, K) + P(`M${x - 4} ${y + 3}h8l-4 6Z`, '#ff9f43', 1.8);
export const snailRace = () => g(at(-34, 0, .7, 0, A.snail('#ff9f5a')), at(34, 0, .7, 0, A.snail('#7ab8ff')), at(82, 0, .45, 0, A.flag('#5fd068', 90)));
export const duckRow = () => g(at(44, 0, .75, 0, A.duck()), at(-14, 0, .45, 0, A.duck()), at(-52, 0, .45, 0, A.duck()), at(-90, 0, .45, 0, A.duck()));
export const penguinSlide = (sc = '#5fd068') => g(l('M-96 2H-50M-84 -12H-46', '#a9cde6', 5), at(14, -20, .6, 84, at(0, 46, 1, 0, A.penguin(sc))));
export const pigeon = (col = '#a9b2cc') => g(l('M-3 -2v7M6 -2v7', '#ff8b7a', 3), P('M-40 -16L-20 -30Q-4 -34 10 -28Q14 -48 26 -44Q36 -38 28 -20Q18 0 -4 -2Q-22 -4 -40 -16Z', col, 3), P('M-20 -20Q-4 -30 10 -16Q-4 -4 -20 -20Z', shade(col, -.18), 2.4), eye(25, -36, 2.6), P('M33 -36L42 -32L33 -30Z', '#ffb13d', 2));
export const whale = (col = '#6fa8dc') => g(l('M-6 -48q-4 -16 -18 -16M-6 -48q4 -16 18 -16', '#bfe8ff', 6), P('M-62 -10Q-60 -46 -6 -46Q44 -46 58 -16Q66 -34 84 -34Q82 -12 62 -4Q50 8 -20 8Q-58 8 -62 -10Z', col), p('M-58 -4Q-20 6 40 2Q20 8 -20 7Q-52 7 -58 -4Z', '#eaf6ff'), eye(-38, -18, 3.6), l('M-50 -8q8 6 18 2', ink(col), 3));
export const dolphin = (col = '#7fa8d8') => g(P('M-56 6Q-34 -40 14 -34Q22 -46 32 -46Q30 -36 32 -28Q52 -16 60 4Q70 2 80 10Q66 14 58 24Q52 14 48 8Q22 -14 -14 -2Q-36 4 -48 14Q-52 12 -56 6Z', col, 3), eye(-30, -10, 3), l('M-52 6q14 2 22 -6', ink(col), 2.4));
export const seahorse = (col = '#ffb04d') => g(P(blob([[4, -60], [22, -52], [40, -46], [22, -38], [20, -20], [24, 0], [8, 22], [-8, 30], [2, 40], [16, 34], [10, 46], [-8, 46], [-18, 30], [-6, 12], [-14, -12], [-10, -40]]), col, 3), eye(12, -48, 3), P('M-14 -18L-28 -10L-13 -2Z', shade(col, .3), 2.4), l('M2 -22h14M4 -8h14M4 6h12', ink(col), 2.4));
export const smallFish = (cols = ['#ffd23f', '#ff7fb0', '#7be0a8', '#ff922b']) => cols.map((k, i) => at([0, 40, 12, 54][i], [0, 14, 30, -14][i], .38, 0, A.fish(k))).join('');
export const crabby = (col) => at(0, 0, .7, 0, A.crab(col));
export const lizard = (col = '#a6c94f') => g(l('M-12 -6l-8 10M14 -8l-6 12M-4 -10l-6 -12M22 -12l-4 -12', col, 5), P('M-70 2Q-44 -4 -30 -10Q0 -22 26 -18Q44 -22 48 -12Q46 -2 28 -2Q0 0 -30 -2Q-52 2 -70 2Z', col, 3), eye(38, -13, 2.6), rep(4, i => c(-20 + i * 11, -11, 2.4, shade(col, -.3))));

// --- גינה, רחוב וחוץ ---
export const pebbles = (col = '#b9b4c4') => E(-18, -6, 12, 7, col, 2.5) + E(4, -8, 14, 9, shade(col, .15), 2.5) + E(24, -5, 9, 6, col, 2.5);
export const daisies = (cols = ['#ffffff', '#ffd9ec', '#fff3a8']) => cols.map((k, i) => at(-24 + i * 24, (i % 2) * 5, .5, 0, A.flower(k, i === 2 ? '#ff9f43' : '#ffd23f'))).join('');
export const grass = (col = '#5fb35c') => rep(5, i => l(`M${-22 + i * 11} 0q${-4 + i * 2} -14 ${-8 + i * 4} -${20 + (i * 5) % 9}`, col, 4.5));
export const fallenLeaves = (cols = ['#e8813a', '#f0b040', '#d9563a']) => cols.map((k, i) => at(-24 + i * 24, -8 - (i % 2) * 5, .6, 60 + i * 70, A.leaf(k))).join('');
export const acorns = () => [-12, 10].map((x, i) => at(x, 0, .85, i * 24 - 10, E(0, -12, 9, 12, '#d9954a', 2.5), P('M-12 -18Q0 -34 12 -18Z', '#8a5a35', 2.5))).join('');
export const bench = (col = '#c98b4a') => g(L('M-44 0V-26M44 0V-26M-44 -26V-62M44 -26V-62', '#5b5670', 6, 2.5), R(-56, -62, 112, 10, 3, col, 3), R(-56, -48, 112, 10, 3, col, 3), R(-60, -30, 120, 10, 3, col, 3));
export const bin = (col = '#5fae8a') => P('M-20 -46H20L15 0H-15Z', col, 3) + R(-24, -54, 48, 9, 4, col, 3) + l('M-8 -38l2 30M8 -38l-2 30', shade(col, -.25), 3);
export const crate = (col = '#c98b4a', top = '') => g(top, R(-32, -44, 64, 44, 3, col), l('M-32 -30H32M-32 -15H32M-20 -44V0M20 -44V0', ink(col), 2.6));
export const rope = () => [0, 1, 2].map(i => E(0, -6 - i * 9, 26 - i * 2, 8, '#d9b36c', 2.6)).join('');
export const treasureMap = () => at(0, -20, 1, -10, P('M-34 -20Q-17 -26 0 -20T34 -20V20Q17 26 0 20T-34 20Z', '#f3dca6', 3), l('M-22 8q10 -18 20 -6t18 -10', '#b5743a', 3, 'stroke-dasharray="5 6"'), l('M14 -12l10 10M24 -12l-10 10', '#ef4b4b', 4));
export const bottleNote = () => at(0, -10, 1, 72, R(-9, -18, 18, 34, 7, '#bfe9dd', 2.6), R(-5, -30, 10, 13, 2, '#bfe9dd', 2.6), R(-5, -38, 10, 9, 2, '#b98352', 2.2), r(-4, -10, 8, 20, 2, '#fff8e1'));
export const clothesline = (cols = ['#ff9f9f', '#9fd0ff', '#ffe08a']) => g(l('M-90 -44Q0 -28 90 -44', '#8a8198', 3), cols.map((k, i) => { const x = -52 + i * 52; return i === 1 ? P(`M${x - 12} -36H${x + 12}V-8L${x + 6} 14H${x + 1}L${x} -4L${x - 1} 14H${x - 6}L${x - 12} -8Z`, k, 2.6) : P(`M${x - 9} -37L${x - 24} -26L${x - 17} -14L${x - 12} -18V8H${x + 12}V-18L${x + 17} -14L${x + 24} -26L${x + 9} -37Q${x} -30 ${x - 9} -37Z`, k, 2.6); }));
export const scooter = (col = '#ff6b9d') => g(L('M-34 -12H24L34 -66', col, 6, 2.5), L('M22 -66H46', K, 5, 1.5), C(-34, -8, 9, '#4a4558', 2.5), C(28, -8, 9, '#4a4558', 2.5));
export const puddle = (col = '#9fd8f2') => e(0, 0, 44, 8, col) + e(-10, -2, 14, 2.4, '#fff', 'opacity=".7"');
export const tires = () => [0, 1].map(i => E(0, -9 - i * 17, 26, 9, '#4a4558', 2.6) + e(0, -11 - i * 17, 12, 3.6, '#8a8198')).join('');
export const hay = () => R(-36, -42, 72, 42, 8, '#f0cd6a') + l('M-14 -42V0M14 -42V0', '#c98b2a', 4) + l('M-30 -28l10 4M-4 -30l8 6M22 -22l8 5M-28 -12l8 3M-2 -12l8 -4', '#c99a35', 2.6);
export const pumpkin = () => g(E(-14, -18, 16, 18, '#ff9a3d', 2.6), E(14, -18, 16, 18, '#ff9a3d', 2.6), E(0, -18, 14, 20, '#ffab55', 2.6), l('M0 -38q0 -8 8 -10', '#5f8f45', 6));
export const beehive = () => g(E(0, -14, 26, 12, '#f0b84a', 2.6), E(0, -30, 22, 11, '#f7c860', 2.6), E(0, -44, 14, 9, '#f0b84a', 2.6), c(0, -16, 7, '#6b3c20'), at(36, -46, .45, 0, A.bee()));
export const signPaw = (col = '#e8bd84') => g(L('M0 0V-34', '#9b6a43', 7, 2.5), R(-30, -66, 60, 34, 5, col), c(0, -44, 8, '#8a5d3c'), c(-11, -53, 4, '#8a5d3c'), c(0, -57, 4, '#8a5d3c'), c(11, -53, 4, '#8a5d3c'));
export const shovel = () => at(0, 0, 1, 16, L('M0 -26V-84', '#b98352', 6, 2.5), l('M-10 -86H10', '#7a5230', 7), P('M-14 -30H14V-10Q12 4 0 8Q-12 4 -14 -10Z', '#a9b2cc', 3));

// --- בפנים ---
export const lights = (cols = ['#ffe066', '#ff8fab', '#8ce0ff', '#a6f0b0'], w = 240, n = 8) => g(l(`M${-w / 2} 0Q0 44 ${w / 2} 0`, '#6a6478', 3), rep(n, i => { const t = (i + .5) / n, x = -w / 2 + w * t, y = 88 * t * (1 - t); return E(x, y + 9, 6, 9, cols[i % cols.length], 2); }));
export const hangPlant = (pot = '#ffb13d') => g(l('M-18 0L0 -44L18 0', '#8a5d3c', 3), [-26, -10, 10, 26].map((x, i) => l(`M${x * .5} 8Q${x} 10 ${x} ${40 + (i % 2) * 16}`, '#4fae67', 5) + E(x, 44 + (i % 2) * 16, 6, 8, '#6fc77f', 2)), P('M-24 -4H24L17 20H-17Z', pot, 3));
export const yarn = (col = '#ff7fb0') => g(l('M16 -4q26 6 34 -4t24 2', col, 4), C(0, -18, 19, col, 3), l('M-16 -24q16 -10 30 -2M-18 -14q18 -10 36 -2M-8 -2q8 -20 -2 -34M6 -1q12 -14 6 -32', shade(col, -.22), 3));
export const bowl = (col = '#5b9fe0', food = '#b5743a') => g(p('M-22 -18Q-14 -30 0 -26Q12 -34 22 -18Z', food), P('M-34 -20H34L26 0H-26Z', col, 3), at(0, -9, .2, 0, p(A.heartPath, '#fff')));
export const bone = () => at(0, -10, 1, -12, P('M-20 -5Q-34 -18 -36 -4Q-44 4 -32 8Q-26 16 -20 6H20Q26 16 32 8Q44 4 36 -4Q34 -18 20 -5Z', '#fff8ec', 3));
export const fishbowl = () => g(P('M-24 -58H24Q50 -28 26 0H-26Q-50 -28 -24 -58Z', '#dff6ff', 3), p('M-36 -34H36Q38 -14 24 -3H-24Q-38 -14 -36 -34Z', '#8fd6f2'), at(0, -20, .42, 0, A.fish()), E(0, -58, 24, 5, '#dff6ff', 2.5));
export const spinTop = (a = '#ff5d73', b = '#ffd23f') => at(0, -2, 1, 12, L('M0 -48V-34', '#8a8198', 5, 2), P('M-28 -26Q-20 -38 0 -38Q20 -38 28 -26Q14 -6 0 0Q-14 -6 -28 -26Z', a, 3), p('M-26 -25H26L20 -16H-20Z', b));
export const cookies = () => g(E(0, -4, 40, 9, '#fff', 3), [[-16, -14], [10, -14], [-3, -24]].map(([x, y]) => E(x, y, 14, 8, '#d9994f', 2.5) + c(x - 5, y - 1, 2, '#6b3c20') + c(x + 4, y + 1, 2, '#6b3c20') + c(x, y - 4, 1.8, '#6b3c20')));
export const juice = (col = '#ffb13d') => L('M6 -40L14 -70', '#ff5d73', 4, 1.6) + P('M-16 -48H16L12 0H-12Z', col, 3) + r(-12, -44, 5, 34, 2, '#fff', 'opacity=".5"');
export const utensils = () => g(L('M-50 -34H50', '#8a5d3c', 6, 2.5), [[-34, '#ef6b57'], [0, '#8a8198'], [34, '#5fae8a']].map(([x, k], i) => l(`M${x} -32V10`, ink(k), 8) + l(`M${x} -32V10`, k, 4) + (i === 0 ? E(x, 18, 9, 11, k, 2.5) : i === 1 ? R(x - 9, 8, 18, 22, 4, k, 2.5) : C(x, 18, 10, k, 2.5))));
export const garlic = () => g(l('M0 -44V-20', '#c9a86a', 4), [[0, -14], [-10, 0], [10, 2], [0, 16]].map(([x, y]) => E(x, y, 9, 10, '#fff8ee', 2.4)));
export const chiliHang = () => g(l('M0 -44V-18', '#7a5230', 4), [-20, -6, 8, 22].map((a, i) => at(0, -18, 1, a, P('M-4 0Q-10 24 2 40Q10 22 5 0Z', i % 2 ? '#ff7f3f' : '#ef4b4b', 2.4))));
export const cushion = (col = '#ffb13d', st = '#fff') => at(0, -16, 1, -8, P('M-34 -18Q0 -26 34 -18Q40 0 34 16Q0 24 -34 16Q-40 0 -34 -18Z', col, 3), at(0, -1, .4, 0, p(A.starPath(), st)));
export const socks = (a = '#ff8fab', b = '#fff') => [0, 1].map(i => at(-16 + i * 30, 0, 1, i * 16 - 6, P('M-8 -36H8V-14Q22 -10 22 -2Q18 4 -4 2Q-10 0 -8 -14Z', a, 2.6), r(-7, -34, 14, 5, 0, b), r(-7, -25, 14, 5, 0, b))).join('');
export const candy = (cols = ['#ff6b9d', '#4dabf7', '#ffd23f']) => cols.map((k, i) => at(-26 + i * 26, -8 - (i % 2) * 4, .7, i * 40 - 20, P('M-12 0L-26 -9V9ZM12 0L26 -9V9Z', k, 2.6), C(0, 0, 13, k, 2.6), l('M-6 -9q8 8 2 18', '#fff', 3.5))).join('');
export const confettiBits = (seed = 1, n = 16, w = 160, h = 90) => { const q = rng(seed); return rep(n, i => at(q() * w - w / 2, q() * h - h / 2, 1, q() * 180, i % 3 ? r(-6, -3, 12, 6, 1, ['#ff5d73', '#ffd23f', '#4dabf7', '#5fd068', '#a77be0'][i % 5]) : c(0, 0, 4.5, ['#ff5d73', '#ffd23f', '#4dabf7', '#5fd068', '#a77be0'][i % 5]))); };
export const streamer = (col = '#ff8fab') => l('M0 -40q18 10 0 20t0 20t0 20t0 20', ink(col), 9) + l('M0 -40q18 10 0 20t0 20t0 20t0 20', col, 5);
export const poster = (bg = '#fff0b3', inner = '', w = 60, h = 78) => R(-w / 2, -h / 2, w, h, 3, bg, 3) + inner + c(0, -h / 2 + 6, 3.5, '#ef4b4b');
export const drapes = (col = '#ffd23f') => l('M-40 0Q0 30 40 0', ink(col), 10) + l('M-40 0Q0 30 40 0', col, 5);
export const broom = () => at(0, 0, 1, 10, L('M0 -30V-116', '#b98352', 6, 2.5), P('M-16 0L-9 -34H9L16 0Q0 6 -16 0Z', '#f0cd6a', 3), l('M-6 -4v-20M6 -4v-20', '#c99a35', 2.5));
export const alarm = (col = '#5fc7c7') => g(l('M-14 -4l-5 6M14 -4l5 6', K, 4), C(-13, -42, 7, '#ffd23f', 2.5), C(13, -42, 7, '#ffd23f', 2.5), C(0, -22, 21, col, 3), c(0, -22, 14, '#fff'), l('M0 -31V-22H7', K, 3));
export const paintTubes = () => ['#ff5d73', '#4dabf7', '#5fd068'].map((k, i) => at(-24 + i * 24, -8, 1, 60 + i * 30, R(-7, -14, 14, 24, 3, '#eef0f7', 2.4), r(-6, -4, 12, 9, 1, k), R(-3, -21, 6, 7, 1, k, 2))).join('');
export const gears = () => [[0, 0, 1, '#8fa3c8'], [34, 20, .7, '#ffb84a']].map(([x, y, s, k]) => at(x, y, s, 10, rep(8, i => at(0, 0, 1, i * 45, R(-5, -26, 10, 12, 2, k, 2.4))), C(0, 0, 19, k, 2.6), c(0, 0, 7, '#fff'))).join('');
export const milk = () => P('M-15 0V-34L-8 -48H8L15 -34V0Z', '#ffffff', 3) + R(-9, -56, 18, 9, 2, '#4dabf7', 2.4) + r(-14, -26, 28, 13, 0, '#8fd0ff');
export const zebra = (n = 5) => rep(n, i => r(i * 26, 0, 14, 62, 3, '#fff', 'opacity=".9"'));
