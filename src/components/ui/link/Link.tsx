import { clsx } from 'clsx'
import { type FC, type AnchorHTMLAttributes, type ReactNode } from 'react'

import { type LinkType, type LinkVariant, linkTypes, linkVariants } from './Link.types'

import styles from './Link.module.css'

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode
  type: LinkType
  variant: LinkVariant
}

export const Link: FC<LinkProps> = ({ children, type, variant, ...props }) => {
  return (
    <a
      className={clsx(
        type === linkTypes.ICON ? ['iconButton', styles.linkIconVariant] : ['button', 'button-primary'],
        variant === linkVariants.SECONDARY && type === linkTypes.BUTTON && styles.linkButtonTypeSecondary,
      )}
      {...props}
    >
      {children}
    </a>
  )
}
