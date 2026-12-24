import { svg, clay, box, oval, path, contact, dark, pale, door, windowArt, leaf } from './clay.js';

const grid = (columns, rows, draw) => Array.from({ length: columns * rows }, (_, i) => draw(i % columns, Math.floor(i / columns))).join('');

const tiles = svg(780, 96, clay('s', grid(13, 2, (x, y) => box(x * 60 + 2, y * 48 + 2, 56, 44, 9, (x + y) % 2 ? 'var(--tile)' : pale('tile', 45)))));

const note = (x, y, tilt, color, lines, magnet) => `<g transform="translate(${x} ${y}) rotate(${tilt})">
${box(2, 5, 62, 66, 5, 'var(--shadow)', 'opacity=".32" filter="url(#blur-s)"')}${clay('s', box(0, 0, 62, 66, 5, `var(--${color})`))}
${lines.map((w, i) => path(`M10 ${22 + i * 12}h${w}`, 'none', 'stroke="var(--shade-ink)" stroke-width="3.4" stroke-linecap="round" opacity=".5"')).join('')}
${clay('s', oval(31, 5, 7, 7, `var(--${magnet})`))}</g>`;

const fridge = svg(220, 470, `
${contact(110, 462, 130, 13)}
${clay('s', box(22, 444, 30, 18, 6, dark('fridge', 50)), box(168, 444, 30, 18, 6, dark('fridge', 50)))}
${clay('l', box(0, 0, 220, 452, 38, 'var(--fridge)'))}
${path('M4 142h212', 'none', `stroke="${dark('fridge', 44)}" stroke-width="5"`)}
${clay('s', box(190, 62, 13, 62, 6.5, 'var(--trim)'), box(190, 164, 13, 104, 6.5, 'var(--trim)'))}
${note(26, 44, -4, 'sun', [40, 34, 22], 'pop')}${note(104, 52, 5, 'paper-raw', [38, 40, 28], 'fabric')}
${note(30, 168, 3, 'paper-raw', [42, 30, 38], 'sun')}${note(106, 178, -5, 'curtain', [36, 40, 20], 'leaf')}${note(56, 264, -2, 'sun', [40, 26, 34], 'fabric')}
<g class="lit-left">${contact(62, 2, 36, 6)}${leaf(60, -26, -34, 0.34)}${leaf(60, -26, 34, 0.36)}${leaf(60, -30, 0, 0.42)}
${clay('s', path('M38-32h46l-6 34q-17 7-34 0Z', 'var(--pop)'))}</g>`);

const unit = body => svg(400, 190, `
${contact(200, 184, 215, 13)}
${box(10, 162, 380, 20, 4, dark('cab', 62))}
${clay('m', box(0, 12, 400, 156, 10, 'var(--cab)'))}
${body}`);
const cupboard = (x, w, knob) => `${clay('s', box(x, 36, w, 122, 12, pale('cab', 30)))}${clay('s', oval(x + (knob < 0 ? 16 : w - 16), 62, 6, 6, 'var(--sun)'))}`;
const worktop = clay('m', box(-6, 0, 412, 24, 10, 'var(--wood)'));

const sink = unit(`${cupboard(14, 118, 1)}${cupboard(142, 118, -1)}${cupboard(270, 118, -1)}
${clay('s', path('M96 0v-52q0-24 24-24q22 0 22 24v4', 'none', 'stroke="var(--metal)" stroke-width="11" stroke-linecap="round"'), box(82, -10, 28, 14, 6, 'var(--metal)'))}
<g class="night"><g transform="translate(166 -22) rotate(-24)">${path('M46 6c20-2 20 22 0 20', 'none', 'stroke="var(--sun)" stroke-width="7"')}${clay('s', path('M0 0h48v26c0 18-48 18-48 0Z', 'var(--sun)'))}${oval(24, 0, 24, 6, dark('sun', 30))}</g></g>
${worktop}
${clay('s', path('M72 0h168v14q0 18-20 18H92q-20 0-20-18Z', 'var(--metal)'))}
${clay('s', path('M306-34h44l-4 32h-36Z', 'var(--leaf)'), box(318, -56, 20, 24, 7, 'var(--trim)'))}`);

