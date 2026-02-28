import { motion } from 'motion/react'
import { type FC } from 'react'

import styles from './Overlay.module.css'

export const Overlay: FC = () => {
  return (
    <motion.div
      animate={{ opacity: 1 }}
      className={styles.overlay}
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      transition={{
        duration: 0.1,
        ease: 'easeInOut',
      }}
    />
  )
}
