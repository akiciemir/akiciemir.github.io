const SLEEP_AFTER = 20000;
const TAP_FOR = 1600;

export function poseFor(room, theme, idle) {
  return idle && theme === 'night' && room.id === 'living' ? 'sleep' : room.poses[theme];
}

export function createMemoji(button) {
  const img = button.querySelector('img');
  let room = null;
  let wanted = null;
  let tap = null;
  let taps = 0;
  let idle = false;
  let sleepTimer;
  let tapTimer;

  function refresh() {
    if (!room) return;
    const pose = tap ?? poseFor(room, window.theme.get(), idle);
    if (pose === wanted) return;
    wanted = pose;
    const next = new Image();
    next.src = `assets/img/memoji/${pose}.webp`;
    // A late image must not replace a newer pose; a failed one keeps the old pose and may be retried.
    next.decode().then(
      () => { if (wanted === pose) img.src = next.src; },
      () => { if (wanted === pose) wanted = null; },
    );
  }

  function wake() {
    clearTimeout(sleepTimer);
    sleepTimer = setTimeout(() => { idle = true; refresh(); }, SLEEP_AFTER);
    if (!idle) return;
    idle = false;
    refresh();
  }

  for (const type of ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart']) {
    addEventListener(type, wake, { passive: true });
  }
  document.addEventListener('themechange', refresh);
  button.addEventListener('click', () => {
    if (!room) return;
    wake();
    tap = room.taps[taps++ % room.taps.length];
    clearTimeout(tapTimer);
    tapTimer = setTimeout(() => { tap = null; refresh(); }, TAP_FOR);
    refresh();
    button.classList.remove('bounce');
    void button.offsetWidth;
    button.classList.add('bounce');
  });
  wake();

  // Leans towards a pointer that comes near.
  const REACH = 150;
  const pointer = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let near = null;
  let frame = 0;
  function lean() {
    frame = 0;
    const r = button.getBoundingClientRect();
    const dx = near.clientX - (r.x + r.width / 2);
    const dy = near.clientY - (r.y + r.height / 2);
    const close = Math.abs(dx) < r.width / 2 + REACH && Math.abs(dy) < r.height / 2 + REACH;
    const pull = close ? dx / (r.width / 2 + REACH) : 0;
    img.style.translate = pull ? `${pull * 14}px` : '';
    img.style.rotate = pull ? `${pull * 5}deg` : '';
  }
  addEventListener('pointermove', e => {
    near = e;
    if (pointer.matches && !button.closest('[inert]')) frame ||= requestAnimationFrame(lean);
  });

  return {
    enter(next) {
      room = next;
      tap = null;
      taps = 0;
      clearTimeout(tapTimer);
      refresh();
    },
    refresh,
  };
}
