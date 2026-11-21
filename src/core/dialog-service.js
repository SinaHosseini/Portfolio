export const dialogs = {
  open(DialogClass, props) {
    const dlg = new DialogClass(props)
    const el = dlg.render()
    document.body.append(el)
    return new Promise((resolve) => {
      el.addEventListener('hidden.bs.modal', () => { const r = dlg.result; dlg.destroy(); resolve(r) }, { once: true })
      dlg.modal.show()
    })
  },
}