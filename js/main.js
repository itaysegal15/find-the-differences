import { SCENES } from './scenes/index.js';
import { ANIMALS } from './art/animals.js';
import * as A from './art/props.js';
import { store } from './engine/storage.js';
import { Game, LIVES } from './engine/game.js';
import { W, H, PER_LEVEL } from './engine/diffs.js';
import { play, unlock } from './engine/audio.js';
import { initFx, burst, confetti, rain, clearFx } from './ui/fx.js';
import { loadPair, loadAnimal, free } from './ui/images.js';
import * as I from './ui/icons.js';
import { say, hush, talking, pickLine, preloadVoice } from './engine/voice.js';
import { music } from './engine/music.js';
import { YES, NO, NAME, SCENE } from './data/voice-lines.js';

const $ = s => document.querySelector(s), wait = ms => new Promise(r => setTimeout(r, ms));
const el = (cls, html = '') => { const n = document.createElement('div'); n.className = cls; n.innerHTML = html; return n; };
const game = new Game({ scenes: SCENES, store });
const sayName = id => say(NAME[id], ANIMALS[id].name + '!');
const sayScene = s => say(s.id, SCENE[s.id], { queue: true });
const cheerLine = () => { const q = pickLine(YES); say(q.id, q.text); return q.text; };
let pair = null, nextPair = null, busy = true, run = 0;

// ---------- מסכים ----------
function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === id)); document.body.dataset.screen = id; music(id === 'game' ? 'game' : 'home'); }
async function wipe(fn) { const w = $('#wipe'); w.className = 'in'; await wait(380); await fn(); w.className = 'out'; await wait(420); w.className = ''; }
function syncSound() { document.querySelectorAll('.sound').forEach(b => { b.innerHTML = store.get('sound') ? I.soundOn : I.soundOff; b.setAttribute('aria-pressed', store.get('sound')); }); const m = $('.music'), on = store.get('music') !== false; m.innerHTML = on ? I.musicOn : I.musicOff; m.setAttribute('aria-pressed', on); }
const syncBest = () => document.querySelectorAll('.best').forEach(b => { b.textContent = store.get('best'); });

// כפתור "המשך" מופיע כשיש משחק שיצאו ממנו באמצע
function syncStart() { const s = !!store.get('saved'); $('#btncont').hidden = !s; $('#start').classList.toggle('two', s); $('#btnplay span').textContent = s ? 'משחק חדש' : 'התחל משחק'; }

// ---------- מסך ראשי ----------
const CAST = [ // חיה, תנוחה, מיקום באחוזים (x, מלמטה, רוחב), אפשרויות
  ['gefen', 'sit', 17, 41, 35, { mouth: 'tongue' }], ['tabby', 'sit', 83, 41, 34, { hat: A.crown }], ['bunny', 'stand', 50, 48, 31, { hL: [-84, -170], hR: [84, -170], mouth: 'open' }],
  ['dixie', 'sit', 33.5, 24, 31, {}], ['cavalier', 'sit', 67, 23, 33, { mouth: 'open' }],
  ['zarkor', 'stand', 13, 3, 31, { hR: [86, -172], hL: [-68, -70], mouth: 'smile', hat: A.tophat }], ['shihtzu', 'sit', 50, 0, 34, { mouth: 'tongue' }], ['kirby', 'stand', 87, 3, 32, { hL: [-86, -172], hR: [68, -70], mouth: 'open', hat: A.partyhat }]];
async function buildHome() {
  $('#logo').innerHTML = `<span class="lens">${I.magnifier}</span><h1 aria-label="מצא את ההבדלים">${['מצא את', 'ההבדלים'].map((w, k) => `<span class="ln l${k}">${[...w].map((c, i) => c === ' ' ? '<i class="sp"></i>' : `<i style="--c:${['#ff4d6d', '#ff9a1f', '#28b463', '#1e90ff', '#9b59e6', '#ff5fa8', '#12b5a6'][(i + k * 2) % 7]};--d:${(i + k * 3) * .13}s">${c}</i>`).join('')}</span>`).join('')}</h1>`;
  const stage = $('#cast');
  await Promise.all(CAST.map(async ([id, pose, x, y, w, o], i) => {
    const opt = o, box = el('pet'); box.style.cssText = `left:${x}%;bottom:${y}%;width:${w}%;--d:${-i * .47}s;z-index:${10 + i}`; stage.append(box);
    const [a, b] = await Promise.all([loadAnimal(id, pose, opt), loadAnimal(id, pose, { ...opt, eye: 'happy' })]); b.className = 'blink'; box.append(a, b);
    if (ANIMALS[id].name) box.append(el('tag', ANIMALS[id].name));
    box.addEventListener('pointerdown', () => { play('hop'); sayName(id); box.classList.remove('hop'); void box.offsetWidth; box.classList.add('hop'); const q = box.getBoundingClientRect(); burst(q.x + q.width / 2, q.y + q.height * .3, 8); });
  }));
  const pets = [...stage.children];
  setInterval(() => { if (document.body.dataset.screen !== 'home') return; const p = pets[Math.random() * pets.length | 0]; p.classList.add('wink'); setTimeout(() => p.classList.remove('wink'), 260); }, 900);
}
async function goHome() { run++; hush(); busy = true; await wipe(() => { clearFx(); syncBest(); syncStart(); show('home'); }); }

