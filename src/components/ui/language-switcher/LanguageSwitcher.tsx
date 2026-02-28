import { type FC, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

import { Select } from '@/components/ui/select/Select'
import { type SelectOption } from '@/components/ui/select/Select.types'
import { useCurrentLanguage } from '@/hooks/useCurrentLanguage'
import i18n, { SUPPORTED_LANGS, type SupportedLang } from '@/i18n/i18n'

import czflag from '@/assets/flags/CZ.svg'
import gbflag from '@/assets/flags/GB.svg'
import uaflag from '@/assets/flags/UA.svg'

const FLAG_BY_LANG: Record<SupportedLang, string> = {
  cs: czflag,
  en: gbflag,
  uk: uaflag,
}

interface LanguageSwitcherProps {
  shouldShowLabel?: boolean
}

export const LanguageSwitcher: FC<LanguageSwitcherProps> = ({ shouldShowLabel }) => {
  const { currentLang, changeLang } = useCurrentLanguage()
  const { t } = useTranslation('common')

  const languageOptions: SelectOption[] = useMemo(() => {
    return SUPPORTED_LANGS.map((lang) => ({
      label: t(`languages.${lang}`),
      value: lang,
      image: FLAG_BY_LANG[lang],
    }))
  }, [t])

  return (
    <Select
      shouldShowLabel={shouldShowLabel}
      ariaLabel={t('a11y.language_switcher')}
      options={languageOptions}
      value={currentLang}
      onChange={(value) => {
        void (async () => {
          const next = value as SupportedLang
          if (next === currentLang) return
          await changeLang(next)

          const tNext = i18n.getFixedT(next, 'common')
          toast.success(
            tNext('notifications.language_changed', {
              language: tNext(`languages.${next}`),
            }),
          )
        })()
      }}
    />
  )
}
