(() => {
  const root = document.documentElement;
  const dark = matchMedia('(prefers-color-scheme: dark)');
  let chosen = null;
  try { chosen = localStorage.getItem('theme'); } catch {}
  if (chosen !== 'day' && chosen !== 'night') chosen = null;

  const get = () => chosen ?? (dark.matches ? 'night' : 'day');
  const apply = () => {
    root.dataset.theme = get();
    root.style.colorScheme = get() === 'night' ? 'dark' : 'light';
    document.dispatchEvent(new Event('themechange'));
  };

  apply();
  dark.addEventListener('change', () => { if (!chosen) apply(); });

  window.theme = {
    get,
    toggle() {
      chosen = get() === 'day' ? 'night' : 'day';
      try { localStorage.setItem('theme', chosen); } catch {}
      apply();
    },
  };
})();
