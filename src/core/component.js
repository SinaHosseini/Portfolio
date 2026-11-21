import { i18n } from './i18n.js'
import { reveal } from './fx.js'

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const get = (o, p) => p.split('.').reduce((a, k) => a?.[k], o)

export class Component {
    static template = ''
    static children = {}          // { name: ComponentClass }
    static rerenderOnLang = false // true برای کامپوننت‌هایی که داده‌ی دوزبانه دارند

    constructor(props = {}) {
        this.props = props
        this.el = null
        this.kids = []
        this.cleanups = []
    }

    get model() { return {} }

    interpolate(html) {
        return html
            .replace(/\{\{\{\s*([\w.]+)\s*\}\}\}/g, (_, k) => get(this.model, k) ?? '')
            .replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, k) => esc(get(this.model, k)))
    }

    render() {
        const t = document.createElement('template')
        t.innerHTML = this.interpolate(this.constructor.template).trim()
        this.el = t.content.firstElementChild
        this.mountChildren()
        this.translate()
        this.mount()
        reveal(this.el)
        this.cleanups.push(i18n.onChange(() => this.onLangChange()))
        return this.el
    }

    mountChildren() {
        this.el.querySelectorAll('[data-component]').forEach((ph) => {
            const C = this.constructor.children[ph.dataset.component]
            if (!C) return
            const kid = new C({ ...ph.dataset })
            this.kids.push(kid)
            ph.replaceWith(kid.render())
        })
    }

    mount() { }                    // hook: اینجا رویدادها را وصل کن
    onLangChange() { this.constructor.rerenderOnLang ? this.refresh() : this.translate() }

    translate() {
        this.el.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = i18n.t(n.dataset.i18n) })
    }

    listen(target, type, fn, opts) {
        target.addEventListener(type, fn, opts)
        this.cleanups.push(() => target.removeEventListener(type, fn, opts))
    }

    refresh() {
        const old = this.el
        this.kids.forEach((k) => k.destroy())
        this.cleanups.forEach((f) => f())
        this.kids = []; this.cleanups = []
        old.replaceWith(this.render())
    }

    destroy() {
        this.kids.forEach((k) => k.destroy())
        this.cleanups.forEach((f) => f())
        this.el?.remove()
    }
}