export function focusById(id: string | null | undefined) {
  if (!id) return
  window.requestAnimationFrame(() => {
    document.getElementById(id)?.focus()
  })
}
