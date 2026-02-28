import { useEffect, useState } from 'react'

import { THEMES, type Theme } from '@/types/themes'

/**
 * Determines the initial theme before React renders.
 * - If the theme is explicitly set on <html data-theme="...">, use that.
 * - Otherwise, detect the system preference via prefers-color-scheme.
 */
const getInitialTheme = (): Theme => {
  const datasetTheme = document.documentElement.dataset.theme

  if (datasetTheme === THEMES.LIGHT || datasetTheme === THEMES.DARK) {
    return datasetTheme
  }

  // Fallback to system preference if no explicit theme is set
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? THEMES.DARK : THEMES.LIGHT
}

/**
 * React hook for managing theme state and synchronization between:
 * - LocalStorage (user's saved choice)
 * - System color scheme (prefers-color-scheme)
 * - DOM <html data-theme="..."> attribute
 */
export const useTheme = () => {
  // Initialize theme once using the current DOM or system preference
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    // If the user has a saved theme, do not react to system changes
    if (localStorage.getItem('theme')) return

    // Listen for system theme changes only when no saved theme is present
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? THEMES.DARK : THEMES.LIGHT)
    }

    media.addEventListener('change', handler)
    return () => media.removeEventListener('change', handler)
  }, [])

  /**
   * Toggles between light and dark themes.
   * Updates:
   * - DOM (data-theme attribute)
   * - LocalStorage (persistent user preference)
   * - React state (to trigger UI updates)
   */
  const toggleTheme = () => {
    const current =
      document.documentElement.dataset.theme ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? THEMES.DARK : THEMES.LIGHT)

    const next = current === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK

    // enable smooth transition before changing theme
    document.documentElement.classList.add('theme-transition')

    // switch theme
    document.documentElement.dataset.theme = next
    localStorage.setItem('theme', next)
    setTheme(next)

    // remove transition class after animation ends
    window.setTimeout(() => {
      document.documentElement.classList.remove('theme-transition')
    }, 300)
  }

  return { theme, toggleTheme }
}
