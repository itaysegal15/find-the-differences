// 8 החיות. לכל חיה: צבעים, פרווה, ראש, סימני גוף לפי תנוחה. התנוחות עצמן ב-poses.js
import { p, e, c, P, E, l, at, g, op, blob, fur, curl, tube, mir, clip, shade, rng, rep, lg, r } from './svg.js';

const DARK = '#2b2833';
const HEAD = { cat: mir([[0, -62], [34, -62], [68, -36], [80, 6], [62, 42], [30, 60], [0, 64]]), dog: mir([[0, -66], [40, -60], [68, -30], [72, 8], [58, 42], [30, 62], [0, 68]]), bun: mir([[0, -66], [34, -60], [58, -30], [68, 10], [62, 42], [32, 62], [0, 66]]) };

function eye(x, y, s, o, mode, look = [0, 0]) {
  const k = o.lid || DARK;
  if (mode === 'happy') return l(`M${x - 17 * s} ${y + 6}Q${x} ${y - 20 * s} ${x + 17 * s} ${y + 6}`, k, 6);
  if (mode === 'sleep') return l(`M${x - 17 * s} ${y - 2}Q${x} ${y + 16 * s} ${x + 17 * s} ${y - 2}`, k, 5.5);
  const w = mode === 'wow' ? 1.14 : 1, rx = 19 * s * w, ry = 22 * s * w;
  return g(e(x, y, rx + 3, ry + 3, o.rim || '#17141d'), e(x, y, rx, ry, lg(shade(o.iris, -.28), shade(o.iris, .25))),
    e(x + look[0], y + look[1], rx * o.pupil * (mode === 'wow' ? .7 : 1), ry * o.pupil * (mode === 'wow' ? .7 : 1), '#0f0d14'),
    e(x - rx * .3, y - ry * .38, rx * .36, ry * .34, '#fff'), c(x + rx * .36, y + ry * .4, rx * .17, '#fff', 'opacity=".85"'));
}
const eyes = (o, m, dx, y, s, look) => { const [a, b] = m === 'wink' ? ['open', 'happy'] : m === 'winkL' ? ['happy', 'open'] : [m, m]; return eye(-dx, y, s, o, a, look) + eye(dx, y, s, o, b, look); };
const tongue = (y, s = 1) => P(`M${-11 * s} ${y}L${-11 * s} ${y + 17 * s}A${11 * s} ${12 * s} 0 0 0 ${11 * s} ${y + 17 * s}L${11 * s} ${y}Z`, '#f58ca0', 2.5) + l(`M0 ${y + 5}L0 ${y + 16 * s}`, '#d9647d', 2.5);
function mouth(m, y, k = DARK, w = 15) {
  const curve = l(`M${-w} ${y + 1}Q${-w * .5} ${y + 11} 0 ${y + 1}Q${w * .5} ${y + 11} ${w} ${y + 1}`, k, 3.8);
  if (m === 'tongue') return tongue(y + 6) + curve;
  if (m === 'open') return P(`M${-w} ${y + 3}Q0 ${y + 9} ${w} ${y + 3}Q${w - 1} ${y + 29} 0 ${y + 29}Q${-w + 1} ${y + 29} ${-w} ${y + 3}Z`, '#8c2f45', 3) + e(0, y + 23, w * .55, 5, '#f58ca0') + curve;
  if (m === 'o') return E(0, y + 12, 7, 8, '#8c2f45', 3);
  return curve;
}
const whisk = (col, y = 24, s = 1) => rep(3, i => l(`M${40 * s} ${y + i * 7}Q${66 * s} ${y - 6 + i * 9} ${94 * s} ${y - 8 + i * 13}M${-40 * s} ${y + i * 7}Q${-66 * s} ${y - 6 + i * 9} ${-94 * s} ${y - 8 + i * 13}`, col, 2));
const blush = (x, y, o = .5) => op(o, e(-x, y, 12, 8, '#ff8f9c'), e(x, y, 12, 8, '#ff8f9c'));
const catEar = (f, inner, h = 1, tuft) => [-1, 1].map(s => at(0, 0, [s, 1], 0, P(`M22 -50Q${42} ${-72 - 38 * h} ${70} ${-74 - 44 * h}Q${84} ${-62 - 8 * h} 76 -16Z`, f), p(`M38 -54Q${50} ${-68 - 28 * h} ${65} ${-68 - 32 * h}Q${74} ${-56} 68 -30Z`, inner), tuft ? l(`M44 -46Q50 -70 62 -84M52 -42Q60 -62 68 -72`, tuft, 4) + l(`M69 ${-72 - 44 * h}l5 -14`, ink2, 5) : '')).join('');
const ink2 = '#3a281c';
const nose = (f, y, s = 1) => P(`M${-10 * s} ${y - 5 * s}Q0 ${y - 9 * s} ${10 * s} ${y - 5 * s}Q${8 * s} ${y + 5 * s} 0 ${y + 7 * s}Q${-8 * s} ${y + 5 * s} ${-10 * s} ${y - 5 * s}Z`, f, 2.5) + e(-3 * s, y - 4 * s, 3 * s, 1.8 * s, '#fff', 'opacity=".6"');
const stripes = (col, ds, w = 6) => l(ds, col, w, 'opacity=".85"');
const strands = (seed, n, col, x0, x1, y0, y1, len, w = 3) => { const q = rng(seed); return rep(n, () => { const x = x0 + q() * (x1 - x0), y = y0 + q() * (y1 - y0), k = len * (.6 + q() * .7); return l(`M${x.toFixed(1)} ${y.toFixed(1)}q${(x * .06).toFixed(1)} ${(k * .5).toFixed(1)} ${(x * .16).toFixed(1)} ${k.toFixed(1)}`, col, w); }); };
const curls = (seed, n, col, x0, x1, y0, y1) => { const q = rng(seed); return rep(n, () => l(`M${(x0 + q() * (x1 - x0)).toFixed(1)} ${(y0 + q() * (y1 - y0)).toFixed(1)}q9 -11 15 -1q3 9 -7 9`, col, 3)); };

