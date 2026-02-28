export const linkTypes = {
  BUTTON: 'button',
  ICON: 'icon',
} as const

export const linkVariants = {
  PRIMARY: 'primary',
  SECONDARY: 'secondary',
} as const

export type LinkType = (typeof linkTypes)[keyof typeof linkTypes]
export type LinkVariant = (typeof linkVariants)[keyof typeof linkVariants]
