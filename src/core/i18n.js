import en from '../locales/en.js'
import fa from '../locales/fa.js'

const dict = { en, fa }
const RTL = new Set(['fa'])
const bus = new EventTarget()
let lang = 'en'

function apply() {
  const el = document.documentElement
  el.lang = lang
  el.dir = RTL.has(lang) ? 'rtl' : 'ltr'
}

export const i18n = {
  get lang() { return lang },
  init() {
    const saved = localStorage.getItem('lang')
    lang = dict[saved] ? saved : 'en'
    apply()
  },
  set(l) {
    if (!dict[l] || l === lang) return
    lang = l
    localStorage.setItem('lang', l)
    apply()
    bus.dispatchEvent(new Event('change'))
  },
  t(key) { return key.split('.').reduce((o, k) => o?.[k], dict[lang]) ?? key },
  pick(obj) { return obj?.[lang] ?? obj?.en },
  onChange(fn) { bus.addEventListener('change', fn); return () => bus.removeEventListener('change', fn) },
}