export default function manifest() {
  return {
    name: 'Personal Habit Tracker',
    short_name: 'Personal Habit Tracker',
    description: 'Track your daily & weekly activities with a clean minimal UI.',
    id: '/tracker',
    start_url: '/tracker',
    scope: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#0b0f19',
    theme_color: '#6d3bd0',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'To-Do', url: '/todo' },
      { name: 'Dashboard', url: '/dashboard' },
      { name: 'Month View', url: '/month-view' },
    ],
  };
}
