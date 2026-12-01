import { Component } from '../../core/component.js'
import { i18n } from '../../core/i18n.js'
import { esc } from '../../core/fx.js'
import tpl from './project-card.html?raw'

export class ProjectCard extends Component {
  static template = tpl

  get model() {
    const p = this.props.p
    const c = p.images?.[0]
    return {
      title: i18n.pick(p.title),
      cat: i18n.pick(p.cat),
      tagline: i18n.pick(p.tagline),
      media: c
        ? `<i class="bg" style="background-image:url('${esc(c)}')"></i><img src="${esc(c)}" alt="" loading="lazy" onerror="this.remove()">`
        : '',
    }
  }

  mount() {
    this.el.setAttribute('role', 'button')
    this.el.setAttribute('tabindex', '0')
    this.el.setAttribute('aria-label', this.model.title)
  }

  onLangChange() {
    const p = this.props.p
    const title = i18n.pick(p.title)
    const cat = i18n.pick(p.cat)
    const tagline = i18n.pick(p.tagline)

    // به‌روزرسانی متن‌ها بدون رندر کامل
    const small = this.el.querySelector('small')
    const h3 = this.el.querySelector('h3')
    const para = this.el.querySelector('p')

    if (small) small.textContent = cat
    if (h3) h3.textContent = title
    if (para) para.textContent = tagline

    this.el.setAttribute('aria-label', title)
  }
}