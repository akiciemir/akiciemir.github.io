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
