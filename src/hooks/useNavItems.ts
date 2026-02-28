import { useTranslation } from 'react-i18next'

import { HouseIcon, BriefcaseIcon, CodeIcon, MailIcon } from '@/components/ui/icons'
import { type navItem } from '@/types/nav'

export const useNavItems = (): navItem[] => {
  const { t } = useTranslation('common')

  return [
    { id: 'hero', label: t('nav.home'), Icon: HouseIcon },
    { id: 'work', label: t('nav.work'), Icon: BriefcaseIcon },
    { id: 'skills', label: t('nav.skills'), Icon: CodeIcon },
    { id: 'contacts', label: t('nav.contacts'), Icon: MailIcon },
  ]
}