// ---------- משחק ----------
const hud = {
  init() { $('#stars').innerHTML = Array(PER_LEVEL).fill(`<b>${I.star}</b>`).join(''); $('#hearts').innerHTML = Array(LIVES).fill(`<b>${I.heart}</b>`).join(''); },
  sync() {
    $('#score').textContent = game.score; $('#level').textContent = game.level; syncBest();
    [...$('#stars').children].forEach((s, i) => s.classList.toggle('on', i < game.foundHere)); $('#stars').setAttribute('aria-label', `${game.foundHere} מתוך ${PER_LEVEL}`);
    [...$('#hearts').children].forEach((h, i) => { if (i < game.lives) h.className = ''; }); $('#hearts').setAttribute('aria-label', `${game.lives} לבבות`);
  }
};
const pop = n => { n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); };
function layout() {
  const top = $('#hud').offsetHeight, st = getComputedStyle($('#game')), aw = innerWidth - 12, ah = innerHeight - top - parseFloat(st.paddingTop) - parseFloat(st.paddingBottom) - 16;
  const w = Math.floor(Math.min(aw, (ah / 2) * W / H)); $('#game').style.setProperty('--pw', w + 'px');
}
const frames = () => [$('#picA'), $('#picB')];
function mount(p) { frames().forEach((f, i) => { f.replaceChildren(p[i], el('marks')); }); }
const preload = () => { const lv = game.prepare(); nextPair = { lv, imgs: loadPair(lv) }; preloadVoice([lv.scene.id]); };
async function startGame(cont) {
  if (startGame.on) return; startGame.on = true; const me = ++run; busy = true;
  const lv = (cont && game.resume()) || game.start(), imgs = loadPair(lv); preloadVoice([lv.scene.id]); hush();
  await wipe(async () => { clearFx(); const old = pair; pair = await imgs; mount(pair); old?.forEach(free); show('game'); hud.sync(); [...$('#hearts').children].forEach((h, i) => { h.className = i < game.lives ? '' : 'lost'; }); layout(); lv.diffs.filter(d => d.found).forEach(d => mark(d)); });
  startGame.on = false; if (me !== run) return; busy = false; sayScene(game.current.scene); preload();
}
async function nextLevel() {
  const me = run, imgs = nextPair?.imgs; const lv = game.next(); const got = await (imgs || loadPair(lv)); if (me !== run) return;
  const box = $('#pics'); box.classList.add('leave'); await wait(300); if (me !== run) return;
  const old = pair; pair = got; mount(pair); old?.forEach(free); hud.sync(); pop($('#level')); box.classList.replace('leave', 'enter'); await wait(380); box.classList.remove('enter');
  if (me !== run) return; busy = false; sayScene(game.current.scene); preload();
}
const pct = (v, m) => v / m * 100 + '%';
function mark(d, cls = 'mark') {
  frames().forEach(f => { const m = el(cls, cls === 'mark' ? `<em>${I.check}</em>` : ''), w = Math.max(78, Math.min(250, d.box[2] - d.box[0] + 26)), h = Math.max(78, Math.min(250, d.box[3] - d.box[1] + 26)); m.style.cssText = `left:${pct(d.x, W)};top:${pct(d.y, H)};width:${pct(w, W)};height:${pct(h, H)}`; f.querySelector('.marks').append(m); });
}
function onTap(ev) {
  if (busy || !ev.isPrimary || ev.button > 0) return;
  const f = ev.currentTarget, q = f.getBoundingClientRect(), x = (ev.clientX - q.x) / q.width * W, y = (ev.clientY - q.y) / q.height * H, res = game.tap(x, y);
  if (res.type === 'again') { play('again'); return; }
  if (res.type === 'hit') {
    mark(res.diff); play('hit', game.foundHere - 1); hud.sync(); pop($('#score')); pop($('#stars').children[game.foundHere - 1]);
    frames().forEach(g => { const b = g.getBoundingClientRect(); burst(b.x + res.diff.x / W * b.width, b.y + res.diff.y / H * b.height, 14); });
    if (res.record && !res.done) { play('record'); pop($('#hud .bestbox')); }
    if (res.done) levelDone(res); else if (!talking()) cheerLine(); // לא קוטעים משפט באמצע כשמוצאים מהר
  }
  if (res.type === 'miss') {
    const X = el('miss', I.cross); X.style.cssText = `left:${pct(x, W)};top:${pct(y, H)}`; f.querySelector('.marks').append(X); setTimeout(() => X.remove(), 850);
    play('miss'); const no = pickLine(NO); say(no.id, no.text); const h = $('#hearts').children[game.lives]; if (h) h.className = 'lost'; hud.sync();
    if (res.over) gameOver();
  }
}
async function levelDone(res) {
  busy = true; const me = run, id = game.current.scene.animal;
  $('#pics').classList.add('win'); const petP = loadAnimal(id, 'stand', { eye: 'happy', mouth: 'open', hL: [-88, -178], hR: [88, -178], hat: res.lap ? A.crown : '' });
  await wait(800); if (me !== run) return; play('tada'); confetti(); const cheer = cheerLine(), pet = await petP;
  const c = $('#cheer'); c.replaceChildren(el('bubble', cheer), pet); c.className = 'on';
  await wait(1900); for (let k = 0; k < 20 && talking(); k++) await wait(100); c.className = 'off'; await wait(260); c.className = ''; free(pet); $('#pics').classList.remove('win'); if (me !== run) return;
  if (res.lap) { await grandWin(); if (me !== run) return; }
  nextLevel();
}
async function grandWin() {
  const g = $('#grand'), box = g.querySelector('.party'), ims = await Promise.all(Object.keys(ANIMALS).map((id, i) => loadAnimal(id, 'stand', { eye: 'happy', mouth: 'open', hL: [-88, -178], hR: [88, -178], hat: i % 2 ? A.crown : A.partyhat })));
  box.replaceChildren(...ims); g.classList.add('on'); play('record'); rain(200); confetti(160); setTimeout(() => { play('tada'); rain(160); }, 1500);
  await Promise.race([wait(6500), new Promise(r => g.addEventListener('pointerdown', r, { once: true }))]); g.classList.remove('on'); ims.forEach(free);
}
async function gameOver() {
  busy = true; const me = run; await wait(700); if (me !== run) return;
  game.current.diffs.filter(d => !d.found).forEach(d => mark(d, 'hint')); // מגלים בעדינות מה עוד הסתתר
  const rec = game.newRecord && game.score > 0, id = game.current.scene.animal;
  const [pet] = await Promise.all([loadAnimal(id, 'stand', { eye: rec ? 'happy' : 'open', mouth: 'open', hL: rec ? [-88, -178] : [-66, -70], hR: [88, -178], hat: rec ? A.crown : A.partyhat }), wait(2000)]); if (me !== run) return;
  await wipe(() => {
    $('#endpet').replaceChildren(pet); $('#endtitle').textContent = rec ? 'שיא חדש!' : game.found >= 10 ? 'איזה עיניים חדות!' : 'היה כיף! משחקים שוב?';
    $('#end').classList.toggle('newbest', rec); $('#endscore').textContent = game.score; $('#endlevels').textContent = game.completed; $('#endfound').textContent = game.found; syncBest(); show('end');
  });
  if (rec) { play('record'); rain(190); confetti(); say('record', 'שיא חדש!'); } else { play('over'); rain(50); }
}

