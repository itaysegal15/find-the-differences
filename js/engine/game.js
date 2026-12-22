// לוגיקת המשחק בלבד - בלי DOM. המסכים רק מציגים את מה שקורה כאן.
import { pick, fullDiffs, hitTest, comboKey, shuffle } from './picker.js';
import { PER_LEVEL } from './diffs.js';
export const LIVES = 3, MISS_LOCK_MS = 900;

export class Game {
  constructor({ scenes, store, rnd = Math.random, now = () => Date.now() }) { Object.assign(this, { scenes, store, rnd, now }); }
  start() {
    Object.assign(this, { score: 0, lives: LIVES, level: 0, found: 0, completed: 0, laps: 0, newRecord: false, over: false, startBest: this.store.get('best') });
    this.queue = shuffle(this.scenes, this.rnd); this.prepared = null;
    this.store.set('games', this.store.get('games') + 1);
    return this.next();
  }
  /** מכין מראש שלב (לטעינה מוקדמת) */
  prepare() {
    if (this.prepared) return this.prepared;
    if (!this.queue.length) { let q = shuffle(this.scenes, this.rnd); if (q[0] === this.current?.scene) q.push(q.shift()); this.queue = q; }
    const scene = this.queue.shift();
    const n = this.level + (this.current ? 1 : 0);
    const diffs = pick(scene, { last: this.store.lastCombo(scene.id), maxHard: n < 3 ? 1 : 2, rnd: this.rnd });
    return this.prepared = { scene, diffs };
  }
  next() {
    this.current = this.prepare(); this.prepared = null;
    this.level++; this.lockUntil = 0;
    this.store.saveCombo(this.current.scene.id, comboKey(this.current.diffs.map(d => d.id)));
    this.save();
    return this.current;
  }
  /** שומר את המשחק הפתוח, כדי שאפשר יהיה להמשיך אותו אחרי יציאה */
  save() {
    const { score, lives, level, found, completed, newRecord, startBest, current: c } = this;
    this.store.set('saved', this.over ? null : { score, lives, level, found, completed, newRecord, startBest, scene: c.scene.id, diffs: c.diffs.map(d => d.id), hits: c.diffs.filter(d => d.found).map(d => d.id), queue: [...(this.prepared ? [this.prepared.scene] : []), ...this.queue].map(s => s.id) });
  }
  /** ממשיך משחק שמור. מחזיר את השלב, או null אם אין מה להמשיך */
  resume() {
    const s = this.store.get('saved'), by = id => this.scenes.find(q => q.id === id), scene = s && by(s.scene); if (!scene) return null;
    const diffs = fullDiffs(scene).filter(d => s.diffs.includes(d.id)); if (diffs.length !== PER_LEVEL) return null;
    diffs.forEach(d => { d.found = s.hits.includes(d.id); });
    Object.assign(this, { score: s.score, lives: s.lives, level: s.level, found: s.found, completed: s.completed, newRecord: s.newRecord, startBest: s.startBest, over: false, lockUntil: 0, prepared: null, queue: s.queue.map(by).filter(Boolean), current: { scene, diffs } });
    return this.foundHere === PER_LEVEL ? this.next() : this.current;
  }
  get foundHere() { return this.current.diffs.filter(d => d.found).length; }
  tap(x, y) {
    if (this.over || this.foundHere === PER_LEVEL) return { type: 'ignored' };
    const d = hitTest(this.current.diffs, x, y);
    if (d?.found) return { type: 'again', diff: d };
    if (d) {
      d.found = true; this.score++; this.found++;
      this.store.set('totalFound', this.store.get('totalFound') + 1);
      let record = false;
      if (this.score > this.store.get('best')) { this.store.set('best', this.score); record = !this.newRecord && this.startBest > 0; this.newRecord = true; }
      const done = this.foundHere === PER_LEVEL; let lap = false;
      if (done) { this.completed++; lap = this.completed % this.scenes.length === 0; }
      this.save();
      return { type: 'hit', diff: d, done, lap, record };
    }
    if (this.now() < this.lockUntil) return { type: 'ignored' };   // לחיצה כפולה או מהירה: לא מורידים עוד לב
    this.lockUntil = this.now() + MISS_LOCK_MS; this.lives--;
    if (this.lives <= 0) this.over = true;
    this.save();
    return { type: 'miss', over: this.over };
  }
}
