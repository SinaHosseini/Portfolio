import { Component } from '../../core/component.js'
import { i18n } from '../../core/i18n.js'
import { esc } from '../../core/fx.js'
import tpl from './project-card.html?raw'

export class ProjectCard extends Component {
  static template = tpl
  get model() {
    const p = this.props.p, c = p.images?.[0]
    return {
      title: i18n.pick(p.title), cat: i18n.pick(p.cat), tagline: i18n.pick(p.tagline),
      media: c ? `<i class="bg" style="background-image:url('${esc(c)}')"></i><img src="${esc(c)}" alt="" loading="lazy" onerror="this.remove()">` : '',
    }
  }
  onLangChange() {}
}
