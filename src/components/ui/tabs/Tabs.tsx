import { AnimatePresence, motion } from 'motion/react'
import { type FC, useState, useRef, useLayoutEffect, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'

import { type TabGroup } from './Tabs.types'
import { TechnologyCard } from '@/components/ui/technology-card/TechnologyCard'
import { useUnderlineIndicator } from '@/hooks/useUnderlineIndicator'

import styles from './Tabs.module.css'

interface TabsProps {
  data: TabGroup[]
}

export const Tabs: FC<TabsProps> = ({ data }) => {
  const [active, setActive] = useState(0)
  const { t } = useTranslation('skills')

  const { containerRef, registerItem, indicatorStyle } = useUnderlineIndicator<HTMLButtonElement, HTMLDivElement>({
    activeKey: String(active),
  })

  // For setting consistent height of the content area to avoid layout shifts
  const contentRef = useRef<HTMLDivElement | null>(null)
  const [maxHeight, setMaxHeight] = useState(0)

  useLayoutEffect(() => {
    if (!contentRef.current) return

    const currentHeight = contentRef.current.offsetHeight
    setMaxHeight((prev) => (prev === 0 ? currentHeight : Math.max(prev, currentHeight)))
  }, [active])

  const onTabsKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
    if (!keys.includes(e.key)) return

    e.preventDefault()

    const last = data.length - 1
    let next = active

    if (e.key === 'ArrowRight') next = active === last ? 0 : active + 1
    if (e.key === 'ArrowLeft') next = active === 0 ? last : active - 1
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = last

    setActive(next)

    // move focus to the newly active tab
    const btn = containerRef.current?.querySelector<HTMLButtonElement>(`#tab-${String(next)}`)
    btn?.focus()
  }

  return (
    <div className={styles.tabsCard}>
      <div
        ref={containerRef}
        className={styles.cardsButtonContainer}
        role='tablist'
        aria-label={t('tabs.ariaLabel', { defaultValue: 'Skills tabs' })}
        onKeyDown={onTabsKeyDown}
      >
        {data.map((item, index) => (
          <button
            key={item.id}
            ref={registerItem(String(index))}
            role='tab'
            id={`tab-${String(index)}`}
            aria-selected={active === index}
            aria-controls={`panel-${String(index)}`}
            tabIndex={active === index ? 0 : -1}
            type='button'
            onClick={() => setActive(index)}
          >
            {item.id === 'tools' ? t('tabs.tools') : item.label}
          </button>
        ))}

        <span
          className='underline-indicator'
          style={indicatorStyle}
          aria-hidden='true'
        />
      </div>

      <div style={maxHeight ? { minHeight: maxHeight } : undefined}>
        {data.map((tab, index) => {
          const isActive = active === index
          const content = tab.contentOfTab

          return (
            <div
              key={tab.id}
              role='tabpanel'
              id={`panel-${String(index)}`}
              aria-labelledby={`tab-${String(index)}`}
              hidden={!isActive}
              tabIndex={0}
              ref={isActive ? contentRef : undefined}
              className={styles.contentTabContainerWrapper}
            >
              {isActive && (
                <AnimatePresence mode='wait'>
                  <motion.div
                    key={tab.id}
                    layout
                    className={styles.contentTabContainer}
                  >
                    {content.map((item) => (
                      <motion.div
                        key={item.label}
                        layout
                      >
                        <TechnologyCard item={item} />
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
