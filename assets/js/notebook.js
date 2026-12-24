import { play, sleep } from './motion.js';

const GLIDE = 'cubic-bezier(.65,0,.35,1)';
const TURN = 900; // same as the .leaf transition

const pose = (x, y, tilt, scale) => `translate(${x}px,${y}px) perspective(1400px) rotateX(${tilt}deg) scale(${scale})`;

export function createNotebook({ onClose }) {
  const root = document.getElementById('notebook');
  const find = selector => root.querySelector(selector);
  const scrim = find('.scrim');
  const book = find('.book');
  const pager = find('.pager');
  const leaves = [...root.querySelectorAll('.leaf')];
  const faces = [...root.querySelectorAll('.face')];

  let page = 0;
  let where = '';
  let source = null;
  let opened = false;
  let busy = false;
  let visit = 0; // changes on every open and close, so older animations know to stop

  // Narrow and low screens show one page at a time, others a spread.
  function size() {
    const low = innerWidth > innerHeight && innerHeight < 480;
    const solo = low || innerWidth < 600;
    const [w, h] = low ? [640, 300] : [380, 520];
    const scale = Math.min(1.2, (innerHeight - (low ? 66 : 130)) / h, (innerWidth - 24) / (solo ? w : 2 * w));
    return { low, solo, w, scale };
  }

  const views = () => (size().solo ? 2 * leaves.length : leaves.length + 1);

  function place(view) {
    const { solo, w, scale } = size();
    const x = solo ? (view % 2) * w * scale : view && (w / 2) * scale;
    return pose(x, solo ? -24 : -28, 0, scale);
  }

  function onTable() {
    const r = source.getBoundingClientRect();
    return pose(r.x + r.width / 2 - innerWidth / 2, r.y + r.height / 2 - innerHeight / 2, 60, r.width / size().w);
  }

  function hideSides(turning) {
    const only = size().solo ? leaves[page >> 1].children[page % 2] : null;
    for (const face of faces) face.classList.toggle('off', !!only && face !== only && !turning?.contains(face));
  }

  function rest(leaf, i) {
    leaf.style.zIndex = leaf.classList.contains('flip') ? i + 1 : leaves.length - i;
  }

  function flip(view) {
    page = view;
    const flipped = size().solo ? Math.ceil(view / 2) : view;
    let turning = null;
    leaves.forEach((leaf, i) => {
      const flips = i < flipped;
      if (leaf.classList.contains('flip') === flips) {
        rest(leaf, i);
        return;
      }
      turning = leaf;
      leaf.classList.toggle('flip', flips);
      leaf.style.zIndex = 99;
      sleep(TURN).then(() => {
        rest(leaf, i);
        hideSides();
      });
    });
    hideSides(turning);
  }

  function show(view) {
    flip(view);
    const next = place(view);
    if (next !== where) {
      play(book, [{ transform: where || next, opacity: 1 }, { transform: next, opacity: 1 }], { duration: TURN, easing: GLIDE });
      where = next;
    }
    const last = views() - 1;
    find('.count').textContent = `${view + 1} / ${last + 1}`;
    find('.prev-page').setAttribute('aria-disabled', view === 0);
    find('.next-page').setAttribute('aria-disabled', view === last);
  }

  async function open(fromEl) {
    if (opened) return;
    opened = busy = true;
    const mine = ++visit;
    source = fromEl;
    root.hidden = root.inert = false;
    root.classList.toggle('low', size().low);
    where = place(0);
    show(0);
    play(scrim, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
    play(pager, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 500 });
    play(book, [
      { transform: onTable(), opacity: 0 },
      { opacity: 1, offset: .15 },
      { transform: where, opacity: 1 },
    ], { duration: 800, easing: GLIDE });
    root.focus({ preventScroll: true });
    await sleep(800);
    if (mine === visit) busy = false;
  }

  async function close() {
    if (!opened) return;
    opened = false;
    const mine = ++visit;
    root.inert = true;
    flip(0);
    const target = source.isConnected ? onTable() : pose(0, innerHeight * .6, 60, .3);
    play(pager, [{ opacity: 1 }, { opacity: 0 }], { duration: 200 });
    play(scrim, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, delay: 100 });
    play(book, [
      { transform: where, opacity: 1 },
      { opacity: 1, offset: .85 },
      { transform: target, opacity: 0 },
    ], { duration: 700, easing: GLIDE });
    await sleep(700);
    if (mine === visit) root.hidden = true;
  }

  function turn(dir) {
    const next = page + dir;
    if (opened && !busy && next >= 0 && next < views()) show(next);
  }

  find('.prev-page').addEventListener('click', () => turn(-1));
  find('.next-page').addEventListener('click', () => turn(1));
  find('.close').addEventListener('click', onClose);
  scrim.addEventListener('click', onClose);
  book.addEventListener('click', e => {
    const face = e.target.closest('.face');
    if (!face) return;
    const r = face.getBoundingClientRect();
    const back = size().solo ? e.clientX < r.left + r.width * .35 : face.classList.contains('back');
    turn(back ? -1 : 1);
  });
  addEventListener('resize', () => {
    if (!opened) return;
    root.classList.toggle('low', size().low);
    where = '';
    show(Math.min(page, views() - 1));
  });

  return { open, close, turn, isOpen: () => opened };
}
