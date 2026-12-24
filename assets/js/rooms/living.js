import { svg, clay, box, oval, path, contact, dark, pale, door, windowArt, book, leaf } from './clay.js';

const wordmark = `<svg viewBox="0 0 600 320" preserveAspectRatio="none" role="img" aria-label="AKICI"><defs>
<linearGradient id="paint" x1="0" y1="0" x2="1" y2="0.25"><stop offset="0" stop-color="var(--mural)"/><stop offset="1" stop-color="var(--mural-far)"/></linearGradient>
<filter id="roller" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.05 0.006" numOctaves="2" seed="4"/>
<feColorMatrix values="0 0 0 0 1  0 0 0 0 .9  0 0 0 0 .75  1.8 0 0 0 -0.7" result="streaks"/>
<feComposite in="streaks" in2="SourceAlpha" operator="in" result="wear"/><feComponentTransfer in="wear" result="thin"><feFuncA type="linear" slope="0.035"/></feComponentTransfer>
<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="thin"/></feMerge></filter></defs>
<text x="0" y="318" textLength="600" lengthAdjust="spacingAndGlyphs" fill="url(#paint)" filter="url(#roller)">AKICI</text></svg>`;

const radiator = svg(200, 160, `
${contact(100, 156, 112, 12)}
${clay('s', box(4, 18, 192, 10, 5, 'var(--metal)'), box(4, 118, 192, 10, 5, 'var(--metal)'))}
${clay('s', ...[...Array(8)].map((_, i) => box(4 + i * 24.4, 0, 21, 144, 10.5, 'var(--metal)')))}`);

const shelf = svg(220, 205, `
${contact(110, 201, 130, 13)}
${clay('m', box(0, 0, 220, 200, 20, 'var(--wood)'))}
${box(14, 16, 192, 78, 10, dark('wood', 55))}${box(14, 106, 192, 78, 10, dark('wood', 55))}
${book(20, 94, 20, 62, 'var(--pop)')}${book(41, 94, 26, 54, 'var(--fabric)')}${book(68, 94, 16, 66, 'var(--sun)')}${book(85, 94, 22, 58, 'var(--leaf)')}${book(112, 94, 20, 60, 'var(--trim)', -13)}
${clay('m', oval(176, 74, 20, 20, 'var(--pop)'))}
${clay('s', box(24, 164, 78, 16, 6, 'var(--fabric)'), box(30, 148, 66, 16, 6, 'var(--sun)'), box(26, 134, 72, 14, 6, 'var(--trim)'))}
${book(122, 184, 22, 62, 'var(--leaf)')}${book(145, 184, 18, 54, 'var(--pop)')}${book(164, 184, 26, 66, 'var(--curtain)')}`);

const frames = svg(105, 170, `
<g filter="url(#blur-s)" opacity=".4">${box(6, 8, 104, 134, 14, 'var(--shadow)')}</g>
${clay('s', box(0, 0, 105, 134, 14, 'var(--wood)'))}
${box(11, 11, 83, 112, 6, 'var(--paper-raw)')}
${clay('s', oval(60, 48, 19, 19, 'var(--pop)'), path('M18 116c2-34 20-44 34-28c10-14 30-8 35 28Z', 'var(--fabric)'))}`);

const coat = svg(150, 370, `
${contact(76, 366, 70, 9)}
${clay('s', box(0, 10, 150, 20, 10, 'var(--wood)'))}
${clay('s', ...[24, 75, 126].map(x => oval(x, 26, 9, 9, 'var(--trim)')))}
${path('M54 104C54 30 96 30 96 104', 'none', 'stroke="var(--trim)" stroke-width="7"')}
${clay('m', path('M34 104c20-8 64-8 84 0c8 40 10 74 6 104c-2 12-94 12-96 0c-4-30-2-64 6-104Z', 'var(--trim)'))}
${clay('s', path('M76 172c-34-22-22-46-8-42c5 1 7 5 8 9c1-4 3-8 8-9c14-4 26 20-8 42Z', 'var(--pop)'))}
${clay('s', path('M16 28c-10 60-8 130-4 176c10 6 22 6 30 0c2-60 0-130-8-176Z', 'var(--sun)'))}
${[60, 100, 140, 180].map(y => box(10, y, 32, 8, 4, dark('sun', 26), 'opacity=".6"')).join('')}
${clay('m', path('M8 364c-4-26 14-20 20-36c12 8 22 16 40 18c8 2 10 18 4 20Z', 'var(--pop)'), path('M74 364c-4-26 14-20 20-36c12 8 22 16 40 18c8 2 10 18 4 20Z', 'var(--pop)'))}
${clay('s', box(6, 356, 68, 10, 5, 'var(--trim)'), box(72, 356, 68, 10, 5, 'var(--trim)'))}`);

