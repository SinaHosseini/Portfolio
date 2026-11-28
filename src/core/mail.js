import { i18n } from './i18n.js'
import { CONTACT_EMAIL } from './config.js'

// Prefilled email from a potential client. title = project name (optional).
export function mailLinks(title = '') {
  const subject = i18n.t(title ? 'mail.subjectP' : 'mail.subject').replace('{p}', title)
  const body = i18n.t(title ? 'mail.bodyP' : 'mail.body').replace('{p}', title)
  const s = encodeURIComponent(subject), b = encodeURIComponent(body)
  return {
    mail: `mailto:${CONTACT_EMAIL}?subject=${s}&body=${b}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}&su=${s}&body=${b}`,
  }
}