const stove = unit(`${cupboard(14, 84, 1)}${cupboard(302, 84, -1)}
${worktop}
${clay('m', box(108, -4, 184, 168, 14, 'var(--metal)'))}
${box(116, -8, 168, 12, 6, 'var(--shade-ink)')}
${clay('s', ...[132, 158, 242, 268].map(x => oval(x, 24, 8, 8, 'var(--pop)')))}
${clay('s', box(126, 42, 148, 9, 4.5, 'var(--trim)'))}
${box(126, 60, 148, 88, 14, 'var(--shade-ink)')}
<g class="night">${box(126, 60, 148, 88, 14, 'var(--glow)', 'opacity=".22"')}</g>
${path('M138 104h124M138 124h124', 'none', 'stroke="var(--metal)" stroke-width="3" opacity=".4"')}
${path('M150 72l-10 24', 'none', 'stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".22"')}
${contact(166, -8, 46, 6)}
${clay('s', box(118, -44, 98, 10, 5, dark('fabric', 14)), path('M128-38h78v18q0 14-16 14h-46q-16 0-16-14Z', 'var(--fabric)'), oval(167, -52, 9, 7, 'var(--sun)'), path('M130-42q37-16 74 0Z', 'var(--fabric)'))}`);

const hood = svg(230, 310, `
<g filter="url(#blur-l)" opacity=".3">${box(70, 10, 100, 200, 10, 'var(--shadow)')}${box(12, 206, 214, 96, 16, 'var(--shadow)')}</g>
${clay('m', box(74, 0, 82, 220, 8, 'var(--metal)'))}
${clay('s', box(62, -10, 106, 20, 10, pale('metal', 24)))}
${clay('m', path('M78 190h74q8 0 13 8l54 66q8 10-4 10H15q-12 0-4-10l54-66q5-8 13-8Z', 'var(--metal)'))}
${clay('s', box(2, 262, 226, 28, 10, pale('metal', 24)))}
<g class="night">${oval(115, 291, 74, 6, 'var(--glow)')}</g>
${clay('s', oval(96, 276, 5, 5, 'var(--pop)'), oval(115, 276, 5, 5, 'var(--sun)'), oval(134, 276, 5, 5, 'var(--fabric)'))}`);

const hoodLight = svg(700, 520, `<defs><linearGradient id="kitchen-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--glow)" stop-opacity=".62"/><stop offset="1" stop-color="var(--glow)" stop-opacity=".08"/></linearGradient></defs>
<g class="night">${oval(350, 200, 350, 260, 'url(#pool)')}${path('M280 60h140l70 210H210Z', 'url(#kitchen-cone)', 'filter="url(#blur-l)"')}${oval(350, 262, 210, 34, 'url(#pool)')}</g>`);

const jar = (x, w, h, color, lid) => clay('s', box(x, 62 - h, w, h, 9, `var(--${color})`), box(x + 2, 54 - h, w - 4, 12, 5, `var(--${lid})`));
const shelf = svg(150, 150, `
<g filter="url(#blur-s)" opacity=".35">${box(2, 72, 150, 12, 6, 'var(--shadow)')}</g>
${jar(8, 34, 40, 'pop', 'wood')}${jar(50, 30, 52, 'trim', 'fabric')}${jar(88, 38, 34, 'sun', 'wood')}
${clay('s', box(0, 62, 150, 13, 6, 'var(--wood)'))}
${[34, 76, 116].map((x, i) => `${path(`M${x} 74v14`, 'none', 'stroke="var(--metal)" stroke-width="4"')}<g transform="translate(${x} 86)">${path('M14 8c18-4 18 20 0 16', 'none', `stroke="var(--${['fabric', 'curtain', 'leaf'][i]})" stroke-width="6"`)}${clay('s', path('M-14 0h28v20c0 13-28 13-28 0Z', `var(--${['fabric', 'curtain', 'leaf'][i]})`))}</g>`).join('')}`);

const clock = svg(92, 92, `
<g filter="url(#blur-s)" opacity=".4">${oval(49, 52, 44, 44, 'var(--shadow)')}</g>
${clay('s', oval(46, 46, 45, 45, 'var(--pop)'))}${oval(46, 46, 35, 35, 'var(--paper-raw)')}
<g fill="none" stroke="var(--shade-ink)" stroke-width="5" stroke-linecap="round"><g class="day"><path d="M46 46V24M46 46l-14-8"/></g><g class="night"><path d="M46 46V22M46 46l7-15"/></g></g>
${oval(46, 46, 4, 4, 'var(--pop)')}`);

