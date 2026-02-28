export const buttonVariants = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
} as const

export type ButtonVariant = (typeof buttonVariants)[keyof typeof buttonVariants]
