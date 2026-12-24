// Songs play in YouTube's own player, which is loaded only after a press.
export function createPlayer() {
  const root = document.getElementById('player');
  const find = selector => root.querySelector(selector);
  const screen = find('.video');
  let tracks = [];
  let index = 0;

  function play(i) {
    index = (i + tracks.length) % tracks.length;
    const { title, artist, id } = tracks[index];
    find('.song').textContent = artist ? `${title} · ${artist}` : title;
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&playsinline=1&rel=0`;
    frame.title = title;
    frame.allow = 'autoplay; encrypted-media';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    screen.replaceChildren(frame);
  }

  function open(list) {
    const same = !root.hidden && tracks === list;
    tracks = list;
    root.hidden = false;
    for (const button of root.querySelectorAll('.skip')) button.hidden = tracks.length < 2;
    play(same ? index + 1 : 0);
  }

  function close() {
    root.hidden = true;
    screen.replaceChildren();
  }

  find('.before').addEventListener('click', () => play(index - 1));
  find('.after').addEventListener('click', () => play(index + 1));
  find('.off').addEventListener('click', close);

  return { open, close };
}
