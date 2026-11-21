import { Component } from '../../core/component.js'
import { i18n } from '../../core/i18n.js'
import { esc } from '../../core/fx.js'
import tpl from './expertise.html?raw'

export class Expertise extends Component {
  static template = tpl
  static rerenderOnLang = true
  get model() {
    return { items: i18n.t('expertise.items').map((x) => `<div class="col-md-4 zi"><h3 data-sk>${esc(x.t)}</h3><p data-sk>${esc(x.d)}</p></div>`).join('') }
  }
}
