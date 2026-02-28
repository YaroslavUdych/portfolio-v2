import { clsx } from 'clsx'
import { type PropsWithChildren } from 'react'

import styles from './Card.module.css'

interface CardProps extends PropsWithChildren {
  className?: string
  id?: string
}

export const Card = ({ children, className, id }: CardProps) => {
  return (
    <div
      id={id}
      className={clsx(styles.card, className)}
    >
      {children}
    </div>
  )
}
