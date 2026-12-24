import { svg, clay, box, oval, path, contact, dark, pale, door } from './clay.js';

// The slopes run past both sides, so wide screens stay under the roof.
const slope = `${path('M-900 700V-200H620L0 330L-900 1100Z', 'var(--roof)')}
${[0, 1, 2, 3].map(i => path(`M${620 - i * 170} -200L${-900 - i * 170} 1100`, 'none', 'stroke="var(--roof-line)" stroke-width="7"')).join('')}
${clay('m', path('M640-200L-900 1116', 'none', 'stroke="var(--wood)" stroke-width="42"'))}`;
const roof = svg(1600, 900, `${slope}<g transform="translate(1600 0) scale(-1 1)">${slope}</g>
${clay('m', box(330, 60, 940, 30, 12, 'var(--wood)'))}`);
const smallRoof = svg(430, 400, `<g transform="scale(.5)">${path('M-300 520V-100H250L-300 370Z', 'var(--roof)')}${clay('m', path('M262-100L-300 380', 'none', 'stroke="var(--wood)" stroke-width="26"'))}
<g transform="translate(860 0) scale(-1 1)">${path('M-300 520V-100H250L-300 370Z', 'var(--roof)')}${clay('m', path('M262-100L-300 380', 'none', 'stroke="var(--wood)" stroke-width="26"'))}</g></g>`);

const oculus = svg(240, 240, `
<g filter="url(#blur-l)" opacity=".35">${oval(124, 130, 112, 112, 'var(--shadow)')}</g>
${clay('m', oval(120, 120, 118, 118, 'var(--trim)'))}
<defs><clipPath id="attic-pane"><circle cx="120" cy="120" r="94"/></clipPath></defs>
<g clip-path="url(#attic-pane)">${box(20, 20, 200, 200, 0, 'url(#window-sky)')}
<g class="day">${oval(150, 86, 62, 62, 'url(#pool)')}${clay('s', oval(150, 86, 23, 23, 'var(--glow)'), path('M40 158a16 16 0 0 1 3-31a24 24 0 0 1 44-2a18 18 0 0 1 27 13a11 11 0 0 1-1 20Z', '#fff'))}</g>
<g class="night">${oval(146, 88, 66, 66, 'url(#pool)', 'opacity=".35"')}${clay('s', path('M152 58a30 30 0 1 0 25 44a25 25 0 0 1-25-44Z', '#fdf0c8'))}
${[[70, 76, 2.2], [92, 120, 1.6], [66, 150, 1.8], [186, 150, 1.6], [104, 54, 1.4], [130, 164, 2]].map(([x, y, r]) => oval(x, y, r, r, 'var(--ink)')).join('')}</g></g>
${clay('s', box(114, 24, 12, 192, 6, 'var(--trim)'), box(24, 114, 192, 12, 6, 'var(--trim)'))}`);

const bulb = svg(60, 230, `
${path('M30 0V168', 'none', 'stroke="var(--shade-ink)" stroke-width="5"')}${clay('s', box(14, -10, 32, 16, 7, 'var(--sun)'))}
${clay('s', box(18, 160, 24, 28, 7, 'var(--sun)'))}
<g class="day">${clay('s', path('M20 188h20q14 18-10 36q-24-18-10-36Z', 'var(--metal)'))}</g>
<g class="night">${oval(30, 206, 60, 60, 'url(#pool)')}${clay('s', path('M20 188h20q14 18-10 36q-24-18-10-36Z', 'var(--glow)'))}</g>`);
const bulbLight = svg(900, 800, `<g class="night">${oval(450, 400, 450, 400, 'url(#pool)')}</g>`);

const carton = (x, y, w, h, open) => `${clay('m', box(x, y, w, h, 9, 'var(--card)'))}${box(x + w / 2 - 11, y, 22, h, 0, pale('card', 34), 'opacity=".7"')}
${open ? clay('s', path(`M${x + 2} ${y + 4}l-22-26h${w * 0.5}l12 26Z`, pale('card', 16)), path(`M${x + w - 2} ${y + 4}l22-26h-${w * 0.5}l-12 26Z`, pale('card', 16)))
    : box(x + 12, y + h - 26, 34, 14, 3, 'var(--paper-raw)', 'opacity=".8"')}`;
const cartons = svg(300, 350, `
${contact(150, 342, 166, 14)}
${carton(4, 206, 156, 136)}${carton(168, 226, 128, 116)}${carton(30, 84, 122, 120)}
${clay('s', path('M196 202q0-40 34-40t34 40v14h-68Z', 'var(--fabric)'), box(186, 212, 88, 12, 6, dark('fabric', 14)))}
<g transform="translate(54 6) rotate(8 40 40)">${clay('s', box(0, 20, 76, 56, 8, 'var(--pop)'))}${box(10, 30, 56, 34, 4, 'var(--shade-ink)')}${path('M24 20L10 0M52 20L66 0', 'none', 'stroke="var(--metal)" stroke-width="4" stroke-linecap="round"')}
<g class="night">${box(10, 30, 56, 34, 4, 'var(--glow)', 'opacity=".75"')}</g></g>`);

