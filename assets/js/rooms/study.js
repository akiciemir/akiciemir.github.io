import { svg, clay, box, oval, path, contact, dark, pale, door, windowArt, book, leaf } from './clay.js';

// A painted arch behind the desk, so the eye lands on the laptop.
const archPaint = svg(360, 540, `<defs><linearGradient id="study-arch" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${pale('arch', 16)}"/><stop offset="1" stop-color="${dark('arch', 14)}"/></linearGradient></defs>
${path('M0 540V180a180 180 0 0 1 360 0V540Z', 'url(#study-arch)')}`);

const row = (x, base, list) => list.map(([w, h, color, tilt = 0]) => {
  const one = book(x, base, w, h, `var(--${color})`, tilt);
  x += w + 1;
  return one;
}).join('');

const robot = `${contact(152, 226, 34, 6)}
${clay('s', box(134, 206, 13, 20, 5, dark('metal', 20)), box(157, 206, 13, 20, 5, dark('metal', 20)))}
${clay('s', box(119, 180, 11, 26, 5, 'var(--sun)'), box(174, 180, 11, 26, 5, 'var(--sun)'))}
${clay('s', box(128, 176, 48, 36, 9, 'var(--metal)'))}${clay('s', oval(152, 194, 7, 7, 'var(--pop)'))}
${path('M152 148v-8', 'none', 'stroke="var(--metal)" stroke-width="4"')}${clay('s', oval(152, 138, 5, 5, 'var(--pop)'))}
${clay('s', box(132, 146, 40, 28, 9, 'var(--fabric)'))}${oval(144, 160, 5, 5, 'var(--glow)')}${oval(160, 160, 5, 5, 'var(--glow)')}`;

const bookcase = svg(205, 480, `
${contact(102, 474, 122, 14)}
${clay('m', box(0, 0, 205, 474, 20, 'var(--wood)'))}
${[16, 128, 240, 352].map(y => box(14, y, 177, 100, 9, dark('wood', 55))).join('')}
${row(20, 116, [[20, 70, 'fabric'], [15, 78, 'sun'], [24, 62, 'pop'], [17, 74, 'trim'], [18, 66, 'leaf', -13]])}
${contact(163, 114, 24, 5)}
${path('M163 90C161 76 163 68 163 60', 'none', `stroke="${dark('leaf', 25)}" stroke-width="4"`)}
${leaf(163, 86, -42, 0.3)}${leaf(163, 86, 40, 0.3)}${leaf(163, 80, 0, 0.34)}
${clay('s', path('M145 84h36l-5 28q-13 6-26 0Z', 'var(--trim)'))}
${clay('s', box(22, 211, 76, 17, 6, 'var(--pop)'), box(27, 194, 68, 17, 6, 'var(--trim)'), box(24, 178, 72, 16, 6, 'var(--fabric)'))}
${robot}
${row(20, 340, [[26, 76, 'leaf'], [18, 64, 'trim'], [22, 80, 'curtain'], [22, 70, 'fabric'], [16, 76, 'sun'], [24, 62, 'pop'], [20, 72, 'door']])}
${clay('m', box(20, 372, 80, 78, 12, pale('wood', 26)), box(106, 372, 80, 78, 12, 'var(--curtain)'))}
${[60, 146].map(x => clay('s', box(x - 14, 392, 28, 10, 5, dark('wood', 40)))).join('')}`);

const print = svg(130, 170, `
<g filter="url(#blur-s)" opacity=".4">${box(6, 8, 128, 164, 14, 'var(--shadow)')}</g>
${clay('s', box(0, 0, 130, 166, 14, 'var(--wood)'))}
${box(12, 12, 106, 142, 6, 'var(--paper-raw)')}
<g stroke-width="10" stroke-linecap="round" stroke-linejoin="round">
${clay('s', path('M52 46q-14 0-14 14v10q0 13-11 13q11 0 11 13v10q0 14 14 14', 'none', 'stroke="var(--pop)"'),
    path('M78 46q14 0 14 14v10q0 13 11 13q-11 0-11 13v10q0 14-14 14', 'none', 'stroke="var(--fabric)"'))}</g>
${clay('s', oval(65, 83, 7, 7, 'var(--sun)'))}`);

const note = (x, y, tilt, color) => `<g transform="rotate(${tilt} ${x + 15} ${y + 15})">
${box(x + 2, y + 4, 30, 29, 3, 'var(--shadow)', 'opacity=".3" filter="url(#blur-s)"')}${clay('s', box(x, y, 30, 29, 4, `var(--${color})`))}
${path(`M${x + 7} ${y + 12}h16M${x + 7} ${y + 19}h10`, 'none', 'stroke="var(--shade-ink)" stroke-width="2.4" stroke-linecap="round" opacity=".5"')}</g>`;

