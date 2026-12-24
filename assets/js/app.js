import { PROJECTS, ROOMS } from './content.js';
import { direction, neighbour, parseHash, swipeDir, visibleRooms, wheelDir } from './house.js';
import { createScene } from './scene.js';
import { createMemoji } from './memoji.js';
import { createLaptop } from './laptop.js';
import { createNotebook } from './notebook.js';
import { closePanel, isPanelOpen, openPanel } from './panel.js';
import { clay, oval, path, svg } from './rooms/clay.js';
import living from './rooms/living.js';
import study from './rooms/study.js';
import kitchen from './rooms/kitchen.js';

const WHEEL_LOCK = 900;
const SIDES = { ArrowLeft: -1, ArrowRight: 1 };
const PAGES = { ArrowUp: -1, PageUp: -1, ArrowDown: 1, PageDown: 1 };

const art = { living, study, kitchen };
const rooms = visibleRooms(ROOMS).filter(room => room.id in art);
const house = document.getElementById('house');
const menu = document.getElementById('menu');
const live = document.getElementById('live');

let at = null;
let memoji = null;
let opener = null;

function go(hash) {
  location.hash = hash;
}

const scene = createScene(house, {
  rooms,
  art,
  onItem(item, el) {
    if (item.opens === 'laptop') go('#projects');
    if (item.opens === 'panel') openPanel(item);
    if (item.opens === 'notebook') {
      opener = el;
      notebook.open(el);
      cover();
    }
  },
  onDoor(room) { go('#' + room.id); },
  onEnter(room) {
    if (memoji) {
      live.textContent = room.name;
      scene.focus();
    } else {
      memoji = createMemoji(scene.el('memoji'));
    }
    memoji.enter(room);
  },
});

const laptop = createLaptop(PROJECTS, { onClose: () => go('#study') });
const notebook = createNotebook({ onClose: closeNotebook });

// Nothing behind an open view takes focus or clicks.
function cover() {
  house.inert = menu.inert = laptop.isOpen() || notebook.isOpen();
}

function closeNotebook() {
  if (!notebook.isOpen()) return;
  notebook.close();
  cover();
  opener.focus({ preventScroll: true });
}

const links = [
  ...rooms.map(room => ({ href: '#' + room.id, text: room.name })),
  { href: '#projects', text: 'projects' },
  { href: 'https://github.com/akiciemir', text: 'github' },
].map(({ href, text }) => {
  const link = document.createElement('a');
  link.href = href;
  link.textContent = text;
  return link;
});
const light = document.createElement('button');
light.type = 'button';
// Shows what a press brings: the moon by day, the sun at night.
light.innerHTML = svg(32, 32, `<g class="day">${clay('s', path('M19 3a13 13 0 1 0 10 18a11 11 0 0 1-10-18Z', 'var(--fabric)'))}</g>
<g class="night">${clay('s', oval(16, 16, 11, 11, 'var(--glow)'))}</g>`);
light.addEventListener('click', () => theme.toggle());
menu.append(...links, light);

function nameLight() {
  light.setAttribute('aria-label', `switch to ${theme.get() === 'day' ? 'night' : 'day'}`);
}
nameLight();
document.addEventListener('themechange', nameLight);

function update() {
  const { room, open } = parseHash(location.hash, rooms);
  closeNotebook();
  closePanel();
  const left = open !== 'laptop' && laptop.isOpen();
  if (open === 'laptop') laptop.open();
  else laptop.close();
  cover();
  if (room === at) {
    if (left) scene.el('laptop').focus({ preventScroll: true });
    return;
  }
  const dir = at ? direction(rooms, at, room) : 0;
  at = room;
  for (const link of links) {
    if (link.getAttribute('href') === '#' + room) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  scene.show(room, dir);
}
addEventListener('hashchange', update);
update();

// Answers whether there is something on that side.
function step(dir) {
  if (isPanelOpen()) return false;
  if (laptop.isOpen()) laptop.step(dir);
  if (notebook.isOpen()) notebook.turn(dir);
  if (house.inert) return true;
  const room = neighbour(rooms, at, dir);
  if (room) go('#' + room.id);
  return room !== null;
}

const modified = e => e.ctrlKey || e.altKey || e.metaKey || e.shiftKey;

addEventListener('keydown', e => {
  if (modified(e) || e.target.closest?.('input,select,textarea,[contenteditable]')) return;
  if (e.key === 'Escape') {
    if (laptop.isOpen()) go('#study');
    closeNotebook();
  }
  const dir = SIDES[e.key] ?? (house.inert && PAGES[e.key]);
  if (dir) step(dir);
});

let lockedUntil = 0;
addEventListener('wheel', e => {
  if (modified(e) || Date.now() < lockedUntil) return;
  const dir = wheelDir(e.deltaX, e.deltaY);
  if (dir && step(dir)) lockedUntil = Date.now() + WHEEL_LOCK;
}, { passive: true });

let finger = null;
addEventListener('touchstart', e => {
  finger = e.touches.length === 1 && visualViewport.scale < 1.01 ? e.touches[0] : null;
}, { passive: true });
addEventListener('touchend', e => {
  if (!finger) return;
  const { clientX, clientY } = e.changedTouches[0];
  const dir = swipeDir(clientX - finger.clientX, clientY - finger.clientY);
  finger = null;
  if (!dir) return;
  if (e.cancelable) e.preventDefault(); // keeps the swipe from pressing the piece under the finger
  step(dir);
});
