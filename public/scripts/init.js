console.dir = () => {}

try {
  const stored = localStorage.getItem('dark-mode')
  const dark =
    stored !== null
      ? JSON.parse(stored)
      : window.matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
} catch {
  // Invalid stored value; React sets the theme on mount.
}
