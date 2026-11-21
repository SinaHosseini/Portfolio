import { Component } from '../../core/component.js'
import { Navbar } from '../navbar/navbar.js'
import { Hero } from '../hero/hero.js'
import { Expertise } from '../expertise/expertise.js'
import { Work } from '../work/work.js'
import { Experience } from '../experience/experience.js'
import { Contact } from '../contact/contact.js'
import tpl from './app-shell.html?raw'

export class AppShell extends Component {
  static template = tpl
  static children = { navbar: Navbar, hero: Hero, expertise: Expertise, work: Work, experience: Experience, contact: Contact }
  get model() { return { year: new Date().getFullYear() } }
}
