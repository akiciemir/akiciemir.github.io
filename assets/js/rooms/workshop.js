import { svg, clay, box, oval, path, contact, dark, pale, door, windowArt } from './clay.js';

const outline = (d, w) => path(d, 'none', `stroke="${dark('board', 30)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity=".35"`);
const tools = svg(440, 250, `
<g filter="url(#blur-s)" opacity=".4">${box(8, 12, 436, 246, 18, 'var(--shadow)')}</g>
${clay('m', box(0, 0, 440, 250, 18, 'var(--wood)'))}${box(14, 14, 412, 222, 8, 'var(--board)')}
<g fill="${dark('board', 34)}" opacity=".5">${Array.from({ length: 70 }, (_, i) => `<circle cx="${32 + (i % 14) * 29}" cy="${34 + Math.floor(i / 14) * 45}" r="2.6"/>`).join('')}</g>
${outline('M62 60V200', 22)}${clay('s', box(54, 88, 16, 118, 8, 'var(--pop)'), path('M30 52h52q14 0 18 14v18H46q-4-14-22-14V58q0-6 6-6Z', 'var(--metal)'))}
${outline('M142 60V200', 20)}${clay('s', path('M126 44a24 24 0 1 0 32 0v24l-16 10l-16-10Z', 'var(--metal)'), box(133, 80, 18, 124, 9, 'var(--metal)'))}${oval(142, 190, 5, 5, dark('metal', 40))}
${[[196, 'sun', 60], [226, 'fabric', 72], [256, 'leaf', 52]].map(([x, c, h]) => clay('s', box(x - 3, 96, 6, h, 2, 'var(--metal)'), box(x - 10, 44, 20, 58, 9, `var(--${c})`))).join('')}
${clay('s', path('M300 150L412 96v26L306 178Z', 'var(--metal)'), path('M296 140q22-8 26 14l4 28q-26 16-36-4Z', 'var(--pop)'))}${path('M314 172l8 6l4-11l9 6l4-11l9 5l4-10l9 5l4-10l9 4l4-9l9 4l3-9', 'none', `stroke="${dark('metal', 30)}" stroke-width="3"`)}
${clay('s', path('M306 42q26-16 40 6q12 26-14 34q-30 4-34-20q0-14 8-20Z', 'none', 'stroke="var(--sun)" stroke-width="11"'))}`);

const lamp = svg(240, 170, `
${path('M120-300V60', 'none', 'stroke="var(--shade-ink)" stroke-width="6"')}
${clay('s', box(104, 34, 32, 34, 8, 'var(--metal)'))}
<g class="night">${oval(120, 134, 84, 12, 'var(--glow)')}</g><g class="day">${oval(120, 132, 80, 10, dark('fabric', 46))}</g>
${clay('m', path('M20 130C26 84 62 60 120 60s94 24 100 70q-100 16-200 0Z', 'var(--fabric)'))}`);
const lampLight = svg(1000, 760, `<defs><linearGradient id="workshop-cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--glow)" stop-opacity=".3"/><stop offset="1" stop-color="var(--glow)" stop-opacity=".03"/></linearGradient></defs>
<g class="night">${oval(500, 300, 480, 380, 'url(#pool)', 'opacity=".6"')}${path('M424 60h152l190 560H234Z', 'url(#workshop-cone)', 'filter="url(#blur-l)"')}</g>`);

const trolley = svg(170, 260, `
${contact(85, 250, 92, 11)}
${clay('s', oval(30, 242, 15, 15, 'var(--shade-ink)'), oval(140, 242, 15, 15, 'var(--shade-ink)'))}
${clay('m', box(0, 20, 170, 216, 16, 'var(--pop)'))}
${[40, 86, 132, 178].map(y => `${clay('s', box(12, y, 146, 40, 8, pale('pop', 14)))}${clay('s', box(52, y + 9, 66, 9, 4.5, 'var(--metal)'))}`).join('')}
${clay('s', box(-6, 10, 182, 18, 8, dark('pop', 22)))}
${clay('s', box(18, -26, 46, 38, 7, 'var(--sun)'), box(24, -36, 34, 12, 5, 'var(--metal)'), box(84, -12, 66, 24, 6, 'var(--fabric)'))}`);