const apron = svg(120, 260, `
${clay('s', oval(60, 8, 9, 9, 'var(--wood)'))}
${path('M36 74C38 30 52 12 60 12s22 18 24 62', 'none', 'stroke="var(--trim)" stroke-width="6"')}
${clay('m', path('M34 70q26 12 52 0q2 44 26 58l4 108q-56 22-112 0l4-108q24-14 26-58Z', 'var(--fabric)'))}
${clay('s', path('M32 156h56v30q0 14-14 14H46q-14 0-14-14Z', pale('fabric', 18)))}
${clay('s', path('M60 118c-8-12-20-2-12 8l12 11l12-11c8-10-4-20-12-8Z', 'var(--sun)'))}`);

const island = svg(620, 230, `
${contact(310, 214, 330, 18)}
${clay('m', box(34, 40, 552, 172, 16, 'var(--fabric)'))}
${[52, 230, 408].map(x => clay('s', box(x, 82, 160, 112, 14, pale('fabric', 14)))).join('')}
${box(34, 58, 552, 16, 8, 'var(--shadow)', 'opacity=".42" filter="url(#blur-s)"')}
<defs><linearGradient id="kitchen-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${pale('wood', 40)}"/><stop offset="1" stop-color="${pale('wood', 6)}"/></linearGradient></defs>
${clay('m', path('M4 42v12q0 14 16 14h580q16 0 16-14V42Z', dark('wood', 14)))}
${path('M44 0h532q12 0 18 8l22 28q8 12-8 12H12q-16 0-8-12L26 8q6-8 18-8Z', 'url(#kitchen-top)')}`);

const cup = svg(100, 120, `
<g class="day"><g class="steam" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" filter="url(#blur-s)">
<path d="M36 48c-16-26 14-44 0-84"/><path d="M52 44c-16-32 14-56 0-104"/><path d="M68 48c-14-24 12-40 0-72"/></g>
${contact(50, 112, 42, 9)}
${path('M74 72c24-4 24 28 0 24', 'none', 'stroke="var(--sun)" stroke-width="8"')}
${clay('s', path('M24 62h52v34c0 22-52 22-52 0Z', 'var(--sun)'))}${oval(50, 62, 26, 7, pale('sun', 40))}${oval(50, 63, 21, 5, '#4a2a1c')}</g>`);

// Tools on the island: a crock of utensils and a cutting board.
const counter = svg(200, 170, `
${contact(100, 156, 104, 14)}
<g transform="rotate(7 150 90)">${clay('m', path('M112 40h22v-14q0-12 12-12h8q12 0 12 12v14h22q8 0 8 8v92q0 10-10 10H114q-10 0-10-10V48q0-8 8-8Z', pale('wood', 20)))}${oval(150, 30, 6, 6, dark('wood', 40))}
${path('M118 64h60M118 84h42', 'none', `stroke="${dark('wood', 18)}" stroke-width="3" stroke-linecap="round" opacity=".6"`)}</g>
<g transform="rotate(-14 40 90)">${clay('s', box(34, 6, 9, 90, 4, 'var(--wood)'), oval(38, 8, 14, 19, 'var(--wood)'))}</g>
<g transform="rotate(4 62 90)">${clay('s', box(56, 24, 8, 72, 4, 'var(--metal)'), path('M42-14h36q4 0 3 5l-6 36q-1 5-6 5H51q-5 0-6-5l-6-36q-1-5 3-5Z', 'var(--pop)'))}${path('M53-4l3 26M60-4v26M67-4l-3 26', 'none', `stroke="${dark('pop', 40)}" stroke-width="4" stroke-linecap="round"`)}</g>
<g transform="rotate(18 82 90)">${clay('s', box(78, 34, 8, 62, 4, 'var(--sun)'))}${path('M82 40C62 20 66-8 82-10S102 20 82 40M82-10V40', 'none', 'stroke="var(--metal)" stroke-width="4.5"')}</g>
${clay('m', path('M20 78h84l-7 66q-35 16-70 0Z', 'var(--trim)'))}${clay('s', box(14, 70, 96, 17, 8, 'var(--trim)'))}
${path('M27 108h70', 'none', 'stroke="var(--fabric)" stroke-width="8" stroke-linecap="round"')}`);

