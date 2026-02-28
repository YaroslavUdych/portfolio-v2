import { clsx } from 'clsx'
import { motion } from 'motion/react'
import { type FC, memo } from 'react'
import { useTranslation } from 'react-i18next'

import { MoonIcon, SunIcon } from '@/components/ui/icons'
import { THEMES, type Theme } from '@/types/themes'

import styles from './MobileThemeToggle.module.css'

interface MobileThemeToggleProps {
  theme: Theme
  switchTheme: (theme: Theme) => void
}

const sunVariants = {
  inactive: {
    opacity: 0.6,
    x: -8,
    y: 8,
    rotate: -35,
    scale: 0.95,
  },
  active: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
  },
}

const moonVariants = {
  inactive: {
    opacity: 0.6,
    x: 8,
    y: 8,
    rotate: 35,
    scale: 0.95,
  },
  active: {
    opacity: 1,
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
  },
}

const transition = {
  type: 'tween' as const,
  duration: 0.1,
}

export const MobileThemeToggle: FC<MobileThemeToggleProps> = memo(({ theme, switchTheme }) => {
  const { t } = useTranslation('common')

  return (
    <div
      className={styles.mobileThemeToggle}
      aria-label={t('a11y.mobile_theme_toggle')}
    >
      {Object.values(THEMES).map((themeOption) => {
        const isActive = themeOption === theme
        const isLight = themeOption === THEMES.LIGHT

        return (
          <button
            type='button'
            aria-pressed={isActive}
            key={themeOption}
            onClick={() => switchTheme(themeOption)}
            className={clsx(styles.themeButton, {
              [styles.activeTheme]: isActive,
            })}
          >
            {isLight ? t('theme.light') : t('theme.dark')}

            <motion.span
              variants={isLight ? sunVariants : moonVariants}
              initial={false}
              animate={isActive ? 'active' : 'inactive'}
              transition={transition}
              style={{ display: 'inline-flex' }}
            >
              {isLight ? <SunIcon /> : <MoonIcon />}
            </motion.span>
          </button>
        )
      })}
    </div>
  )
})
