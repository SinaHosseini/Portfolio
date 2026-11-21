export const theme = {
  get current() { return document.documentElement.dataset.bsTheme },
  set(t) {
    document.documentElement.dataset.bsTheme = t
    localStorage.setItem('theme', t)
    window.dispatchEvent(new CustomEvent('themechange', { detail: t }))
  },
  toggle() { this.set(this.current === 'dark' ? 'light' : 'dark') },
}