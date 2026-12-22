import * as A from '../art/props.js';
import * as T from '../art/story.js';
import { pawsOn, character } from '../art/poses.js';
import { at, c, e, r, p, P, E, C, R, l, L, rep, op, shade, lg } from '../art/svg.js';
export default [
  { id: 'shihtzu-toys', title: 'חדר הצעצועים', draw: ({ d, ch }) => [
    A.wall('#cfe3ff', '#eaf1ff', 474, '#f0c08a'), A.planks(474, '#c98f58', 4), rep(18, i => at((i * 137) % 800, (i * 83) % 420 + 30, .3, i * 20, p(A.starPath(), '#fff'))),
    at(140, 140, 1, 0, A.windowP(d('sky', 'bg', 1, '#bfe8ff', '#ffc99a'), '#ffb3c7')), at(620, 190, 1, 0, A.shelf(290)), at(520, 190, .95, 0, A.train(d.col('train', 2, '#ef4b4b', '#5fd068'), '#4dabf7')), at(620, 190, .9, 0, d.gone('books', 2, at(-14, 0, 1, 0, A.book('#ff9f5a')) + at(10, 0, 1, 0, A.book('#5fb869')) + at(34, 0, 1, 0, A.book('#a77be0')))), at(714, 190, .85, 0, A.robot(d.col('robot', 3, '#7fb6d9', '#ffa94d'))),
    at(370, 70, .9, 0, A.lampH('#ffd23f', 80)), A.rug(300, 56, '#ff9ec4', '#fff').replace('<ellipse', '<g transform="translate(390 540)"><ellipse') + '</g>',
    ch('sit', 390, 556, 1.24, { tilt: -6, mouth: d('mouth', 'funny', 3, 'tongue', 'smile'), hat: at(26, 4, 1, 14, A.bowtie(d('hairbow', 'access', 1, '#ff5d9e', '#4dabf7'), '#fff')), top: '' }),
    at(150, 512, 1.15, 0, A.block('#ff9f9f', A.sym.star())), at(150, 455, 1.15, 0, A.block('#9fd0ff', d('sym', 'shape', 2, A.sym.heart(), A.sym.tri()))), at(208, 512, 1.15, 0, A.block('#b8eaa0', A.sym.circle())), d.add('block4', 1, at(208, 455, 1.15, 0, A.block('#ffe08a', A.sym.moon()))),
    at(664, 520, 1.25, 0, A.teddy('#c98b5a', d.col('bearbow', 2, '#4dabf7', '#ffd23f'))), at(90, 588, .95, 0, d.gone('duck', 1, A.duck())), at(560, 566, 1, 0, A.ball('beach', d.col('ball', 1, '#ff5d5d', '#5fd068'), '#4dabf7')), at(740, 584, 1, 0, A.drum(d.col('drum', 2, '#ff8b3d', '#7a6cf0'))), at(250, 584, d.flip('car', 3, .9), 0, A.car('#ffd23f')), at(306, 120, .75, 0, d('mobile', 'gone', 1, A.plane('#ff8fab'), '')), at(440, 594, .9, 0, d('crayon', 'add', 3, '', at(0, 0, 1, 70, A.pencil('#5fd068')))) ] },

  { id: 'shihtzu-balloon', title: 'כדור פורח', draw: ({ d, ch }) => [
    A.sky('#7cc8ff', '#e9f8ff'), at(94, 92, 1, 0, A.sun()), at(640, 90, 1, 0, A.cloud()), at(120, 270, .9, 0, A.cloud()), at(720, 300, .8, 0, d.gone('cloud', 3, A.cloud())), A.hill(180, 600, 300, 60, '#9ad58a'), A.hill(620, 600, 380, 50, '#86c97e'),
    P('M400 -90C560 -90 590 40 540 130Q510 190 480 206H320Q290 190 260 130C210 40 240 -90 400 -90Z', d.col('envelope', 1, '#ff7f7f', '#a77be0')), p('M400 -88C470 -88 480 40 460 130Q450 190 440 204H360Q350 190 340 130C320 40 330 -88 400 -88Z', d.col('stripe', 1, '#ffe066', '#8ce0b0')), at(400, 100, 1.3, 0, A.heart('#fff')), l('M326 206L306 430M474 206L494 430', '#7d5230', 5),
    ch('stand', 400, 596, 1.12, { noTail: true, noLegs: true, shadow: false, hL: [-86, -190], armsBehindHead: true, hR: [44, -126], tilt: 5, mouth: d('mouth', 'funny', 3, 'open', 'tongue'), over: at(0, -146, 1, 0, A.scarf('#ff9f43')), hat: at(0, -10, .9, 0, d('hat', 'access', 1, A.cap('#4d8fd1', '#ffd23f'), A.partyhat('#ffd23f', '#ef4b5d'))) }),
    R(290, 450, 220, 128, 18, '#c98f55'), l('M300 484H500M298 516H502M300 548H500M330 456V572M370 456V572M430 456V572M470 456V572', '#9b6a3a', 5), R(278, 436, 244, 26, 12, d.col('rim', 3, '#e0aa6a', '#5fc0b0')), at(400, 440, 1, 0, pawsOn('shihtzu', 80, 0)),
    at(286, 500, 1, 0, L('M0 -30V-6', '#7d5230', 4, 2), P('M-16 -6H16L12 34H-12Z', d.col('sandbagL', 2, '#5fb8a8', '#ff7f9e'))), at(514, 500, 1, 0, L('M0 -30V-6', '#7d5230', 4, 2), d.gone('sandbagR', 2, P('M-16 -6H16L12 34H-12Z', '#5fb8a8'))),
    at(660, 210, .95, 0, A.hotair(d.col('b2', 1, '#8e7bff', '#ff9f43'), '#fff')), d.add('b3', 1, at(196, 180, .7, 0, A.hotair('#5fd068', '#ffe066'))), at(150, 420, d.flip('bird', 2, 1.05), 0, A.bird('#ff8b5c')), at(640, 400, .95, 0, d.gone('bird2', 1, A.bird('#ffffff'))), at(98, 578, .7, 0, A.house('#fff0d0', d.col('roof', 2, '#ef6b57', '#5b7fd1'))), at(660, 584, .7, 0, A.tree('#5fb869', d.col('fruit', 3, '#ff6b5d', '#ffffff'), 6)), at(752, 580, .45, 0, d('barn', 'swap', 3, A.barn(), A.castle())) ] },

  { id: 'shihtzu-icecream', title: 'דוכן גלידה', draw: ({ d, ch }) => [
    A.sky('#ffd9ea', '#fff4e4'), at(700, 90, .95, 0, A.sun()), at(130, 80, .9, 0, A.cloud()), A.hill(200, 440, 340, 80, '#b8e6a8'), A.ground(430, '#a5dc94'), at(60, 450, 1.15, 0, A.tree('#ff9ec0')), at(760, 450, .95, 0, d('tree2', 'bg', 2, A.tree('#ff9ec0'), A.pine())), P('M0 500H800V600H0Z', '#f3dcc0'), rep(8, i => l(`M${i * 110} 500l-20 100`, '#dcbd98', 3)),
    L('M560 200V480', '#c98b5a', 9), P('M400 190Q420 120 560 110Q700 120 720 190Z', d.col('umbrella', 1, '#ff7f9e', '#5fb8e8')), p('M480 190Q490 128 560 112Q630 128 640 190Z', '#fff8ee'), 
    ch('stand', 400, 566, 1.28, { hL: [-130, -112], hR: [76, -90], tilt: -5, eye: d('eye', 'funny', 3, 'open', 'happy'), mouth: 'open', torso: A.cloth('#ffffff', 'vert', d('apron', 'cloth', 2, '#ff9ec4', '#7ac8f0')), over: at(0, -142, .9, 0, A.bowtie('#ef4b5d')), hat: at(0, -8, .85, 0, P('M-44 4L-34 -36H34L44 4Z', '#ffffff'), p('M-43 -2L-44 4H44L43 -2L41 -12H-41Z', d('hatband', 'access', 2, '#ff7f9e', '#5fc78a'))), holdL: at(0, -10, .95, 0, A.icecream(['#ffb3d0', d('scoop', 'color', 1, '#fff1cf', '#8a5a3c'), '#a8e6c0'])) }),
    R(470, 400, 240, 136, 14, '#8fd6e8'), p('M470 424H710V440H470Z', '#fff'), at(590, 486, .95, 0, d('cartsym', 'shape', 1, A.icecream(['#ff9ec4']), at(0, -26, 1, 0, A.heart('#ff7f9e')))), R(456, 384, 268, 24, 8, '#ffffff'), [510, 670].map(x => C(x, 548, 28, '#ffb13d') + c(x, 548, 12, '#fff')), at(520, 384, .8, 0, A.jar(d.col('jar1', 3, '#ff6b6b', '#7ac84a'), '#fff')), at(590, 384, .8, 0, d.gone('jar2', 2, A.jar('#7a4a35', '#fff'))), at(664, 384, .85, 0, A.cupcake(d.col('cupcake', 2, '#c9a0f0', '#fff09a'))),
    at(130, 556, .85, 0, A.penguin(null).replace('', '')), d.gone('pcone', 1, at(176, 520, .6, 0, A.icecream(['#8ce0ff']))), at(240, 584, .8, 0, A.duck('#ffd93b')), d.add('duck2', 1, at(290, 590, .55, 0, A.duck())), at(196, 160, .9, 0, A.balloon(d.col('balloon', 2, '#8e7bff', '#ffd23f'))), at(740, 584, .95, 0, d.gone('snail', 3, A.snail('#ff9f5a'))), at(330, 84, .8, 0, d('bird', 'gone', 1, A.bird('#4dabf7'), '')) ] },

  { id: 'shihtzu-bed', title: 'לילה טוב', draw: ({ d, ch }) => [
    A.wall('#5f6fb8', '#8f8fd6', 490, '#8a6fa8'), A.twinkles(5, 30, 280, '#fff7d0'), at(610, 140, 1.15, 0, A.windowP('#26306e', d.col('curtain', 1, '#ffb3c7', '#8fd6b0'), at(-14, -14, .7, 0, d('moon', 'gone', 1, A.moon(), '')) + at(30, 30, .3, 0, A.star()))), 
    at(300, 86, 1, 0, L('M-120 0H120', '#c98b4a', 7), [-90, -30, 30, 90].map((x, i) => l(`M${x} 4V40`, '#e8e2f5', 2.5) + at(x, 62, .72, 0, i === 1 ? A.star(d.col('mob1', 2, '#ffd94a', '#ff8fab')) : i === 2 ? A.cloud(.6, '#fff') : i === 3 ? d.gone('mob3', 2, A.star('#8ce0ff')) : A.heart('#ff8fab')))),
    P('M60 540V270Q64 226 110 226H140Q170 230 172 270V540Z', '#c98b5a'), P('M690 560V400Q694 366 730 366Q760 370 762 400V560Z', '#c98b5a'), R(120, 430, 600, 112, 14, '#ffffff'), at(620, 392, 1.1, 0, R(-90, -30, 170, 74, 30, d.col('pillow', 2, '#fff3d6', '#ff7fa8'))),
    ch('back', 400, 440, 1.16, { shadow: false, eye: 'sleep', mouth: d('mouth', 'funny', 3, 'smile', 'o'), tilt: 52, hat: at(0, -8, .92, 0, A.nightcap('#ff8f8f', d('pom', 'access', 3, '#ffffff', '#ffe066'))) }),
    P('M124 440Q240 400 372 424Q430 440 440 545H124Z', d.col('blanket', 1, '#6fb1f0', '#ffb45c')), [[180, 470], [250, 450], [330, 470], [210, 520], [300, 516], [390, 510]].map(([x, y]) => at(x, y, .4, 0, p(A.starPath(), '#fff'))), R(110, 540, 640, 26, 8, '#c98b5a'),
    d.gone('zzz', 1, l('M560 262h22l-22 24h22M600 222h17l-17 19h17', '#fff', 6.5)), at(64, 590, .1, 0, ''), at(210, 428, .8, 0, d.gone('teddy', 1, A.teddy('#d9a06a'))), d.add('bunnytoy', 2, at(112, 224, .55, 0, A.owl('#c7b3f0'))), at(500, 592, .9, 0, d('slippers', 'count', 2, E(-24, -10, 26, 12, '#ff8fab') + E(34, -10, 26, 12, '#ff8fab'), E(-24, -10, 26, 12, '#ff8fab'))), at(660, 594, 1, 0, A.bookFlat(d.col('book', 3, '#5fb869', '#ef6b57'), 86)), at(300, 594, .8, 0, at(0, -30, 1, 0, A.ball('beach', d.col('ball', 2, '#ffb13d', '#7a6cf0'), '#ff6b9d'))), at(380, 226, .8, 0, d('pic', 'swap', 2, A.pic('#ffd166', '#cfe9ff', at(0, 0, .8, 0, A.heart())), A.clock('#ffd166'))) ] },

  { id: 'shihtzu-soccer', title: 'כוכב כדורגל', draw: ({ d, ch }) => {
    const kit = d('shirt', 'cloth', 1, '#ef4b4b', '#4d8fe0');
    return [
      A.sky('#8fd4ff', '#e6f7ff'),
      at(110, 70, 1, 0, A.cloud()), at(690, 60, .9, 0, A.cloud()), at(560, 96, .55, 0, d.gone('cloud', 3, A.cloud())),
      at(60, 250, 1, 0, T.floodlight()), at(740, 250, 1, 0, T.floodlight()),
      at(400, 304, [1.95, 1.42], 0, T.grandstand('#4d76c9', 12)), r(0, 146, 800, 170, 0, '#dcecff', 'opacity=".5"'),
      at(400, 58, .92, 0, T.scoreboard(d('score', 'shape', 2, '3', '2'), d.col('board', 2, '#2f3f7f', '#8a3f5f'))),
      [0, 1, 2, 3, 4, 5, 6].map(i => at(28 + i * 124, 326, 1, 0, T.adboard(i === 1 ? d.col('ad1', 2, '#ffd23f', '#a970ff') : i === 5 ? d.col('ad2', 2, '#5fd068', '#ff8fab') : ['#ef4b5d', 0, '#4dabf7', '#ff9f43', '#8e7bff', 0, '#ef4b5d'][i], i % 2 ? p(A.starPath(), '#fff') : p(A.heartPath, '#fff')))),
      r(0, 338, 800, 262, 0, lg('#86d673', '#55b548')), [0, 1, 2, 3].map(i => p(`M${i * 230 - 60} 600L${190 + i * 116} 338h58L${i * 230 + 55} 600Z`, '#fff', 'opacity=".13"')),
      l('M0 372H800', '#fff', 4, 'opacity=".9"'), l('M452 372L420 474H800M560 372L548 414H800', '#fff', 4.5, 'opacity=".9"'), l('M0 560Q160 500 330 600', '#fff', 6, 'opacity=".9"'),
      at(652, 436, .92, 0, T.net(d.col('goal', 2, '#ffffff', '#ffb13d'))),
      at(646, 452, .52, 0, character('kirby', 'stand', { hL: [-100, -190], hR: [100, -170], fL: [-46, -8], fR: [46, -8], mouth: 'o', eye: 'wow', look: [-6, 0], torso: A.cloth(d('keeper', 'cloth', 1, '#ffb13d', '#a970ff')), glove: '#ffffff', shoe: '#3b3552' })),
      at(98, 436, .42, 0, character('dixie', 'stand', { hL: [-88, -176], hR: [88, -176], mouth: 'open', eye: 'happy', torso: A.cloth(d('mate', 'cloth', 2, '#ef4b4b', '#ffd23f')), shoe: '#3b3552' })),
      at(26, 456, .95, 0, T.cornerflag(d.col('corner', 1, '#ffd23f', '#a77be0'))),
      ch('stand', 304, 566, 1.28, { fL: [-34, -10], fR: [98, -58], kR: -22, hL: [-98, -146], hR: [88, -92], tilt: -6, look: [7, 0], mouth: d('mouth', 'funny', 3, 'open', 'tongue'), torso: A.cloth(kit) + r(-90, -64, 180, 70, 0, '#ffffff'), sleeve: kit, shoe: d('shoes', 'cloth', 2, '#3b3552', '#ff9f43'), over: l('M-10 -108L3 -116V-80', '#fff', 8) }),
      l('M448 470Q490 410 520 396M456 494Q490 458 512 446', '#fff', 6, 'opacity=".85"'), at(548, 396, 1.02, 0, A.ball('soccer')),
      at(88, 584, 1, 0, A.trophy(d.col('trophy', 1, '#ffc93d', '#b9c4d8'))),
      at(196, 594, .95, 0, T.bottleCrate(d.col('bottles', 2, '#4dabf7', '#ff9f43'))),
      at(572, 604, .86, 0, T.foamHand(d.col('hand', 1, '#ffd23f', '#ff6b9d'))), at(706, 606, .8, 0, A.flag(d.col('fanflag', 2, '#ef4b4b', '#5fd068'), 96))
    ];
  } },
];
