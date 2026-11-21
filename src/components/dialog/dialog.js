import { Modal } from 'bootstrap'
import { Component } from '../../core/component.js'
import layout from './dialog.html?raw'

export class Dialog extends Component {
  static template = layout
  static body = ''              // فرزند قالب بدنه‌اش را اینجا می‌دهد
  title() { return '' }

  fill() {
    this.el.querySelector('[data-slot=title]').textContent = this.title()
    this.el.querySelector('[data-slot=body]').innerHTML = this.interpolate(this.constructor.body)
  }
  mountChildren() { this.fill(); super.mountChildren() }
  render() { const el = super.render(); this.modal = new Modal(el); return el }
  onLangChange() { this.fill(); this.translate() }   // بدون ساخت مجدد Modal
  close(result) { this.result = result; this.modal.hide() }
  destroy() { this.modal?.dispose(); super.destroy() }
}