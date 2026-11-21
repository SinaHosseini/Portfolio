import { Component } from '../../core/component.js'
import { i18n } from '../../core/i18n.js'
import { esc } from '../../core/fx.js'
import tpl from './experience.html?raw'

const rows = (a) => a.map((x) => `<div class="exp zi"><span class="yr">${esc(x.y)}</span><div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></div></div>`).join('')

export class Experience extends Component {
  static template = tpl
  static rerenderOnLang = true
  get model() { return { jobs: rows(i18n.t('experience.items')), edu: rows(i18n.t('experience.edu')) } }
}
