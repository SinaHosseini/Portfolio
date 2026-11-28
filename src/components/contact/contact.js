import { Component } from '../../core/component.js'
import { i18n } from '../../core/i18n.js'
import { esc } from '../../core/fx.js'
import { mailLinks } from '../../core/mail.js'
import { CONTACT_EMAIL } from '../../core/config.js'
import tpl from './contact.html?raw'

export class Contact extends Component {
  static template = tpl
  static rerenderOnLang = true
  get model() {
    return { mail: mailLinks().mail, steps: i18n.t('contact.steps').map((s) => `<li>${esc(s)}</li>`).join('') }
  }
  mount() {
    this.listen(this.el, 'click', async (e) => {
      const b = e.target.closest('[data-act=copy]')
      if (!b) return
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      b.textContent = i18n.t('contact.copied')
      setTimeout(() => (b.textContent = i18n.t('contact.copy')), 1600)
    })
  }
}