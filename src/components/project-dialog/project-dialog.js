import { Dialog } from '../dialog/dialog.js'
import { i18n } from '../../core/i18n.js'
import { esc } from '../../core/fx.js'
import { mailLinks } from '../../core/mail.js'
import body from './project-dialog.html?raw'

export class ProjectDialog extends Dialog {
  static body = body
  i = 0
  title() { return i18n.pick(this.props.p.title) }

  gallery(p) {
    const imgs = p.images || []
    if (!imgs.length) return ''
    const src = esc(imgs[this.i])
    const nav = imgs.length > 1
      ? `<button class="cn p" data-go="-1" aria-label="Previous"><span>&#8592;</span></button><button class="cn n" data-go="1" aria-label="Next"><span>&#8594;</span></button><span class="cnt">${this.i + 1} / ${imgs.length}</span>`
      : ''
    return `<div class="car"><i class="bg" style="background-image:url('${src}')"></i><a class="sl" href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${esc(this.title())} ${this.i + 1}"></a>${nav}</div>`
  }

  get model() {
    const p = this.props.p, pick = (o) => i18n.pick(o)
    return {
      gallery: this.gallery(p),
      summary: pick(p.summary), problem: pick(p.problem), solution: pick(p.solution), role: pick(p.role),
      feats: pick(p.features).map((f) => `<li>${esc(f)}</li>`).join(''),
      chips: p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join(''),
      live: p.live ? `<a class="btn btn-outline-secondary" href="${esc(p.live)}" target="_blank" rel="noopener" data-i18n="dlg.live"></a>` : '',
      ...mailLinks(this.title()),
    }
  }

  mount() {
    this.i = 0   // ← ریست ایندکس هر بار که دیالوگ باز می‌شود
    this.listen(this.el, 'click', (e) => {
      const g = e.target.closest('[data-go]')
      if (!g) return
      const imgs = this.props.p.images, n = imgs.length
      this.i = (this.i + Number(g.dataset.go) + n) % n
      new Image().src = imgs[(this.i + 1) % n]
      this.fill(); this.translate()
    })
  }
}