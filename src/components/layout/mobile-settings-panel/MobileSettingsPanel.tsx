import { AnimatePresence, cubicBezier, motion } from 'motion/react'
import { type FC, type RefObject, useEffect, useCallback, useRef, useMemo } from 'react'
import { useTranslation } from 'react-i18next'

import { LanguageSwitcher } from '@/components/ui/language-switcher/LanguageSwitcher'
import { MobileThemeToggle } from '@/components/ui/mobile-theme-toggle/MobileThemeToggle'
import { Overlay } from '@/components/ui/overlay/Overlay'
import { useClickOutside } from '@/hooks/useClickOutside'
import { useTheme } from '@/hooks/useTheme'
import { type Theme } from '@/types/themes'

import styles from './MobileSettingsPanel.module.css'

interface MobileSettingsPanelProps {
  isOpen: boolean
  onClose: () => void
  settingsButtonRef?: RefObject<HTMLButtonElement | null>
}

export const MobileSettingsPanel: FC<MobileSettingsPanelProps> = ({ isOpen, onClose, settingsButtonRef }) => {
  const { t } = useTranslation('common')

  const { theme, toggleTheme } = useTheme()
  const onSwitchTheme = useCallback(
    (selectedTheme: Theme) => {
      if (selectedTheme !== theme) {
        toggleTheme()
      }
    },
    [theme, toggleTheme],
  )

  const panelRef = useRef<HTMLDivElement | null>(null)
  const ignoreRefs = useMemo(() => (settingsButtonRef ? [settingsButtonRef] : []), [settingsButtonRef])
  useClickOutside({
    ref: panelRef,
    callback: onClose,
    isActive: isOpen,
    ignoreRefs: ignoreRefs,
  })

  useEffect(() => {
    document.body.classList.toggle('no-scroll', isOpen)
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            ref={panelRef}
            className={styles.mobileSettingsPanel}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            initial={{ x: '100%' }}
            transition={{
              duration: 0.25,
              ease: cubicBezier(0.4, 1, 0.9, 1),
              delay: 0.1,
            }}
          >
            <h2 className={styles.title}>{t('mobile_settings_panel.title')}</h2>
            <div className={styles.section}>
              <p className={styles.subtitle}>{t('mobile_settings_panel.current_theme')}</p>
              <MobileThemeToggle
                theme={theme}
                switchTheme={onSwitchTheme}
              />
            </div>

            <div className={styles.section}>
              <p className={styles.subtitle}>{t('mobile_settings_panel.current_language')}</p>
              <LanguageSwitcher shouldShowLabel />
            </div>
          </motion.div>
          <Overlay />
        </>
      )}
    </AnimatePresence>
  )
}