const board = svg(140, 150, `
<g filter="url(#blur-s)" opacity=".4">${box(5, 8, 138, 146, 14, 'var(--shadow)')}</g>
${clay('s', box(0, 0, 140, 148, 14, 'var(--trim)'))}
${box(10, 10, 120, 128, 7, pale('wood', 34))}
${note(16, 18, -3, 'sun')}${note(16, 55, 2, 'curtain')}${note(16, 93, -2, 'sun')}
${note(55, 19, 3, 'door')}${note(55, 57, -4, 'sun')}${note(94, 18, 2, 'curtain')}`);

const chair = svg(200, 240, `
${clay('l', box(12, 0, 176, 210, 62, dark('sun', 12)))}
${clay('l', box(30, 16, 140, 170, 48, 'var(--sun)'))}
${clay('m', box(0, 128, 34, 100, 17, dark('sun', 24)), box(166, 128, 34, 100, 17, dark('sun', 24)))}`);

const drawer = (x, y, w, h) => `${clay('s', box(x, y, w, h, 12, pale('wood', 14)))}${clay('s', oval(x + w / 2, y + h / 2, 7, 7, 'var(--sun)'))}`;

const desk = svg(780, 260, `
${contact(390, 238, 410, 20)}
${box(206, 84, 368, 132, 0, dark('wood', 52))}
${box(212, 80, 356, 70, 0, 'var(--shadow)', 'opacity=".5" filter="url(#blur-l)"')}
${clay('m', box(28, 84, 188, 152, 18, 'var(--wood)'), box(564, 84, 188, 152, 18, 'var(--wood)'))}
${[44, 580].map(x => drawer(x, 108, 156, 50) + drawer(x, 166, 156, 56)).join('')}
${box(24, 90, 732, 18, 9, 'var(--shadow)', 'opacity=".4" filter="url(#blur-s)"')}
${clay('m', path('M4 66v16q0 16 16 16h740q16 0 16-16V66Z', dark('wood', 14)))}
<defs><linearGradient id="study-desk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${pale('wood', 34)}"/><stop offset="1" stop-color="var(--wood)"/></linearGradient></defs>
${path('M56 4h668q14 0 20 9l33 50q8 15-10 15H13q-18 0-10-15l33-50q6-9 20-9Z', 'url(#study-desk)')}`);

// A lid is drawn through a function that turns (across, up) into a point, so it can stand open or ajar.
const ajar = (u, v) => `${160 + (u - 0.5) * (268 + 40 * v)} ${198 - 112 * v}`;
const upright = (u, v) => `${160 + (u - 0.5) * (276 - 6 * v)} ${198 - 190 * v}`;
const deck = (u, v) => `${160 + (u - 0.5) * (276 + 36 * v)} ${202 + 32 * v}`;
const quad = (at, u0, v0, u1, v1, round, fill) =>
  path(`M${at(u0, v0)}L${at(u1, v0)}L${at(u1, v1)}L${at(u0, v1)}Z`, fill, `stroke="${fill}" stroke-width="${round}" stroke-linejoin="round"`);
const TILES = ['#f0b03c', '#ea6b4b', '#8fe0c0', '#fff3d6', '#fff3d6', '#5fc0d8', '#f0b03c', '#ea6b4b', '#8fe0c0', '#fff3d6', '#ea6b4b', '#f0b03c'];

const lid = at => `${clay('m', quad(at, 0.03, 0.03, 0.97, 0.97, 16, 'var(--laptop)'))}
${quad(at, 0.06, 0.1, 0.94, 0.94, 8, '#1c2233')}
${quad(at, 0.075, 0.13, 0.925, 0.91, 4, 'url(#study-screen)')}
${clay('s', ...TILES.map((color, i) => {
    const u = 0.15 + (i % 4) * 0.19;
    const v = 0.68 - Math.floor(i / 4) * 0.23;
    return quad(at, u, v, u + 0.13, v + 0.14, 8, color);
  }))}`;

