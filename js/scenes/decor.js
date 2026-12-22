// התפאורה של כל סצנה, מסודרת בשכבות עומק. כל חפץ כאן יכול גם להשתנות במשחק (צבע, היפוך או היעלמות).
//   at: [s, g]  אחרי איזה אלמנט של הסצנה נכנסת שכבת הרקע (S) ושכבת האמצע הרחוק (G)
//   h: קו האופק. חפץ קרוב אליו מצויר קטן יותר, חפץ בתחתית התמונה בגודל מלא
//   drop: אלמנטים של הסצנה המקורית שלא נחוצים
//   list: [שכבה, x, y, גודל, ציור(צבע), צבע, צבע חלופי]
//     S רקע · G מאחור · M ממש מאחורי הדמות · F לפני הדמות. אות קטנה = בלי צל ובלי פרספקטיבה (תלוי, מרחף, במים, על מדף)
import * as A from '../art/props.js';
import * as L from '../art/life.js';
import * as T from '../art/story.js';
import { at, op, l, e, R, r, C, p, P } from '../art/svg.js';
const g = (...x) => x.join('');
// ענן יכול להפוך לוורוד
const cloud = (s, col = '#ffffff') => c => L.cloudLong(s, c || col), puff = (s, col = '#ffffff') => c => L.cloudPuff(s, c || col);
const haze = (o, x) => op(o, x), shirt = (id, pose = 'stand', o = {}) => c => T.friend(id, pose, { torso: A.cloth(c), ...o });