const rug = svg(860, 150, `
${oval(430, 79, 430, 72, 'var(--shadow)', 'opacity=".22"')}
${clay('m', oval(430, 74, 426, 70, 'var(--rug)'))}
${oval(430, 74, 372, 59, 'none', 'stroke="var(--pop)" stroke-width="13"')}
${oval(430, 74, 318, 48, 'none', 'stroke="var(--sun)" stroke-width="7"')}`);

const sun = svg(480, 160, `<defs><linearGradient id="beam" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stop-color="var(--glow)" stop-opacity=".95"/><stop offset="1" stop-color="var(--glow)" stop-opacity=".25"/></linearGradient></defs>
<g class="day" filter="url(#blur-s)"><path fill="url(#beam)" d="M52 8h112l42 58H86ZM180 8h112l60 58H222ZM92 78h120l50 72H128ZM230 78h132l70 72H282Z"/></g>`);

const pillow = (x, y, size, tilt, color, more = '') =>
  `<g transform="translate(${x} ${y}) rotate(${tilt})">${clay('m',
    path(`M8 4q${size / 2 - 8} 10 ${size - 16} 0q12-4 8 8q-8 ${size / 2 - 12} 0 ${size - 24}q4 12-8 8q-${size / 2 - 8}-8-${size - 16} 0q-12 4-8-8q8-${size / 2 - 12} 0-${size - 24}q-4-12 8-8Z`, color))}${more}</g>`;

const sofa = svg(520, 330, `
${contact(260, 320, 300, 22)}
${clay('s', ...[44, 452].map(x => path(`M${x} 286h26l-6 38q-7 5-14 0Z`, 'var(--wood)')))}
${clay('l', box(24, 0, 472, 250, 66, dark('fabric', 14)))}
${clay('l', box(58, 18, 206, 190, 46, 'var(--fabric)'), box(256, 18, 206, 190, 46, 'var(--fabric)'))}
${clay('m', box(30, 218, 460, 84, 30, dark('fabric', 10)))}
${box(70, 212, 384, 26, 13, 'var(--shadow)', 'opacity=".28" filter="url(#blur-s)"')}
${clay('l', box(62, 164, 202, 78, 32, pale('fabric', 8)), box(256, 164, 202, 78, 32, pale('fabric', 8)))}
${pillow(78, 78, 98, -11, 'var(--pop)')}
${pillow(356, 74, 100, 13, 'var(--sun)')}
${clay('l', box(0, 92, 88, 214, 43, 'var(--fabric)'), box(432, 92, 88, 214, 43, 'var(--fabric)'))}
<g class="night">
${clay('m', path('M396 84c22-14 106-14 126 8c8 44 6 108 2 158c-24 9-88 9-112 0c6-60-2-110-16-166Z', 'var(--blanket)'))}
<g fill="none" stroke="var(--pop)" stroke-width="7" opacity=".85" stroke-linecap="round"><path d="M409 122c34-9 82-9 114 0"/><path d="M414 150c32-8 78-8 111 0"/><path d="M416 214c32-8 78-8 108 0"/></g>
${clay('s', ...[...Array(9)].map((_, i) => box(414 + i * 12.4, 247 - Math.abs(i - 4) * -0.3, 7, 20, 3.5, 'var(--blanket)')))}
</g>`);

