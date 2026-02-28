import { clsx } from 'clsx'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { type FC, type PropsWithChildren, useRef } from 'react'

import styles from './Section.module.css'

type ScrollOffset = NonNullable<Parameters<typeof useScroll>[0]>['offset']

type ScrollFadeOptions = {
  fadeInAt?: number
  fullAt?: number
  fadeOutAt?: number
  goneAt?: number
  offset?: ScrollOffset
}

interface SectionProps extends PropsWithChildren {
  id: string
  className?: string
  scrollFade?: boolean | ScrollFadeOptions
}

const DEFAULT_OFFSET: ScrollOffset = ['start 1', 'end 0']

export const Section: FC<SectionProps> = ({ id, children, className, scrollFade }) => {
  const enabled = !!scrollFade
  const opts: ScrollFadeOptions = typeof scrollFade === 'object' ? scrollFade : {}

  const { fadeInAt = 0.02, fullAt = 0.12, fadeOutAt = 0.94, goneAt = 0.98, offset = DEFAULT_OFFSET } = opts

  const ref = useRef<HTMLElement | null>(null)

  const { scrollYProgress } = useScroll({ target: ref, offset })

  const opacityRaw = useTransform(scrollYProgress, [fadeInAt, fullAt, fadeOutAt, goneAt], [0.02, 1, 1, 0.02])
  const opacity = useSpring(opacityRaw, { stiffness: 180, damping: 30, mass: 0.6 })

  return (
    <motion.section
      ref={ref}
      id={id}
      className={clsx(styles.section, className)}
      style={enabled ? { opacity, willChange: 'transform, opacity' } : undefined}
    >
      {children}
    </motion.section>
  )
}
