import { type FC, type SVGProps } from 'react'

export type navItemId = 'hero' | 'work' | 'skills' | 'contacts'

export type navItem = {
  id: navItemId
  label: string
  Icon: FC<SVGProps<SVGSVGElement>>
}
