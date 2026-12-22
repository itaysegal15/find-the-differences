// הפיכת SVG לתמונה (Blob URL). כל תמונה מבודדת, כך ששתי התמונות זהות לחלוטין חוץ מהשינויים.
import { renderScene } from '../engine/diffs.js';
import { resetDefs, takeDefs, at } from '../art/svg.js';
import { character } from '../art/poses.js';
const load = async svg => { const im = new Image(); im.draggable = false; im.alt = ''; im.src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); try { await im.decode(); } catch { await new Promise(r => { if (im.complete) r(); else im.onload = im.onerror = r; }); } return im; };
export const free = im => { if (im?.src?.startsWith('blob:')) URL.revokeObjectURL(im.src); };
/** זוג תמונות לשלב */
export const loadPair = async ({ scene, diffs }) => Promise.all([load(renderScene(scene)), load(renderScene(scene, diffs.map(d => d.id)))]);
export const loadScene = (scene, ids) => load(renderScene(scene, ids));
/** חיה בודדת על רקע שקוף */
export function animalSvg(id, pose, o, [x, y, w, h] = [-135, -372, 270, 384]) {
  resetDefs(); if (typeof o.hat === 'function') o = { ...o, hat: o.hat() }; // הכובע נבנה אחרי האיפוס כדי שהגרדיאנטים שלו ייכללו
  const b = at(0, 0, 1, 0, character(id, pose, o));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w * 2}" height="${h * 2}">${takeDefs()}${b}</svg>`;
}
export const loadAnimal = (...a) => load(animalSvg(...a));
export const loadSvg = load;