const lamp = svg(150, 480, `
${contact(75, 470, 72, 13)}
<g class="lit-left">
${clay('s', box(70, 96, 10, 362, 5, 'var(--wood)'))}
${clay('m', path('M27 462c4-22 92-22 96 0c1 12-97 12-96 0Z', 'var(--wood)'))}
</g>
<defs><linearGradient id="shade-lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--lamp-top)"/><stop offset="1" stop-color="var(--lamp)"/></linearGradient></defs>
${oval(75, 104, 60, 9, dark('lamp', 25))}
${clay('m', path('M42 8c3-9 63-9 66 0c8 32 22 62 35 88c4 14-140 14-136 0c13-26 27-56 35-88Z', 'url(#shade-lit)'))}`);

const lampLight = svg(900, 900, `<defs><linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--glow)" stop-opacity=".04"/><stop offset=".5" stop-color="var(--glow)" stop-opacity=".28"/><stop offset="1" stop-color="var(--glow)" stop-opacity=".2"/></linearGradient></defs>
<g class="night">${oval(450, 400, 450, 400, 'url(#pool)')}${path('M352 424h104L590 800H200Z', 'url(#cone)', 'filter="url(#blur-l)"')}</g>`);
const lampFloor = svg(900, 230, `<g class="night">${oval(580, 100, 540, 110, 'url(#pool)')}</g>`);

const plant = svg(200, 430, `
${contact(100, 420, 92, 15)}
<g fill="none" stroke="${dark('leaf', 30)}" stroke-width="7" stroke-linecap="round"><path d="M100 320C98 240 104 170 96 110"/><path d="M100 300C84 250 60 230 44 196"/><path d="M100 300C116 250 138 220 156 180"/></g>
${leaf(96, 134, 4, 0.92)}
${leaf(98, 190, -46, 0.86, dark('leaf', 14))}${leaf(102, 186, 50, 0.84, dark('leaf', 14))}
${leaf(48, 210, -28, 0.82)}${leaf(152, 200, 30, 0.86)}
${leaf(92, 268, -72, 0.84)}${leaf(110, 262, 72, 0.82)}
${leaf(98, 288, -24, 0.78, pale('leaf', 10))}${leaf(104, 290, 26, 0.72, pale('leaf', 10))}
<g class="lit-left">${clay('l', path('M44 300h112c6 0 9 5 8 11l-14 92c-2 11-8 16-18 16H68c-10 0-16-5-18-16l-14-92c-1-6 2-11 8-11Z', 'var(--curtain)'))}
${clay('m', box(32, 288, 136, 28, 14, 'var(--curtain)'))}</g>`);

const mug = `${contact(300, 88, 34, 9)}
${path('M318 52c24-4 24 28 0 24', 'none', 'stroke="var(--sun)" stroke-width="8"')}
${clay('s', path('M274 42h50v32c0 20-50 20-50 0Z', 'var(--sun)'))}
${oval(299, 42, 25, 7, pale('sun', 40))}${oval(299, 43, 20, 5, '#4a2a1c')}`;

const table = svg(600, 190, `
${contact(300, 176, 290, 18)}
${clay('s', path('M150 60h26l-10 88q-6 4-12 0Z', dark('wood', 30)), path('M424 60h26l-4 88q-6 4-12 0Z', dark('wood', 30)))}
${clay('m', path('M84 70h34l-20 106q-9 6-18 0Z', 'var(--wood)'), path('M482 70h34l4 106q-9 6-18 0Z', 'var(--wood)'))}
${oval(300, 82, 270, 34, 'var(--shadow)', 'opacity=".35" filter="url(#blur-s)"')}
${clay('m', path('M4 50v18c0 64 592 64 592 0V50Z', dark('wood', 14)))}
<defs><linearGradient id="top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${pale('wood', 34)}"/><stop offset="1" stop-color="var(--wood)"/></linearGradient></defs>
${oval(300, 50, 296, 48, 'url(#top)')}
${mug}`);

