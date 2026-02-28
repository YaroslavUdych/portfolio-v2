import { clsx } from 'clsx'
import { AnimatePresence, motion } from 'motion/react'
import { type FC, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react'

import { ChevronRightIcon } from '@/components/ui/icons'
import { type SelectOption } from '@/components/ui/select/Select.types'
import { useClickOutside } from '@/hooks/useClickOutside'

import styles from './Select.module.css'

interface SelectProps {
  options: SelectOption[]
  value: string
  onChange: (value: string) => void
  ariaLabel?: string
  shouldShowLabel?: boolean
}

const springConfig = { type: 'spring', stiffness: 350, damping: 20, mass: 0.5 } as const
const animateConfig = { opacity: 1, scale: 1, x: '-50%' } as const
const exitConfig = { opacity: 0, scale: 0.5, x: '-50%' } as const
const initialConfig = { opacity: 0, scale: 0.5, x: '-50%' } as const
const iconTransition = { type: 'tween', duration: 0.1 } as const

export const Select: FC<SelectProps> = ({ options, value, onChange, ariaLabel, shouldShowLabel }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      options.findIndex((o) => o.value === value),
    ),
  )

  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const listRef = useRef<HTMLUListElement | null>(null)

  const listboxId = useId()
  const labelId = useId()

  const selected = useMemo(() => options.find((o) => o.value === value), [options, value])

  // Accessible name for the button (always present when label isn't shown)
  const computedAriaLabel = useMemo(() => {
    return ariaLabel ?? selected?.label ?? 'Select option'
  }, [ariaLabel, selected?.label])

  useClickOutside({
    ref: wrapperRef,
    callback: () => setIsOpen(false),
    isActive: isOpen,
  })

  // Keep activeIndex in sync with current value when opening
  useEffect(() => {
    if (!isOpen) return
    const idx = options.findIndex((o) => o.value === value)
    setActiveIndex(Math.max(0, idx))
  }, [isOpen, options, value])

  // Ensure highlighted option is visible
  useEffect(() => {
    if (!isOpen) return
    const el = document.getElementById(`${listboxId}-opt-${activeIndex.toString()}`)
    el?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, isOpen, listboxId])

  const closeAndFocusButton = () => {
    setIsOpen(false)
    buttonRef.current?.focus()
  }

  const commitIndex = (idx: number) => {
    if (idx < 0 || idx >= options.length) return
    onChange(options[idx].value)
    closeAndFocusButton()
  }

  const onButtonKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (options.length === 0) return

    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        e.preventDefault()
        setIsOpen(true)
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        setIsOpen((v) => !v)
        break
      default:
        break
    }
  }

  const onListKeyDown = (e: KeyboardEvent<HTMLUListElement>) => {
    if (options.length === 0) return

    switch (e.key) {
      case 'Escape':
        e.preventDefault()
        closeAndFocusButton()
        break
      case 'ArrowDown':
        e.preventDefault()
        setActiveIndex((i) => (i + 1) % options.length)
        break
      case 'ArrowUp':
        e.preventDefault()
        setActiveIndex((i) => (i - 1 + options.length) % options.length)
        break
      case 'Home':
        e.preventDefault()
        setActiveIndex(0)
        break
      case 'End':
        e.preventDefault()
        setActiveIndex(options.length - 1)
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        commitIndex(activeIndex)
        break
      case 'Tab':
        // allow normal tabbing, but close menu
        setIsOpen(false)
        break
      default:
        break
    }
  }

  return (
    <div
      role='group'
      className={styles.selectWrapper}
      ref={wrapperRef}
      // if label not shown, don't add extra label semantics here
      aria-labelledby={shouldShowLabel ? labelId : undefined}
    >
      <button
        ref={buttonRef}
        type='button'
        role='combobox'
        aria-haspopup='listbox'
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-label={shouldShowLabel ? undefined : computedAriaLabel}
        aria-activedescendant={isOpen ? `${listboxId}-opt-${activeIndex.toString()}` : undefined}
        className={clsx(shouldShowLabel ? ['button', 'button-primary'] : 'iconButton')}
        onClick={() => setIsOpen((v) => !v)}
        onKeyDown={onButtonKeyDown}
      >
        <AnimatePresence
          mode='wait'
          initial={false}
        >
          {selected?.image ? (
            <motion.img
              key={selected.value}
              src={selected.image}
              alt=''
              aria-hidden='true'
              className={styles.imageOption}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={iconTransition}
            />
          ) : null}
        </AnimatePresence>

        {shouldShowLabel && selected?.label}

        {shouldShowLabel && (
          <motion.span
            aria-hidden='true'
            animate={{ rotate: isOpen ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronRightIcon />
          </motion.span>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            ref={listRef}
            role='listbox'
            id={listboxId}
            tabIndex={-1}
            className={styles.optionsList}
            animate={animateConfig}
            exit={exitConfig}
            initial={initialConfig}
            transition={springConfig}
            onKeyDown={onListKeyDown}
          >
            {options.map((option, index) => {
              const isSelected = option.value === value
              const isActive = index === activeIndex

              return (
                <li
                  id={`${listboxId}-opt-${index.toString()}`}
                  role='option'
                  aria-selected={isSelected}
                  key={option.value}
                  className={clsx(styles.optionItem, {
                    [styles.selectedItem]: isSelected,
                    [styles.activeItem]: isActive, // (optional) add CSS if you want highlight styling
                  })}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => commitIndex(index)}
                >
                  {option.image && (
                    <img
                      src={option.image}
                      alt=''
                      aria-hidden='true'
                      className={styles.imageOption}
                    />
                  )}
                  {option.label}
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
