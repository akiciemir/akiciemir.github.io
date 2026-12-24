// Shared volumes: every shape inside a .clay-* group gets a lit edge and a shaded edge.
// dir 1 is light from the left (sun), -1 from the right (lamp).
const volume = (id, blur, dir) => `
<filter id="${id}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="${blur}" result="soft"/>
<feOffset in="soft" dx="${-dir * blur * 0.8}" dy="${-blur}"/>
<feComposite in="SourceAlpha" operator="out" result="low"/>
<feFlood class="clay-shade"/><feComposite in2="low" operator="in" result="shade"/>
<feOffset in="soft" dx="${dir * blur * 0.6}" dy="${blur * 0.7}"/>
<feComposite in="SourceAlpha" operator="out" result="high"/>
<feFlood class="clay-light"/><feComposite in2="high" operator="in" result="light"/>
<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/><feMergeNode in="light"/></feMerge>
</filter>`;

const SIZES = { s: 2.5, m: 7, l: 16 };

const radial = (id, color, stops) => `<radialGradient id="${id}">${stops
  .map(([at, alpha]) => `<stop offset="${at}" style="stop-color:${color};stop-opacity:${alpha}"/>`).join('')}</radialGradient>`;

// Ids used by more than one room live here: a hidden room cannot lend its own.
export const defs = `<svg class="clay-defs" width="0" height="0" aria-hidden="true"><style>
.clay-shade{flood-color:var(--shade)}
.clay-light{flood-color:var(--light)}
${Object.keys(SIZES).map(s => `.clay-${s}{filter:url(#clay-${s})}
[data-theme=night] .clay-${s}{filter:url(#clay-${s}-r)}
[data-theme=night] .lit-left .clay-${s}{filter:url(#clay-${s})}`).join('\n')}
</style><defs>
${Object.entries(SIZES).map(([s, blur]) => volume(`clay-${s}`, blur, 1) + volume(`clay-${s}-r`, blur, -1)).join('')}
<filter id="blur-s" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="blur-l" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="14"/></filter>
${radial('contact', 'var(--shadow)', [[0, 0.62], [0.55, 0.34], [1, 0]])}
${radial('pool', 'var(--glow)', [[0, 0.75], [0.1, 0.48], [0.17, 0.3], [0.4, 0.14], [0.7, 0.05], [1, 0]])}
<clipPath id="window-pane"><rect x="26" y="26" width="172" height="250" rx="20"/></clipPath>
<linearGradient id="window-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky)"/><stop offset="1" stop-color="var(--sky-low)"/></linearGradient>
</defs></svg>`;

export const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
export const clay = (size, ...shapes) => shapes.map(shape => `<g class="clay-${size}">${shape}</g>`).join('');
export const box = (x, y, w, h, r, fill, more = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
export const oval = (cx, cy, rx, ry, fill, more = '') =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`;
export const path = (d, fill, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
export const contact = (cx, cy, rx, ry) => oval(cx, cy, rx, ry, 'url(#contact)');

const mix = (color, other, percent) => `color-mix(in srgb, var(--${color}), ${other} ${percent}%)`;
export const dark = (color, percent = 22) => mix(color, 'var(--shade-ink)', percent);
export const pale = (color, percent = 22) => mix(color, 'var(--paper-raw)', percent);

export const arch = (x, y, w, h) =>
  `M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}Z`;

// Doors: knobX puts the knob on the side of the leaf that faces the room.
export const door = (knobX, light = '') => svg(160, 440, `<g class="${light}">
${contact(80, 438, 96, 12)}
${clay('m', path(arch(0, 0, 160, 436), 'var(--trim)'))}
${path(arch(15, 15, 130, 421), 'var(--glow)')}
<g class="door-leaf">
${clay('m', path(arch(15, 15, 130, 421), 'var(--door)'))}
${clay('s',
    path(arch(35, 38, 90, 158), dark('door', 10)),
    box(35, 222, 90, 186, 18, dark('door', 10)))}
${clay('s',
    path(arch(43, 47, 74, 141), 'var(--door)'),
    box(43, 231, 74, 168, 13, 'var(--door)'))}
${contact(knobX + 3, 222, 15, 13)}
${clay('s', oval(knobX, 214, 10, 10, 'var(--sun)'))}
</g></g>`);

const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${clay('s',
  path('M12 40a16 16 0 0 1 3-31a24 24 0 0 1 44-2a18 18 0 0 1 27 13a11 11 0 0 1-1 20Z', '#fff'))}</g>`;

const star = (x, y, r) => oval(x, y, r, r, 'var(--ink)');

const roofs = `${path('M0 260V212l26-20 26 20v-12h34v-22h30v34l24-18 26 18v-8h40v70Z', 'var(--town)')}
<g class="night" fill="var(--glow)">${[[18, 222], [32, 222], [62, 212], [94, 192], [94, 212], [136, 214], [180, 218], [180, 234]]
  .map(([x, y]) => box(x, y, 7, 9, 2, 'var(--glow)')).join('')}</g>`;

const cloth = 'M0 6c10-8 46-8 56 0c2 90-6 170 0 292c-10 8-46 8-56 0c-4-110 2-190 0-292Z';
const folds = [12, 27, 42].map(x => path(`M${x} 4c4 90-4 190 0 296c-7 0-9-296 0-296Z`, dark('curtain', 26), 'opacity=".55"')).join('');
const curtain = `<g class="curtain">${clay('m', path(cloth, 'var(--curtain)'))}${folds}</g>`;

export const windowArt = svg(224, 330, `
<g filter="url(#blur-l)" opacity=".35">${box(18, 24, 200, 284, 26, 'var(--shadow)')}</g>
${clay('m', box(10, 10, 204, 280, 32, 'var(--trim)'))}
<g clip-path="url(#window-pane)">
${box(26, 26, 172, 260, 0, 'url(#window-sky)')}
<g class="day">${oval(140, 84, 64, 64, 'url(#pool)')}${clay('s', oval(140, 84, 23, 23, 'var(--glow)'))}${cloud(48, 116, 0.8)}${cloud(120, 150, 0.6)}</g>
<g class="night">${oval(136, 82, 70, 70, 'url(#pool)', 'opacity=".35"')}${clay('s', path('M142 52a30 30 0 1 0 25 44a25 25 0 0 1-25-44Z', '#fdf0c8'))}
${[[74, 58, 2], [96, 104, 1.6], [70, 136, 1.4], [112, 150, 1.8], [158, 140, 1.5], [152, 48, 1.3], [90, 172, 1.3]].map(s => star(...s)).join('')}</g>
<g transform="translate(26 22)">${roofs}</g>
</g>
${clay('s', box(107, 24, 10, 254, 5, 'var(--trim)'), box(24, 140, 176, 10, 5, 'var(--trim)'))}
${clay('s', path('M-2 6h228', 'none', 'stroke="var(--wood)" stroke-width="9" stroke-linecap="round"'))}
${clay('s', oval(-6, 6, 9, 9, 'var(--wood)'), oval(230, 6, 9, 9, 'var(--wood)'))}
<g transform="translate(-4 4)">${curtain}</g>
<g transform="translate(228 4) scale(-1 1)">${curtain}</g>
${clay('s', box(-8, 288, 240, 20, 10, 'var(--trim)'))}`);

export const book = (x, base, w, h, color, tilt = 0) =>
  `<g transform="rotate(${tilt} ${x + w} ${base})">${clay('s', box(x, base - h, w, h, 5, color))}${box(x + 4, base - h + 14, w - 8, 5, 2, 'var(--paper-raw)', 'opacity=".55"')}</g>`;

// A row of books or boxes standing on base: [width, height, color, tilt].
export const row = (x, base, list) => list.map(([w, h, color, tilt = 0]) => {
  const one = book(x, base, w, h, `var(--${color})`, tilt);
  x += w + 1;
  return one;
}).join('');

export const leaf = (x, y, angle, s, color = 'var(--leaf)') => `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">
${clay('m', path('M0 0C-44-26-46-96 0-138C46-96 44-26 0 0Z', color))}${path('M-1.5-6C-2-50-1-90 0-124C1-90 2-50 1.5-6Z', dark('leaf', 34), 'opacity=".55"')}</g>`;
