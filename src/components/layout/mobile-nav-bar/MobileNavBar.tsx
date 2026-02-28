import { clsx } from 'clsx'
import { type FC, useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { MobileSettingsPanel } from '@/components/layout/mobile-settings-panel/MobileSettingsPanel'
import { IconButton } from '@/components/ui/icon-button/IconButton'
import { SettingsIcon } from '@/components/ui/icons'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useNavItems } from '@/hooks/useNavItems'
import { useUnderlineIndicator } from '@/hooks/useUnderlineIndicator'
import { scrollToId } from '@/utils/scrollToId'

import styles from './MobileNavBar.module.css'

export const MobileNavBar: FC = () => {
  const { t } = useTranslation('common')

  const [isSettingsPanelOpen, setIsSettingsPanelOpen] = useState(false)
  const onSettingsButtonToggle = () => setIsSettingsPanelOpen((prev) => !prev)
  const onCloseSettingsPanel = () => setIsSettingsPanelOpen(false)

  const settingsButtonRef = useRef<HTMLButtonElement | null>(null)

  const navItems = useNavItems()
  const activeSection = useActiveSection(navItems.map((i) => i.id))
  const activeKey = isSettingsPanelOpen ? 'settings' : activeSection

  const { containerRef, registerItem, indicatorStyle, recompute } = useUnderlineIndicator({ activeKey })

  useEffect(() => {
    requestAnimationFrame(recompute)
  }, [recompute, navItems, isSettingsPanelOpen, activeSection])

  return (
    <>
      <nav
        ref={containerRef}
        aria-label='Bottom navigation'
        className={styles.nav}
      >
        {navItems.map(({ id, label, Icon }) => (
          <a
            ref={registerItem(id)}
            key={id}
            href={`#${id}`}
            className={clsx(styles.navLink, { [styles.activeLink]: id === activeSection && !isSettingsPanelOpen })}
            onClick={(e) => {
              e.preventDefault()
              scrollToId(id, { behavior: 'auto' })
            }}
          >
            <div className={styles.iconWrapper}>
              <Icon />
            </div>

            <span className={styles.navLinkText}>{label}</span>
          </a>
        ))}
        <div
          ref={registerItem('settings')}
          className={styles.buttonWrapper}
        >
          <IconButton
            ref={settingsButtonRef}
            aria-label={t('nav.settings')}
            onClick={onSettingsButtonToggle}
            className={clsx({
              [styles.activeBackground]: isSettingsPanelOpen,
              [styles.activeLink]: isSettingsPanelOpen,
            })}
          >
            <SettingsIcon />
            <span className={styles.navLinkText}>{t('nav.settings')}</span>
          </IconButton>
        </div>

        <span
          className={styles.borderIndicator}
          style={indicatorStyle}
          aria-hidden='true'
        />
      </nav>
      <MobileSettingsPanel
        isOpen={isSettingsPanelOpen}
        onClose={onCloseSettingsPanel}
        settingsButtonRef={settingsButtonRef}
      />
    </>
  )
}
