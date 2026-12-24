import { PROJECTS, ROOMS } from './content.js';
import { direction, neighbour, parseHash, swipeDir, visibleRooms, wheelDir } from './house.js';
import { createScene } from './scene.js';
import { createMemoji } from './memoji.js';
import { createLaptop } from './laptop.js';
import { createNotebook } from './notebook.js';
import { createPlayer } from './player.js';
import { createShelf } from './shelf.js';
import { closePanel, isPanelOpen, openPanel } from './panel.js';
import { clay, oval, path, svg } from './rooms/clay.js';

const WHEEL_LOCK = 900;
const SIDES = { ArrowLeft: -1, ArrowRight: 1 };
const PAGES = { ArrowUp: -1, PageUp: -1, ArrowDown: 1, PageDown: 1 };

const rooms = visibleRooms(ROOMS);
const art = {};
async function load(id) {
  art[id] ??= (await import(`./rooms/${id}.js`)).default;
}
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
    if (item.opens === 'player') player.open(item.tracks);
    if (item.opens === 'notebook' || item.opens === 'shelf') {
      opener = el;
      if (item.opens === 'shelf') shelf.open(item.books);
      else notebook.open(el);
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
const notebook = createNotebook({ onClose: closeBook });
const shelf = createShelf({ onClose: closeBook });
const player = createPlayer();

// Nothing behind an open view takes focus or clicks.
function cover() {
  house.inert = menu.inert = laptop.isOpen() || notebook.isOpen() || shelf.isOpen();
}

function closeBook() {
  if (!notebook.isOpen() && !shelf.isOpen()) return;
  notebook.close();
  shelf.close();
  cover();
  opener.focus({ preventScroll: true });
}

function link(href, text) {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = text;
  return a;
}
const strip = document.createElement('div');
strip.className = 'rooms';
strip.append(...rooms.map(room => link('#' + room.id, room.name)));
const light = document.createElement('button');
light.type = 'button';
// Shows what a press brings: the moon by day, the sun at night.
light.innerHTML = svg(32, 32, `<g class="day">${clay('s', path('M19 3a13 13 0 1 0 10 18a11 11 0 0 1-10-18Z', 'var(--fabric)'))}</g>
<g class="night">${clay('s', oval(16, 16, 11, 11, 'var(--glow)'))}</g>`);
light.addEventListener('click', () => theme.toggle());
menu.append(strip, link('#projects', 'projects'), link('https://github.com/akiciemir', 'github'), light);

function nameLight() {
  light.setAttribute('aria-label', `switch to ${theme.get() === 'day' ? 'night' : 'day'}`);
}
nameLight();
document.addEventListener('themechange', nameLight);

async function update() {
  const { room, open } = parseHash(location.hash, rooms);
  if (!art[room]) {
    const { hash } = location;
    await load(room);
    if (hash !== location.hash) return; // a newer change draws its own room
  }
  closeBook();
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
  for (const a of strip.children) {
    if (a.getAttribute('href') !== '#' + room) a.removeAttribute('aria-current');
    else {
      a.setAttribute('aria-current', 'page');
      strip.scrollLeft = a.offsetLeft - (strip.clientWidth - a.offsetWidth) / 2;
    }
  }
  scene.show(room, dir);
}
addEventListener('hashchange', update);
await update();
for (const { id } of rooms) load(id); // the other rooms wait for the first one

// Answers whether there is something on that side.
function step(dir) {
  if (isPanelOpen()) return false;
  if (laptop.isOpen()) laptop.step(dir);
  notebook.turn(dir);
  shelf.turn(dir);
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
    closeBook();
  }
  const dir = SIDES[e.key] ?? (house.inert && PAGES[e.key]);
  if (dir) step(dir);
});

let lockedUntil = 0;
addEventListener('wheel', e => {
  if (modified(e) || Date.now() < lockedUntil || strip.contains(e.target)) return;
  const dir = wheelDir(e.deltaX, e.deltaY);
  if (dir && step(dir)) lockedUntil = Date.now() + WHEEL_LOCK;
}, { passive: true });

let finger = null;
addEventListener('touchstart', e => {
  finger = e.touches.length === 1 && visualViewport.scale < 1.01 && !strip.contains(e.target) ? e.touches[0] : null;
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