export const DECOR = {
  // ---------- טנצ'יק ----------
  'zarkor-magician': { at: [2, 2], h: 470, drop: [17, 18], list: [ // הופעה: ארון קסמים, קלפים מתעופפים וקהל בשורה הראשונה
    ['s', 292, 118, 1, c => T.hangStar(c, 118), '#ffe9a3', '#ff9ec4'], ['s', 520, 96, 1, c => T.hangStar(c, 118), '#ffe9a3', '#8ce0ff'], 
    ['G', 584, 510, 1.75, T.cabinet, '#4d8fd1', '#e2506a'], 
    ['f', 252, 206, .85, T.card, '#ef4b5d', '#4d8fd1'], ['f', 238, 128, .72, T.card, '#ef4b5d', '#5fb869'], ['f', 596, 178, .8, T.card, '#3a3142', '#ef9a3d'],
    ['f', 40, 652, .86, c => T.fan(c, 'dog'), '#a8704a', '#d8b48a'], ['f', 180, 660, .84, c => T.fan(c, 'cat'), '#6f6a7c', '#e09a55'], ['f', 330, 664, .84, c => T.fan(c, 'bun'), '#e8e2ea', '#8f7a6a'], ['f', 480, 662, .84, c => T.fan(c, 'cat'), '#d98c45', '#55506a'], ['f', 640, 660, .86, c => T.fan(c, 'dog'), '#e9dcc8', '#8a5a40'], ['f', 772, 652, .84, c => T.fan(c, 'cat'), '#4a4558', '#b9b0c4']] },
  'zarkor-space': { at: [2, 8], h: 470, drop: [16], list: [ // מושבה על הירח
    ['s', 560, 150, .62, () => L.satellite()],
    ['G', 640, 498, 1.7, T.dome, '#ff9f5a', '#5fd068'], ['G', 748, 490, 1.2, T.dome, '#5b9fe0', '#ff7fb0'], ['G', 486, 486, 1.1, T.dish, '#e6e8f2', '#ffd98a'], ['G', 150, 512, 1.65, T.rover, '#ffb84a', '#ff6b6b'], ['G', 60, 494, .9, () => A.rock('#a297cf')],
    ['f', 440, 566, 1.1, () => T.footprints(4)], ['f', 300, 582, .95, () => T.footprints(4)], ['F', 498, 592, .8, A.robot, '#7fb6d9', '#ffd23f'], ['F', 610, 590, .7, () => A.rock('#8f83c2')], ] },
  'zarkor-sofa': { at: [2, 7], h: 458, drop: [19, 20, 21], list: [ // סלון של משפחת חתולים
    ['s', 600, 84, .95, c => T.photo('dixie', c), '#c98b4a', '#5fb8a8'], ['s', 688, 84, .95, c => T.photo('kirby', c), '#ffd166', '#a77be0'], ['s', 748, 222, .9, () => T.shelfBooks(['#ef6b57', '#4d8fd1', '#ffd166'], 88)], ['s', 292, 70, .72, c => L.hangPlant(c), '#ffb13d', '#7cc6b8'],
    ['m', 640, 398, 1, T.throwB, '#ff9f7a', '#7fb8e0'], 
    ['F', 412, 590, .95, T.slippers, '#8ea7ff', '#ff8fab'], ['F', 236, 590, .85, L.yarn, '#ff7fb0', '#5fc7a8'], ['F', 712, 582, 1, () => T.paper()], ['F', 540, 590, .75, c => L.bowl(c), '#5b9fe0', '#ef8a4b'], ] },
  'zarkor-skate': { at: [1, 11], h: 436, drop: [19, 20], list: [ // רחוב עירוני
    ['s', 0, 440, 1, () => T.skyline('#b5d6f0')], ['s', 430, 140, 1, cloud(.8), undefined, '#ff9ccb'], ['s', 130, 190, 1, puff(.8), undefined, '#ff9ccb'], ['s', 690, 150, 1, cloud(.6), undefined, '#ff9ccb'],
    ['G', 178, 470, 1.9, c => L.bench(c), '#c98b4a', '#5fae8a'], ['G', 262, 470, 1.7, c => L.bin(c), '#5fae8a', '#ef8a4b'], ['G', 652, 472, .72, shirt('dixie', 'stand', { hL: [-80, -170], mouth: 'open' }), '#ff9f43', '#6f8fe0'],
    ['G', 716, 520, 1.55, A.car, '#ffd23f', '#5fc7a8'], 
    ['F', 76, 590, 1.05, T.ramp, '#ffb84a', '#7ab8ff'], ['F', 612, 590, .7, L.pigeon, '#d9c2a8', '#8f9bbd']] },
  'zarkor-snow': { at: [2, 4], h: 408, drop: [18], list: [ // מסיבה על הקרח
    ['s', 60, 130, 1, cloud(.8), undefined, '#ff9ccb'], ['s', 720, 60, 1, cloud(.7), undefined, '#ff9ccb'], 
    ['g', 400, 330, 1, () => L.lights(undefined, 640, 18)], ['G', 296, 428, .85, () => A.igloo()], ['G', 690, 452, .95, A.penguin, '#ffd23f', '#ff5d73'], ['G', 724, 460, .98, A.penguin, '#5fd068', '#a970ff'], ['G', 762, 470, 1, A.penguin, '#4dabf7', '#ff9f43'],
    ['F', 420, 592, 1, () => T.iceHole()], ['F', 216, 590, .55, c => A.cake(c), '#ff9ec4', '#8fd3f0'], ['f', 24, 622, 1, () => T.drift()], ['F', 138, 590, .5, A.gift, '#8e7bff', '#ff8b5c']] },
  // ---------- שמש ----------
  'tabby-king': { at: [2, 3], h: 478, drop: [15, 16, 17, 19], list: [ // אולם הכתר
    ['s', 240, 112, 1.05, T.castleWin, '#bfe8ff', '#ffd2a0'], ['s', 562, 112, 1.05, T.castleWin, '#bfe8ff', '#5f5fa8'], ['s', 128, 330, 1.05, T.swords, '#d94f5d', '#5fae8a'], ['s', 672, 330, 1.05, T.swords, '#4d8fd1', '#ffb13d'],
    ['G', 14, 540, 2.35, T.pillar, '#d9d3ea', '#f0cfa0'], ['G', 786, 540, 2.35, T.pillar, '#d9d3ea', '#e09a70'], ['G', 218, 498, 2, T.armor, '#aab4cc', '#d9b45a'], ['G', 582, 498, 2, c => at(0, 0, [-1, 1], 0, T.armor(c)), '#aab4cc', '#c98a7a'],
    ['F', 60, 590, .9, T.candelabra, '#ffc93d', '#c9d0e2'], ['F', 758, 590, .9, T.candelabra, '#ffc93d', '#c9d0e2'], ] },
  'tabby-jungle': { at: [1, 3], h: 420, drop: [18], list: [ // מסע אל המפל והמקדש
    ['s', 400, 436, 1, () => haze(.75, L.forest('#8fd49a', 10, 96))], ['s', 316, 432, 1.25, () => haze(.95, T.falls())], ['s', 640, 60, 1, cloud(.7), undefined, '#ff9ccb'], ['s', 170, 70, 1, puff(.8), undefined, '#ff9ccb'],
    ['G', 268, 468, 1.5, T.fern, '#4ea253', '#c9a63f'], ['G', 610, 468, 1.5, () => T.fern('#3f9452')], ['g', 624, 184, .8, T.monkey, '#a8703f', '#6b6478'],
    ['F', 318, 590, .95, T.snake, '#ffb84a', '#c46be0'], ['f', 6, 688, .95, T.bigLeaf, '#2f8a52', '#8a4f8f'], ['f', 794, 700, 1, T.bigLeaf, '#2a7d4a', '#b5653a'], ] },
  'tabby-pizza': { at: [2, 2], list: [ // מטבח של פיצרייה
    ['s', 88, 466, 1.25, T.oven, '#c96a4a', '#7a8fb5'], ['s', 630, 44, 1.1, () => T.orders()], 
    ['s', 640, 222, 1, () => l('M-84 0H84', '#8a5d3c', 7)], ['s', 580, 252, .95, T.pan, '#5b5670', '#d98a4a'], ['s', 630, 252, .85, T.pan, '#7a8fb5', '#ef6b57'], ['s', 680, 252, .75, T.pan, '#5b5670', '#5fae8a'], ['s', 752, 292, .72, c => T.menu(A.pizza(), c), '#3f7f6b', '#8a4f6b'],
    ['g', 258, 458, .95, T.flour, '#f4ead2', '#e8c49a'], ['f', 772, 458, .95, T.herb, '#e2733f', '#5b9fe0'],
    ['f', 214, 478, .95, T.rollpin, '#d9a05a', '#ef8f8f'], ['f', 672, 480, .72, c => T.bowlOf(c), '#6fc7b5', '#ffb13d'], ['f', 306, 522, .95, T.towel, '#ef6b57', '#5fae8a'], ] },
  'tabby-fishing': { at: [1, 10], h: 330, drop: [22], list: [ // בוקר שקט באגם
    ['s', 300, 150, 1, cloud(.7, '#fff6ea'), undefined, '#ff9ccb'], ['s', 60, 190, 1, puff(.7, '#fff6ea'), undefined, '#ff9ccb'], ['s', 540, 200, 1, cloud(.55, '#fff6ea'), undefined, '#ff9ccb'], ['s', 460, 344, .75, () => haze(.85, L.forest('#8cc79c', 8, 80))],
    ['g', 712, 378, .95, T.dock, '#b57a45', '#8f7fae'], ['g', 100, 404, .62, c => g(at(0, -18, .62, 0, T.friend('cavalier', 'sit', { hat: A.strawhat('#4dabf7') })), T.canoe(c)), '#e2733f', '#5fae8a'], ['g', 760, 470, .55, A.duck, '#ffffff', '#ffb84a'],
    ['f', 562, 448, .75, T.tackle, '#5fb869', '#ef6b57'], ['f', 744, 590, .9, () => e(0, 0, 46, 12, '#5fb869') + e(14, -1, 12, 4, '#7fcf86')], 
    ['f', 26, 612, 1.35, T.reeds, '#6fa84a', '#c9a24a'], ['f', 782, 616, 1.4, () => T.reeds('#6fa84a')], ['g', 632, 424, .72, T.heron, '#dfe6f2', '#ffc2d0']] },
  'tabby-library': { at: [1, 12], h: 462, drop: [22], list: [ // ערב חורף ליד האח
    ['s', 428, 96, .95, c => T.photo('zarkor', c), '#ffd166', '#5b9fe0'], 
    ['g', 196, 162, .72, c => g(A.bookFlat(c), at(5, -18, 1, 0, A.bookFlat('#5fb869', 66))), '#ef6b57', '#7a6cd0'], ['g', 326, 162, .72, c => T.vase(c), '#7fc7e8', '#ffb06a'], ['g', 388, 470, 1.2, T.libladder, '#d9a05a', '#8f9bc4'],
    ['G', 760, 486, 1.5, () => T.logs()], 
    ['F', 650, 590, .95, c => g(A.bookFlat('#4d8fd1', 84), at(4, -18, 1, 0, A.bookFlat(c, 70)), at(-3, -36, 1, 0, A.bookFlat('#ffd166', 60))), '#ef6b57', '#5fb869'], ['F', 438, 590, .85, () => L.cookies()], ] },
  // ---------- דיקסי ----------
  'dixie-bath': { at: [2, 2], h: 476, list: [ // חדר אמבטיה
    ['s', 42, 176, 1, T.robe, '#ffb3c7', '#8fc7e8'], ['s', 772, 276, 1, () => T.paperRoll()], ['s', 262, 128, .8, c => A.pic(c, '#e6fbff', at(0, 18, .7, 0, A.duck()), 60, 50), '#ffd166', '#a77be0'], 
    ['G', 30, 512, 1.6, T.laundry, '#d9b27a', '#8fb8d6'],
    ['f', 640, 388, .8, T.shampoo, '#a77be0', '#ff8b5c'], ['f', 156, 388, .85, T.sponge, '#ffd23f', '#ff8fab'], ['F', 196, 590, .95, T.slippers, '#ff9f7a', '#7fc78f'], ['F', 610, 590, .6, A.duck, '#ffb06a', '#a6e0b0'], ] },
  'dixie-dj': { at: [1, 1], h: 474, drop: [9, 17], list: [ // רחבת ריקודים עם חברים
    ['s', 62, 176, 1, T.vinyl, '#ff5d9e', '#5fd068'], ['s', 738, 176, 1, T.vinyl, '#8ce0ff', '#ff9f43'], 
    ['M', 236, 500, 1, shirt('kirby', 'stand', { hL: [-84, -176], hR: [70, -60], mouth: 'open', eye: 'happy' }), '#5fc7e8', '#ff7fb0'], ['M', 562, 500, 1, shirt('bunny', 'stand', { hL: [-70, -70], hR: [86, -176], mouth: 'open', eye: 'happy' }), '#ffd23f', '#a77be0'], 
    ['F', 716, 590, 1, T.drinks, '#8fd3f0', '#ffb84a'], ['f', 40, 656, .95, c => T.fan(c, 'cat'), '#5b4a7a', '#b06a8f'], ['f', 356, 668, .85, c => T.fan(c, 'dog'), '#6b5a8c', '#3f7f9f'], ['f', 90, 566, .8, c => l('M0 60V0', '#6a6478', 6) + A.star(c), '#ffe066', '#ff8fab']] },
  'dixie-hero': { at: [2, 5], drop: [10, 12, 14], list: [ // מצילה את העיר
    ['s', 0, 590, 1.25, () => haze(.7, T.skyline('#e8a5a8'))], ['s', 250, 190, 1, cloud(.8, '#fff3ec'), undefined, '#ff9ccb'], ['s', 730, 60, 1, puff(.8, '#fff3ec'), undefined, '#ff9ccb'], ['s', 600, 300, 1, cloud(.7, '#fff3ec'), undefined, '#ff9ccb'], ['s', 60, 320, 1, puff(.7, '#fff3ec'), undefined, '#ff9ccb'], ['s', 656, 204, .6, T.heli, '#5fb869', '#7a6cf0'],
    ['g', 224, 471, .95, T.waterTower, '#d98a5f', '#7fa8d0'], ['g', 330, 431, .85, c => T.billboard(c, p(A.starPath(), '#ef4b5d')), '#ffe066', '#a6e8f0'], ['g', 150, 472, .32, c => T.friend('shihtzu', 'stand', { hL: [-84, -176], hR: [84, -176], mouth: 'open', torso: A.cloth(c) }), '#5b9fe0', '#ff8b3d'],
    ['g', 600, 402, .34, c => T.friend('kirby', 'stand', { hL: [-84, -176], hR: [84, -176], mouth: 'open', torso: A.cloth(c) }), '#5fd068', '#ff6b9d'], 
    ['f', 196, 520, .7, c => T.towel(c), '#8ce0c8', '#ff9f43'], ] },
  'dixie-garden': { at: [1, 6], h: 420, drop: [23, 24], list: [ // ערוגות, דחליל וחממה
    ['s', 470, 130, 1, cloud(.8), undefined, '#ff9ccb'], ['s', 230, 170, 1, puff(.6), undefined, '#ff9ccb'], ['s', 620, 180, 1, cloud(.55), undefined, '#ff9ccb'], ['s', 420, 426, .85, () => haze(.8, L.village())],
    ['g', 516, 440, 1.05, T.greenhouse, '#dff6ee', '#ff9ec4'], ['G', 258, 480, 1.7, T.scarecrow, '#5b8fe0', '#e2733f'], ['G', 60, 486, 1.7, T.trellis, '#ef4b4b', '#ffb13d'], 
    ['F', 562, 590, 1, T.gnome, '#ef4b4b', '#5fae8a'], ['F', 124, 590, .85, c => T.sign(c, A.carrot()), '#fff3df', '#ffe08a'], ['f', 690, 466, .7, () => A.bee()], ['F', 24, 590, .6, () => A.cabbage()]] },
  'dixie-moon': { at: [1, 1], drop: [15, 17], list: [ // סופרים כבשים
    ['s', 640, 420, 1, () => haze(.75, A.cloud(1.15, '#a99be0'))], ['s', 90, 440, 1, () => haze(.75, A.cloud(1, '#a99be0'))], ['s', 250, 180, 1, puff(.7, '#8f86d0'), undefined, '#ff9ccb'], 
    ['s', 586, 352, .72, T.sheepJump, '#ffffff', '#ffd0e0'], ['s', 660, 322, .72, T.sheepJump, '#fff3d6', '#c9e6ff'], ['s', 736, 352, .72, T.sheepJump, '#ffffff', '#d9f0c8'], ['s', 214, 268, 1, T.cloudHouse, '#ffb3c7', '#8ce0c8'], 
    ['f', 596, 420, .72, () => L.milk()], ['f', 562, 440, .6, () => L.cookies()], ['s', 180, 110, .42, c => A.star(c), '#fff7d0', '#ff9ec4'], ['s', 470, 176, .42, c => A.star(c), '#fff7d0', '#8ce0ff'], ['f', 540, 556, .8, c => A.openBook(c), '#ef6b57', '#5fb869']] },
  // ---------- קירבי ----------
  'kirby-surf': { at: [6, 9], h: 296, drop: [21], list: [ // חוף עם גולשים
    ['s', 450, 150, 1, cloud(.8), undefined, '#ff9ccb'], ['s', 220, 150, 1, puff(.7), undefined, '#ff9ccb'], ['s', 730, 60, 1, cloud(.6), undefined, '#ff9ccb'], 
    ['s', 592, 300, .62, T.beachhut, '#ff8fab', '#5fc7a8'], ['s', 776, 302, .7, T.beachhut, '#4dabf7', '#ffb13d'], ['s', 690, 304, .5, T.parasol, '#ffd23f', '#a77be0'], ['s', 738, 308, .42, T.parasol, '#ff7f7f', '#5fd068'], 
    ['g', 116, 326, .34, c => g(P('M-130 6Q0 -22 140 0Q0 26 -130 6Z', c), T.friend('dixie', 'stand', { hL: [-90, -140], hR: [90, -120], mouth: 'open' })), '#ff8b5c', '#8e7bff'], ['g', 764, 410, .8, T.buoy, '#ef4b4b', '#ffb13d'],
    ['f', 740, 500, .82, L.dolphin, '#7fa8d8', '#9a8fd8'], ['f', 262, 590, .62, A.turtle, '#5cb86b', '#e8a04a']] },
  'kirby-race': { at: [1, 6], h: 376, drop: [29, 30], list: [ // יציע, יריבים ושולי מסלול
    ['s', 60, 180, 1, puff(.7), undefined, '#ff9ccb'], ['s', 400, 376, .8, () => haze(.8, L.forest('#8fcf92', 10, 90))],
    ['g', 330, 432, 1, c => T.grandstand(c), '#4d76c9', '#d9607a'], ['g', 560, 430, .8, () => T.floodlight()], ['g', 196, 430, .8, () => T.floodlight()],
    ['M', 706, 486, 1.75, c => T.racer(c, '7'), '#5fd068', '#a970ff'], ['M', 52, 474, 1.5, c => T.racer(c, '3'), '#ffd23f', '#5fc7e8'], ['m', 590, 446, .3, c => T.friend('shihtzu', 'stand', { hL: [-84, -176], torso: A.cloth(c), sleeve: c }), '#ef4b4b', '#4d8fe0'],
    ['f', 420, 598, 1, T.wallTires, '#ef4b4b', '#4dabf7'], ['f', 420, 88, .9, c => l('M-44 -60V-14M44 -60V-14', '#6a6478', 5) + T.gantry(c), '#ff5d5d', '#5fd068']] },
  'kirby-cowboy': { at: [1, 5], h: 392, drop: [17, 18], list: [ // רחוב במערב הפרוע
    ['s', 60, 180, 1, cloud(.7, '#fff6e6'), undefined, '#ff9ccb'], ['s', 560, 70, 1, puff(.7, '#fff6e6'), undefined, '#ff9ccb'], ['s', 600, 210, 1, cloud(.6, '#fff6e6'), undefined, '#ff9ccb'], 
    ['g', 226, 424, 1.02, T.saloon, '#c98455', '#9f8fb5'], ['G', 632, 446, 1.6, T.wagon, '#fff3df', '#f0b8a0'], ['G', 216, 500, 1.55, T.horse, '#a8693d', '#d9c2a8'], ['G', 540, 430, 1, () => A.fence(2, '#c98b5a')],
    ['F', 286, 590, 1.05, T.cookpot, '#4a4558', '#a8553a'], ['F', 26, 590, .8, c => A.barrel(c), '#a86a3d', '#7fa8a0']] },
  'kirby-birthday': { at: [2, 2], h: 470, list: [ // יום ההולדת שכבר עבד
    ['s', 246, 92, 1, () => L.lights(undefined, 200, 8)], ['s', 70, 128, 1, () => L.confettiBits(3)], ['s', 742, 120, 1, () => L.confettiBits(6)], ['s', 590, 130, .9, L.streamer, '#8fd3f0', '#ff9f43'], ['s', 772, 270, .9, L.streamer, '#ffd23f', '#a77be0'], ['s', 268, 236, .62, c => A.balloon(c), '#5fd068', '#ff8fab'], ['s', 556, 340, .6, c => A.balloon(c), '#ff9f43', '#4dabf7'], ['s', 46, 370, .85, c => L.poster(c, at(0, 14, .45, 0, A.cupcake())), '#d6efff', '#ffe08a'],
    ['f', 720, 478, .62, c => T.plates(c), '#8ea7ff', '#ff9ec4'], ['f', 508, 478, .5, () => T.pitcher('#ffb13d')], ['F', 34, 590, .85, c => L.juice(c), '#ffb13d', '#a77be0'], ['F', 268, 590, .75, T.plateCake, '#ff9ec4', '#ffe08a'], ['F', 120, 590, .85, () => L.candy()], ['F', 628, 590, .85, () => L.candy(['#5fd068', '#ff9f43', '#a77be0'])], ] },
  'kirby-painter': { at: [1, 1], h: 474, drop: [14], list: [ // סטודיו של צייר
    ['s', 112, 286, 1, c => g(A.shelf(150), at(-52, 0, .72, 0, T.brushes(c)), at(-10, 0, .62, 0, A.jar('#ffd23f', '#fff')), at(24, 0, .62, 0, A.jar('#5fd068', '#fff')), at(56, 0, .7, 0, T.vase('#ff8fab', '#a77be0'))), '#ff9f5a', '#5b9fe0'], ['s', 604, 152, .95, c => T.photo('cavalier', c), '#5fb869', '#ffb13d'], ['s', 380, 58, .7, c => L.hangPlant(c), '#8ea7ff', '#ff9f5a'],
    ['G', 50, 494, 1.5, T.stool, '#c98b4a', '#7fb8a0'], ['g', 50, 446, .92, T.bust, '#e9e4ee', '#e8c49a'], ['G', 224, 500, 1.8, T.canvases, '#8fd3f0', '#ffd98a'],
    ['F', 640, 590, .95, () => T.drawing('#fff')], ['f', 312, 588, 1.5, c => e(0, 0, 30, 7, c) + e(36, 4, 6, 3, c), '#ff8fab', '#5fd068'], ['F', 34, 590, .9, c => T.brushes(c), '#5fc7a8', '#ef6b57'], ['f', 566, 566, 1.35, c => e(0, 0, 24, 6, c) + e(-30, 5, 5, 3, c), '#ffd23f', '#a77be0']] },
  // ---------- רוקו ----------
  'shihtzu-toys': { at: [2, 2], h: 470, drop: [16], list: [ // חדר משחקים
    ['s', 26, 330, 1.15, T.chart, '#a6e0b0', '#ffc2d6'], ['s', 604, 290, .85, c => L.poster(c, at(0, 6, .45, 0, A.rocket())), '#fff0b3', '#d6efff'], ['s', 672, 300, .82, c => L.poster(c, at(0, 10, .5, 0, A.fish())), '#d6f2dc', '#ffd9c2'], ['s', 750, 292, .88, c => T.photo('gefen', c), '#ff9f43', '#8ea7ff'],
    ['G', 268, 508, 1.75, T.dollhouse, '#ffc2d6', '#bfe8c8'], ['G', 566, 506, 1.6, T.toybox, '#5fb8a8', '#d97fb0'], ['G', 756, 500, 1.25, A.castle, '#cbb7ea', '#ffd9a0'],
    ['F', 352, 590, .95, T.pins, '#ef4b5d', '#4dabf7'], ['F', 654, 590, .85, c => L.spinTop(c), '#ff5d73', '#5fc7a8'], ['F', 28, 590, .9, c => L.bone(c)], ] },
  'shihtzu-balloon': { at: [1, 6], drop: [21], list: [ // מרחפים מעל הכפר
    ['s', 60, 376, 1, cloud(.8), undefined, '#ff9ccb'], ['s', 236, 60, 1, puff(.6), undefined, '#ff9ccb'], ['s', 740, 200, 1, puff(.8), undefined, '#ff9ccb'], ['s', 590, 330, 1, cloud(.7), undefined, '#ff9ccb'], ['s', 220, 476, 1, cloud(.6), undefined, '#ff9ccb'], ['s', 400, 560, 1, () => haze(.8, L.mountains('#b7d3ee'))],
    ['s', 226, 330, .5, c => A.hotair(c, '#fff'), '#ff9ec4', '#5fd068'], ['s', 560, 290, .42, c => A.hotair(c, '#ffe066'), '#5fc7e8', '#ff8b5c'], ['s', 600, 470, .3, c => A.hotair(c, '#fff'), '#a77be0', '#ffd23f'], 
    ['f', 742, 396, .85, c => g(l('M-24 26L-16 58M24 26L16 58', '#7d5230', 3), P('M0 -76Q60 -70 58 -14Q50 20 24 32H-24Q-50 20 -58 -14Q-60 -70 0 -76Z', c), p('M0 -74Q26 -68 24 -14Q20 18 10 31H-10Q-20 18 -24 -14Q-26 -68 0 -74Z', '#fff'), at(0, 132, .36, 0, T.friend('dixie', 'stand', { noLegs: true, noTail: true, mouth: 'open', hL: [-80, -180] })), R(-24, 74, 48, 30, 5, '#c98f55')), '#5fc7a8', '#ff7f9e'],
    ['g', 220, 594, .62, L.windmill, '#ffe3c2', '#ffc2d0'], ['g', 26, 592, .5, () => A.tree('#7cc96a')], ['g', 176, 598, .42, T.sheep, '#ffffff', '#f0d9b0'], ['g', 534, 602, .4, T.cow, '#ffffff', '#e8b88a']] },
  'shihtzu-icecream': { at: [1, 8], h: 440, drop: [21, 24, 26, 27], list: [ // תור לגלידה
    ['s', 330, 140, 1, cloud(.7, '#fff'), undefined, '#ff9ccb'], ['s', 60, 180, 1, puff(.7, '#fff'), undefined, '#ff9ccb'], ['s', 756, 190, 1, puff(.6, '#fff'), undefined, '#ff9ccb'], ['s', 330, 444, .8, () => haze(.85, L.village())],
    
    ['M', 196, 552, .56, shirt('kirby', 'stand', { hR: [70, -120], look: [6, -2] }), '#5fc7a8', '#ffb13d'], ['M', 122, 560, .58, shirt('dixie', 'stand', { look: [6, -2] }), '#ffd23f', '#a77be0'], ['M', 44, 568, .6, shirt('bunny', 'stand', { look: [6, -2], hR: [80, -160], mouth: 'open' }), '#ff8b5c', '#6fa8f0'],
    ['F', 742, 590, .95, c => T.menu(A.icecream(['#ff9ec4', '#a8e6c0']), c), '#3f7f6b', '#c2607f'], ] },
  'shihtzu-bed': { at: [1, 1], h: 484, drop: [15, 18], list: [ // סיפור לפני השינה
    ['s', 60, 142, .95, c => L.poster(c, at(0, 6, .45, 0, A.moon())), '#d9d3ff', '#ffe08a'], ['s', 270, 236, .85, c => T.photo('gefen', c), '#ffd166', '#8ce0c8'], ['s', 480, 118, .55, () => haze(.9, A.cloud(1, '#c7c3f0'))], ['s', 752, 262, .8, c => L.hangPlant(c), '#8fd6b0', '#ff9ec4'], ['s', 470, 200, .44, c => A.star(c), '#fff7d0', '#8ce0ff'], ['s', 752, 130, .46, c => A.star(c), '#fff7d0', '#ff9ec4'],
    ['g', 22, 420, 1, () => A.glow(0, 0, 110, '#ffe08a', .6)], ['g', 22, 560, 1.5, T.nightstand, '#c98b4a', '#7a8fd6'], ['g', 22, 478, 1.35, T.lamp, '#ffd166', '#ff9f9f'], 
    ['F', 220, 590, .9, () => L.bone()], ['F', 746, 590, .85, c => L.alarm(c), '#5fc7c7', '#ff8b5c']] },
  'shihtzu-soccer': { at: [1, 12], h: 330, list: [ // האוהדים בשורה הראשונה, וציוד על הקו
    ['s', 200, 90, 1, puff(.7), undefined, '#ff9ccb'], 
    ['f', 500, 658, .92, c => T.fan(c, 'cat'), '#d98c45', '#8f8aa5'], ['f', 640, 664, .92, c => T.fan(c, 'dog'), '#8a5a40', '#e9dcc8'], ['f', 764, 656, .92, c => T.fan(c, 'bun'), '#5b5670', '#e8c0a0']] },
  // ---------- גפן ----------
  'gefen-pirate': { at: [5, 15], h: 330, drop: [22, 23, 24, 25], list: [ // קרב אוצרות בים
    ['s', 430, 60, 1, cloud(.7), undefined, '#ff9ccb'], ['s', 740, 200, 1, puff(.7), undefined, '#ff9ccb'], ['s', 40, 180, 1, cloud(.6), undefined, '#ff9ccb'], ['s', 440, 250, 1, puff(.5), undefined, '#ff9ccb'], ['s', 196, 356, .78, T.galleon, '#7a4a30', '#5f6f9f'], ['s', 566, 396, .62, T.fin, '#7a8fb0', '#b58fb0'], 
    ['g', 250, 456, .6, () => T.rigging()], ['G', 182, 512, 1.5, T.helm, '#b57a45', '#8f8fb5'], ['G', 686, 500, 1.35, c => T.crateOf(A.apple(), c), '#c98b4a', '#7fa8b5'],
    ['F', 404, 590, 1, () => L.treasureMap()], ['F', 552, 590, .95, () => T.coins()], ['F', 716, 590, 1, () => L.rope()], ] },
  'gefen-pool': { at: [1, 7], h: 256, drop: [23, 24, 25], list: [ // מסיבת בריכה
    ['s', 380, 70, 1, cloud(.8), undefined, '#ff9ccb'], ['s', 50, 150, 1, puff(.8), undefined, '#ff9ccb'], ['s', 460, 200, 1, puff(.6), undefined, '#ff9ccb'], ['s', 300, 150, 1, cloud(.55), undefined, '#ff9ccb'], ['s', 400, 262, .9, () => haze(.85, L.forest('#8fcf92', 10, 92))],
    ['g', 160, 338, 1.35, T.slide, '#ffd23f', '#ff8fab'], 
    ['m', 612, 470, .78, c => g(at(0, 40, .55, 0, T.friend('shihtzu', 'stand', { noLegs: true, noTail: true, hL: [-80, -170], hR: [60, -90], mouth: 'open' })), at(0, 8, 1, 0, T.ring(c)), p('M-56 16Q0 40 56 16V30H-56Z', '#3fcfd0', 'opacity=".5"')), '#ff9ec4', '#ffd23f'],
    ['f', 762, 356, 1, () => T.poolLadder()], ['f', 256, 594, 1, T.ring, '#a77be0', '#5fd068'], ['f', 610, 596, .75, A.duck, '#ffffff', '#ffb06a'], ] },
  'gefen-fire': { at: [1, 11], h: 436, drop: [19], list: [ // חילוץ מבית בוער
    ['s', 280, 140, 1, puff(.8), undefined, '#ff9ccb'], ['s', 60, 180, 1, cloud(.6), undefined, '#ff9ccb'], ['s', 632, 262, 1.05, () => T.smoke()], ['s', 0, 440, 1, () => haze(.8, T.skyline('#c3daee'))],
    ['g', 752, 448, .92, T.libladder, '#d9a05a', '#8f9bc4'], ['g', 700, 246, .36, c => T.friend('dixie', 'sit', { mouth: 'o', eye: 'wow', neck: at(0, -152, 1, 0, A.bowtie(c)) }), '#ff8fab', '#ffd23f'],
    ['M', 592, 476, .5, shirt('bunny', 'stand', { hR: [84, -176], mouth: 'open', look: [6, -6] }), '#ffd23f', '#8e7bff'], ['M', 786, 480, .52, shirt('kirby', 'stand', { hL: [-84, -176], mouth: 'open', look: [-6, -6] }), '#5fc7a8', '#ff8b5c'], ['M', 680, 498, 1.2, () => T.tape()],
    ['F', 548, 590, 1, () => L.puddle()], ] },
  'gefen-farm': { at: [1, 6], h: 404, drop: [16, 17, 18, 20], list: [ // חווה שלמה
    ['s', 250, 60, 1, puff(.8), undefined, '#ff9ccb'], ['s', 640, 180, 1, cloud(.7), undefined, '#ff9ccb'], ['s', 300, 190, 1, cloud(.6), undefined, '#ff9ccb'], ['s', 760, 70, 1, puff(.7), undefined, '#ff9ccb'], ['s', 380, 416, .85, () => haze(.8, L.forest('#93cf8c', 10, 92))],
    ['g', 280, 444, .8, () => T.crop('#f0cd6a', 7)], ['g', 74, 464, .9, T.libladder, '#d9a05a', '#8f9bc4'],
    ['G', 706, 486, 1.4, T.cow, '#ffffff', '#e8b88a'], ['F', 758, 590, .95, T.pig, '#ffb3c7', '#d9b090'], ['F', 550, 590, .95, T.hen, '#fff3df', '#c98a5a'], ['F', 344, 590, .95, c => T.crateOf(e(0, -14, 19, 14, '#ffe14a', 'stroke="#8a7a20" stroke-width="4"'), c), '#c98b4a', '#7fa8b5'], ['F', 424, 590, .8, () => L.chick()], ] },
  'gefen-camping': { at: [1, 9], h: 420, drop: [16, 20], list: [ // סביב המדורה ליד האגם
    ['s', 300, 60, 1, cloud(.7, '#6673b5'), undefined, '#ff9ccb'], ['s', 520, 170, 1, puff(.8, '#6673b5'), undefined, '#ff9ccb'], ['s', 90, 150, 1, puff(.7, '#6673b5'), undefined, '#ff9ccb'], ['s', 400, 440, .95, () => haze(.8, L.forest('#3f7382', 10, 92))],
    ['g', 548, 442, 1.35, () => e(0, 0, 92, 15, '#6f9fd0') + e(20, 0, 20, 4, '#ffe9a3', 'opacity=".7"')], ['g', 520, 446, .62, T.canoe, '#e2733f', '#5fc7a8'], ['g', 610, 392, 1, () => T.flies()], 
    ['M', 56, 528, 1.35, T.campchair, '#4d8fd1', '#e2733f'], ['M', 230, 524, 1.2, T.backpack, '#ef6b57', '#8ea7ff'], ['M', 664, 536, .62, c => T.friend('shihtzu', 'sit', { hat: A.beanie(c, '#fff'), eye: 'happy' }), '#ffd23f', '#ff8fab'],
    ] },
  // ---------- וואפל ----------
  'cavalier-bike': { at: [1, 7], h: 420, drop: [17, 18, 23], list: [ // יום בפארק
    ['s', 480, 150, 1, cloud(.7), undefined, '#ff9ccb'], ['s', 190, 200, 1, puff(.7), undefined, '#ff9ccb'], ['s', 720, 180, 1, cloud(.6), undefined, '#ff9ccb'], ['s', 420, 434, .9, () => haze(.8, L.forest('#93cf8c', 10, 92))],
    ['G', 236, 464, 1.6, T.swing, '#ef4b5d', '#4d8fd1'], ['m', 640, 300, 1, () => l('M-10 4Q-24 90 -36 150', '#8a8198', 2.5)], ['M', 594, 512, .52, shirt('dixie', 'stand', { hR: [30, -176], look: [6, -8], mouth: 'open' }), '#5fc7a8', '#ff8b5c'], ['M', 736, 532, .62, c => g(L.scooter(c), at(-8, -14, .62, 0, T.friend('kirby', 'stand', { hR: [70, -110], hL: [50, -100], mouth: 'open' }))), '#8e7bff', '#ff7f50'], ['G', 780, 490, 1.2, c => A.streetlamp(c), '#ffe89a', '#ffc2d6'],
    ['F', 700, 590, .8, () => L.grass('#7fae55')], ['F', 520, 590, .85, () => L.daisies(['#ffd23f', '#ff9ec4', '#b9a5f5'])]] },
  'cavalier-picnic': { at: [1, 10], h: 400, drop: [20, 21, 22, 23, 24], list: [ // שמיכה, אוכל וחברים שמשחקים
    ['s', 400, 60, 1, cloud(.8), undefined, '#ff9ccb'], ['s', 560, 110, 1, puff(.7), undefined, '#ff9ccb'], ['s', 300, 210, 1, puff(.6), undefined, '#ff9ccb'], ['s', 400, 408, .85, () => haze(.85, L.village())],
    ['G', 756, 446, 1.5, T.swing, '#ef4b5d', '#4d8fd1'], ['G', 262, 440, 1.3, c => L.bench(c), '#c98b4a', '#7fa88f'], ['G', 640, 462, .85, shirt('shihtzu', 'stand', { hL: [-88, -170], mouth: 'open' }), '#6fa8f0', '#ff8fab'], ['G', 540, 452, .8, shirt('bunny', 'stand', { hR: [88, -160], mouth: 'open' }), '#ffd23f', '#a77be0'], ['g', 590, 336, 1, T.frisbee, '#ff7f50', '#5fd068'],
    ['F', 392, 590, 1, T.sandwich, '#8fd06a', '#ffb13d'], ['F', 180, 590, .95, T.plates, '#8ea7ff', '#ffb06a'], ['F', 232, 590, .95, T.grapes, '#a06be0', '#8fce4a'], ['M', 634, 526, .95, T.radio, '#5fc7c7', '#ff8b5c'], ] },
  'cavalier-pilot': { at: [1, 8], drop: [25, 29, 30], list: [ // מעל שדה התעופה
    ['s', 230, 150, 1, cloud(.8), undefined, '#ff9ccb'], ['s', 520, 60, 1, puff(.7), undefined, '#ff9ccb'], ['s', 40, 310, 1, cloud(.7), undefined, '#ff9ccb'], ['s', 720, 250, 1, puff(.7), undefined, '#ff9ccb'], ['s', 610, 370, 1, cloud(.6), undefined, '#ff9ccb'], ['s', 400, 566, 1, () => haze(.7, L.mountains('#a9cbea'))], ['s', 620, 300, .5, A.plane, '#5fc7a8', '#ff8fab'], 
    ['f', 62, 268, .62, c => T.chutist('bunny', c), '#ff7f9e', '#5fd068'],
    ['g', 560, 598, .85, T.windsock, '#ff7f3f', '#a77be0'], ['g', 740, 598, .5, c => A.barn(c), '#7fa8d0', '#d97f6a'], ['g', 18, 598, .5, () => A.pine()], ] },
  'cavalier-ski': { at: [1, 7], h: 424, drop: [18, 19], list: [ // אתר סקי
    ['s', 560, 60, 1, cloud(.7), undefined, '#ff9ccb'], ['s', 50, 160, 1, puff(.7), undefined, '#ff9ccb'], ['s', 320, 180, 1, cloud(.55), undefined, '#ff9ccb'], ['s', 400, 270, 1, () => l('M-400 80L400 -80', '#5b6480', 4)], ['s', 632, 254, .9, T.lift, '#ffd23f', '#8e7bff'], ['s', 748, 231, .85, T.lift, '#5b9fe0', '#ff8fab'],
    ['G', 250, 440, .95, () => A.pine('#5f9f85', 1)], ['G', 548, 452, .85, () => A.pine('#5f9f85', 1)], ['G', 210, 466, .58, c => g(L.scooter ? '' : '', l('M-60 0H70', '#8a5d3c', 9), T.friend('dixie', 'stand', { hat: A.beanie(c, '#fff'), hL: [-84, -90], hR: [84, -90] })), '#5fd068', '#ff8b3d'], 
    ['f', 40, 624, 1, () => T.drift()], ['f', 776, 628, 1, () => T.drift()], ['F', 540, 590, .7, T.gate, '#5fd068', '#ffb13d']] },
  'cavalier-diver': { at: [1, 3], h: 500, drop: [12], list: [ // ספינה טרופה ושונית
    ['s', 116, 222, .72, c => haze(.95, T.sub(c)), '#ffd23f', '#ff8fab'], ['s', 580, 70, .85, () => haze(.8, L.smallFish())], ['s', 250, 90, .7, () => haze(.75, L.smallFish(['#ffd23f', '#ff9ec4', '#fff', '#8ce0ff']))], ['s', 700, 206, .95, T.ray, '#8f9fd0', '#d99fb8'],
    ['g', 610, 520, 1.05, c => haze(.85, T.wreck(c)), '#8a6a5a', '#5f8f8f'], ['G', 60, 556, 1.7, T.reef, '#7a86b8', '#d9705f'], ['G', 384, 530, 1.1, c => A.coral(c), '#a77be0', '#ffb13d'], ['G', 430, 526, .9, c => A.coral(c), '#ff8b5c', '#5fc7a8'],
    ['m', 300, 126, .72, A.turtle, '#5cb86b', '#e8a04a'], ['f', 440, 480, .8, c => L.seahorse(c), '#ffb04d', '#ff7fa8'], ['F', 210, 590, .9, () => L.pebbles('#c9a86a')], ['f', 8, 640, 1.5, c => A.seaweed(c, 130), '#2f7f6b', '#8a5fae'], ['f', 772, 646, 1.6, c => A.seaweed(c, 130), '#2f7f6b', '#b5653a']] },
  // ---------- שחורי ----------
  'bunny-garden': { at: [1, 10], h: 404, drop: [20, 22, 23], list: [ // ערוגות גזר
    ['s', 330, 60, 1, cloud(.8), undefined, '#ff9ccb'], ['s', 60, 160, 1, puff(.8), undefined, '#ff9ccb'], ['s', 590, 130, 1, puff(.6), undefined, '#ff9ccb'], ['s', 250, 180, 1, cloud(.5), undefined, '#ff9ccb'], ['s', 430, 424, .85, () => haze(.8, L.forest('#93cf8c', 9, 92))],
    ['G', 212, 504, 1.75, T.scarecrow, '#e2733f', '#5b8fe0'], ['G', 640, 460, 1.2, () => T.sprout(5)], ['G', 584, 490, 1.2, () => T.sprout(5)], ['G', 752, 502, 1.45, () => T.barrow()],
    ['F', 24, 590, .95, c => T.sign(c, A.carrot()), '#fff3df', '#ffd98a'], ['F', 614, 590, 1, T.mole, '#6b5a68', '#a8805a'], ['F', 404, 590, .75, A.canW, '#4dabf7', '#ff8b5c']] },
  'bunny-rock': { at: [4, 4], h: 484, drop: [8, 9, 20, 21], list: [ // להקה וקהל
    ['s', 214, 40, .9, T.gantry, '#ffe066', '#ff9ec4'], ['s', 586, 40, .9, T.gantry, '#ffe066', '#8ce0ff'], ['s', 60, 160, .95, c => L.poster(c, at(0, 18, .34, 0, A.guitar('#ef4b5d'))), '#ffe9a8', '#c9e6ff'], ['s', 740, 160, .95, c => L.poster(c, at(0, 0, .55, 0, A.star('#ef4b5d'))), '#d9f0c8', '#ffd0e0'],
    ['g', 214, 520, .54, c => T.friend('kirby', 'stand', { hL: [-80, -170], hR: [70, -130], mouth: 'open', eye: 'happy', torso: A.cloth(c) }), '#ffd23f', '#5fd068'], ['g', 590, 520, .54, c => T.friend('dixie', 'stand', { hL: [-70, -130], hR: [80, -170], mouth: 'open', eye: 'happy', torso: A.cloth(c) }), '#ff8fab', '#8ce0ff'],
    ['f', 40, 652, .92, c => T.fan(c, 'cat'), '#4a4270', '#a86a5a'], ['f', 176, 662, .88, c => T.fan(c, 'dog'), '#6a4f3f', '#5f8fae'], ['f', 400, 668, .88, c => T.fan(c, 'cat'), '#5b5478', '#d98c45'], ['f', 560, 664, .88, c => T.fan(c, 'bun'), '#4a4270', '#e8e2ea'], ['f', 756, 652, .92, c => T.fan(c, 'dog'), '#5b4a6b', '#c98a5a'], ['f', 236, 600, .8, T.foamHand, '#ffd23f', '#5fd0ff'], ] },
  'bunny-lab': { at: [2, 2], drop: [19], list: [ // מעבדת ניסויים
    ['s', 680, 262, 1.05, () => T.elements()], ['s', 108, 286, .92, T.dna, '#ff6b9d', '#ffb13d'], ['s', 292, 220, .8, () => T.notes()], ['s', 556, 60, .8, c => A.pic(c, '#16204a', g(at(0, 0, .45, 0, C(0, 0, 38, '#ffbe5c') + l('M-60 6Q0 28 60 -10', '#ffe2a0', 9))), 70, 60), '#c98b4a', '#5fae8a'], ['s', 770, 80, .7, c => L.hangPlant(c), '#ffb13d', '#8ea7ff'],
    ['g', 150, 462, .9, T.burner, '#5b7fd1', '#ef6b57'], ['g', 280, 462, .8, c => T.bowlOf(c, '#ff8b2e'), '#8fc7e8', '#ffd98a'], ['g', 632, 462, .8, c => A.jar(c, '#4d8fd1'), '#a6f0b0', '#ff9ec4'],
    ['f', 306, 556, .9, () => T.notes()], ['f', 696, 522, .95, T.towel, '#ffffff', '#ffc2d6'], ] },
  'bunny-rain': { at: [1, 11], h: 430, drop: [21, 24, 25, 26], list: [ // רחוב גשום
    ['s', 300, 100, 1, cloud(.9, '#dfe6f3'), undefined, '#ff9ccb'], ['s', 560, 110, 1, cloud(.9, '#dfe6f3'), undefined, '#ff9ccb'], ['s', 60, 150, 1, puff(1, '#dfe6f3'), undefined, '#ff9ccb'], ['s', 0, 444, 1, () => haze(.6, T.skyline('#a9bcd8'))],
    ['G', 316, 460, 1.5, () => A.tree('#7fae8c')], ['G', 540, 466, 1.4, c => L.bench(c), '#a8805a', '#7f9fb5'], ['G', 96, 482, .92, c => g(T.friend('shihtzu', 'stand', { hR: [40, -130], look: [6, 0] }), at(40, -120, 1.9, 0, T.parasol(c))), '#ffd23f', '#5fc7a8'],
    ['M', 700, 538, 1.45, A.car, '#5fae8a', '#ef6b57'], ['f', 640, 540, 1, () => op(.85, l('M0 0Q-14 -20 -30 -14M4 -2Q-4 -30 -22 -34M150 0Q164 -20 180 -14', '#bfe3fa', 6))],
    ['F', 744, 590, 1.1, () => L.puddle('#a6dcf7')], ['F', 60, 590, 1, () => L.puddle('#a6dcf7')], ['f', 512, 596, .8, () => op(.9, `<ellipse rx="34" ry="8" fill="none" stroke="#fff" stroke-width="3"/><ellipse rx="18" ry="4" fill="none" stroke="#fff" stroke-width="3"/>`)], ] },
  'bunny-teaparty': { at: [4, 5], h: 392, drop: [18], list: [ // מסיבת תה ביער בסתיו
    ['s', 180, 250, .55, () => A.bunting(['#ff8f8f', '#ffe08a', '#8fd0a8', '#9fc0f0', '#ff9ec4', '#ffe08a', '#8fd0a8'], 800, 34)], ['s', 560, 60, 1, cloud(.7, '#fffaf0'), undefined, '#ff9ccb'], ['s', 300, 40, 1, puff(.7, '#fffaf0'), undefined, '#ff9ccb'], ['s', 440, 402, .8, () => haze(.85, L.forest('#eebd7f', 9, 92))], ['g', 446, 414, .8, T.cabin, '#a8703f', '#5f8fd0'], ['s', 256, 310, .7, A.lantern, '#ffd23f', '#ff8fab'], ['s', 566, 312, .7, A.lantern, '#ff9f5a', '#8ce0c8'],
    ['M', 664, 520, .72, c => T.friend('dixie', 'sit', { eye: 'happy', neck: at(0, -150, 1, 0, A.bowtie(c)) }), '#5fae8a', '#a77be0'], ['M', 552, 512, .64, c => T.friend('kirby', 'sit', { mouth: 'open', neck: at(0, -150, 1, 0, A.bowtie(c)) }), '#4d8fd1', '#ffd23f'],
    ['F', 604, 590, .95, T.plateCake, '#ff9ec4', '#ffe08a'], ['F', 212, 590, .8, () => A.basket()], ['F', 774, 590, .8, () => L.fallenLeaves()], ] }
};
