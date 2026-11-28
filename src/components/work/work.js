import { Component } from '../../core/component.js'
import { i18n } from '../../core/i18n.js'
import { dialogs } from '../../core/dialog-service.js'
import { esc, reveal } from '../../core/fx.js'
import { ProjectCard } from '../project-card/project-card.js'
import { ProjectDialog } from '../project-dialog/project-dialog.js'
import tpl from './work.html?raw'

let DATA = null
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

export class Work extends Component {
  static template = tpl
  static rerenderOnLang = false

  mount() {
    this.cards = this.cards || []
    this.cat = this.cat || 'all'
    this.grid = this.el.querySelector('.grid-p')

    this.listen(this.el, 'click', (e) => this.onClick(e))
    this.listen(this.el, 'keydown', (e) => {
      if (e.key === 'Enter' && e.target.matches('.pc')) this.onClick(e)
    })

    if (DATA) return this.paint()

    this.grid.innerHTML = '<div class="pc-sk" data-sk></div>'.repeat(4)
    document.documentElement.classList.add('is-loading')

    Promise.all([import('../../data/projects.js'), wait(700)]).then(([m]) => {
      DATA = m.projects
      document.documentElement.classList.remove('is-loading')
      this.paint()
    })
  }

  onClick(e) {
    const f = e.target.closest('[data-c]')
    if (f) {
      this.cat = f.dataset.c
      return this.paint()
    }
    const c = e.target.closest('.pc')
    if (c) {
      dialogs.open(ProjectDialog, { p: this.list[[...this.grid.children].indexOf(c)] })
    }
  }

  onLangChange() {
    this.translate()
    this.paintFiltersOnly()
    this.cards.forEach((c) => c.onLangChange?.())
  }

  paintFiltersOnly() {
    if (!DATA) return
    const cats = [...new Map(DATA.map((p) => [p.cat.en, p.cat])).entries()]
    this.el.querySelector('.filters').innerHTML = [['all', null], ...cats]
      .map(([k, c]) =>
        `<button type="button" class="f${k === this.cat ? ' on' : ''}" data-c="${esc(k)}">${esc(c ? i18n.pick(c) : i18n.t('work.all'))}</button>`
      ).join('')
  }

  paint() {
    if (!DATA) return

    this.paintFiltersOnly()
    this.list = DATA.filter((p) => this.cat === 'all' || p.cat.en === this.cat)

    this.cards.forEach((c) => c.destroy())
    this.cards = this.list.map((p, i) => {
      const c = new ProjectCard({ p })
      const el = c.render()
      el.style.transitionDelay = `${i * 80}ms`
      el.classList.add(p.featured ? 'feat' : 'sm')
      if (!i && this.cat === 'all') el.classList.add('wide')
      return c
    })

    this.grid.replaceChildren(...this.cards.map((c) => c.el))

    requestAnimationFrame(() => {
      reveal(this.grid)
    })
  }
}