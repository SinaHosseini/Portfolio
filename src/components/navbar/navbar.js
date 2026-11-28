import { Component } from '../../core/component.js'
import { i18n } from '../../core/i18n.js'
import { theme } from '../../core/theme.js'
import Collapse from 'bootstrap/js/dist/collapse'
import tpl from './navbar.html?raw'

export class Navbar extends Component {
  static template = tpl

  sync() {
    this.el.querySelector('[data-act=lang]').textContent = i18n.lang === 'en' ? 'فارسی' : 'English'
    this.el.querySelector('[data-act=theme]').textContent = theme.current === 'dark' ? 'Light' : 'Dark'
  }

  mount() {
    // Sticky
    const onScroll = () => this.el.classList.toggle('stuck', scrollY > 10)
    onScroll()
    this.listen(window, 'scroll', onScroll, { passive: true })

    // Collapse instance (دستی)
    this.menuEl = this.el.querySelector('#menu')
    this.collapse = Collapse.getOrCreateInstance(this.menuEl, { toggle: false })

    // همه کلیک‌های داخل navbar
    this.listen(this.el, 'click', (e) => {
      const act = e.target.closest('[data-act]')?.dataset.act

      // دکمه همبرگری → باز/بسته کردن
      if (act === 'menu') {
        e.preventDefault()
        this.collapse.toggle()
        return
      }

      // کلیک روی لینک منو → بستن منو در موبایل
      if (e.target.closest('.nav-link') && this.menuEl.classList.contains('show')) {
        this.collapse.hide()
      }

      // تغییر زبان و تم
      if (act === 'lang') i18n.set(i18n.lang === 'en' ? 'fa' : 'en')
      if (act === 'theme') theme.toggle()
    })

    this.sync()
    this.listen(window, 'themechange', () => this.sync())
  }

  onLangChange() {
    this.translate()
    this.sync()
  }

  destroy() {
    this.collapse?.dispose()
    super.destroy()
  }
}