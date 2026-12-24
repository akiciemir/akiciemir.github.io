const still = matchMedia('(prefers-reduced-motion: reduce)');

export const sleep = ms => new Promise(done => setTimeout(done, still.matches ? 0 : ms));

export const stop = el => el.getAnimations().forEach(a => a.cancel());

// Replaces whatever runs on the element. The last frame stays.
export function play(el, frames, options) {
  stop(el);
  return el.animate(frames, {
    fill: 'both', easing: 'cubic-bezier(.2,.8,.2,1)', ...options, ...(still.matches && { duration: 0, delay: 0 }),
  });
}
