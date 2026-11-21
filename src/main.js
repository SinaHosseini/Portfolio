import './styles/main.scss'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/vazirmatn'
import 'bootstrap/js/dist/collapse'
import { i18n } from './core/i18n.js'
import { initCursor } from './core/fx.js'
import { AppShell } from './components/app-shell/app-shell.js'

i18n.init()
document.getElementById('app').append(new AppShell().render())
initCursor()
