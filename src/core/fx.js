export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
}), { threshold: 0.12 })

export const reveal = (root = document) => {
  root.querySelectorAll('.zi:not(.in)').forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('in')
    } else {
      io.observe(el)
    }
  })
}

export function initCursor() {
  if (matchMedia('(pointer:coarse)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return
  const ring = Object.assign(document.createElement('div'), { className: 'cur' })
  const dot = Object.assign(document.createElement('div'), { className: 'cur-d' })
  document.body.append(ring, dot)
  let x = 0, y = 0, rx = 0, ry = 0
  addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY
    document.body.classList.add('has-cur')
    dot.style.transform = `translate(${x}px,${y}px)`
    ring.classList.toggle('big', !!e.target.closest('a,button,.pc,input'))
  })
  ;(function loop() {
    rx += (x - rx) * 0.16; ry += (y - ry) * 0.16
    ring.style.transform = `translate(${rx}px,${ry}px)`
    requestAnimationFrame(loop)
  })()
}
