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

// The order is the order of the rooms from left to right.
export const ROOMS = [
  {
    id: 'attic', name: 'attic', poses: { day: 'peek', night: 'nervous' }, taps: ['stop', 'shrug'],
    items: [
      {
        id: 'archive', label: 'old ideas', opens: 'panel',
        entries: [
          { text: 'These stayed in the box.' },
          { text: 'tirkes, a desktop interface for security tools' },
          { text: 'Local, file transfer over the home network' },
          { text: 'Slocker, an app lock for each workspace' },
        ],
      },
    ],
  },
  {
    id: 'library', name: 'library', poses: { day: 'whisper', night: 'yawn' }, taps: ['thanks', 'smirk'],
    items: [
      {
        id: 'books', label: 'books I read', opens: 'shelf',
        books: [
          { title: '1984', author: 'George Orwell', color: 'pop', icon: 'eye' },
          { title: 'Think of a Number', author: 'John Verdon', color: 'fabric', icon: 'dial', original: 'Aklından Bir Sayı Tut' },
          { title: 'Shut Your Eyes Tight', author: 'John Verdon', color: 'plum', icon: 'closed', original: 'Gözlerini Sımsıkı Kapat' },
          { title: 'Improbable', author: 'Adam Fawer', color: 'sun', icon: 'dice', original: 'Olasılıksız' },
          { title: 'Digital Fortress', author: 'Dan Brown', color: 'leaf', icon: 'lock', original: 'Dijital Kale' },
          { title: 'Murder on the Orient Express', author: 'Agatha Christie', color: 'navy', icon: 'train', original: 'Doğu Ekspresinde Cinayet' },
          { title: 'Don Quixote', author: 'Miguel de Cervantes', color: 'cream', icon: 'mill', original: 'Don Kişot' },
          { title: 'Nine One-Act Plays', author: 'Anton Chekhov', color: 'wine', icon: 'stage', original: 'Tek Perdelik Dokuz Oyun' },
          { title: 'Sherlock Holmes', author: 'Arthur Conan Doyle', color: 'moss', icon: 'lens', original: 'Gerçek Kanıt İster' },
        ],
      },
      {
        id: 'notes', label: 'things I learned', opens: 'panel',
        entries: [
          { text: 'Lowercase a Turkish I and most languages give you the wrong letter. That is how trkit started.' },
          { text: 'Shortcuts are shared. Check who already holds the keys before you take them.' },
          { text: 'Deleting should be undoable, so sweep sends files to the Recycle Bin.' },
          { text: 'A clipboard history sees passwords too, so paste encrypts what it keeps.' },
        ],
      },
    ],
  },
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
      {
        id: 'fridge', label: 'how I work', opens: 'panel',
        entries: [
          { text: '1. Notice something I want on my own computer.' },
          { text: '2. Build the smallest version that works.' },
          { text: '3. Use it every day.' },
          { text: '4. Fix what annoys me.' },
          { text: '5. Put it on GitHub.' },
        ],
      },
      {
        id: 'counter', label: 'what I use', opens: 'panel',
        entries: [
          { text: 'Rust, with Python, C#, PHP and web on the side' },
          { text: 'VS Code and Cursor' },
          { text: 'Git and GitHub, on Windows 11' },
          { text: 'My own: zest, tile, spaces, paste, glance and cmdr' },
        ],
      },
    ],
  },
  {
    id: 'workshop', name: 'workshop', poses: { day: 'present', night: 'facepalm' }, taps: ['no', 'shrug'],
    items: [
      {
        id: 'computer', label: 'hardware', opens: 'panel',
        entries: [
          { text: 'Casper Nirvana C650' },
          { text: 'Intel Core i5-1235U' },
          { text: '16 GB RAM' },
          { text: 'Intel UHD Graphics' },
          { text: 'Windows 11' },
        ],
      },
      { id: 'robot', label: 'side projects', opens: 'panel', entries: [] },
    ],
  },
  {
    id: 'balcony', name: 'balcony', poses: { day: 'meditate', night: 'angel' }, taps: ['fingerheart', 'heart'],
    items: [
      { id: 'photos', label: 'snapshots', opens: 'laptop' },
      { id: 'player', label: 'play a record', opens: 'player', tracks: [] },
      {
        id: 'games', label: 'games', opens: 'panel',
        entries: [
          { text: 'I like games with a story.' },
          { text: 'Last one I finished: Hollow Knight: Silksong' },
          { text: 'My favorite for two and a half years: Red Dead Redemption 2' },
        ],
      },
    ],
  },
];
