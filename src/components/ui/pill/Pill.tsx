import { type ReactNode, type FC } from 'react'

import styles from './Pill.module.css'

interface PillProps {
  children: ReactNode
}

export const Pill: FC<PillProps> = ({ children }) => {
  return <span className={styles.pill}>{children}</span>
}
