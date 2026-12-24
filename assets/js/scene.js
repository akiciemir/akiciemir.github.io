import { ROOMS } from './content.js';
import { neighbour, sceneScale } from './house.js';
import { defs } from './rooms/clay.js';

const ITEM_IDS = new Set(ROOMS.flatMap(room => room.items.map(item => item.id)));
const DOORS = { 'door-left': -1, 'door-right': 1 };
const MOVE = 450;
const DEPTH = [3, 8, 14]; // how far a layer shifts with the pointer, in px
const SEEN = { opacity: 1, transform: 'none' };
const AT_DOOR = { opacity: 0, transform: 'scale(1.35)' };

export function createScene(root, { rooms, art, onItem, onDoor, onEnter }) {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  root.innerHTML = defs;

  // One element for every room, so its listeners and pose survive a room change.
  const memoji = document.createElement('button');
  memoji.type = 'button';
  memoji.setAttribute('aria-label', 'Emir');

  const views = new Map(); // rooms that were drawn once are kept, hidden
  let view = null; // the room on screen
  let next = null; // the room a running move leads to
  let portrait = null;
  let look = 0;
  let frame = 0;
  let timer;
  let moves = [];

  // Text and action of a clickable piece; null means the piece is decoration.
  function control(id, room) {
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

  function hasPlace(piece, room) {
    if (piece.id in DOORS) return neighbour(rooms, room.id, DOORS[piece.id]) !== null;
    return !ITEM_IDS.has(piece.id) || room.items.some(i => i.id === piece.id);
  }

  // A piece may give its place on one side to a door, when the room has that door.
  function spot(piece, side, room) {
    const door = piece.yields?.[side];
    return door && neighbour(rooms, room.id, DOORS[door]) ? null : piece[side];
  }

  function build(piece, order, room) {
    const action = control(piece.id, room);
    if (piece.id === 'memoji') {
      if (!memoji.firstChild) memoji.innerHTML = piece.svg;
      return { piece, el: memoji, order, action };
    }
    const el = document.createElement(action ? 'button' : piece.id === 'wordmark' ? 'h1' : 'div');
    el.innerHTML = piece.svg;
    if (action) {
      const label = document.createElement('span');
      label.className = 'label';
      label.textContent = action.label();
      el.append(label);
      el.type = 'button';
      el.addEventListener('click', () => { if (!next) action.press(el); });
    } else if (piece.id !== 'wordmark') {
      el.setAttribute('aria-hidden', 'true');
    }
    return { piece, el, order, action };
  }

  function dress({ piece, el, order }) {
    el.className = 'piece';
    el.dataset.piece = piece.id;
    el.style.zIndex = piece.layer * 100 + order + 1;
  }

  function make(roomId) {
    if (views.has(roomId)) return views.get(roomId);
    const room = rooms.find(r => r.id === roomId);
    const el = document.createElement('div');
    el.className = 'room';
    el.dataset.room = roomId;
    el.hidden = true;
    const stage = document.createElement('section');
    stage.className = 'scene';
    stage.tabIndex = -1;
    stage.setAttribute('aria-label', room.name);
    const shown = art[roomId].pieces.filter(piece => hasPlace(piece, room)).map((piece, order) => build(piece, order, room));
    shown.filter(({ el }) => el !== memoji).forEach(dress);
    el.append(stage);
    root.append(el);
    const made = { room, el, stage, shown };
    views.set(roomId, made);
    return made;
  }

  // Puts the pieces in place. The memoji stays with the room on screen.
  function arrange({ room, stage, shown }, withMemoji) {
    const side = portrait ? 'port' : 'land';
    const mine = withMemoji ? shown : shown.filter(({ el }) => el !== memoji);
    for (const { piece, el } of mine) {
      const rect = spot(piece, side, room);
      el.hidden = !rect;
      if (rect) ['--x', '--y', '--w', '--h'].forEach((name, i) => el.style.setProperty(name, rect[i]));
      el.style.translate = pointer.matches ? `${-look * DEPTH[piece.layer]}px` : '';
    }
    // DOM order is the tab order, so it follows the room from left to right.
    // Moving an element drops its focus, so only those out of order move and focus is given back.
    const left = ({ piece }) => piece[side]?.[0] ?? 0;
    const focused = stage.contains(document.activeElement) ? document.activeElement : null;
    [...mine].sort((a, b) => left(a) - left(b)).forEach(({ el }, i) => {
      if (stage.children[i] !== el) stage.insertBefore(el, stage.children[i] ?? null);
    });
    if (focused && focused !== document.activeElement) focused.focus({ preventScroll: true });
  }

  function layout() {
    const fit = sceneScale(root.clientWidth, root.clientHeight);
    root.style.setProperty('--s', fit.scale);
    if (fit.portrait === portrait) return;
    portrait = fit.portrait;
    root.classList.toggle('portrait', portrait);
    if (view) arrange(view, true);
  }

  // Makes the room the current one.
  function enter(roomId) {
    next = null;
    const old = view;
    view = make(roomId);
    root.dataset.room = roomId;
    view.shown.filter(({ el }) => el === memoji).forEach(dress);
    if (portrait === null) layout();
    else arrange(view, true);
    view.el.hidden = false;
    if (old && old !== view) old.el.hidden = true;
    onEnter(view.room);
  }

  // Set on each piece: a variable on the root would restyle every shape in the room.
  function shift() {
    frame = 0;
    for (const { piece, el } of view.shown) el.style.translate = `${-look * DEPTH[piece.layer]}px`;
  }

  // Zooms a room around its door on the given side.
  function camera({ el, shown }, side, frames, options) {
    const door = shown.find(({ piece }) => DOORS[piece.id] === side)?.el.getBoundingClientRect();
    const box = el.getBoundingClientRect();
    el.style.transformOrigin = door ? `${door.x - box.x + door.width / 2}px ${door.y - box.y + door.height / 2}px` : '';
    const move = el.animate(frames, { duration: MOVE, ...options });
    moves.push(move);
    return move;
  }

  function settle() {
    clearTimeout(timer);
    moves.forEach(move => move.cancel());
    moves = [];
  }

  // dir is the side the visitor leaves through. A move that is still running is finished first.
  function show(roomId, dir = 0) {
    settle();
    if (next) enter(next);
    if (!dir || still.matches) {
      enter(roomId);
      return;
    }
    next = roomId;
    const out = camera(view, dir, [SEEN, AT_DOOR], { easing: 'cubic-bezier(.5,0,.9,.5)', fill: 'forwards' });
    // Both halves run without the main thread, so the next room is drawn behind the first half.
    out.ready.then(() => {
      timer = setTimeout(() => {
        const coming = make(roomId);
        arrange(coming, false);
        coming.el.hidden = false;
        camera(coming, -dir, [AT_DOOR, SEEN], { easing: 'cubic-bezier(.1,.5,.4,1)', delay: MOVE, fill: 'backwards' }).startTime = out.startTime;
        timer = setTimeout(() => enter(roomId), out.startTime + MOVE - document.timeline.currentTime);
      }, 30);
    }, () => {}); // cancelled by a newer move
  }

  const el = id => view?.shown.find(({ piece }) => piece.id === id)?.el ?? null;

  addEventListener('resize', layout);
  document.addEventListener('themechange', () => {
    for (const { shown } of views.values()) {
      for (const { el, action } of shown) if (action) el.querySelector('.label').textContent = action.label();
    }
  });
  addEventListener('pointermove', e => {
    look = (e.clientX / innerWidth) * 2 - 1;
    if (pointer.matches && !root.inert) frame ||= requestAnimationFrame(shift);
  });

  return {
    show,
    current: () => view?.room.id ?? null,
    focus: () => view.stage.focus({ preventScroll: true }),
    el,
  };
}
