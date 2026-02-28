import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'

type Options = {
  activeKey: string | null | undefined
  hideWhenInactive?: boolean
}

type RegisterFn<T extends HTMLElement> = (key: string) => (el: T | null) => void

export function useUnderlineIndicator<
  TItem extends HTMLElement = HTMLElement,
  TContainer extends HTMLElement = HTMLElement,
>({ activeKey, hideWhenInactive = true }: Options) {
  const containerRef = useRef<TContainer | null>(null)
  const itemRefs = useRef<Record<string, TItem | null>>({})

  const [style, setStyle] = useState<Record<string, string>>(() => ({
    '--indicator-x': '0px',
    '--indicator-w': '0px',
    '--indicator-visible': '0',
  }))

  const update = useCallback(() => {
    const container = containerRef.current
    if (!container || !activeKey) {
      if (hideWhenInactive) {
        setStyle((s) => (s['--indicator-visible'] === '0' ? s : { ...s, '--indicator-visible': '0' }))
      }
      return
    }

    const activeEl = itemRefs.current[activeKey]
    if (!activeEl) return

    const containerIsOffsetParent = activeEl.offsetParent === container
    let x = 0

    if (containerIsOffsetParent) {
      x = activeEl.offsetLeft
    } else {
      let cur: HTMLElement | null = activeEl
      while (cur && cur !== container) {
        x += cur.offsetLeft || 0
        cur = cur.offsetParent as HTMLElement | null
      }
    }

    const w = activeEl.offsetWidth
    const nx = Math.round(x)
    const nw = Math.round(w)

    setStyle((prev) => {
      const nxStr = String(nx) + 'px'
      const nwStr = String(nw) + 'px'
      if (prev['--indicator-x'] === nxStr && prev['--indicator-w'] === nwStr && prev['--indicator-visible'] === '1') {
        return prev
      }
      return { '--indicator-x': nxStr, '--indicator-w': nwStr, '--indicator-visible': '1' }
    })
  }, [activeKey, hideWhenInactive])

  const registerItem = useCallback<RegisterFn<TItem>>(
    (key: string) => (el: TItem | null) => {
      itemRefs.current[key] = el
    },
    [],
  )

  useLayoutEffect(() => {
    update()
    const ro = new ResizeObserver(() => update())
    if (containerRef.current) ro.observe(containerRef.current)
    return () => ro.disconnect()
  }, [update])

  const recompute = useCallback(() => update(), [update])

  return useMemo(
    () => ({ containerRef, registerItem, indicatorStyle: style, recompute }),
    [registerItem, style, recompute],
  )
}
