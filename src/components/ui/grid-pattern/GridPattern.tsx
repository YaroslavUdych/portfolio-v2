import { type FC, useId } from 'react'

import styles from './GridPattern.module.css'

interface GridPatternProps {
  width?: number
  height?: number
  x?: number
  y?: number
}
export const GridPattern: FC<GridPatternProps> = ({ width = 55, height = 55, x = -10, y = -10 }) => {
  const id = useId()
  return (
    <svg
      aria-hidden='true'
      className={styles.gridPattern}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits='userSpaceOnUse'
          x={x}
          y={y}
        >
          <path
            d={`M.5 ${String(height)}V.5H${String(width)}`}
            fill='none'
          />
        </pattern>
      </defs>
      <rect
        width='100%'
        height='100%'
        strokeWidth={0}
        fill={`url(#${id})`}
      />
    </svg>
  )
}
