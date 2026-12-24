// What an item shows. An item with an empty list is left out.
const CONTENT = { panel: 'entries', player: 'tracks', shelf: 'books' };
const filled = item => !(item.opens in CONTENT) || item[CONTENT[item.opens]].length > 0;

export const visibleRooms = rooms => rooms
  .map(room => ({ ...room, items: room.items.filter(filled) }))
  .filter(room => room.items.length);

const place = (rooms, id) => rooms.findIndex(room => room.id === id);

export const neighbour = (rooms, id, dir) => rooms[place(rooms, id) + dir] ?? null;

// Every direction is -1 for the room on the left, 1 for the room on the right and 0 for no move.
export const direction = (rooms, from, to) => Math.sign(place(rooms, to) - place(rooms, from));

export const swipeDir = (dx, dy) => (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) ? -Math.sign(dx) : 0);

export function wheelDir(dx, dy) {
  const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
  return Math.abs(delta) >= 18 ? Math.sign(delta) : 0;
}

export function parseHash(hash, rooms) {
  if (hash === '#projects') return { room: 'study', open: 'laptop' };
  const room = rooms.find(r => '#' + r.id === hash);
  return { room: room ? room.id : 'living', open: null };
}

export const counter = (index, total) =>
  `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;

export function sceneScale(w, h) {
  const portrait = w <= 820 && h > w;
  return { portrait, scale: portrait ? Math.min(w / 430, h / 860) : Math.min(h / 900, w / 1200) };
}
