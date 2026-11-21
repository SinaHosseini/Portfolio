import { Component } from '../../core/component.js'
import { i18n } from '../../core/i18n.js'
import { mailLinks } from '../../core/mail.js'
import tpl from './hero.html?raw'

export class Hero extends Component {
  static template = tpl
  static rerenderOnLang = true
  get model() { return { cv: `${import.meta.env.BASE_URL}cv/sina-${i18n.lang}.pdf`, mail: mailLinks().mail } }
}