const laptop = svg(320, 250, `<defs><linearGradient id="study-screen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f9fc4"/><stop offset="1" stop-color="#23567c"/></linearGradient>
<radialGradient id="study-glow"><stop offset="0" stop-color="#8fe3ff" stop-opacity=".6"/><stop offset=".55" stop-color="#8fe3ff" stop-opacity=".22"/><stop offset="1" stop-color="#8fe3ff" stop-opacity="0"/></radialGradient></defs>
<g class="night">${oval(160, 110, 270, 190, 'url(#study-glow)')}${oval(160, 220, 240, 20, 'url(#study-glow)')}</g>
${contact(160, 240, 176, 12)}
<g class="night">${lid(upright)}</g>
${clay('s', path('M6 232v6q0 8 10 8h288q10 0 10-8v-6Z', dark('laptop', 16)))}
${clay('s', quad(deck, 0.01, 0.05, 0.99, 0.95, 8, 'var(--laptop)'))}
${quad(deck, 0.08, 0.14, 0.92, 0.56, 4, '#2c3346')}
${[0.24, 0.35, 0.46].map(v => path(`M${deck(0.09, v)}L${deck(0.91, v)}`, 'none', 'stroke="#8f98b3" stroke-width="3" stroke-dasharray="13 4" opacity=".7"')).join('')}
${quad(deck, 0.38, 0.72, 0.62, 0.88, 4, dark('laptop', 12))}
<g class="day">${lid(ajar)}</g>`);

const lamp = svg(190, 290, `
${contact(128, 276, 52, 9)}
${clay('s', path('M126 262L160 150L92 66', 'none', 'stroke="var(--trim)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"'))}
${clay('s', oval(160, 150, 10, 10, 'var(--sun)'))}
${clay('m', path('M86 272c0-20 84-20 84 0c0 12-84 12-84 0Z', 'var(--fabric)'))}
<g transform="translate(78 62) rotate(36)">
<g class="night">${oval(0, 34, 60, 34, 'url(#pool)')}</g>
${oval(0, 28, 41, 11, dark('fabric', 40))}
${clay('s', oval(0, 32, 17, 13, 'var(--lamp)'))}
${clay('m', path('M-16-42h32c5 0 7 3 8 7l20 56c2 6-1 9-6 8c-20-7-56-7-76 0c-5 1-8-2-6-8l20-56c1-4 3-7 8-7Z', 'var(--fabric)'))}
${clay('s', box(-11, -52, 22, 14, 6, 'var(--sun)'))}</g>`);

const lampLight = svg(900, 700, `<g class="night">${oval(450, 350, 450, 350, 'url(#pool)')}</g>`);
const deskLight = svg(620, 300, `<defs><linearGradient id="study-cone" x1=".8" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="var(--glow)" stop-opacity=".5"/><stop offset="1" stop-color="var(--glow)" stop-opacity=".06"/></linearGradient></defs>
<g class="night">${path('M452 30L508 70L540 262H130Z', 'url(#study-cone)', 'filter="url(#blur-l)"')}${oval(340, 256, 300, 44, 'url(#pool)')}</g>`);

const duck = svg(74, 66, `
${contact(38, 60, 36, 7)}
${clay('s', path('M8 34c-6-8-2-14 4-10c8 6 18 6 24 4c14-2 32 0 32 16c0 14-14 18-32 18S10 54 8 34Z', 'var(--sun)'))}
${clay('s', oval(48, 21, 18, 17, 'var(--sun)'))}
${clay('s', path('M62 18c8-2 12 2 11 6c-2 5-9 6-13 3Z', 'var(--pop)'))}
${oval(53, 16, 2.8, 3.4, 'var(--shade-ink)')}
${path('M22 42c6 8 18 8 24 0', 'none', `stroke="${dark('sun', 30)}" stroke-width="4" stroke-linecap="round"`)}`);

const pens = svg(60, 100, `
${contact(30, 94, 32, 7)}
<g transform="rotate(-9 24 60)">${clay('s', box(17, 14, 9, 56, 4, 'var(--sun)'))}</g>
<g transform="rotate(8 38 60)">${clay('s', box(34, 6, 9, 64, 4, 'var(--fabric)'))}</g>
${clay('s', box(26, 20, 8, 50, 4, 'var(--trim)'))}
${clay('m', path('M6 46h48l-4 42q-20 10-40 0Z', 'var(--pop)'))}`);

const basket = svg(130, 140, `
${contact(65, 132, 66, 10)}
${clay('s', path('M38 26l14-16l20 4l8 18l-12 16l-24-2Z', 'var(--paper-raw)'), path('M70 22l16-8l16 10l0 18l-16 8l-18-8Z', dark('paper-raw', 8)))}
${clay('m', path('M14 40h102l-12 84q-39 14-78 0Z', 'var(--curtain)'))}
${[62, 82, 102].map((y, i) => path(`M${20 + i * 3} ${y}H${110 - i * 3}`, 'none', `stroke="${dark('curtain', 30)}" stroke-width="4" stroke-linecap="round" opacity=".5"`)).join('')}
${clay('s', box(8, 32, 114, 16, 8, dark('curtain', 8)))}`);

