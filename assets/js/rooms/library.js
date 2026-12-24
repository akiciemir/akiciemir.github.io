import { svg, clay, box, oval, path, contact, dark, pale, door, windowArt, row, leaf } from './clay.js';

const tall = body => svg(260, 480, `
${contact(130, 474, 150, 14)}
${clay('m', path('M0 474V60a130 60 0 0 1 260 0V474Z', 'var(--wood)'))}
${path('M18 128V72a112 46 0 0 1 224 0V128Z', dark('wood', 55))}${[140, 250, 360].map(y => box(18, y, 224, 98, 9, dark('wood', 55))).join('')}
${body}`);

const books = tall(`
${row(26, 126, [[20, 62, 'pop'], [16, 70, 'trim'], [24, 58, 'fabric'], [18, 74, 'sun'], [22, 66, 'leaf'], [16, 72, 'curtain'], [22, 60, 'door'], [18, 68, 'pop', 9]])}
${row(26, 236, [[22, 78, 'fabric'], [18, 66, 'curtain'], [26, 82, 'sun'], [16, 72, 'pop'], [20, 80, 'trim'], [24, 64, 'door'], [18, 76, 'leaf'], [22, 70, 'fabric'], [18, 80, 'pop']])}
${row(26, 346, [[26, 74, 'leaf'], [18, 82, 'pop'], [20, 68, 'trim'], [22, 78, 'curtain', -12]])}
${contact(196, 344, 36, 6)}${clay('s', path('M176 344q20 8 40 0l-6-14h-28Z', 'var(--sun)'), oval(196, 304, 27, 27, 'var(--fabric)'))}
${path('M178 296q10-14 20-6q-2 12-12 14ZM202 310q12-6 14 4q-6 10-12 8Z', 'var(--leaf)')}
${row(26, 456, [[24, 82, 'sun'], [20, 70, 'fabric'], [18, 78, 'leaf'], [26, 66, 'pop'], [18, 80, 'door'], [22, 74, 'trim'], [20, 82, 'curtain'], [24, 68, 'fabric']])}`);

const cabinet = tall(`
${contact(70, 126, 34, 6)}${leaf(70, 104, -36, 0.32)}${leaf(70, 104, 34, 0.32)}${leaf(70, 98, 0, 0.36)}${clay('s', path('M52 98h36l-5 28q-13 6-26 0Z', 'var(--pop)'))}
${row(130, 126, [[22, 60, 'fabric'], [18, 70, 'sun'], [24, 64, 'trim'], [20, 72, 'pop']])}
${clay('s', box(28, 218, 88, 18, 6, 'var(--curtain)'), box(36, 200, 74, 18, 6, 'var(--sun)'), box(30, 184, 82, 16, 6, 'var(--fabric)'))}
${row(134, 236, [[22, 76, 'pop'], [18, 68, 'leaf'], [26, 80, 'door'], [18, 72, 'trim']])}
${row(26, 346, [[20, 72, 'door'], [24, 80, 'fabric'], [18, 66, 'sun'], [22, 78, 'pop'], [20, 70, 'leaf'], [26, 82, 'curtain'], [18, 74, 'trim'], [20, 66, 'fabric', 10]])}
${clay('m', box(28, 372, 98, 78, 12, pale('wood', 22)), box(134, 372, 98, 78, 12, pale('wood', 22)))}${clay('s', oval(77, 410, 7, 7, 'var(--sun)'), oval(183, 410, 7, 7, 'var(--sun)'))}`);

const ladder = svg(120, 470, `
${contact(60, 462, 66, 9)}
${clay('s', path('M42 6L14 460M78 6L106 460', 'none', 'stroke="var(--sun)" stroke-width="13" stroke-linecap="round"'))}
${clay('s', [80, 160, 240, 320, 400].map(y => path(`M${40 - y * 0.06} ${y}H${80 + y * 0.06}`, 'none', `stroke="${dark('sun', 12)}" stroke-width="11" stroke-linecap="round"`)).join(''))}`);

const chair = svg(260, 320, `
${clay('l', path('M20 300V120C20 30 60 0 130 0s110 30 110 120V300Z', dark('pop', 10)))}
${clay('m', path('M52 300V130c0-62 28-88 78-88s78 26 78 88V300Z', 'var(--pop)'))}
${[[96, 96], [164, 96], [130, 140], [96, 184], [164, 184]].map(([x, y]) => clay('s', oval(x, y, 6, 6, dark('pop', 26)))).join('')}
${clay('m', box(0, 180, 50, 140, 25, dark('pop', 18)), box(210, 180, 50, 140, 25, dark('pop', 18)))}`);

