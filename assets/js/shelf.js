import { play, sleep } from './motion.js';
import { box, clay, oval, path, svg } from './rooms/clay.js';

const THICK = 58; // px, same as --thick in the styles
const line = (d, w = 6) => path(d, 'none', `stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);

const ICONS = {
  eye: `${clay('s', path('M10 60Q60 10 110 60Q60 110 10 60Z', 'var(--paper-raw)'))}${clay('s', oval(60, 60, 21, 21, 'var(--shade-ink)'))}${oval(67, 53, 6, 6, '#fff')}`,
  closed: `${line('M12 52Q60 96 108 52', 9)}${line('M24 74L14 88M46 84L40 102M74 84L80 102M96 74L106 88', 7)}`,
  dial: `${clay('s', oval(60, 60, 50, 50, 'var(--paper-raw)'))}${line('M60 18v10M60 92v10M18 60h10M92 60h10M30 30l7 7M83 83l7 7M90 30l-7 7M37 83l-7 7', 5)}${clay('s', oval(60, 60, 22, 22, 'var(--pop)'))}${line('M60 60V44', 6)}`,
  dice: `<g transform="rotate(-12 42 62)">${clay('s', box(12, 34, 58, 58, 12, 'var(--paper-raw)'))}${[[28, 50], [54, 50], [41, 63], [28, 76], [54, 76]].map(([x, y]) => oval(x, y, 5, 5, 'var(--shade-ink)')).join('')}</g><g transform="rotate(14 84 42)">${clay('s', box(62, 14, 46, 46, 10, 'var(--pop)'))}${oval(76, 28, 4.5, 4.5, '#fff')}${oval(94, 46, 4.5, 4.5, '#fff')}</g>`,
  lock: `${clay('s', path('M36 56V38a24 24 0 0 1 48 0v18', 'none', 'stroke="var(--metal)" stroke-width="12"'), box(20, 52, 80, 58, 13, 'var(--sun)'))}${oval(60, 76, 8, 8, 'var(--shade-ink)')}${box(57, 78, 6, 18, 3, 'var(--shade-ink)')}`,
  train: `${clay('s', box(18, 30, 62, 52, 9, 'var(--pop)'), box(72, 46, 36, 36, 9, 'var(--metal)'), box(84, 22, 14, 28, 4, 'var(--shade-ink)'))}${box(28, 40, 18, 18, 4, 'var(--glow)')}${box(52, 40, 18, 18, 4, 'var(--glow)')}${clay('s', oval(34, 90, 13, 13, 'var(--sun)'), oval(64, 90, 13, 13, 'var(--sun)'), oval(94, 90, 13, 13, 'var(--sun)'))}${line('M8 108h104', 5)}`,
  mill: `${clay('s', path('M44 112l8-58h16l8 58Z', 'var(--trim)'), path('M46 56q14-24 28 0Z', 'var(--pop)'))}<g transform="rotate(20 60 50)">${clay('s', ...[0, 90, 180, 270].map(a => `<g transform="rotate(${a} 60 50)">${box(56, 2, 15, 42, 3, 'var(--wood)')}</g>`))}</g>${oval(60, 50, 6, 6, 'var(--shade-ink)')}`,
  stage: `${box(16, 20, 88, 84, 4, 'var(--shade-ink)')}${clay('s', path('M12 14h40q2 46-26 92H12Z', 'var(--pop)'), path('M108 14H68q-2 46 26 92h14Z', 'var(--pop)'), box(8, 8, 104, 14, 6, 'var(--sun)'))}${oval(60, 96, 20, 6, 'var(--glow)', 'opacity=".8"')}`,
  lens: `${line('M78 78l30 30', 14)}${clay('s', oval(50, 50, 38, 38, 'var(--sun)'))}${oval(50, 50, 27, 27, 'var(--sky-low)')}${path('M34 44a18 18 0 0 1 14-12', 'none', 'stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"')}`,
};

export function createShelf({ onClose }) {
  const root = document.getElementById('shelf');
  const find = selector => root.querySelector(selector);
  const row = find('.row');
  let books = [];
  let shown = null;
  let index = 0;
  let opened = false;
  let visit = 0;

  function book({ title, author, color, icon }, i) {
    const el = document.createElement('div');
    el.className = `book-3d ${color}`;
    for (const side of ['spine', 'cover', 'back']) {
      const face = document.createElement('div');
      face.className = side === 'spine' && title.length > 20 ? 'spine long' : side;
      if (side !== 'back') {
        const name = document.createElement('b');
        name.textContent = title;
        const by = document.createElement('span');
        by.textContent = author;
        face.append(name, by);
      }
      if (side === 'cover') face.children[0].after(art(icon));
      el.append(face);
    }
    el.addEventListener('click', () => go(i));
    return el;
  }

  function art(icon) {
    const el = document.createElement('div');
    el.className = 'art';
    el.innerHTML = svg(120, 120, ICONS[icon]);
    return el;
  }

  // The open book turns its cover, the others stand with their spines out and lean away.
  function arrange() {
    const scale = Math.min(1.25, innerWidth / 460, (innerHeight - 190) / 400);
    row.style.setProperty('--fit', scale);
    [...row.children].forEach((el, i) => {
      const r = i - index;
      const far = Math.abs(r);
      const side = Math.sign(r);
      const x = r ? side * (182 + (far - 1) * (THICK + 14) - far * far * 1.5) : 0;
      el.style.transform = `translate3d(${x}px,0,${r ? -70 - far * 34 : 60}px) rotateY(${r ? side * -22 : -90}deg)`;
      el.style.zIndex = 50 - far;
      el.style.setProperty('--dim', Math.min(.5, far * .07));
      el.classList.toggle('on', !r);
    });
  }

  function go(i) {
    index = Math.max(0, Math.min(books.length - 1, i));
    arrange();
    const { title, author, original } = books[index];
    find('h2').textContent = title;
    find('.by').textContent = original ? `${author} · ${original}` : author;
    find('.count').textContent = `${index + 1} / ${books.length}`;
    find('.prev-page').setAttribute('aria-disabled', index === 0);
    find('.next-page').setAttribute('aria-disabled', index === books.length - 1);
  }

  function open(list) {
    if (opened) return;
    opened = true;
    visit++;
    if (shown !== list) {
      shown = books = list;
      row.replaceChildren(...books.map(book));
      index = 0;
    }
    root.hidden = root.inert = false;
    go(index);
    play(root, [{ opacity: 0 }, { opacity: 1 }], { duration: 350 });
    play(row, [{ transform: 'translateY(60px) scale(.8)' }, { transform: 'none' }], { duration: 600 });
    root.focus({ preventScroll: true });
  }

  async function close() {
    if (!opened) return;
    opened = false;
    const mine = ++visit;
    root.inert = true;
    play(root, [{ opacity: 1 }, { opacity: 0 }], { duration: 250 });
    await sleep(250);
    if (mine === visit) root.hidden = true;
  }

  find('.prev-page').addEventListener('click', () => go(index - 1));
  find('.next-page').addEventListener('click', () => go(index + 1));
  find('.close').addEventListener('click', onClose);
  find('.scrim').addEventListener('click', onClose);
  addEventListener('resize', () => { if (opened) arrange(); });

  return { open, close, turn: dir => { if (opened) go(index + dir); }, isOpen: () => opened };
}
