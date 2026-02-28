import { clsx } from 'clsx'
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  className?: string
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(({ children, className, ...props }, ref) => {
  return (
    <button
      ref={ref}
      className={clsx('iconButton', className)}
      {...props}
    >
      {children}
    </button>
  )
})
