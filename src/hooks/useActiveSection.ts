import { useEffect, useState } from 'react'

export const useActiveSection = (sectionIds: string[]) => {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const handler = () => {
      const scrollY = window.scrollY + window.innerHeight / 2
      let current: HTMLElement | null = null

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.offsetTop <= scrollY) {
          current = el
        } else {
          break
        }
      }

      setActiveId(current ? current.id : null)
    }

    handler()

    window.addEventListener('scroll', handler, { passive: true })

    return () => window.removeEventListener('scroll', handler)
  }, [sectionIds])

  return activeId
}
