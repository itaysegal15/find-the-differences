// בדיקות לוגיקה: node tools/test.mjs
import assert from 'node:assert/strict';
import { SCENES } from '../js/scenes/index.js';
import { ANIMALS } from '../js/art/animals.js';
import { sceneDiffs, renderScene, TYPES } from '../js/engine/diffs.js';
import { pick, fullDiffs, comboKey, hitTest } from '../js/engine/picker.js';
import { Game } from '../js/engine/game.js';
const mem = () => { const d = { best: 0, sound: true, games: 0, totalFound: 0, last: {} }; return { d, get: k => d[k], set: (k, v) => { d[k] = v; }, lastCombo: id => d.last[id] || '', saveCombo: (id, c) => { d.last[id] = c; } }; };
assert.equal(Object.keys(ANIMALS).length, 8); assert.equal(SCENES.length, 40); assert.equal(new Set(SCENES.map(s => s.id)).size, 40);
for (const a in ANIMALS) assert.equal(SCENES.filter(s => s.animal === a).length, 5);
for (const s of SCENES) {
  const ds = sceneDiffs(s); assert.ok(ds.length >= 15, s.id); const pool = fullDiffs(s); assert.ok(pool.length >= 20, `${s.id} ${pool.length}`); assert.ok(pool.some(d => d.extra), s.id); assert.ok(pool.every(d => TYPES[d.type] && [1, 2, 3].includes(d.level)), s.id);
  assert.equal(renderScene(s), renderScene(s)); let last = ''; const used = new Set();
  for (let i = 0; i < 150; i++) { const c = pick(s, { last }), k = comboKey(c.map(d => d.id)); assert.equal(c.length, 5); assert.notEqual(k, last); last = k; assert.equal(new Set(c.map(d => d.id.split(':')[0])).size, 5); c.forEach(d => used.add(d.id)); for (const d of c) assert.equal(hitTest(c, d.x, d.y)?.id, d.id, `${s.id}/${d.id} לא נלחץ`); }
  if (used.size < pool.length * .9) console.log(s.id, 'הוגרלו רק', used.size, 'מתוך', pool.length, pool.filter(d => !used.has(d.id)).map(d => d.id).join(' '));
}
// סבב מלא של 40 סצנות + המשך
let t = 0; const st = mem(), g = new Game({ scenes: SCENES, store: st, now: () => t }); g.start(); const seen = [];
for (let n = 1; n <= 80; n++) { seen.push(g.current.scene.id); for (const d of [...g.current.diffs]) { const r = g.tap(d.x, d.y); assert.equal(r.type, 'hit'); if (!r.done) assert.equal(g.tap(d.x, d.y).type === 'hit' && g.tap(d.x, d.y).diff === d, false); if (r.done) assert.equal(r.lap, n % 40 === 0); } assert.equal(g.score, n * 5); g.next(); }
assert.equal(new Set(seen.slice(0, 40)).size, 40); assert.equal(new Set(seen.slice(40)).size, 40); assert.equal(st.d.best, 400); assert.equal(st.d.totalFound, 400);
// פסילות
const empty = () => { for (let x = 5; x < 800; x += 9) for (let y = 5; y < 600; y += 9) if (!hitTest(g.current.diffs, x, y)) return [x, y]; };
g.start(); assert.equal(g.score, 0); assert.equal(g.lives, 3); const [x, y] = empty();
assert.equal(g.tap(x, y).type, 'miss'); assert.equal(g.tap(x, y).type, 'ignored'); assert.equal(g.lives, 2); t += 1000; g.tap(x, y); assert.equal(g.lives, 1);
for (const d of [...g.current.diffs]) g.tap(d.x, d.y); g.next(); assert.equal(g.lives, 1); t += 1000; const e2 = empty(); assert.equal(g.tap(...e2).over, true); assert.equal(g.tap(g.current.diffs[0].x, g.current.diffs[0].y).type, 'ignored');
assert.equal(st.d.best, 400); assert.equal(st.d.games, 2);
// המשך משחק: אותו שלב, אותם הבדלים, ניקוד ולבבות
{ const st2 = mem(); let tt = 0; const a = new Game({ scenes: SCENES, store: st2, now: () => tt }); a.start(); for (const d of [...a.current.diffs]) a.tap(d.x, d.y); a.next(); a.prepare(); a.tap(a.current.diffs[2].x, a.current.diffs[2].y);
  const b = new Game({ scenes: SCENES, store: { ...st2, get: k => JSON.parse(JSON.stringify(st2.d[k] ?? null)), set: st2.set }, now: () => tt }); assert.ok(b.resume());
  assert.deepEqual([b.score, b.lives, b.level, b.foundHere, b.current.scene.id], [6, 3, 2, 1, a.current.scene.id]); assert.equal(b.queue.length, 38); assert.equal(new Set([...b.queue.map(s => s.id), b.current.scene.id]).size, 39);
  b.lives = 1; tt = 1e6; let pt; for (let x = 5; x < 800 && !pt; x += 9) for (let y = 5; y < 600; y += 9) if (!hitTest(b.current.diffs, x, y)) { pt = [x, y]; break; } b.tap(...pt); assert.equal(st2.d.saved, null); assert.equal(b.resume(), null); }
console.log('כל בדיקות הלוגיקה עברו');
