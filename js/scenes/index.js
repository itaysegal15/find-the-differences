// רישום כל הסצנות. להוספת חיה: קובץ סצנות חדש + הגדרה ב-art/animals.js + שורה כאן.
import zarkor from './zarkor.js'; import tabby from './tabby.js'; import dixie from './dixie.js'; import kirby from './kirby.js';
import shihtzu from './shihtzu.js'; import gefen from './gefen.js'; import cavalier from './cavalier.js'; import bunny from './bunny.js';
const byAnimal = { zarkor, tabby, dixie, kirby, shihtzu, gefen, cavalier, bunny };
export const SCENES = Object.entries(byAnimal).flatMap(([animal, list]) => list.map(s => ({ ...s, animal })));