const notebook = svg(170, 130, `
${contact(88, 118, 88, 15)}
${clay('s', path('M8 104c-5 4-4 12 2 14l112 11c5 0 8-1 11-5l32-54v-12Z', dark('pop', 30)))}
${path('M14 105l106 12c4 0 7-1 9-4l31-51l1 9l-30 48c-2 4-5 5-9 5L14 113Z', 'var(--paper-raw)')}
${clay('m', path('M50 42l106 10c8 1 11 6 7 12l-31 48c-3 5-7 6-13 6L10 107c-7-1-9-6-5-12l32-47c3-5 7-6 13-6Z', 'var(--pop)'))}
${path('M66 58l58 6c4 0 5 3 3 6l-9 14c-2 3-4 3-7 3l-57-6c-4 0-5-3-3-6l8-14c2-3 4-3 7-3Z', 'var(--paper-raw)')}
${path('M68 68l42 4M63 76l32 3', 'none', 'stroke="var(--pop)" stroke-width="3" stroke-linecap="round"')}
${path('M140 51l-33 66', 'none', 'stroke="var(--shade-ink)" stroke-width="5" opacity=".75"')}
<g transform="translate(26 92) rotate(-52)">${clay('s', box(0, 0, 64, 9, 4.5, 'var(--sun)'), box(48, 0, 16, 9, 4.5, 'var(--fabric)'))}</g>`);

const phone = svg(130, 140, `
${contact(66, 128, 60, 12)}
${clay('m', path('M20 122c0-18 92-18 92 0c0 16-92 16-92 0Z', 'var(--trim)'))}
<g transform="rotate(5 66 70)">
${clay('s', box(32, 2, 68, 122, 16, 'var(--shade-ink)'))}
<defs><linearGradient id="screen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fe0c0"/><stop offset="1" stop-color="#3f9fc4"/></linearGradient></defs>
${box(37, 7, 58, 112, 12, 'url(#screen)')}
${box(56, 11, 20, 6, 3, 'var(--shade-ink)')}
${clay('s', path('M50 34h26q8 0 8 8v8q0 8-8 8H58l-9 8V42q0-8 1-8Z', '#fff'), path('M56 72h26q7 0 7 7v19l-8-8H56q-7 0-7-7v-4q0-7 7-7Z', 'var(--sun)'))}
${oval(59, 46, 2.6, 2.6, '#3f9fc4')}${oval(67, 46, 2.6, 2.6, '#3f9fc4')}${oval(75, 46, 2.6, 2.6, '#3f9fc4')}
</g>`);

const cabinet = svg(250, 190, `<g class="lit-left">
${contact(125, 184, 145, 14)}
${clay('s', path('M22 156h22l-5 30q-6 4-12 0Z', dark('wood', 20)), path('M206 156h22l-5 30q-6 4-12 0Z', dark('wood', 20)))}
${clay('m', box(0, 4, 250, 164, 24, 'var(--wood)'))}
${box(6, 5, 238, 22, 11, pale('wood', 30))}
${box(16, 40, 132, 112, 12, dark('wood', 58))}
${clay('s', ...['pop', 'fabric', 'sun', 'trim', 'leaf', 'pop', 'curtain', 'fabric', 'sun', 'trim', 'pop'].map((c, i) =>
    box(22 + i * 11, 58 + (i % 3) * 3, 9, 94 - (i % 3) * 3, 3, `var(--${c})`)))}
${clay('m', box(160, 40, 76, 112, 14, pale('wood', 14)))}
${clay('s', oval(174, 96, 7, 7, 'var(--sun)'))}
${contact(212, 18, 30, 7)}
${path('M212-8C210-24 212-34 212-44', 'none', `stroke="${dark('leaf', 25)}" stroke-width="4"`)}
${leaf(212, -14, -38, 0.3)}${leaf(212, -14, 36, 0.32)}${leaf(212, -22, 0, 0.34)}
${clay('s', path('M192-18h40l-5 32q-15 7-30 0Z', 'var(--trim)'))}
</g>`);

