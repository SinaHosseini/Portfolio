import { Component } from '../../core/component.js'
import { i18n } from '../../core/i18n.js'
import { theme } from '../../core/theme.js'
import tpl from './navbar.html?raw'

export class Navbar extends Component {
  static template = tpl
  sync() {
    this.el.querySelector('[data-act=lang]').textContent = i18n.lang === 'en' ? 'فارسی' : 'English'
    this.el.querySelector('[data-act=theme]').textContent = theme.current === 'dark' ? 'Light' : 'Dark'
  }
  mount() {
    const f = () => this.el.classList.toggle('stuck', scrollY > 10)
    f(); this.listen(window, 'scroll', f, { passive: true })
    
    this.sync()
    this.listen(this.el, 'click', (e) => {
      const act = e.target.closest('[data-act]')?.dataset.act
      if (act === 'lang') i18n.set(i18n.lang === 'en' ? 'fa' : 'en')
      if (act === 'theme') theme.toggle()
    })
    this.listen(window, 'themechange', () => this.sync())
  }
  onLangChange() { this.translate(); this.sync() }
}