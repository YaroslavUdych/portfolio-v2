import { type RefObject, useCallback, useEffect } from 'react'

interface UseClickOutsideParams {
  ref: RefObject<HTMLElement | null>
  callback: () => void
  isActive: boolean
  ignoreRefs?: Array<RefObject<HTMLElement | null>>
}

export const useClickOutside = ({ ref, callback, isActive, ignoreRefs = [] }: UseClickOutsideParams) => {
  const handleClick = useCallback(
    (event: MouseEvent) => {
      const el = ref.current
      if (!el) return

      const isClickInside = el.contains(event.target as Node)
      const isClickIgnored = ignoreRefs.some((ignoreRef) => {
        const ignoreEl = ignoreRef.current
        return ignoreEl ? ignoreEl.contains(event.target as Node) : false
      })

      if (!isClickInside && !isClickIgnored) {
        callback()
      }
    },
    [ref, callback, ignoreRefs],
  )

  useEffect(() => {
    if (isActive) {
      document.addEventListener('mousedown', handleClick)
    }
    return () => {
      if (isActive) {
        document.removeEventListener('mousedown', handleClick)
      }
    }
  }, [handleClick, isActive])
}
