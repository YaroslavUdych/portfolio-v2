import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import resourcesToBackend from 'i18next-resources-to-backend'
import { initReactI18next } from 'react-i18next'

export const SUPPORTED_LANGS = ['cs', 'en', 'uk'] as const
export type SupportedLang = (typeof SUPPORTED_LANGS)[number]

type JSONModule = Record<string, unknown> | { default: Record<string, unknown> }

const loaders = import.meta.glob('../locales/*/*.json') as Record<string, (() => Promise<JSONModule>) | undefined>

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .use(
    resourcesToBackend(async (lng: string, ns: string) => {
      const key = `../locales/${lng}/${ns}.json`
      const loader = loaders[key]
      if (!loader) {
        return Promise.reject(new Error(`Missing i18n file: ${key}`))
      }
      return loader().then((m) => ('default' in m ? m.default : m))
    }),
  )
  .init({
    fallbackLng: 'en',
    supportedLngs: SUPPORTED_LANGS,
    ns: ['common', 'home', 'work', 'skills', 'contacts'],
    defaultNS: 'common',
    load: 'currentOnly',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
    react: {
      useSuspense: true,
    },
  })

export default i18n