const turntable = svg(170, 130, `<g class="lit-left">
${contact(86, 122, 96, 12)}
${clay('s', path('M22 4h126q8 0 9 8l6 62H7l6-62q1-8 9-8Z', 'var(--glass)'))}
${clay('s', path('M20 70h130q6 0 8 6l10 26H2l10-26q2-6 8-6Z', pale('trim', 30)))}
${clay('m', box(0, 98, 170, 26, 11, 'var(--trim)'))}
${oval(74, 87, 56, 13, 'var(--shade-ink)')}${oval(74, 85, 44, 10, 'none', 'stroke="#fff" stroke-width="1" opacity=".22"')}${oval(74, 85, 33, 7.5, 'none', 'stroke="#fff" stroke-width="1" opacity=".22"')}
${clay('s', oval(74, 85, 18, 4.5, 'var(--pop)'))}
${clay('s', oval(146, 79, 9, 6, 'var(--metal)'))}
${path('M146 76L132 92L104 90', 'none', 'stroke="var(--metal)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"')}
${clay('s', oval(18, 111, 5, 5, 'var(--sun)'), oval(34, 111, 5, 5, 'var(--pop)'))}
</g>`);

// Order inside a layer is the paint order. The memoji piece is filled by its own module.
export default { pieces: [
  { id: 'lamp-light', layer: 0, svg: lampLight, land: [825, -60, 900, 900], port: [90, 140, 400, 400] },
  { id: 'wordmark', layer: 0, svg: wordmark, land: [640, 146, 560, 326], port: [20, 72, 390, 188] },
  { id: 'coat', layer: 0, svg: coat, land: [40, 372, 150, 370], port: null },
  { id: 'frames', layer: 0, svg: frames, land: [1284, 346, 105, 170], port: [342, 330, 62, 100] },
  { id: 'door-left', layer: 0, svg: door(126), land: [205, 286, 160, 440], port: [12, 296, 88, 242] },
  { id: 'door-right', layer: 0, svg: door(34, 'lit-left'), land: [1240, 286, 160, 440], port: [330, 296, 88, 242] },
  { id: 'window', layer: 0, svg: windowArt, land: [392, 132, 224, 330], port: [118, 304, 110, 162] },
  { id: 'radiator', layer: 0, svg: radiator, land: [404, 562, 200, 160], port: null },
  { id: 'rug', layer: 1, svg: rug, land: [430, 740, 860, 150], port: [-10, 690, 450, 78] },
  { id: 'sun-patch', layer: 1, svg: sun, land: [440, 738, 480, 160], port: [20, 700, 260, 87] },
  { id: 'lamp-floor', layer: 1, svg: lampFloor, land: [700, 690, 900, 230], port: [60, 640, 460, 118] },
  { id: 'plant', layer: 1, svg: plant, land: [1388, 330, 200, 430], port: [-38, 588, 100, 215] },
  { id: 'shelf', layer: 1, svg: shelf, land: [396, 530, 220, 205], port: [8, 752, 106, 99] },
  { id: 'lamp', layer: 1, svg: lamp, land: [1153, 262, 150, 480], port: [256, 322, 72, 230] },
  { id: 'sofa', layer: 1, svg: sofa, land: [620, 425, 520, 330], port: [55, 462, 320, 203] },
  { id: 'memoji', layer: 1, svg: '<img alt="">', land: [760, 452, 240, 240], port: [135, 500, 160, 160] },
  { id: 'table', layer: 2, svg: table, land: [580, 664, 600, 190], port: [35, 640, 360, 114] },
  { id: 'notebook', layer: 2, svg: notebook, land: [606, 600, 170, 130], port: [52, 602, 100, 76] },
  { id: 'phone', layer: 2, svg: phone, land: [990, 588, 130, 140], port: [286, 594, 84, 90] },
  { id: 'cabinet', layer: 2, svg: cabinet, land: [1165, 660, 250, 190], port: [286, 752, 140, 106] },
  { id: 'turntable', layer: 2, svg: turntable, land: [1172, 553, 170, 130], port: [290, 692, 95, 73] },
] };
