import { clsx } from 'clsx'
import { type FC, type ButtonHTMLAttributes, type ReactNode } from 'react'

import { type ButtonVariant, buttonVariants } from './Button.types'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant: ButtonVariant
  className?: string
}

export const Button: FC<ButtonProps> = ({ children, variant, className, ...props }) => {
  return (
    <button
      type='button'
      {...props}
      className={clsx('button', {
        'button-primary': variant === buttonVariants.PRIMARY,
        'button-secondary': variant === buttonVariants.SECONDARY,
        [className as string]: !!className,
      })}
    >
      {children}
    </button>
  )
}
