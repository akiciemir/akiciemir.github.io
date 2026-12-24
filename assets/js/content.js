export const PROJECTS = [
  {
    name: 'ZEST', tags: ['LAUNCHER', 'WINDOWS', '2026'], kicker: '// zest',
    text: '— a minimal app launcher for Windows: Win+F, type, run.',
    shot: 'assets/img/cases/zest.svg', repo: 'zest',
  },
  {
    name: 'PIXEL', tags: ['COLOR PICKER', 'WINDOWS', '2026'], kicker: '// pixel',
    text: '— pick any color on screen, build palettes and harmonies.',
    shot: 'assets/img/cases/pixel.svg', repo: 'pixel',
  },
  {
    name: 'PASTE', tags: ['CLIPBOARD', 'WINDOWS', '2026'], kicker: '// paste',
    text: '— clipboard history you can search, tag and keep encrypted.',
    shot: 'assets/img/cases/paste.svg', repo: 'paste',
  },
  {
    name: 'DROP', tags: ['FILE SHELF', 'WINDOWS', '2026'], kicker: '// drop',
    text: '— park files on the edge of the screen, drag them out later.',
    shot: 'assets/img/cases/drop.svg', repo: 'drop',
  },
  {
    name: 'TILE', tags: ['WINDOW MANAGER', 'WINDOWS', '2026'], kicker: '// tile',
    text: '— tiling window manager: auto tiling or manual zones, all from the keyboard.',
    shot: 'assets/img/cases/tile.svg', repo: 'tile',
  },
  {
    name: 'TRKIT', tags: ['TEXT LIBRARY', '6 LANGUAGES', '2026'], kicker: '// trkit',
    text: '— Turkish text hygiene: casing, normalization and slugs from one spec.',
    shot: 'assets/img/cases/trkit.svg', repo: 'trkit',
  },
  {
    name: 'KEYFLOW', tags: ['SHORTCUTS', 'WINDOWS', '2026'], kicker: '// keyflow',
    text: '— global shortcuts for apps, files, folders and links, with conflict detection.',
    shot: 'assets/img/cases/keyflow.svg', repo: 'keyflow',
  },
  {
    name: 'SWEEP', tags: ['DISK CLEANUP', 'WINDOWS', '2026'], kicker: '// sweep',
    text: '— see what fills your disk, find large and duplicate files, clean up through the Recycle Bin.',
    shot: 'assets/img/cases/sweep.svg', repo: 'sweep',
  },
  {
    name: 'CMDR', tags: ['TERMINAL', 'POWERSHELL + CMD', '2026'], kicker: '// cmdr',
    text: '— define terminal shortcuts once and use them in PowerShell and CMD, with %1 and %* arguments.',
    shot: 'assets/img/cases/cmdr.svg', repo: 'cmdr',
  },
  {
    name: 'MUTE', tags: ['VOLUME MIXER', 'WINDOWS', '2026'], kicker: '// mute',
    text: '— per-app volume from the tray: levels, one-click mute, profiles with shortcuts and per-app rules.',
    shot: 'assets/img/cases/mute.svg', repo: 'mute',
  },
  {
    name: 'FONTLY', tags: ['FONT MANAGER', 'WINDOWS', '2026'], kicker: '// fontly',
    text: '— find fonts online, install them in one click and make them the default in your editors and terminal.',
    shot: 'assets/img/cases/fontly.svg', repo: 'fontly',
  },
  {
    name: 'GLANCE', tags: ['FILE PREVIEW', 'WINDOWS', '2026'], kicker: '// glance',
    text: '— press Space in File Explorer to preview images, text, code, PDFs, audio and video.',
    shot: 'assets/img/cases/glance.svg', repo: 'glance',
  },
];

export const ROOMS = [
  {
    id: 'study', name: 'study', poses: { day: 'laptop', night: 'laptop' }, taps: ['present', 'shrug', 'facepalm'],
    items: [{ id: 'laptop', label: 'projects', opens: 'laptop' }],
  },
  {
    id: 'living', name: 'living room', poses: { day: 'wave', night: 'yawn' }, taps: ['greet', 'call', 'smirk'],
    items: [
      { id: 'notebook', label: 'about me', opens: 'notebook' },
      {
        id: 'phone', label: 'say hi', opens: 'panel',
        entries: [
          { text: 'github', href: 'https://github.com/akiciemir' },
          { text: 'contact', href: 'mailto:ahmedemirakc@gmail.com' },
        ],
      },
      { id: 'turntable', label: 'on repeat', opens: 'panel', entries: [] },
      { id: 'shelf', label: 'writing', opens: 'panel', entries: [] },
    ],
  },
  {
    id: 'kitchen', name: 'kitchen', poses: { day: 'chefkiss', night: 'yawn' }, taps: ['yum', 'heart'],
    items: [
      { id: 'fridge', label: 'how I work', opens: 'panel', entries: [] },
      { id: 'counter', label: 'what I use', opens: 'panel', entries: [] },
    ],
  },
];