export const ANIMALS = {
  // ---------- חתולים ----------
  zarkor: {
    name: 'טנצ\'יק', kind: 'cat', coat: 'short', base: '#fdfaf6', tail: '#2e2b36', tailTip: '#2e2b36', limb: ['#fdfaf6', '#fdfaf6', '#fdfaf6', '#fdfaf6'], paw: '#ffffff', shadow: '#d9d2e2',
    marks: { sit: e(52, -46, 34, 40, '#2e2b36') + e(-60, -118, 12, 22, '#2e2b36'), stand: e(50, -52, 26, 34, '#2e2b36') + e(-52, -96, 14, 20, '#2e2b36'), side: e(-72, -98, 40, 38, '#2e2b36') + e(-4, -122, 26, 22, '#2e2b36') + e(68, -140, 34, 22, '#2e2b36'), lie: e(-92, -50, 40, 46, '#2e2b36') + e(-22, -80, 26, 20, '#2e2b36'), back: e(-96, -28, 28, 34, '#2e2b36') + e(10, -8, 30, 12, '#2e2b36') },
    head(o) {
      const h = blob(HEAD.cat);
      return g(catEar('#2e2b36', '#77606e', 1), P(h, '#fdfaf6'), clip(h, g(
        p('M-90 -90L90 -90L90 22Q70 34 50 26Q26 20 17 -2Q9 -20 5 -50Q0 -58 -5 -50Q-8 -20 -18 -2Q-28 22 -52 27Q-72 32 -90 20Z', '#2e2b36'), e(-30, -46, 26, 9, '#4d4959', 'opacity=".7"'),
        p('M-7 -12Q8 -22 14 -2Q22 16 12 30Q-2 38 -12 26Q-14 14 -10 2Z', '#2e2b36'), e(0, 58, 19, 11, '#2e2b36'))),
        l(h, '#17141d', 3.5), eyes({ iris: '#b9c65a', pupil: .62, rim: '#0d0b11', lid: '#f3efe6' }, o.eye, 35, -4, 1, o.look), nose('#3a3340', 24, .9), mouth(o.mouth, 33, '#17141d'), whisk('#e9e4f0'), blush(56, 34));
    }
  },
  tabby: {
    name: 'שמש', kind: 'cat', coat: 'long', base: '#ad7d45', tail: '#8a5e33', tailTip: '#3f2b1d', ring: '#3f2b1d', limb: ['#b98a50', '#b98a50', '#a67640', '#a67640'], limbStripe: '#4d3524', paw: '#c99c62', shadow: '#6b4527', bushy: 1.7, ruff: '#e2bd84',
    marks: { sit: e(0, -92, 38, 56, '#dcb377', 'opacity=".75"') + stripes('#4d3524', 'M66 -60q-20 4 -30 16M68 -36q-18 0 -28 12M-66 -60q20 4 30 16M-68 -36q18 0 28 12'), stand: e(0, -78, 32, 56, '#e2bd84') + stripes('#4d3524', 'M60 -100q-18 2 -26 10M60 -74q-18 2 -26 10M60 -48q-18 2 -26 10M-60 -100q18 2 26 10M-60 -74q18 2 26 10M-60 -48q18 2 26 10'), side: stripes('#4d3524', 'M-70 -138q-8 24 4 46M-42 -140q-8 26 4 50M-12 -140q-8 26 4 50M18 -138q-8 24 4 46M-94 -110q4 16 14 26', 8), lie: stripes('#4d3524', 'M-110 -70q14 4 20 24M-82 -88q14 10 16 34M-50 -90q12 10 14 34M-18 -86q10 10 12 30', 8), back: e(0, -30, 80, 26, '#e2bd84') + stripes('#4d3524', 'M-70 -4q6 -14 4 -22M-30 0q6 -14 4 -22M20 0q6 -14 4 -22', 7) },
    head(o) {
      const pts = HEAD.cat.map(([x, y]) => [x * 1.02, y]), h = fur(pts, 5, 16, 3);
      const ruff = fur(mir([[0, -30], [60, -34], [98, 10], [88, 58], [48, 88], [0, 98]]), 10, 24, 5);
      return g(o.noRuff ? '' : P(ruff, '#c4935a') + strands(8, 16, '#8a5e33', -74, 74, 52, 72, 18), catEar('#94683a', '#e3b08a', 1.05, '#f3dcb4'), P(h, '#b98a50'), clip(h, g(
        stripes('#3f2b1d', 'M0 -70L0 -38M-14 -70Q-14 -48 -20 -34M14 -70Q14 -48 20 -34M-32 -66Q-34 -50 -42 -40M32 -66Q34 -50 42 -40', 7), stripes('#3f2b1d', 'M58 2Q72 -2 92 6M54 14Q72 14 90 26M-58 2Q-72 -2 -92 6M-54 14Q-72 14 -90 26', 7), e(-36, -28, 13, 6, '#e6c48c'), e(36, -28, 13, 6, '#e6c48c'), e(0, 2, 9, 22, '#8e6236'), e(0, 40, 36, 24, '#f0d9ae'), e(0, 60, 22, 12, '#fff6e2'))),
        eyes({ iris: '#c5c04f', pupil: .6, rim: '#2a1b12', lid: '#2a1b12' }, o.eye, 36, -2, .98, o.look), nose('#a35f4c', 22), mouth(o.mouth, 31, '#2a1b12'), whisk('#fffaf0'));
    }
  },
  dixie: {
    name: 'דיקסי', kind: 'cat', coat: 'short', base: '#85828c', tail: '#76727d', tailTip: '#5e5a66', ring: '#5e5a66', limb: ['#fdfbf9', '#fdfbf9', '#fdfbf9', '#fdfbf9'], paw: '#ffffff', shadow: '#5e5a66',
    marks: { sit: e(0, -104, 42, 70, '#fdfbf9') + e(0, -20, 60, 22, '#fdfbf9'), stand: e(0, -90, 36, 74, '#fdfbf9'), side: e(0, -58, 84, 20, '#fdfbf9') + p('M40 -160Q96 -130 74 -50L110 -50L110 -160Z', '#fdfbf9') + stripes('#6b6773', 'M-60 -136q-4 16 2 28M-34 -138q-4 16 2 28M-8 -138q-4 16 2 28', 5), lie: p('M14 -100Q44 -60 10 0L90 0L90 -110Z', '#fdfbf9') + e(-60, -2, 70, 10, '#fdfbf9'), back: e(4, -32, 96, 30, '#fdfbf9') },
    head(o) {
      const h = blob(HEAD.cat);
      return g(catEar('#7b7882', '#d9a498', 1.22), P(h, '#85828c'), clip(h, g(stripes('#625e6a', 'M-12 -66Q-10 -50 -16 -38M12 -66Q10 -50 16 -38M-30 -64Q-30 -50 -38 -40M30 -64Q30 -50 38 -40M62 4q12 0 24 6M-62 4q-12 0 -24 6', 5),
        p('M0 -44Q9 -18 18 4Q34 22 66 34L70 80L-70 80L-66 34Q-34 22 -18 4Q-9 -18 0 -44Z', '#fdfbf9'))), l(h, '#3a3742', 3.5),
        eyes({ iris: '#e0a836', pupil: .62, rim: '#2b2833' }, o.eye, 36, -2, 1.04, o.look), nose('#e79a98', 22), mouth(o.mouth, 31, '#4a3f4a'), whisk('#ffffff'), whisk('#a9a5b2', 25), blush(54, 32));
    }
  },
  kirby: {
    name: 'קירבי', kind: 'cat', coat: 'short', base: '#e08f45', tail: '#dd8a40', tailTip: '#f6c58d', ring: '#bd6528', limb: ['#e08f45', '#fdfbf8', '#fdfbf8', '#fdfbf8'], limbStripe0: '#bd6528', paw: '#ffffff', shadow: '#b05c22',
    marks: { sit: e(4, -100, 40, 72, '#fdfbf8') + e(56, -58, 13, 28, '#fdfbf8') + e(0, -16, 52, 18, '#fdfbf8'), stand: e(2, -88, 34, 72, '#fdfbf8'), side: e(0, -58, 80, 18, '#fdfbf8') + p('M52 -160Q92 -120 66 -50L110 -50L110 -160Z', '#fdfbf8') + e(-28, -86, 13, 24, '#fdfbf8') + stripes('#bd6528', 'M-76 -132q-4 18 4 30M-52 -138q-4 18 4 30M-8 -138q-4 18 4 30M18 -136q-4 18 4 28', 6), lie: p('M22 -100Q48 -60 20 0L90 0L90 -110Z', '#fdfbf8') + stripes('#bd6528', 'M-104 -72q12 6 16 22M-74 -88q12 8 14 26M-44 -88q10 8 12 26M-14 -84q8 8 10 24', 6), back: e(4, -32, 92, 28, '#fdfbf8') + e(-40, -46, 16, 9, '#e08f45') + e(36, -44, 18, 9, '#e08f45') },
    head(o) {
      const h = blob(HEAD.cat);
      return g(catEar('#dd8a40', '#f7c3ac', 1.18), P(h, '#e08f45'), clip(h, g(stripes('#bd6528', 'M-11 -68Q-10 -50 -14 -38M11 -68Q10 -50 14 -38M-28 -66Q-28 -50 -34 -42M28 -66Q28 -50 34 -42M60 0q14 -2 28 4M58 14q14 0 28 8M-60 0q-14 -2 -28 4M-58 14q-14 0 -28 8', 5.5),
        p('M-92 30Q-58 40 -46 18Q-30 16 -14 26L0 30L14 26Q30 16 46 18Q58 40 92 30L80 90L-80 90Z', '#fdfbf8'), p('M0 -42Q8 -18 14 10L0 24L-14 10Q-8 -18 0 -42Z', '#fdfbf8'),
        e(-24, 31, 19, 15, '#e08f45', 'transform="rotate(-12 -24 31)"'), e(23, 30, 17, 13, '#e59a52', 'transform="rotate(12 23 30)"'), e(0, 54, 24, 11, '#fdfbf8'))), l(h, '#6b3512', 3.5),
        eyes({ iris: '#b7b84e', pupil: .6, rim: '#3b2012', lid: '#3b2012' }, o.eye, 36, -3, 1, o.look), nose('#ea7f72', 21, 1.1), mouth(o.mouth, 31, '#5b2c17'), whisk('#ffffff'), whisk('#f3c79c', 26), blush(56, 34, .35));
    }
  },
  // ---------- כלבים ----------
  shihtzu: {
    name: 'רוקו', kind: 'dog', coat: 'long', base: '#fffaf3', tail: '#fff4e6', tailTip: '#3b2f2f', limb: ['#fffaf3', '#fffaf3', '#fff4e6', '#fff4e6'], paw: '#ffffff', shadow: '#dccdbb', bushy: 1.6, furLimb: 1,
    marks: { sit: e(-60, -96, 24, 36, '#c98548') + e(60, -84, 22, 40, '#c98548') + strands(4, 12, '#e3d3bf', -34, 34, -130, -70, 18), stand: e(-52, -94, 20, 30, '#c98548') + e(52, -70, 20, 34, '#c98548') + strands(4, 12, '#e3d3bf', -28, 28, -130, -60, 16), side: e(22, -128, 40, 36, '#c98548') + e(-74, -112, 30, 28, '#c98548') + strands(6, 12, '#e3d3bf', -40, 60, -100, -76, 18), lie: e(-6, -84, 36, 34, '#c98548') + e(-102, -52, 28, 30, '#c98548') + strands(6, 12, '#e3d3bf', -70, 40, -44, -24, 16), back: e(64, -10, 26, 22, '#c98548') + e(-88, -10, 24, 24, '#c98548') + strands(6, 12, '#e3d3bf', -60, 40, -50, -30, 14) },
    head(o) {
      const h = fur(HEAD.dog, 12, 17, 9), ear = s => at(0, 0, [s, 1], 0, P(fur(tube([[44, -50], [76, -36], [92, 0], [90, 36]], [26, 44, 46, 26]), 9, 15, 4), '#c17c40'), clip(blob(tube([[44, -50], [76, -36], [92, 0], [92, 44]], [30, 52, 60, 56])), p(fur([[62, 14], [120, 0], [120, 70], [60, 70]], 8, 14, 2), '#33292b')), strands(3, 6, '#dba064', 66, 92, -34, -10, 22));
      return g(ear(-1), ear(1), P(h, '#fffaf3'), clip(h, g(p(fur([[-20, -32], [-14, 4], [-34, 26], [-90, 34], [-96, -30], [-54, -46]], 7, 14, 6), '#b3804f'), p(fur([[20, -32], [14, 4], [34, 26], [90, 34], [96, -30], [54, -46]], 7, 14, 7), '#b3804f'), e(-38, 0, 25, 24, '#6b4d3a', 'opacity=".75"'), e(38, 0, 25, 24, '#6b4d3a', 'opacity=".75"'))),
        eyes({ iris: '#4a3024', pupil: .66, rim: '#1a1215', lid: '#2b1d1a' }, o.eye, 34, 0, .98, o.look),
        o.mouth === 'open' || o.mouth === 'tongue' ? '' : '', p(fur(mir([[0, 6], [26, 14], [44, 36], [30, 58], [0, 64]]), 10, 15, 12), '#fffdf9'), strands(2, 10, '#e3d3bf', -34, 34, 36, 48, 14), e(0, 32, 18, 11, '#8d8088', 'opacity=".45"'),
        mouth(o.mouth, 38, '#2b1d1a', 13), P(`M-13 18Q0 10 13 18Q14 30 0 34Q-14 30 -13 18Z`, '#26212a', 2.5), e(-4, 19, 4, 2.4, '#fff', 'opacity=".7"'),
        o.noTuft ? '' : P(fur([[-34, -52], [-24, -76], [0, -84], [24, -76], [34, -52], [16, -36], [0, -30], [-16, -36]], 13, 15, 8), '#fffdf9', 3) + p(fur([[-30, -50], [0, -64], [30, -50], [14, -36], [0, -30], [-14, -36]], 8, 14, 8), '#fffdf9') + strands(5, 9, '#dccdbb', -20, 20, -72, -52, 20), blush(54, 38, .4));
    }
  },
  gefen: {
    name: 'גפן', kind: 'dog', coat: 'curly', base: '#5b382b', tail: '#5b382b', tailTip: '#7a5240', limb: ['#5b382b', '#5b382b', '#4d2f24', '#4d2f24'], paw: '#643f31', shadow: '#33201a', bushy: 2, furLimb: 1, collar: '#e23b3b',
    marks: Object.fromEntries(['sit', 'stand', 'side', 'lie', 'back'].map((k, i) => [k, k === 'side' ? curls(3, 22, '#80574430'.slice(0, 7), -90, 70, -136, -66) : k === 'lie' ? curls(3, 20, '#805744', -120, 40, -82, -20) : k === 'back' ? e(0, -34, 74, 20, '#6f4a3a') + curls(3, 16, '#8a614d', -80, 70, -48, -12) : curls(3 + i, 18, '#805744', -50, 40, -140, -30)])),
    head(o) {
      const h = curl(HEAD.dog.map(([x, y]) => [x * 1.04, y * 1.04]), 22), ear = s => at(0, 0, [s, 1], 0, P(curl(tube([[46, -48], [80, -34], [94, 6], [92, 50]], [30, 52, 58, 44]), 21), '#4d2f24'), curls(6, 9, '#7a5240', 66, 100, -30, 56));
      return g(ear(-1), ear(1), P(h, '#5b382b'), eyes({ iris: '#7a4a2c', pupil: .62, rim: '#1c100c', lid: '#1c100c' }, o.eye, 32, 2, .95, o.look),
        P(curl(mir([[0, 8], [30, 14], [50, 36], [38, 62], [0, 74]]), 19), '#6a4333', 3), l('M-30 30q-8 14 -4 26M30 30q8 14 4 26M-18 50q-4 8 -2 14M18 50q4 8 2 14', '#8f6550', 3),
        mouth(o.mouth, 38, '#24140f', 14), P('M-15 17Q0 7 15 17Q16 31 0 35Q-16 31 -15 17Z', '#a86a60', 2.5), e(-4, 17, 5, 2.6, '#fff', 'opacity=".55"'), e(-5, 27, 2.6, 2, '#4a2620'), e(5, 27, 2.6, 2, '#4a2620'),
        // פוני שמכסה חלק מהעיניים
        P('M-62 -34Q-60 -76 -20 -78Q0 -90 24 -78Q62 -74 62 -34Q58 -12 46 -8Q46 -22 40 -26Q34 -6 22 0Q24 -18 16 -24Q8 -8 0 6Q-4 -12 -10 -22Q-14 -6 -24 -1Q-24 -18 -34 -26Q-38 -14 -48 -8Q-60 -14 -62 -34Z', '#66402f', 3),
        l('M-10 -70Q-34 -56 -42 -28M4 -72Q0 -44 0 -18M16 -70Q38 -54 42 -28M-2 -72Q-16 -50 -18 -24M10 -70Q20 -50 22 -24', '#93674f', 3.4), curls(9, 7, '#8a604b', -44, 34, -72, -56));
    }
  },
  cavalier: {
    name: 'וואפל', kind: 'dog', coat: 'short', base: '#fffbf5', tail: '#fff3e2', tailTip: '#ffffff', limb: ['#fffbf5', '#fffbf5', '#fffbf5', '#fffbf5'], paw: '#ffffff', shadow: '#dfd0c0', bushy: 2, furTail: 1, freckle: '#c4733a',
    marks: { sit: e(-62, -84, 26, 56, '#b85e25') + e(62, -84, 26, 56, '#b85e25'), stand: e(-54, -84, 20, 50, '#b85e25') + e(54, -84, 20, 50, '#b85e25'), side: p('M-120 -40Q-70 -70 -40 -84Q-6 -108 34 -92Q44 -120 40 -160L-120 -160Z', '#b85e25'), lie: p('M-140 -20Q-110 -50 -60 -40Q-20 -60 14 -64L16 -120L-140 -120Z', '#b85e25'), back: e(0, -2, 100, 18, '#b85e25') + e(-90, -26, 20, 22, '#b85e25') },
    head(o) {
      const h = blob(HEAD.dog), ear = s => at(0, 0, [s, 1], 0, P(fur(tube([[40, -54], [78, -44], [96, 0], [94, 46], [84, 82]], [22, 46, 56, 52, 22]), 8, 20, 4), '#b85e25'), l('M70 -44Q92 -16 86 40Q84 60 78 76M84 -34Q108 0 102 46M62 -36Q76 -8 70 34M94 -10Q104 26 92 72', '#df8c4c', 3.4), l('M76 -20Q86 14 78 58', '#8d4316', 3));
      return g(P(h, '#b85e25'), clip(h, g(p('M0 -80Q14 -76 13 -50Q12 -22 22 -2Q34 18 74 22L80 90L-80 90L-74 22Q-34 18 -22 -2Q-12 -22 -13 -50Q-14 -76 0 -80Z', '#fffdf9'), e(-40, -29, 12, 6, '#d9813f'), e(40, -29, 12, 6, '#d9813f'), e(3, -46, 3.4, 4, '#c4733a'), e(-4, -26, 2.6, 3, '#c4733a'))), l(h, '#5b2c10', 3.5), ear(-1), ear(1),
        eyes({ iris: '#4f2f1e', pupil: .68, rim: '#1f120c', lid: '#1f120c' }, o.eye, 35, -2, 1.04, o.look), E(0, 34, 33, 23, '#fffdf9', 2.5), mouth(o.mouth, 40, '#2b1a14', 14), rep(6, i => c([-20, -26, -14, 20, 26, 14][i], [36, 44, 48, 36, 44, 48][i], 2.2, '#c4733a')),
        P('M-15 16Q0 7 15 16Q16 29 0 34Q-16 29 -15 16Z', '#26212a', 2.5), e(-5, 17, 5, 2.6, '#fff', 'opacity=".7"'));
    }
  },
  // ---------- ארנב ----------
  bunny: {
    name: 'שחורי', kind: 'bun', coat: 'short', base: '#3a3640', tail: '#f7f3ef', tailTip: '#f7f3ef', limb: ['#3a3640', '#3a3640', '#34303a', '#34303a'], paw: '#d9d2cd', shadow: '#1d1a22',
    marks: Object.fromEntries(Object.entries({ sit: [e(0, -44, 34, 48, '#f3eeea'), -54, 54, -140, -40], stand: [e(0, -72, 28, 54, '#f3eeea'), -50, 50, -140, -30], side: [e(4, -54, 82, 16, '#f3eeea'), -90, 60, -130, -80], lie: [e(-10, -4, 110, 12, '#f3eeea'), -120, 40, -84, -26], back: [e(4, -34, 84, 24, '#f3eeea'), -90, 80, -30, -6] }).map(([k, [m, a, b, y0, y1]]) => { const q = rng(5); return [k, rep(24, () => l(`M${(a + q() * (b - a)).toFixed(1)} ${(y0 + q() * (y1 - y0)).toFixed(1)}l-3 8`, '#c9c4cf', 1.8)) + m]; })),
    head(o) {
      const h = blob(HEAD.bun), ear = (s, k) => at(24 * s, -48, [s, 1], k, P('M-15 8Q-26 -66 2 -118Q30 -66 16 8Z', '#3a3640'), p('M-7 0Q-14 -58 2 -98Q18 -58 8 0Z', '#a9a3ab'), p('M-3 0Q-7 -48 2 -78Q11 -48 4 0Z', '#d3c3c6'));
      return g(ear(-1, o.earL ?? -14), ear(1, o.earR ?? 14), P(h, '#3a3640'), clip(h, g(e(0, 70, 58, 22, '#f7f3ef'), p('M-72 24Q-48 56 0 60Q48 56 72 24L80 90L-80 90Z', '#f7f3ef'), e(0, 40, 26, 17, '#4a4552'), e(0, -40, 26, 14, '#544f5e', 'opacity=".6"'), rep(8, i => l(`M${-28 + i * 8} ${-52 + (i * 13) % 18}l-2 6`, '#b9b4c0', 1.6)))), l(h, '#131118', 3.5),
        e(-34, -4, 27, 29, '#e9e4e4'), e(34, -4, 27, 29, '#e9e4e4'), eyes({ iris: '#5a3c30', pupil: .72, rim: '#131118' }, o.eye, 34, -3, .95, o.look),
        o.mouth === 'open' || o.mouth === 'smile' ? P('M-7 41h14v12q-7 3 -14 0Z', '#ffffff', 2.2) + l('M0 42v11', '#b9b4c0', 1.8) : '', o.mouth === 'open' ? '' : mouth(o.mouth === 'tongue' ? 'tongue' : o.mouth, 35, '#0c0a10', 12), nose('#f0a3a8', 27, .85), whisk('#d9d4e0', 28, .9), blush(52, 34, .35));
    }
  }
};
