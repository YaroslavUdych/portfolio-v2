import { clsx } from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { type FC, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { IconButton } from '@/components/ui/icon-button/IconButton'
import { SunIcon, MoonIcon } from '@/components/ui/icons'
import { LanguageSwitcher } from '@/components/ui/language-switcher/LanguageSwitcher'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useNavItems } from '@/hooks/useNavItems'
import { useUnderlineIndicator } from '@/hooks/useUnderlineIndicator'
import { type Theme, THEMES } from '@/types/themes'
import { scrollToId } from '@/utils/scrollToId'

import styles from './Header.module.css'

interface HeaderProps {
  theme: Theme
  handleToggleTheme: () => void
}

const iconTransition = {
  type: 'tween' as const,
  duration: 0.1,
}

const sunVariants = {
  initial: { opacity: 0, x: -15, y: 10, rotate: -35, scale: 0.95 },
  animate: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 },
  exit: { opacity: 0, x: -15, y: 10, rotate: -35, scale: 0.95 },
}

const moonVariants = {
  initial: { opacity: 0, x: 15, y: 10, rotate: 35, scale: 0.95 },
  animate: { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 },
  exit: { opacity: 0, x: 15, y: 10, rotate: 35, scale: 0.95 },
}

export const Header: FC<HeaderProps> = ({ theme, handleToggleTheme }) => {
  const { t } = useTranslation('common')
  const navItems = useNavItems()
  const activeSection = useActiveSection(navItems.map((i) => i.id))

  const { containerRef, registerItem, indicatorStyle, recompute } = useUnderlineIndicator({
    activeKey: activeSection,
  })

  useEffect(() => {
    recompute()
  }, [recompute, navItems])

  return (
    <header
      ref={containerRef}
      className={styles.header}
    >
      <nav className={styles.nav}>
        {navItems.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            ref={registerItem(id)}
            className={clsx(styles.navLink, { activeLink: id === activeSection })}
            onClick={(e) => {
              e.preventDefault()
              scrollToId(id, { behavior: 'auto' })
            }}
          >
            {label}
          </a>
        ))}
      </nav>

      <span
        className='underline-indicator'
        style={indicatorStyle}
        aria-hidden='true'
      />

      <div className={styles.controls}>
        <LanguageSwitcher />
        <IconButton
          onClick={handleToggleTheme}
          aria-label={t('tooltips.theme_toggle')}
        >
          <AnimatePresence
            mode='wait'
            initial={false}
          >
            {theme === THEMES.DARK ? (
              <motion.span
                key='sun'
                variants={sunVariants}
                initial='initial'
                animate='animate'
                exit='exit'
                transition={iconTransition}
                style={{ display: 'inline-flex' }}
              >
                <SunIcon />
              </motion.span>
            ) : (
              <motion.span
                key='moon'
                variants={moonVariants}
                initial='initial'
                animate='animate'
                exit='exit'
                transition={iconTransition}
                style={{ display: 'inline-flex' }}
              >
                <MoonIcon />
              </motion.span>
            )}
          </AnimatePresence>
        </IconButton>
      </div>
    </header>
  )
}