// ---------- הפעלה ----------
$('#btnplay').insertAdjacentHTML('afterbegin', I.playI); $('#btncont').insertAdjacentHTML('afterbegin', I.playI); $('#btnagain').insertAdjacentHTML('afterbegin', I.again);
document.querySelectorAll('[data-i]').forEach(n => { n.innerHTML = I[n.dataset.i]; });
hud.init(); syncSound(); syncBest(); syncStart(); initFx($('#fx'));
$('#btnplay').onclick = $('#btnagain').onclick = () => { play('click'); startGame(); };
$('#btncont').onclick = () => { play('click'); startGame(true); };
$('#btnhome').onclick = $('#ghome').onclick = () => { play('click'); goHome(); };
document.querySelectorAll('.sound').forEach(b => b.onclick = () => { store.set('sound', !store.get('sound')); syncSound(); hush(); play('click'); });
$('.music').onclick = () => { store.set('music', store.get('music') === false); syncSound(); play('click'); };
frames().forEach(f => f.addEventListener('pointerdown', onTap));
addEventListener('pointerdown', unlock, { passive: true }); addEventListener('resize', layout);
for (const t of ['gesturestart', 'dblclick', 'contextmenu', 'dragstart']) document.addEventListener(t, e => e.preventDefault());
document.addEventListener('touchmove', e => { if (document.body.dataset.screen !== 'debug') e.preventDefault(); }, { passive: false });
document.addEventListener('touchstart', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });

// מצב מפתח נסתר: ‎#debug בכתובת, או לחיצה ארוכה (3 שניות) על הזכוכית המגדלת
const openDebug = async () => { run++; busy = true; const m = await import('./ui/debug.js'); m.openDebug($('#debug'), { back: goHome }); show('debug'); };
let hold; $('#logo').addEventListener('pointerdown', () => { hold = setTimeout(openDebug, 3000); }); for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => clearTimeout(hold));
addEventListener('hashchange', () => { if (location.hash === '#debug') openDebug(); });

show('home'); preloadVoice([...Object.keys(YES), ...Object.keys(NO), ...Object.values(NAME), 'record']); buildHome().then(() => document.body.classList.add('ready')); if (location.hash === '#debug') openDebug();
window.__game = game;
if ('serviceWorker' in navigator && window.top === window && location.protocol === 'https:') navigator.serviceWorker.register('./sw.js').catch(() => {});
