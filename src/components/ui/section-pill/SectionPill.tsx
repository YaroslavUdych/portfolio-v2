import { type ReactNode, type FC } from 'react'

import styles from './SectionPill.module.css'

interface SectionPillProps {
  children: ReactNode
}

export const SectionPill: FC<SectionPillProps> = ({ children }) => {
  return (
    <div className={styles.badge}>
      <span className={styles.badgeDot}></span>
      <span className={styles.text}>{children}</span>
    </div>
  )
}