const computer = svg(230, 320, `
${contact(115, 312, 126, 12)}
${clay('m', box(0, 170, 230, 140, 16, 'var(--wood)'))}${clay('s', ...[186, 246].map(y => box(16, y, 198, 50, 10, pale('wood', 16))))}${clay('s', oval(115, 211, 7, 7, 'var(--sun)'), oval(115, 271, 7, 7, 'var(--sun)'))}
${clay('s', box(74, 140, 82, 30, 8, dark('cream', 14)))}
${clay('m', box(26, 0, 178, 146, 22, 'var(--cream)'))}${box(44, 18, 142, 100, 16, 'var(--shade-ink)')}
<g class="night">${box(44, 18, 142, 100, 16, '#1d5a48')}${path('M60 44h50M60 62h78M60 80h34', 'none', 'stroke="#8ff0b8" stroke-width="6" stroke-linecap="round"')}</g>
<g class="day">${path('M60 34L84 28', 'none', 'stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".25"')}</g>
${clay('s', oval(172, 131, 5, 5, 'var(--pop)'))}`);

const archive = svg(440, 240, `
${contact(220, 230, 232, 16)}
${clay('m', path('M10 92C10 26 50 6 110 6H330c60 0 100 20 100 86Z', 'var(--trunk)'))}
${clay('m', box(6, 88, 428, 142, 16, dark('trunk', 12)))}
${clay('s', path('M84 8h30v84H84ZM326 8h30v84h-30Z', 'var(--sun)'), box(84, 88, 30, 142, 4, 'var(--sun)'), box(326, 88, 30, 142, 4, 'var(--sun)'))}
${box(6, 84, 428, 12, 6, dark('trunk', 46))}
${clay('s', box(190, 70, 60, 58, 12, 'var(--sun)'))}${oval(220, 94, 7, 7, 'var(--shade-ink)')}${box(217, 96, 6, 18, 3, 'var(--shade-ink)')}
<g transform="rotate(-6 150 160)">${clay('s', box(134, 138, 40, 52, 5, 'var(--paper-raw)'))}${path('M142 152h24M142 162h24M142 172h14', 'none', 'stroke="var(--shade-ink)" stroke-width="3" opacity=".5"')}</g>
${clay('s', oval(20, 214, 10, 10, 'var(--sun)'), oval(420, 214, 10, 10, 'var(--sun)'), oval(20, 106, 10, 10, 'var(--sun)'), oval(420, 106, 10, 10, 'var(--sun)'))}`);

const web = svg(170, 150, `<g fill="none" stroke="var(--trim)" stroke-width="3" stroke-linecap="round" opacity=".7">
<path d="M0 0L150 24M0 0L112 104M0 0L30 140M0 0L70 10M52 9Q50 34 38 36Q24 46 11 52M100 16Q96 62 74 69Q46 90 21 98"/></g>`);

const beam = svg(520, 520, `<defs><linearGradient id="attic-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--glow)" stop-opacity=".55"/><stop offset="1" stop-color="var(--glow)" stop-opacity="0"/></linearGradient></defs>
<g class="day" filter="url(#blur-s)">${path('M190 0H330L520 520H60Z', 'url(#attic-beam)')}</g>`);

const mat = svg(700, 110, `
${clay('m', path('M50 6h600q12 0 18 9l30 74q6 15-10 15H12q-16 0-10-15L32 15q6-9 18-9Z', 'var(--rug)'))}
${path('M72 24h556M40 84h620', 'none', 'stroke="var(--fabric)" stroke-width="9" stroke-linecap="round"')}${path('M62 54h576', 'none', 'stroke="var(--pop)" stroke-width="12" stroke-linecap="round" stroke-dasharray="4 26"')}`);

export default { pieces: [
  { id: 'bulb-light', layer: 0, svg: bulbLight, land: [160, -104, 900, 800], port: [-89, -9, 420, 373] },
  { id: 'roof', layer: 0, svg: roof, land: [0, 0, 1600, 900], port: null },
  { id: 'roof-small', layer: 0, svg: smallRoof, land: null, port: [0, 0, 430, 400] },
  { id: 'door-right', layer: 0, svg: door(34, 'lit-left'), land: [1240, 286, 160, 440], port: [330, 296, 88, 242] },
  { id: 'window', layer: 0, svg: oculus, land: [690, 136, 220, 220], port: [152, 108, 126, 126] },
  { id: 'web', layer: 0, svg: web, land: [404, 88, 150, 132], port: null },
  { id: 'beam', layer: 1, svg: beam, land: [540, 330, 520, 520], port: [80, 210, 270, 270] },
  { id: 'cartons', layer: 1, svg: cartons, land: [270, 400, 300, 350], port: [6, 366, 150, 175] },
  { id: 'old-computer', layer: 1, svg: computer, land: [990, 420, 230, 320], port: [214, 384, 112, 156] },
  { id: 'mat', layer: 1, svg: mat, land: [450, 786, 700, 110], port: [-10, 752, 450, 71] },
  { id: 'memoji', layer: 1, svg: '<img alt="">', land: [685, 424, 230, 230], port: [135, 494, 160, 160] },
  { id: 'bulb', layer: 2, svg: bulb, land: [580, 90, 60, 230], port: [104, 60, 34, 130] },
  { id: 'archive', layer: 2, svg: archive, land: [580, 610, 440, 240], port: [75, 632, 280, 153] },
] };
