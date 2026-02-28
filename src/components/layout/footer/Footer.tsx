import { type FC } from 'react'
import { useTranslation } from 'react-i18next'

import styles from './Footer.module.css'

export const Footer: FC = () => {
  const { t } = useTranslation('common')

  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      ©{currentYear} Yaroslav Udych. {t('footer.rights')}
    </footer>
  )
}