const table = svg(620, 220, `
${contact(310, 208, 300, 16)}
${clay('m', path('M92 60h40l-10 144q-10 6-20 0Z', dark('wood', 20)), path('M488 60h40l-10 144q-10 6-20 0Z', dark('wood', 20)))}
${clay('m', box(60, 46, 500, 54, 12, 'var(--wood)'))}${clay('s', box(220, 58, 180, 32, 9, pale('wood', 16)), oval(310, 74, 7, 7, 'var(--sun)'))}
${clay('m', path('M4 34v12q0 14 16 14h580q16 0 16-14V34Z', dark('wood', 14)))}
<defs><linearGradient id="library-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${pale('wood', 34)}"/><stop offset="1" stop-color="var(--wood)"/></linearGradient></defs>
${path('M40 0h540q12 0 18 8l18 20q6 10-8 10H12q-14 0-8-10L22 8q6-8 18-8Z', 'url(#library-top)')}`);

const lamp = svg(150, 190, `
${contact(75, 180, 54, 9)}
${clay('s', path('M34 180c0-16 82-16 82 0c0 10-82 10-82 0Z', 'var(--sun)'), box(70, 60, 10, 116, 5, 'var(--sun)'))}
<g class="night">${oval(75, 64, 58, 10, 'var(--glow)')}</g>
${clay('m', path('M18 60C22 14 44 4 75 4s53 10 57 56q-57 12-114 0Z', 'var(--leaf)'))}`);
const lampLight = svg(800, 640, `<g class="night">${oval(400, 320, 400, 320, 'url(#pool)')}</g>`);

const notes = svg(200, 120, `
${contact(100, 108, 104, 12)}
${clay('s', path('M8 96L30 30q34-16 70 2q36-18 70-2l22 66q-50-14-92 4q-42-18-92-4Z', dark('wood', 30)))}
${clay('s', path('M16 88L36 28q32-12 64 6v60q-40-16-84-6Z', 'var(--paper-raw)'), path('M184 88L164 28q-32-12-64 6v60q40-16 84-6Z', 'var(--paper-raw)'))}
${path('M46 42q22-5 42 4M42 56q24-5 46 4M38 70q26-5 50 4M112 46q20-9 42-4M112 60q22-9 46-4', 'none', 'stroke="var(--shade-ink)" stroke-width="3" stroke-linecap="round" opacity=".45"')}
<g transform="rotate(-38 150 70)">${clay('s', box(118, 64, 74, 9, 4.5, 'var(--pop)'), box(176, 64, 16, 9, 4.5, 'var(--sun)'))}</g>`);

const pile = svg(110, 90, `
${contact(55, 84, 58, 8)}
${clay('s', box(4, 60, 100, 22, 7, 'var(--fabric)'), box(12, 40, 84, 20, 7, 'var(--sun)'), box(8, 20, 90, 20, 7, 'var(--curtain)'))}`);

const rug = svg(900, 120, `
${oval(450, 64, 450, 54, 'var(--shadow)', 'opacity=".22"')}
${clay('m', oval(450, 58, 446, 54, 'var(--rug)'))}${oval(450, 58, 390, 44, 'none', 'stroke="var(--fabric)" stroke-width="12"')}${oval(450, 58, 330, 34, 'none', 'stroke="var(--sun)" stroke-width="6"')}`);

export default { pieces: [
  { id: 'lamp-light', layer: 0, svg: lampLight, land: [210, 270, 800, 640], port: [-110, 420, 400, 320] },
  { id: 'door-left', layer: 0, svg: door(126), land: [205, 286, 160, 440], port: [12, 296, 88, 242] },
  { id: 'door-right', layer: 0, svg: door(34, 'lit-left'), land: [1240, 286, 160, 440], port: [330, 296, 88, 242] },
  { id: 'window', layer: 0, svg: windowArt, land: [696, 122, 210, 309], port: [160, 96, 110, 162] },
  { id: 'books', layer: 1, svg: books, land: [400, 250, 262, 484], port: [106, 338, 109, 201] },
  { id: 'cabinet', layer: 1, svg: cabinet, land: [940, 250, 262, 484], port: [216, 338, 109, 201] },
  { id: 'ladder', layer: 1, svg: ladder, land: [1118, 268, 120, 470], port: null },
  { id: 'rug', layer: 1, svg: rug, land: [350, 776, 900, 120], port: [-10, 750, 450, 60] },
  { id: 'chair', layer: 1, svg: chair, land: [672, 420, 260, 320], port: [138, 512, 154, 190] },
  { id: 'memoji', layer: 1, svg: '<img alt="">', land: [687, 440, 230, 230], port: [135, 508, 160, 160] },
  { id: 'table', layer: 2, svg: table, land: [490, 648, 620, 220], port: [13, 644, 404, 143] },
  { id: 'lamp', layer: 2, svg: lamp, land: [536, 490, 144, 182], port: [38, 560, 78, 99] },
  { id: 'notes', layer: 2, svg: notes, land: [900, 566, 186, 112], port: [294, 594, 112, 67] },
  { id: 'pile', layer: 2, svg: pile, land: [1096, 800, 110, 90], port: null },
] };
