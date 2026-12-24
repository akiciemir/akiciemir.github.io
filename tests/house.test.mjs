import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, ROOMS } from '../assets/js/content.js';
import { visibleRooms, neighbour, parseHash, counter, sceneScale, direction, swipeDir, wheelDir } from '../assets/js/house.js';
import { poseFor } from '../assets/js/memoji.js';

const rooms = visibleRooms(ROOMS);
const byId = (list, id) => list.find(r => r.id === id);
const bare = structuredClone(ROOMS);
for (const id of ['attic', 'library', 'kitchen', 'workshop', 'balcony']) {
  for (const item of byId(bare, id).items) Object.assign(item, { opens: 'panel', entries: [] });
}
const few = visibleRooms(bare);

test('empty items and rooms disappear', () => {
  assert.deepEqual(few.map(r => r.id), ['study', 'living']);
  assert.deepEqual(few[1].items.map(i => i.id), ['notebook', 'phone']);
  assert.equal(ROOMS.length, 7);
});
test('a room appears once one item has content', () => {
  const one = structuredClone(bare);
  byId(one, 'kitchen').items[0].entries = [{ text: 'x' }];
  assert.deepEqual(visibleRooms(one)[2].items.map(i => i.id), ['fridge']);
});
test('a shelf without books and a player without songs stay hidden', () => {
  const items = [{ id: 'a', opens: 'shelf', books: [] }, { id: 'b', opens: 'player', tracks: [] }, { id: 'c', opens: 'player', tracks: [{}] }];
  assert.deepEqual(visibleRooms([{ id: 'x', items }])[0].items.map(i => i.id), ['c']);
});
test('neighbours stop at the ends', () => {
  assert.equal(neighbour(few, 'living', -1).id, 'study');
  assert.equal(neighbour(few, 'living', 1), null);
  assert.equal(neighbour(few, 'study', -1), null);
});
test('hash picks the room, unknown or hidden rooms open the living room', () => {
  assert.deepEqual(parseHash('#study', rooms), { room: 'study', open: null });
  assert.deepEqual(parseHash('#projects', rooms), { room: 'study', open: 'laptop' });
  for (const h of ['', '#', '#nope', '#kitchen', '#%E0%A4%A'])
    assert.deepEqual(parseHash(h, few), { room: 'living', open: null });
});
test('counter pads to two digits', () => {
  assert.equal(PROJECTS.length, 12);
  assert.equal(counter(0, 12), '01 / 12');
  assert.equal(counter(9, 12), '10 / 12');
});
test('scene keeps the safe area on every screen', () => {
  assert.deepEqual(sceneScale(1600, 900), { portrait: false, scale: 1 });
  assert.deepEqual(sceneScale(1024, 768), { portrait: false, scale: 768 / 900 });
  assert.deepEqual(sceneScale(812, 375), { portrait: false, scale: 375 / 900 });
  assert.deepEqual(sceneScale(900, 1200), { portrait: false, scale: 0.75 });
  assert.deepEqual(sceneScale(375, 812), { portrait: true, scale: 375 / 430 });
});
test('memoji sleeps only in the living room at night', () => {
  const [study, living] = few;
  assert.equal(poseFor(living, 'day', false), 'wave');
  assert.equal(poseFor(living, 'night', false), 'yawn');
  assert.equal(poseFor(living, 'night', true), 'sleep');
  assert.equal(poseFor(living, 'day', true), 'wave');
  assert.equal(poseFor(study, 'night', true), 'laptop');
});
test('direction follows the order of the rooms', () => {
  const all = rooms;
  assert.equal(direction(all, 'living', 'study'), -1);
  assert.equal(direction(all, 'study', 'kitchen'), 1);
  assert.equal(direction(all, 'study', 'study'), 0);
});
test('a swipe is 40 px or more and mostly horizontal; left goes right', () => {
  assert.equal(swipeDir(-40, 0), 1);
  assert.equal(swipeDir(60, 59), -1);
  assert.equal(swipeDir(39, 0), 0);
  assert.equal(swipeDir(60, -60), 0);
});
test('the wheel needs 18 px; down and right go right', () => {
  assert.equal(wheelDir(0, 18), 1);
  assert.equal(wheelDir(0, -120), -1);
  assert.equal(wheelDir(30, 5), 1);
  assert.equal(wheelDir(0, 17), 0);
});
