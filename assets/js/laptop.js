import { counter } from './house.js';
import { play, sleep, stop } from './motion.js';

const GITHUB = 'github.com/akiciemir/';
const PLATE = 'assets/img/case-plate.webp';
const PLATE_WAIT = 2000;

// The laptop on the plate, in frame pixels (1440x810): lid top, base bottom, lid width.
const TOP = 79;
const BOTTOM = 762;
const LID = 940;

export function createLaptop(projects, { onClose }) {
  const root = document.getElementById('laptop');
  const find = selector => root.querySelector(selector);
  const frame = find('.frame');
  const plate = find('.cplate');
  const screen = find('.screen');
  const flash = find('.flash');
  const ticket = find('.ticket');
  const desc = find('.desc');
  const info = [...desc.children];

  const shots = [];
  let index = 0;
  let opened = false;
  let busy = false;
  let visit = 0; // changes on every open and close, so older animations know to stop

  // A drawn screen is costly to lay out, so each one loads when it is next in line.
  function shot(i) {
    if (shots[i]) return shots[i];
    const img = document.createElement('img');
    img.alt = projects[i].name + ' screenshot';
    img.decoding = 'async';
    img.hidden = true;
    img.onerror = () => { img.style.visibility = 'hidden'; };
    img.src = projects[i].shot;
    screen.prepend(img);
    shots[i] = img;
    return img;
  }

  // Laid out while the visitor reads, still transparent.
  function prepare(i) {
    const img = shot(i % projects.length);
    img.setAttribute('aria-hidden', true);
    img.hidden = false;
  }

  function write(project) {
    const [kicker, text, , link] = info;
    kicker.textContent = project.kicker;
    text.textContent = project.text;
    link.href = 'https://' + GITHUB + project.repo;
    link.replaceChildren(GITHUB, document.createElement('wbr'), project.repo);
  }

  function fill(i) {
    index = i;
    const project = projects[i];
    ticket.querySelector('h2').textContent = project.name;
    ticket.querySelector('.rows').replaceChildren(...project.tags.map(tag => {
      const row = document.createElement('div');
      row.textContent = tag;
      return row;
    }));
    write(project);
    info[2].textContent = counter(i, projects.length);
    shot(i);
    shots.forEach((img, k) => {
      img.hidden = Math.abs(k - i) > 1;
      img.setAttribute('aria-hidden', k !== i);
    });
  }

  // Room for the longest text, so the laptop keeps its size from project to project.
  function textHeight() {
    const heights = projects.map(project => {
      write(project);
      return desc.offsetHeight;
    });
    write(projects[index]);
    return Math.max(...heights);
  }

  function place() {
    const w = innerWidth;
    const h = innerHeight;
    const tall = w <= 820 && h > w;
    const short = !tall && (w <= 820 || h <= 640);
    root.classList.toggle('tall', tall);
    root.classList.toggle('short', short);
    const unit = tall ? w / 430 : Math.max(.8, Math.min(w / 1440, h / 900));
    root.style.setProperty('--n', unit + 'px');
    root.style.setProperty('--th', ticket.offsetHeight + 'px');

    let s, x, y;
    if (tall) {
      const below = .022 * h + 64;
      const above = 62 + ticket.offsetHeight + 18 + textHeight() + 14;
      s = Math.min((w - 28) / 905, Math.max(.2, (h - below - above) / 667));
      x = w / 2 - 720 * s;
      y = h - below - BOTTOM * s;
    } else if (short) {
      const free = w - desc.offsetWidth - 24;
      s = Math.min((free - 24) / 905, (h - 60) / (BOTTOM - TOP));
      x = free / 2 - 720 * s;
      y = (h + 44) / 2 - (TOP + BOTTOM) / 2 * s;
    } else {
      const top = 66 * unit;
      const room = h - top - 28 * unit;
      const cover = Math.max(w / 1440, h / 810);
      s = Math.min(cover, room / (BOTTOM - TOP), (w - 392 * unit) / LID);
      x = (w - 1440 * s) / 2;
      y = s === cover ? Math.min(0, Math.max(h - 810 * s, top - TOP * s))
        : top - TOP * s + (room - (BOTTOM - TOP) * s) / 2;
    }
    frame.style.transform = `translate(${x}px,${y}px) scale(${s})`;
  }

  function caseIn(first) {
    play(ticket, [
      { opacity: 0, transform: 'translateY(-60px) rotate(-6deg)' },
      { opacity: 1, transform: 'translateY(6px) rotate(1.2deg)', offset: .7 },
      { opacity: 1, transform: 'none' },
    ], { duration: 800, delay: first ? 150 : 0 });
    info.forEach((el, k) => play(el, [
      { opacity: 0, transform: 'translateY(14px)' },
      { opacity: 1, transform: 'none' },
    ], { duration: 600, delay: (first ? 250 : 80) + k * 70 }));
  }

  function caseOut() {
    play(ticket, [
      { opacity: 1, transform: 'none' },
      { opacity: 0, transform: 'translateY(-40px) rotate(4deg)' },
    ], { duration: 380, easing: 'cubic-bezier(.5,0,.75,0)' });
    info.forEach((el, k) => play(el, [
      { opacity: 1, transform: 'none' },
      { opacity: 0, transform: 'translateY(-10px)' },
    ], { duration: 300, delay: k * 40 }));
  }

  function light(strength, zoom, duration) {
    play(flash, [{ opacity: 0 }, { opacity: strength }, { opacity: 0 }], { duration: 600, easing: 'ease-out' });
    play(shots[index], [
      { opacity: 0, transform: `scale(${zoom})` },
      { opacity: 1, transform: 'none' },
    ], { duration });
  }

  async function open() {
    if (opened) return;
    opened = busy = true;
    const mine = ++visit;
    if (!plate.src) plate.src = PLATE;
    [ticket, ...info, ...shots.filter(Boolean)].forEach(stop);
    root.hidden = root.inert = false;
    fill(0);
    place();
    play(root, [{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 450 });
    root.focus({ preventScroll: true });

    const ready = Promise.allSettled([plate.decode(), shot(0).decode(), sleep(300)]);
    await Promise.race([ready, new Promise(done => setTimeout(done, PLATE_WAIT))]);
    if (mine !== visit) return;
    light(.55, 1.06, 700);
    caseIn(true);
    await sleep(700);
    if (mine !== visit) return;
    busy = false;
    prepare(1);
  }

  async function close() {
    if (!opened) return;
    opened = false;
    const mine = ++visit;
    root.inert = true;
    play(root, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.96)' }], { duration: 300 });
    await sleep(300);
    if (mine === visit) root.hidden = true;
  }

  // Forward wraps around; back from the first project leaves the laptop.
  async function step(dir) {
    if (!opened || busy) return;
    if (index + dir < 0) {
      onClose();
      return;
    }
    busy = true;
    const mine = visit;
    caseOut();
    play(shots[index], [{ opacity: 1 }, { opacity: 0 }], { duration: 350, easing: 'linear' });
    await sleep(380);
    if (mine !== visit) return;
    fill((index + dir) % projects.length);
    await shots[index].decode().catch(() => {});
    if (mine !== visit) return;
    light(.35, 1.04, 500);
    caseIn(false);
    await sleep(520);
    if (mine !== visit) return;
    busy = false;
    prepare(index + 1);
  }

  find('.go-back').addEventListener('click', onClose);
  find('.prev').addEventListener('click', () => step(-1));
  find('.next').addEventListener('click', () => step(1));
  screen.addEventListener('click', () => step(1));
  addEventListener('resize', () => { if (opened) place(); });

  return { open, close, step, isOpen: () => opened };
}
