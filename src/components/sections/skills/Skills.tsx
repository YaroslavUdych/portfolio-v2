import { type FC } from 'react'
import { useTranslation } from 'react-i18next'

import { Section } from '@/components/layout/section/Section'
import { SectionPill } from '@/components/ui/section-pill/SectionPill'
import { Tabs } from '@/components/ui/tabs/Tabs'
import { skillsData } from '@/data/skillsData'

import styles from './Skills.module.css'

export const Skills: FC = () => {
  const { t } = useTranslation('skills')
  return (
    <Section
      id='skills'
      className={styles.skillsSection}
      scrollFade
    >
      <div className='titleContainer'>
        <SectionPill>{t('pillText')}</SectionPill>
        <h1>{t('title')}</h1>
      </div>
      <Tabs data={skillsData} />
    </Section>
  )
}
