import * as A from '../art/props.js';
import { at, c, e, r, p, P, E, C, R, l, L, rep, op, shade } from '../art/svg.js';
export default [
  { id: 'zarkor-magician', title: 'הקוסם', draw: ({ d, ch }) => [
    A.wall('#5b3f94', '#8a62c4', 470, '#c98b5a'), A.planks(470, '#8a5a35', 4), A.twinkles(3, 26, 420, '#ffe9a3'),
    at(400, 0, 1, 0, A.spotlight('#fff3b0', 0, 540)),
    [-1, 1].map(s => at(s < 0 ? 0 : 800, 0, [-s, 1], 0, P('M0 0H130Q120 180 60 300Q100 420 90 500H0Z', '#d8394f'), l('M34 0Q40 200 22 490M74 0Q74 180 42 300', '#9c2038', 5))), P('M0 0H800V34' + rep(8, () => 'q-50 44 -100 0') + 'Z', '#ef5068'),
    d.gone('starL', 1, at(180, 120, 1, 8, A.star())), at(650, 110, 1, -8, A.star(d.col('starR', 2, '#ffd94a', '#7fe0ff'))),
    at(225, 262, .95, 0, A.bird(d.col('dove', 1, '#ffffff', '#ff8fc7'))), at(632, 236, d.flip('dove2', 3, .85), 0, A.bird('#f4f4ff')),
    ch('stand', 400, 556, 1.32, { tilt: -4, hR: [92, -168], hL: [-82, -110], mouth: d('mouth', 'funny', 3, 'open', 'smile'), behind: A.cape(d('cape', 'cloth', 1, '#e23b57', '#3f8fe0')), holdR: at(8, -6, 1, 24, L('M0 20V-74', '#3b3552', 8), L('M0 -58V-74', '#fff', 8)), over: at(0, -138, 1, 0, A.bowtie(d('bow', 'cloth', 3, '#ffd23f', '#5fd068'))), hat: A.tophat('#3b3552', d('hatband', 'access', 2, '#ef4b5d', '#4dabf7')) }),
    d.add('wandstar', 1, at(566, 170, .75, 0, A.star('#ff9ec4'))),
    at(196, 478, .8, 0, A.table(170, '#9b6a43', d.col('tablecloth', 2, '#6ad0c8', '#ffb347'))), at(196, 470, 1, 0, d.gone('flowersInHat', 2, at(0, -40, 1, 0, A.flower('#ff6f91'), at(-20, 6, .85, -18, A.flower('#ffd23f', '#ff8b2e')), at(20, 6, .85, 18, A.flower('#7ab8ff'))))), at(196, 470, .78, 180, at(0, 4, 1, 0, A.tophat('#4a4270', '#ffd23f'))),
    at(640, 560, 1.05, 0, A.gift(d.col('box', 1, '#4dabf7', '#ff7f50'), '#ffe066')), d('boxbear', 'add', 2, '', at(640, 478, .62, 0, A.teddy())), at(104, 592, .8, 0, d('ball', 'shape', 2, at(0, -30, 1, 0, A.ball()), at(0, -36, 1.1, 0, A.star('#ff5d5d')))),
    at(736, 556, .95, 0, d.gone('candle', 3, A.candle('#ff8fab'))) ] },

  { id: 'zarkor-space', title: 'אסטרונאוט', draw: ({ d, ch }) => [
    A.sky('#3a2f86', '#7d5cc6'), A.twinkles(8, 70, 520), A.glow(640, 160, 200, '#ff9ed8', .35),
    at(142, 128, 1, -14, d.gone('ring', 1, `<ellipse rx="92" ry="22" fill="none" stroke="#b98a4a" stroke-width="15"/><ellipse rx="92" ry="22" fill="none" stroke="#ffe2a0" stroke-width="8"/>`), P('M-52 0A52 52 0 0 1 52 0Q0 18 -52 0Z', '#ffbe5c'), P('M-52 0A52 52 0 0 0 52 0Q0 30 -52 0Z', '#ffbe5c'), l('M-44 -22Q0 -10 44 -22M-38 32Q0 42 38 32', '#e08f3a', 5)),
    at(660, 120, 1, 0, C(0, 0, 50, d.col('planet', 1, '#5fd0b0', '#ff7f7f')), c(-14, -12, 11, '#fff', 'opacity=".35"'), c(16, 14, 15, '#fff', 'opacity=".28"'), A.face(4, 1.4)),
    at(120, 330, 1, 24, A.rocket('#ff5d5d', d.col('window', 3, '#8ce0ff', '#ffe066'))), at(690, 300, d.flip('ufo', 2, 1), 0, at(0, 0, 1, 12, A.ufo())),
    p('M0 600V520Q180 462 400 480T800 510V600Z', '#cfc8ea'), p('M0 600V545Q220 500 420 520T800 545V600Z', '#b8aedd'), e(150, 556, 44, 12, '#9d92c9'), e(d('crater', 'count', 3, -200, 560), 574, 40, 11, '#8d81bd'),
    ch('stand', 400, 536, 1.24, { tilt: 5, hL: [-88, -164], hR: [86, -100], fL: [-34, -12], fR: [36, -16], noTail: true, shadow: true, sleeve: '#f4f4fb', pants: '#f4f4fb', shoe: d('boots', 'cloth', 2, '#ff8b3d', '#4dc3a0'), glove: '#ffb066', torso: A.cloth('#f4f4fb'), over: R(-27, -112, 54, 38, 7, '#cfd6ea') + C(-13, -98, 6, d('button', 'color', 3, '#ff5d5d', '#5fd068')) + C(8, -98, 6, '#ffd23f') + r(-18, -86, 36, 6, 2, '#6a7a9c'), hatBack: C(0, -14, 116, '#bfe3f7'), face: c(0, -14, 116, '#e8f8ff', 'opacity=".2"') + l('M-92 -44Q-80 -92 -40 -112', '#fff', 9, 'opacity=".9"'), eye: d('eye', 'funny', 3, 'open', 'wink') }),
    at(560, 536, 1, 0, A.flag(d.col('flag', 1, '#4dabf7', '#ff6fae'), 130, p(A.starPath(), '#fff'))), d.gone('comet', 2, at(420, 62, 1, -18, p('M20 -6L120 -26L30 10Z', '#ffe9a3', 'opacity=".7"'), at(0, 0, .8, 0, A.star('#ffe066')))),
    d.add('moonlet', 2, at(212, 215, .5, 0, A.moon())), at(262, 548, 1, 0, d.gone('alien', 1, C(-14, -52, 6, '#8be28b') + C(14, -52, 6, '#8be28b') + E(0, -22, 26, 26, '#8be28b') + A.face(-22, 1.2))),
    at(680, 560, .9, 0, A.rock(d.col('rock', 3, '#9a8fd0', '#f0a86a'))), d('starsN', 'count', 2, at(540, 40, .45, 0, A.star()), at(540, 40, .45, 0, A.star()) + at(500, 96, .45, 0, A.star())), at(56, 520, .7, 0, d('crystal', 'shape', 3, P('M-22 0L-26 -40L0 -72L26 -40L22 0Z', '#7fe0ff'), A.mushroom('#7fe0ff'))) ] },

  { id: 'zarkor-sofa', title: 'שנ"צ על הספה', draw: ({ d, ch }) => [
    A.wall('#ffe8c9', '#ffd9b0', 470, '#c9905c'), A.wallStripes('#ffcf9e', 458, 40), A.planks(470, '#9b6a43', 4),
    at(170, 142, 1.05, 0, A.windowP(d('sky', 'bg', 1, '#bfe8ff', '#4b4a94'), d.col('curtain', 2, '#7cc6b8', '#ff9a8a'))), at(390, 110, 1, 0, A.pic(d.col('frame', 3, '#c98b4a', '#5b8fd6'), '#dff3ff', at(0, 44, .5, 0, A.tree('#59b368')))), d.gone('clock', 1, at(520, 104, 1, 0, A.clock())),
    at(690, 480, 1.25, 0, A.lampF(d.col('lamp', 1, '#ffd166', '#ff7f9e'))), e(400, 540, 360, 42, '#ef8a7a', 'opacity=".55"'),
    P('M96 440V300Q100 264 140 264H600Q640 264 644 300V440Z', '#cdb18a'), rep(13, i => r(112 + i * 40, 268, 9, 172, 0, i % 2 ? '#51577a' : '#fff6e6', 'opacity=".75"')), R(110, 400, 520, 92, 16, '#d8bf9a'), rep(13, i => r(130 + i * 38, 404, 8, 84, 0, i % 2 ? '#51577a' : '#fff6e6', 'opacity=".7"')), R(70, 340, 62, 156, 24, '#cdb18a'), R(608, 340, 62, 156, 24, '#cdb18a'), R(90, 492, 26, 24, 3, '#7a5230'), R(624, 492, 26, 24, 3, '#7a5230'),
    at(196, 330, 1, -10, R(-44, -44, 88, 88, 18, d.col('pillow', 2, '#6fb1e8', '#ffb13d')), at(0, 0, .6, 0, p(A.heartPath, '#fff'))),
    ch('back', 350, 414, 1.22, { shadow: false, eye: 'sleep', mouth: d('mouth', 'funny', 3, 'smile', 'tongue'), tilt: 58 }), d.gone('zzz', 2, l('M600 236h26l-26 28h26M640 186h20l-20 22h20', '#7a6fc0', 7)),
    at(300, 226, d('butterflyUp', 'shape', 2, .9, .01), 0, A.butterfly()), d('bfly2', 'add', 1, '', at(400, 208, .9, 14, A.butterfly('#7ab8ff', '#fff'))),
    at(170, 566, .9, 0, A.ball('beach', d.col('ball', 2, '#ff5d5d', '#8e5bd6'), '#4dabf7')), at(330, 574, .9, 0, d('mouse', 'gone', 2, E(0, -14, 30, 16, '#a7a3b5') + C(20, -28, 8, '#ffb3c7') + c(26, -14, 3, '#3a3142') + l('M-30 -12q-24 -10 -34 6', '#a7a3b5', 4), '')), at(480, 572, 1, 0, A.cup(d.col('cup', 3, '#ff8fab', '#5fc7a8'))), at(600, 574, 1, 0, d('book', 'gone', 2, A.bookFlat('#4d8fd1') + at(6, -18, 1, 0, A.bookFlat('#ef6b57', 66)), A.bookFlat('#4d8fd1'))), at(52, 560, 1.1, 0, A.plant('#e2733f', d.col('plant', 3, '#4fae67', '#b28ae0'))) ] },

  { id: 'zarkor-skate', title: 'סקייטבורד בעיר', draw: ({ d, ch }) => [
    A.sky('#8fd8ff', '#e3f7ff'), d.gone('sun', 1, at(90, 90, 1, 0, A.sun())), at(300, 80, 1, 0, A.cloud()), at(560, 60, d('cloudsize', 'shape', 3, .7, 1.2), 0, A.cloud()),
    at(80, 440, 1, 0, A.building(120, 210, '#ffb199')), at(222, 440, 1, 0, A.building(130, 280, '#a9c7ff', d.col('windows', 2, '#fff0b3', '#7a8fd0'))), at(380, 440, 1, 0, A.building(120, 170, '#ffd98a')), at(530, 440, 1, 0, A.building(130, 250, '#c5b3f5')), at(700, 440, 1.5, 0, A.house('#ffe3c2', d.col('roof', 1, '#ef6b57', '#4fae8a'), '#4d8fd1')),
    r(0, 436, 800, 34, 0, '#e8dccb'), r(0, 466, 800, 134, 0, '#7f86a3'), rep(7, i => r(20 + i * 124, 530, 70, 10, 4, '#fff')),
    at(600, 466, 1, 0, A.traffic(d('light', 'color', 2, 0, 2))), at(60, 474, .95, 0, A.hydrant(d.col('hydrant', 2, '#ef4b4b', '#4d8fd1'))), at(724, 560, 1.1, 0, d.gone('cone', 1, A.cone())), d.add('cone2', 2, at(170, 572, .95, 0, A.cone('#ff7f3f'))),
    at(388, 512, 1.18, -4, A.skateboard(d.col('board', 1, '#a970ff', '#2fbf8f'))),
    ch('side', 380, 512, 1.15, { shadow: false, tilt: 4, legs: [[-76, -14], [-44, -12], [48, -12], [78, -14]], mouth: 'open', eye: d('eye', 'funny', 3, 'open', 'happy'), hat: A.cap('#ff5d5d', d('peak', 'access', 3, '#ffd23f', '#4dabf7')), neck: A.bandana(d('bandana', 'cloth', 2, '#4dabf7', '#5fd068')) }),
    d.gone('speed', 3, l('M140 488h100M116 510h90', '#fff', 7)), at(640, 190, d.flip('bird', 2, .95), 0, A.bird('#ff8b5c')), d('balloon', 'gone', 1, at(742, 90, .8, 0, A.balloon('#ff5d9e')), ''), at(360, 580, .8, 0, e(0, 0, 60, 10, '#9fd8f2')) ] },

  { id: 'zarkor-snow', title: 'מסיבת פינגווינים', draw: ({ d, ch }) => [
    A.sky('#a9dcfb', '#f1faff'), p('M-20 420L140 190L300 420ZM240 420L420 230L600 420ZM520 420L690 170L840 420Z', '#bcd6ef'), p('M140 190L186 256Q160 246 140 262Q120 246 96 256ZM690 170L738 246Q712 232 690 250Q668 232 642 246Z', '#fff'), A.ground(410, '#eaf4fc'), A.twinkles(11, 60, 580),
    at(90, 420, 1.1, 0, A.pine('#3f8f6b', d('snowOnPine', 'bg', 2, 1, 0))), at(720, 412, .9, 0, A.pine('#4a9c7c', 1)), at(566, 440, 1.05, 0, A.igloo(d.col('door', 2, '#4a6f9c', '#d95f6e'))),
    d.gone('sunface', 1, at(420, 78, .85, 0, A.sun())), at(250, 90, .8, 0, A.cloud()), at(610, 110, .8, 0, d.gone('cloud', 3, A.cloud())),
    at(176, 548, 1.12, 0, A.snowman(d('smhat', 'access', 1, '#3b4668', ''), '#5fd068', d('carrot', 'shape', 2, 1, 0))),
    ch('sit', 382, 560, 1.22, { tilt: -5, eye: d('eye', 'funny', 3, 'open', 'wink'), hat: A.beanie('#ef4b5d', d('pom', 'access', 2, '#ffffff', '#ffd23f')), over: at(0, -152, 1.05, 0, A.scarf(d('scarf', 'cloth', 1, '#4d8fd1', '#ffa53d'))) }),
    at(560, 566, .95, 0, A.penguin(d.col('pscarf', 2, '#ff5d5d', '#a970ff'))), at(648, 580, .78, 0, A.penguin(d('p2scarf', 'add', 2, null, '#5fd068'))), d.gone('babypenguin', 1, at(728, 572, .6, 0, A.penguin('#ffd23f'))),
    at(276, 584, 1, 0, d('snowball', 'count', 3, C(0, -14, 14, '#f7fbff'), C(-14, -14, 14, '#f7fbff') + C(14, -14, 14, '#f7fbff') + C(0, -34, 13, '#f7fbff'))), at(652, 478, .8, 0, d('fish', 'add', 2, '', at(0, 0, 1, 0, A.fish('#ff922b')))), at(60, 566, .95, 0, A.sign('#d9a066', d('arrow', 'flip', 3, 1, -1))) ] },
];
