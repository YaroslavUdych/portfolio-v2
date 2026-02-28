type ScrollToIdOptions = { behavior?: ScrollBehavior; offset?: number; history?: 'push' | 'replace' | 'none' }

export const scrollToId = (id: string, options?: ScrollToIdOptions) => {
  const el = document.getElementById(id)
  if (!el) return

  const behavior = options?.behavior ?? 'smooth'
  const offset = options?.offset ?? 0
  const mode = options?.history ?? 'push'

  const rect = el.getBoundingClientRect()
  const top = window.scrollY + rect.top - offset

  if (mode !== 'none') {
    const url = window.location.pathname + window.location.search
    const state = { scrollTop: top, targetId: id }
    if (mode === 'push') history.pushState(state, '', url)
    else history.replaceState(state, '', url)
  }

  window.scrollTo({ top, behavior })
}
