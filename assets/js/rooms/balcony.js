import { svg, clay, box, oval, path, contact, dark, pale, door, leaf } from './clay.js';

const facade = svg(440, 760, `
${path('M-1200-300H440V760H-1200Z', 'var(--facade)')}
<g opacity=".5">${[60, 180, 300, 420, 540, 660].map(y => [-420, -260, -100, 60, 220, 320].map((x, i) => box(x + (y / 120 % 2 ? 40 : 0), y, 62, 20, 7, dark('facade', 12))).join('')).join('')}</g>
${clay('m', box(414, -300, 34, 1060, 6, 'var(--trim)'))}`);
const smallFacade = svg(116, 540, `${path('M-300-200H116V540H-300Z', 'var(--facade)')}${clay('s', box(104, -200, 16, 740, 4, 'var(--trim)'))}`);

const orb = svg(150, 150, `
<g class="day">${oval(75, 75, 150, 150, 'url(#pool)')}${clay('m', oval(75, 75, 54, 54, 'var(--glow)'))}</g>
<g class="night">${oval(75, 75, 130, 130, 'url(#pool)', 'opacity=".4"')}${clay('m', path('M86 18a62 62 0 1 0 50 92a52 52 0 0 1-50-92Z', '#fdf0c8'))}</g>`);