const shelf = svg(180, 230, `
${[96, 212].map(y => `<g filter="url(#blur-s)" opacity=".35">${box(4, y + 8, 176, 12, 6, 'var(--shadow)')}</g>`).join('')}
${clay('m', box(8, 20, 74, 76, 9, 'var(--sun)'), box(92, 36, 78, 60, 9, 'var(--fabric)'))}${box(22, 48, 46, 16, 3, 'var(--paper-raw)', 'opacity=".85"')}${box(108, 58, 46, 16, 3, 'var(--paper-raw)', 'opacity=".85"')}
${clay('s', box(0, 96, 180, 14, 6, 'var(--wood)'))}
${clay('m', path('M20 212c0-60 10-74 34-74s34 14 34 74Z', 'var(--metal)'))}${clay('s', box(38, 124, 32, 16, 6, 'var(--pop)'))}
${clay('s', oval(132, 178, 34, 34, 'var(--shade-ink)'))}${clay('s', oval(132, 178, 17, 17, 'var(--metal)'))}
${clay('s', box(0, 212, 180, 14, 6, 'var(--wood)'))}`);

const bench = svg(700, 230, `
${contact(350, 216, 360, 18)}
${clay('m', box(30, 60, 40, 158, 10, 'var(--wood)'), box(630, 60, 40, 158, 10, 'var(--wood)'), box(40, 156, 620, 26, 10, dark('wood', 16)))}
${clay('m', box(120, 116, 110, 46, 9, 'var(--card)'), box(250, 106, 80, 56, 9, 'var(--fabric)'), box(450, 112, 130, 50, 9, 'var(--sun)'))}${box(476, 128, 60, 16, 3, 'var(--paper-raw)', 'opacity=".85"')}
${box(30, 60, 640, 16, 8, 'var(--shadow)', 'opacity=".4" filter="url(#blur-s)"')}
${clay('m', path('M4 38v20q0 12 14 12h664q14 0 14-12V38Z', dark('wood', 14)))}
<defs><linearGradient id="workshop-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${pale('wood', 30)}"/><stop offset="1" stop-color="var(--wood)"/></linearGradient></defs>
${path('M42 0h616q12 0 18 8l20 24q6 10-8 10H12q-14 0-8-10L24 8q6-8 18-8Z', 'url(#workshop-top)')}`);

// An open laptop on the bench, with its insides on show.
const computer = svg(240, 180, `
${contact(120, 168, 132, 13)}
${clay('m', path('M44 4h152q12 0 13 12l8 112H23l8-112q1-12 13-12Z', 'var(--metal)'))}
${path('M46 14h148q6 0 7 7l6 96H33l6-96q1-7 7-7Z', '#1c2233')}
${path('M58 34h52M58 50h78M58 66h36M106 66h48M58 82h64', 'none', 'stroke="var(--fabric)" stroke-width="6" stroke-linecap="round"')}${path('M130 34h30M148 50h20M134 82h34', 'none', 'stroke="var(--sun)" stroke-width="6" stroke-linecap="round"')}
<g class="night">${path('M46 14h148q6 0 7 7l6 96H33l6-96q1-7 7-7Z', 'var(--glow)', 'opacity=".12"')}</g>
${clay('s', path('M22 126h196l20 34q4 12-10 12H12q-14 0-10-12Z', dark('metal', 10)))}
${path('M34 134h172l8 16H26Z', '#2c3346')}${path('M34 139h172M31 145h178', 'none', 'stroke="#8f98b3" stroke-width="2.4" stroke-dasharray="10 3" opacity=".7"')}
${clay('s', box(92, 155, 56, 9, 4, dark('metal', 24)))}`);