const blade = (x, h, lean, color) => clay('s', path(`M${x - 11} 250C${x - 16} ${250 - h * 0.5} ${x + lean - 8} ${250 - h * 0.8} ${x + lean} ${250 - h}C${x + lean + 12} ${250 - h * 0.7} ${x + 15} ${250 - h * 0.4} ${x + 11} 250Z`, color));
const plant = svg(170, 370, `
${contact(85, 358, 80, 13)}
${blade(60, 170, -34, dark('leaf', 16))}${blade(112, 180, 32, dark('leaf', 16))}${blade(86, 236, 6, 'var(--leaf)')}${blade(68, 206, -14, pale('leaf', 12))}${blade(104, 150, 16, pale('leaf', 12))}
${clay('l', path('M30 246h110l-12 102q-43 16-86 0Z', 'var(--trim)'))}
${clay('m', box(22, 234, 126, 26, 13, 'var(--trim)'))}`);

const rug = svg(900, 130, `
${path('M58 12H842q10 0 16 8l38 88q4 14-14 14H18q-18 0-14-14L42 20q6-8 16-8Z', 'var(--shadow)', 'opacity=".25" transform="translate(0 6)"')}
${clay('m', path('M58 6H842q10 0 16 8l38 88q4 14-14 14H18q-18 0-14-14L42 14q6-8 16-8Z', 'var(--rug)'))}
${path('M106 6h40L98 116H54ZM754 6h40l52 110h-44Z', 'var(--fabric)')}${path('M166 6h16L136 116h-18ZM718 6h16l48 110h-18Z', 'var(--sun)')}`);

const sun = svg(420, 130, `<defs><linearGradient id="study-beam" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stop-color="var(--glow)" stop-opacity=".95"/><stop offset="1" stop-color="var(--glow)" stop-opacity=".25"/></linearGradient></defs>
<g class="day" filter="url(#blur-s)"><path fill="url(#study-beam)" d="M30 6h100l36 48H60ZM144 6h100l52 48H180ZM66 64h106l44 58H98ZM186 64h118l62 58H230Z"/></g>`);

export default { pieces: [
  { id: 'arch', layer: 0, svg: archPaint, land: [668, 182, 360, 540], port: [156, 264, 160, 240] },
  { id: 'lamp-light', layer: 0, svg: lampLight, land: [640, 90, 900, 700], port: [150, 330, 440, 342] },
  { id: 'print', layer: 0, svg: print, land: [90, 316, 102, 133], port: [212, 104, 84, 110] },
  { id: 'window', layer: 0, svg: windowArt, land: [430, 134, 210, 309], port: [26, 108, 140, 206] },
  { id: 'board', layer: 0, svg: board, land: [1070, 178, 140, 150], port: [318, 112, 92, 99] },
  { id: 'door-right', layer: 0, svg: door(34, 'lit-left'), land: [1240, 286, 160, 440], port: [330, 296, 88, 242] },
  { id: 'bookcase', layer: 1, svg: bookcase, land: [204, 254, 205, 480], port: [8, 338, 92, 215] },
  { id: 'rug', layer: 1, svg: rug, land: [360, 760, 900, 130], port: [-20, 740, 470, 68] },
  { id: 'sun-patch', layer: 1, svg: sun, land: [330, 762, 420, 130], port: [-10, 774, 250, 77] },
  { id: 'basket', layer: 1, svg: basket, land: [70, 640, 120, 129], port: null },
  { id: 'plant', layer: 1, svg: plant, land: [1412, 388, 170, 370], port: null },
  { id: 'chair', layer: 1, svg: chair, land: [462, 470, 200, 240], port: [18, 540, 138, 166] },
  { id: 'memoji', layer: 1, svg: '<img alt="">', land: [447, 398, 230, 230], port: [8, 498, 158, 158] },
  { id: 'desk', layer: 2, svg: desk, land: [420, 598, 780, 260], port: [5, 636, 420, 140] },
  { id: 'lamp', layer: 2, svg: lamp, land: [1020, 350, 190, 290], port: [336, 508, 96, 147] },
  { id: 'desk-light', layer: 2, svg: deskLight, land: [610, 400, 620, 300], port: [96, 530, 330, 160] },
  { id: 'laptop', layer: 2, svg: laptop, land: [688, 424, 320, 250], port: [146, 520, 206, 161] },
  { id: 'duck', layer: 2, svg: duck, land: [1052, 608, 74, 66], port: null },
  { id: 'pens', layer: 2, svg: pens, land: [440, 566, 60, 100], port: null },
] };
