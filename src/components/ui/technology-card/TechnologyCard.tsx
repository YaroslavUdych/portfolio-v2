import { motion } from 'motion/react'
import { type FC } from 'react'

import { type contentOfTab } from '@/components/ui/tabs/Tabs.types'

import styles from './TechnologyCard.module.css'

interface TechnologyCardProps {
  item: contentOfTab
}

export const TechnologyCard: FC<TechnologyCardProps> = ({ item }) => {
  return (
    <motion.div
      className={styles.technologyCard}
      initial={{ opacity: 0, y: 6, scale: 0.98 }}
      exit={{ opacity: 0, y: -10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'tween' as const, duration: 0.15, ease: 'easeOut' }}
    >
      <div className={styles.imageContainer}>
        <img
          src={item.icon}
          alt={item.label}
        />
      </div>
      <p className={styles.label}>{item.label}</p>
    </motion.div>
  )
}