const robot = svg(190, 200, `
${contact(95, 190, 84, 11)}
${clay('s', box(38, 160, 44, 28, 12, dark('metal', 20)), box(108, 160, 44, 28, 12, dark('metal', 20)))}
${clay('m', box(8, 96, 26, 58, 13, 'var(--sun)'), box(156, 96, 26, 58, 13, 'var(--sun)'))}
${clay('m', box(32, 88, 126, 82, 22, 'var(--metal)'))}${clay('s', oval(95, 128, 17, 17, 'var(--pop)'))}
${path('M95 28V6', 'none', 'stroke="var(--metal)" stroke-width="7"')}${clay('s', oval(95, 4, 9, 9, 'var(--pop)'))}
${clay('m', box(40, 22, 110, 70, 24, 'var(--fabric)'))}${box(54, 38, 82, 36, 16, 'var(--shade-ink)')}${oval(78, 56, 9, 9, 'var(--glow)')}${oval(112, 56, 9, 9, 'var(--glow)')}`);

const parts = svg(150, 70, `
${contact(74, 62, 76, 8)}
${clay('s', path('M16 40a16 16 0 1 0 32 0a16 16 0 1 0-32 0', 'none', 'stroke="var(--sun)" stroke-width="10"'), box(66, 44, 44, 12, 6, 'var(--metal)'), box(100, 36, 14, 28, 5, 'var(--metal)'), oval(134, 50, 11, 9, 'var(--pop)'))}`);

const mat = svg(760, 100, `
${clay('m', path('M56 6h648q12 0 18 9l32 64q6 15-10 15H16q-16 0-10-15l32-64q6-9 18-9Z', 'var(--rug)'))}
${path('M78 22h604', 'none', 'stroke="var(--sun)" stroke-width="10" stroke-dasharray="26 18"')}${path('M44 76h672', 'none', 'stroke="var(--sun)" stroke-width="12" stroke-dasharray="30 20"')}`);

export default { pieces: [
  { id: 'tools', layer: 0, svg: tools, land: [648, 176, 440, 250], port: [112, 262, 206, 117] },
  { id: 'lamp-light', layer: 0, svg: lampLight, land: [368, 60, 1000, 760], port: [-20, 150, 470, 357] },
  { id: 'door-left', layer: 0, svg: door(126), land: [205, 286, 160, 440], port: [12, 296, 88, 242] },
  { id: 'door-right', layer: 0, svg: door(34, 'lit-left'), land: [1240, 286, 160, 440], port: [330, 296, 88, 242] },
  { id: 'window', layer: 0, svg: windowArt, land: [412, 134, 196, 289], port: [20, 92, 110, 162] },
  { id: 'lamp', layer: 0, svg: lamp, land: [748, 0, 240, 170], port: [152, 84, 126, 89] },
  { id: 'wall-shelf', layer: 0, svg: shelf, land: [1420, 330, 170, 217], port: null },
  { id: 'trolley', layer: 1, svg: trolley, land: [396, 490, 160, 245], port: [116, 408, 86, 132] },
  { id: 'mat', layer: 1, svg: mat, land: [480, 800, 760, 100], port: [-10, 756, 450, 59] },
  { id: 'memoji', layer: 1, svg: '<img alt="">', land: [775, 434, 230, 230], port: [140, 500, 160, 160] },
  { id: 'bench', layer: 2, svg: bench, land: [540, 648, 690, 227], port: [11, 644, 408, 134] },
  { id: 'computer', layer: 2, svg: computer, land: [580, 520, 200, 150], port: [28, 578, 116, 87] },
  { id: 'robot', layer: 2, svg: robot, land: [1024, 482, 166, 175], port: [306, 562, 98, 103] },
  { id: 'parts', layer: 2, svg: parts, land: [1010, 624, 120, 56], port: null },
] };
