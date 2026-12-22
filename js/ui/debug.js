// מצב מפתח: בחירת סצנה, כל השינויים הכשירים, הפעלה של כל אחד בנפרד, אזורי לחיצה
import { SCENES } from '../scenes/index.js';
import { ANIMALS } from '../art/animals.js';
import { TYPES, W, H } from '../engine/diffs.js';
import { fullDiffs, pick, hitTest } from '../engine/picker.js';
import { loadScene, free } from './images.js';
export function openDebug(root, { back }) {
  let s = SCENES[0], on = new Set(), boxes = true;
  root.innerHTML = `<header><button data-a="back">חזרה</button><select aria-label="סצנה">${SCENES.map((q, i) => `<option value="${i}">${i + 1}. ${q.title} (${q.id})</option>`).join('')}</select><button data-a="prev">הקודמת</button><button data-a="next">הבאה</button></header>
  <p class="sum"></p><div class="two"><figure class="a"></figure><figure class="b"></figure></div>
  <div class="bar"><button data-a="rnd">הגרל 5</button><button data-a="all">הפעל הכל</button><button data-a="none">כבה הכל</button><label><input type="checkbox" checked> אזורי לחיצה</label></div><p class="tap">לחיצה על תמונה בודקת איזה שינוי מזוהה</p><ul></ul>`;
  const $ = q => root.querySelector(q), sel = $('select');
  const counts = Object.keys(ANIMALS).map(a => SCENES.filter(q => q.animal === a).length), okAll = counts.length === 8 && counts.every(n => n === 5) && SCENES.every(q => fullDiffs(q).length >= 20);
  let token = 0;
  async function draw() {
    const t = ++token, ds = fullDiffs(s), [a, b] = await Promise.all([loadScene(s, []), loadScene(s, [...on])]); if (t !== token) { free(a); free(b); return; }
    $('.sum').textContent = `${counts.length} חיות · ${SCENES.length} סצנות · ${ds.length} שינויים בסצנה · פעילים: ${on.size} · בדיקת מבנה: ${okAll ? 'תקין' : 'שגיאה'}`;
    const ov = `<svg viewBox="0 0 ${W} ${H}">${boxes ? ds.map((d, i) => on.has(d.id) || !on.size ? `<rect x="${d.hit.x}" y="${d.hit.y}" width="${d.hit.w}" height="${d.hit.h}" rx="14" fill="#fff" fill-opacity=".12" stroke="#ff0062" stroke-width="3"/><text x="${d.hit.x + 8}" y="${d.hit.y + 28}" font-size="26" font-weight="700" fill="#ff0062" stroke="#fff" stroke-width="5" paint-order="stroke">${i + 1}</text>` : '').join('') : ''}</svg>`;
    [['.a', a], ['.b', b]].forEach(([q, im]) => { free($(q + ' img')); $(q).replaceChildren(im); $(q).insertAdjacentHTML('beforeend', ov); });
    $('ul').innerHTML = ds.map((d, i) => `<li><label><input type="checkbox" value="${d.id}" ${on.has(d.id) ? 'checked' : ''}><b>${i + 1}</b> ${d.id}</label><span>${TYPES[d.type]} · רמה ${d.level} · (${Math.round(d.x)}, ${Math.round(d.y)})</span></li>`).join('');
  }
  const go = i => { s = SCENES[(i + SCENES.length) % SCENES.length]; sel.value = SCENES.indexOf(s); on = new Set(); draw(); };
  sel.onchange = () => go(+sel.value);
  $('.bar input').onchange = e => { boxes = e.target.checked; draw(); };
  $('ul').onchange = e => { e.target.checked ? on.add(e.target.value) : on.delete(e.target.value); draw(); };
  root.onclick = e => { const a = e.target.dataset?.a; if (a === 'back') back(); if (a === 'prev') go(SCENES.indexOf(s) - 1); if (a === 'next') go(SCENES.indexOf(s) + 1); if (a === 'rnd') { on = new Set(pick(s).map(d => d.id)); draw(); } if (a === 'all') { on = new Set(fullDiffs(s).map(d => d.id)); draw(); } if (a === 'none') { on = new Set(); draw(); } };
  root.querySelectorAll('figure').forEach(f => f.addEventListener('pointerdown', ev => { const q = f.getBoundingClientRect(), ds = fullDiffs(s).filter(d => !on.size || on.has(d.id)), d = hitTest(ds, (ev.clientX - q.x) / q.width * W, (ev.clientY - q.y) / q.height * H); $('.tap').textContent = d ? `זוהה: ${d.id} (${TYPES[d.type]})` : 'אין כאן הבדל (פסילה)'; }));
  draw();
}