const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${clay('s', path('M12 40a16 16 0 0 1 3-31a24 24 0 0 1 44-2a18 18 0 0 1 27 13a11 11 0 0 1-1 20Z', '#fff'))}</g>`;
const sky = svg(1160, 420, `
<g class="day">${cloud(60, 210, 1.7)}${cloud(520, 120, 2.1)}${cloud(900, 250, 1.6)}${cloud(1240, 110, 1.8)}</g>
<g class="night">${[[40, 90, 3], [150, 200, 2], [230, 60, 2.4], [330, 170, 3], [430, 40, 2], [560, 110, 2.6], [640, 230, 2], [760, 60, 3], [860, 180, 2.2], [980, 90, 2.8], [1080, 210, 2], [1200, 60, 2.6], [1320, 170, 3]].map(([x, y, r]) => oval(x, y, r, r, 'var(--ink)')).join('')}</g>`);

const block = (x, w, h, tone) => {
  const y = 330 - h;
  const lit = Array.from({ length: Math.floor((w - 20) / 26) * Math.floor((h - 24) / 34) }, (_, i) => [x + 14 + (i % Math.floor((w - 20) / 26)) * 26, y + 18 + Math.floor(i / Math.floor((w - 20) / 26)) * 34, (i * 7 + w) % 3]);
  return `${box(x, y, w, h + 20, 8, tone)}<g class="night">${lit.filter(l => l[2]).map(([a, b]) => box(a, b, 12, 16, 3, 'var(--glow)', 'opacity=".85"')).join('')}</g><g class="day" opacity=".4">${lit.map(([a, b]) => box(a, b, 12, 16, 3, 'var(--sky-low)')).join('')}</g>`;
};
const town = svg(1200, 390, `
${[[0, 150, 170], [190, 110, 250], [330, 170, 140], [540, 120, 280], [690, 160, 190], [890, 120, 240], [1040, 190, 160], [1260, 150, 230], [1440, 200, 150]].map(([x, w, h]) => block(x, w, h, 'var(--far)')).join('')}
${[[80, 130, 110], [260, 120, 170], [450, 150, 90], [630, 110, 190], [780, 160, 120], [980, 120, 160], [1140, 170, 100], [1360, 160, 170]].map(([x, w, h]) => block(x, w, h, 'var(--town)')).join('')}`);

const bars = Array.from({ length: 30 }, (_, i) => box(22 + i * 44, 24, 12, 176, 6, 'var(--trim)')).join('');
const railing = svg(1160, 215, `${clay('s', bars)}${clay('m', box(-10, 0, 1700, 28, 14, 'var(--wood)'), box(-10, 186, 1700, 20, 10, 'var(--trim)'))}`);

const lights = svg(1160, 150, `
${path('M0 10Q290 150 580 40T1160 30T1700 20', 'none', 'stroke="var(--shade-ink)" stroke-width="4"')}
${[[60, 38], [150, 72], [240, 90], [330, 88], [420, 72], [510, 52], [600, 34], [700, 12], [800, -2], [900, -6], [1000, 2], [1090, 18], [1180, 34]].map(([x, y]) => `<g class="night">${oval(x, y + 22, 52, 52, 'url(#pool)')}</g>${clay('s', box(x - 6, y, 12, 10, 3, 'var(--shade-ink)'), `<g class="day">${oval(x, y + 20, 9, 12, 'var(--metal)')}</g><g class="night">${oval(x, y + 20, 9, 12, 'var(--glow)')}</g>`)}`).join('')}`);

const swing = svg(330, 520, `
${path('M165-460V20', 'none', 'stroke="var(--shade-ink)" stroke-width="6"')}
${clay('l', path('M165 6C60 6 14 130 14 260c0 130 60 200 151 200s151-70 151-200C316 130 270 6 165 6Z', dark('sun', 16)))}
${path('M165 40C86 40 48 140 48 250c0 110 48 172 117 172s117-62 117-172C282 140 244 40 165 40Z', dark('sun', 52))}
<g fill="none" stroke="var(--sun)" stroke-width="5" opacity=".55"><path d="M70 130Q165 160 260 130M52 190Q165 226 278 190M48 250Q165 290 282 250M110 60Q86 200 104 400M220 60Q244 200 226 400"/></g>
${clay('m', path('M52 330q113-46 226 0q0 96-113 96T52 330Z', 'var(--pop)'))}`);

const table = svg(560, 200, `
${contact(280, 190, 270, 16)}
${clay('m', path('M96 56h34l-20 132q-10 6-20 0Z', dark('wood', 18)), path('M430 56h34l6 132q-10 6-20 0Z', dark('wood', 18)))}
${clay('m', path('M4 36v16c0 40 552 40 552 0V36Z', dark('wood', 14)))}
<defs><linearGradient id="balcony-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${pale('wood', 34)}"/><stop offset="1" stop-color="var(--wood)"/></linearGradient></defs>
${oval(280, 38, 276, 34, 'url(#balcony-top)')}`);

const player = svg(200, 150, `
${contact(100, 142, 108, 11)}
${clay('s', path('M34 4h132q10 0 11 10l6 70H17l6-70q1-10 11-10Z', 'var(--fabric)'))}${path('M44 16h112q5 0 6 5l4 53H34l4-53q1-5 6-5Z', dark('fabric', 30))}
${clay('m', box(0, 100, 200, 42, 14, 'var(--fabric)'))}${clay('s', path('M22 80h156q8 0 10 8l10 18H2l10-18q2-8 10-8Z', pale('trim', 20)))}
${oval(88, 93, 60, 12, 'var(--shade-ink)')}${oval(88, 91, 44, 8.6, 'none', 'stroke="#fff" stroke-width="1" opacity=".25"')}${clay('s', oval(88, 91, 19, 4.6, 'var(--pop)'))}
${path('M168 84L150 100L118 97', 'none', 'stroke="var(--metal)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"')}
${clay('s', oval(24, 122, 7, 7, 'var(--sun)'), oval(46, 122, 7, 7, 'var(--pop)'), box(130, 116, 54, 12, 6, 'var(--trim)'))}`);

const games = svg(190, 140, `
${contact(95, 128, 100, 11)}
${path('M95 40C96 10 130 18 132-6', 'none', 'stroke="var(--shade-ink)" stroke-width="6" stroke-linecap="round"')}
${clay('m', path('M50 34h90c34 0 46 34 48 66c1 24-26 32-40 12l-14-18H56l-14 18C28 132 1 124 2 100C4 68 16 34 50 34Z', 'var(--trim)'))}
${clay('s', box(38, 58, 34, 12, 4, 'var(--shade-ink)'), box(49, 47, 12, 34, 4, 'var(--shade-ink)'))}
${clay('s', oval(136, 50, 7, 7, 'var(--sun)'), oval(136, 78, 7, 7, 'var(--leaf)'), oval(122, 64, 7, 7, 'var(--fabric)'), oval(150, 64, 7, 7, 'var(--pop)'))}
${clay('s', oval(76, 88, 11, 11, dark('trim', 34)), oval(114, 88, 11, 11, dark('trim', 34)))}`);

const shot = (x, tilt, name) => `<g transform="rotate(${tilt} ${x + 48} 20)"><g filter="url(#blur-s)" opacity=".35">${box(x + 4, 26, 98, 100, 5, 'var(--shadow)')}</g>
${clay('s', box(x, 20, 98, 100, 5, 'var(--paper-raw)'))}<image href="assets/img/shots/${name}.webp" x="${x + 7}" y="28" width="84" height="66" preserveAspectRatio="xMidYMid slice"/>${clay('s', box(x + 43, 8, 11, 24, 4, 'var(--wood)'))}</g>`;
const photos = svg(330, 130, `${path('M-20 10Q165 34 350 10', 'none', 'stroke="var(--shade-ink)" stroke-width="4"')}${shot(6, -4, 'pixel')}${shot(116, 2, 'glance')}${shot(226, 5, 'sweep')}`);

const pot = (color, green) => svg(150, 260, `
${contact(75, 250, 76, 11)}
${path('M75 170C73 120 75 90 75 60', 'none', `stroke="${dark('leaf', 25)}" stroke-width="7"`)}
${[[-58, 0.62], [58, 0.62], [-28, 0.8], [30, 0.78], [0, 0.92]].map(([a, s], i) => leaf(75, 168 - i * 4, a, s, i % 2 ? green : pale('leaf', 12))).join('')}
${clay('m', path('M22 160h106l-13 84q-40 14-80 0Z', `var(--${color})`))}${clay('m', box(14, 148, 122, 24, 12, `var(--${color})`))}`);

const flowers = svg(260, 110, `
${[20, 52, 84, 118, 150, 184, 218].map((x, i) => `${path(`M${x + 10} 60V30`, 'none', `stroke="${dark('leaf', 20)}" stroke-width="5"`)}${clay('s', oval(x + 10, 24 + (i % 3) * 5, 14, 13, `var(--${['pop', 'sun', 'curtain'][i % 3]})`))}${oval(x + 10, 24 + (i % 3) * 5, 4.5, 4.5, 'var(--paper-raw)')}`).join('')}
${clay('s', ...[14, 50, 90, 130, 170, 210].map(x => oval(x + 16, 54, 22, 13, 'var(--leaf)')))}
${clay('m', box(0, 58, 260, 46, 12, 'var(--wood)'))}`);

const rug = svg(760, 100, `
${oval(380, 54, 380, 44, 'var(--shadow)', 'opacity=".22"')}${clay('m', oval(380, 48, 376, 44, 'var(--rug)'))}${oval(380, 48, 316, 34, 'none', 'stroke="var(--fabric)" stroke-width="11"')}${oval(380, 48, 250, 25, 'none', 'stroke="var(--pop)" stroke-width="7"')}`);

export default { pieces: [
  { id: 'sky', layer: 0, svg: sky, land: [440, 60, 1160, 420], port: [110, 60, 500, 181] },
  { id: 'window', layer: 0, svg: orb, land: [1180, 96, 130, 130], port: [318, 92, 86, 86] },
  { id: 'town', layer: 0, svg: town, land: [440, 380, 1200, 390], port: [100, 372, 520, 169] },
  { id: 'facade', layer: 0, svg: facade, land: [0, 0, 440, 760], port: null },
  { id: 'facade-small', layer: 0, svg: smallFacade, land: null, port: [0, 0, 116, 540] },
  { id: 'door-left', layer: 0, svg: door(126), land: [205, 286, 160, 440], port: [12, 296, 88, 242] },
  { id: 'railing', layer: 1, svg: railing, land: [444, 540, 1160, 215], port: [116, 446, 520, 96] },
  { id: 'flowers', layer: 1, svg: flowers, land: [1010, 500, 230, 97], port: [300, 424, 120, 51] },
  { id: 'lights', layer: 1, svg: lights, land: [440, 122, 1160, 150], port: [112, 66, 420, 54] },
  { id: 'photos', layer: 1, svg: photos, land: [900, 250, 300, 118], port: [196, 262, 210, 83] },
  { id: 'rug', layer: 1, svg: rug, land: [420, 796, 760, 100], port: [-10, 754, 450, 59] },
  { id: 'swing', layer: 1, svg: swing, land: [620, 210, 330, 520], port: [116, 372, 190, 299] },
  { id: 'memoji', layer: 1, svg: '<img alt="">', land: [670, 444, 230, 230], port: [131, 500, 160, 160] },
  { id: 'plant', layer: 1, svg: pot('curtain', 'var(--leaf)'), land: [462, 480, 150, 260], port: null },
  { id: 'plant-big', layer: 2, svg: pot('pop', 'var(--leaf)'), land: [1290, 500, 190, 329], port: null },
  { id: 'table', layer: 2, svg: table, land: [510, 660, 560, 200], port: [15, 648, 400, 143] },
  { id: 'games', layer: 2, svg: games, land: [566, 584, 160, 118], port: [36, 600, 96, 71] },
  { id: 'player', layer: 2, svg: player, land: [876, 560, 176, 132], port: [292, 578, 114, 86] },
] };
