import { useCallback, useEffect, useState } from 'react'

import i18n, { type SupportedLang } from '@/i18n/i18n'

export function useCurrentLanguage() {
  const initial = i18n.resolvedLanguage as SupportedLang
  const [currentLang, setCurrentLang] = useState<SupportedLang>(initial)

  const changeLang = useCallback((lng: SupportedLang) => i18n.changeLanguage(lng), [])

  useEffect(() => {
    const onLangChange = () => {
      const lang = i18n.resolvedLanguage as SupportedLang
      document.documentElement.lang = lang
      setCurrentLang(lang)
    }
    onLangChange()
    i18n.on('languageChanged', onLangChange)
    return () => i18n.off('languageChanged', onLangChange)
  }, [])

  return { currentLang, changeLang }
}
