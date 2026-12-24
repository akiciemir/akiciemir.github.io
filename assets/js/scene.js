import { ROOMS } from './content.js';
import { neighbour, sceneScale } from './house.js';
import { defs } from './rooms/clay.js';

const ITEM_IDS = new Set(ROOMS.flatMap(room => room.items.map(item => item.id)));
const DOORS = { 'door-left': -1, 'door-right': 1 };
const MOVE = 450;
const SEEN = { opacity: 1, transform: 'none' };
const AT_DOOR = { opacity: 0, transform: 'scale(1.35)' };

export function createScene(root, { rooms, art, onItem, onDoor, onEnter }) {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  root.innerHTML = defs;
  const stage = document.createElement('section');
  stage.className = 'scene';
  stage.tabIndex = -1;
  root.append(stage);

  // One element for every room, so its listeners and pose survive a room change.
  const memoji = document.createElement('button');
  memoji.type = 'button';
  memoji.setAttribute('aria-label', 'Emir');

  let room = null;
  let portrait = null;
  let shown = [];
  let next = null;
  let timer;
  let move;

  // Text and action of a clickable piece; null means the piece is decoration.
  function control(id) {
    if (id === 'window') {
      return { label: () => `switch to ${theme.get() === 'day' ? 'night' : 'day'}`, press: () => theme.toggle() };
    }
    if (id in DOORS) {
      const beyond = neighbour(rooms, room.id, DOORS[id]);
      return { label: () => beyond.name, press: () => onDoor(beyond) };
    }
    const item = room.items.find(i => i.id === id);
    return item ? { label: () => item.label, press: el => onItem(item, el) } : null;
  }

  function hasPlace(piece) {
    if (piece.id in DOORS) return neighbour(rooms, room.id, DOORS[piece.id]) !== null;
    return !ITEM_IDS.has(piece.id) || room.items.some(i => i.id === piece.id);
  }

  function build(piece, order) {
    const action = control(piece.id);
    const el = piece.id === 'memoji' ? memoji
      : document.createElement(action ? 'button' : piece.id === 'wordmark' ? 'h1' : 'div');
    el.className = 'piece';
    el.dataset.piece = piece.id;
    el.dataset.layer = piece.layer;
    el.style.zIndex = piece.layer * 100 + order + 1;
    if (el !== memoji || !el.firstChild) el.innerHTML = piece.svg;
    if (action) {
      const label = document.createElement('span');
      label.className = 'label';
      label.textContent = action.label();
      el.append(label);
      el.type = 'button';
      el.addEventListener('click', () => action.press(el));
    } else if (el !== memoji && piece.id !== 'wordmark') {
      el.setAttribute('aria-hidden', 'true');
    }
    return { piece, el, action };
  }

  function layout() {
    const fit = sceneScale(root.clientWidth, root.clientHeight);
    root.style.setProperty('--s', fit.scale);
    if (fit.portrait === portrait) return;
    portrait = fit.portrait;
    root.classList.toggle('portrait', portrait);

    const side = portrait ? 'port' : 'land';
    for (const { piece, el } of shown) {
      const rect = piece[side];
      el.hidden = !rect;
      if (rect) ['--x', '--y', '--w', '--h'].forEach((name, i) => el.style.setProperty(name, rect[i]));
    }
    // DOM order is the tab order, so it follows the room from left to right.
    // Moving an element drops its focus, so it is given back.
    const left = ({ piece }) => piece[side]?.[0] ?? 0;
    const focused = stage.contains(document.activeElement) ? document.activeElement : null;
    stage.append(...[...shown].sort((a, b) => left(a) - left(b)).map(({ el }) => el));
    focused?.focus({ preventScroll: true });
  }

  function draw(roomId) {
    next = null;
    room = rooms.find(r => r.id === roomId);
    root.dataset.room = roomId;
    stage.setAttribute('aria-label', room.name);
    stage.inert = false;
    shown = art[roomId].pieces.filter(hasPlace).map(build);
    stage.replaceChildren();
    portrait = null;
    layout();
    onEnter(room);
  }

  // Zooms around the door on the given side of the room that is on screen.
  function camera(side, from, to, easing) {
    const door = el(side < 0 ? 'door-left' : 'door-right')?.getBoundingClientRect();
    root.style.transformOrigin = door ? `${door.x + door.width / 2}px ${door.y + door.height / 2}px` : '';
    return root.animate([from, to], { duration: MOVE, easing, fill: to === AT_DOOR ? 'forwards' : 'backwards' });
  }

  // dir is the side the visitor leaves through. A move that is still running is finished first.
  function show(roomId, dir = 0) {
    clearTimeout(timer);
    move?.cancel();
    if (next) draw(next);
    if (!dir || still.matches) {
      draw(roomId);
      return;
    }
    next = roomId;
    stage.inert = true;
    move = camera(dir, SEEN, AT_DOOR, 'cubic-bezier(.5,0,.9,.5)');
    timer = setTimeout(() => {
      const start = move.startTime;
      move.cancel();
      draw(roomId);
      move = camera(-dir, AT_DOOR, SEEN, 'cubic-bezier(.1,.5,.4,1)');
      // Drawing time is taken from the second half, so the whole move stays inside 900 ms.
      move.startTime = start + MOVE;
    }, MOVE);
  }

  const el = id => shown.find(({ piece }) => piece.id === id)?.el ?? null;

  addEventListener('resize', layout);
  document.addEventListener('themechange', () => {
    for (const { el, action } of shown) if (action) el.querySelector('.label').textContent = action.label();
  });
  addEventListener('pointermove', e => root.style.setProperty('--look', (e.clientX / innerWidth) * 2 - 1));

  return {
    show,
    current: () => room?.id ?? null,
    focus: () => stage.focus({ preventScroll: true }),
    el,
  };
}
