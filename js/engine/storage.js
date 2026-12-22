// שמירה מקומית. עובד גם כשהדפדפן חוסם localStorage (אז הנתונים נשמרים רק עד סגירת הדף).
const KEY = 'find-the-differences-v1';
const DEF = { best: 0, sound: true, music: true, games: 0, totalFound: 0, last: {}, saved: null };
let data;
try { data = { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { data = { ...DEF }; }
export const store = {
  get: k => data[k],
  set(k, v) { data[k] = v; try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* אין אחסון זמין */ } },
  lastCombo: id => data.last[id] || '',
  saveCombo(id, combo) { this.set('last', { ...data.last, [id]: combo }); }
};