const stool = svg(130, 190, `
${contact(65, 180, 66, 11)}
${clay('s', path('M32 26h18l-14 152q-7 5-14 0Z', dark('wood', 16)), path('M80 26h18l10 152q-7 5-14 0Z', dark('wood', 16)), box(28, 108, 74, 11, 5, dark('wood', 24)))}
${clay('m', box(6, 2, 118, 32, 16, 'var(--pop)'))}`);

const mat = svg(760, 90, `
${clay('m', path('M52 4h656q12 0 18 9l30 58q8 15-10 15H14q-18 0-10-15l30-58q6-9 18-9Z', 'var(--rug)'))}
${path('M70 20h620M44 68h672', 'none', 'stroke="var(--pop)" stroke-width="7" stroke-linecap="round" stroke-dasharray="26 16"')}`);

const sun = svg(420, 120, `<defs><linearGradient id="kitchen-beam" x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stop-color="var(--glow)" stop-opacity=".9"/><stop offset="1" stop-color="var(--glow)" stop-opacity=".2"/></linearGradient></defs>
<g class="day" filter="url(#blur-s)"><path fill="url(#kitchen-beam)" d="M20 6h100l36 44H50ZM134 6h100l52 44H170ZM56 60h106l44 52H88ZM176 60h118l62 52H220Z"/></g>`);

export default { pieces: [
  { id: 'tiles', layer: 0, svg: tiles, land: [584, 506, 660, 81], port: null },
  { id: 'door-left', layer: 0, svg: door(126), land: [205, 286, 160, 440], port: [12, 296, 88, 242] },
  { id: 'door-right', layer: 0, svg: door(34), land: [1240, 286, 160, 440], port: [330, 296, 88, 242] },
  { id: 'window', layer: 0, svg: windowArt, land: [612, 128, 200, 295], port: [22, 92, 118, 174] },
  { id: 'shelf-mugs', layer: 0, svg: shelf, land: [832, 252, 136, 136], port: null },
  { id: 'clock', layer: 0, svg: clock, land: [1204, 180, 80, 80], port: [196, 118, 62, 62] },
  { id: 'apron', layer: 0, svg: apron, land: [62, 372, 110, 238], port: null },
  { id: 'hood-light', layer: 0, svg: hoodLight, land: [729, 300, 700, 520], port: [150, 270, 420, 312], yields: { port: 'door-right' } },
  { id: 'hood', layer: 0, svg: hood, land: [974, 84, 210, 283], port: [296, 128, 128, 173], yields: { port: 'door-right' } },
  { id: 'sink', layer: 1, svg: sink, land: [584, 580, 330, 157], port: null },
  { id: 'stove', layer: 1, svg: stove, land: [914, 580, 330, 157], port: [248, 442, 224, 106], yields: { port: 'door-right' } },
  { id: 'fridge', layer: 1, svg: fridge, land: [382, 312, 196, 419], port: [112, 262, 130, 278] },
  { id: 'stool', layer: 1, svg: stool, land: [1280, 586, 124, 181], port: null, yields: { land: 'door-right' } },
  { id: 'mat', layer: 1, svg: mat, land: [450, 800, 760, 90], port: [-10, 768, 450, 53] },
  { id: 'sun-patch', layer: 1, svg: sun, land: [360, 752, 420, 120], port: [0, 760, 250, 71] },
  { id: 'memoji', layer: 1, svg: '<img alt="">', land: [745, 446, 230, 230], port: [140, 514, 166, 166] },
  { id: 'island', layer: 2, svg: island, land: [520, 642, 620, 230], port: [13, 650, 404, 150] },
  { id: 'cup', layer: 2, svg: cup, land: [620, 572, 92, 110], port: [44, 598, 64, 77] },
  { id: 'counter', layer: 2, svg: counter, land: [944, 524, 170, 145], port: [306, 572, 108, 92] },
] };
