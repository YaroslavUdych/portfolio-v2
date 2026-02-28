import { type FC } from 'react'
import { useTranslation, Trans } from 'react-i18next'

import { Section } from '@/components/layout/section/Section'
import { BriefcaseIcon, MailIcon, GithubIcon, LinkedinIcon } from '@/components/ui/icons'
import { Link } from '@/components/ui/link/Link'
import { linkTypes, linkVariants } from '@/components/ui/link/Link.types'
import { Pill } from '@/components/ui/pill/Pill'
import { SectionPill } from '@/components/ui/section-pill/SectionPill'
import { techStack } from '@/data/techStack'
import { useScreenBreakpoint } from '@/hooks/useScreenBreakpoint'
import { scrollToId } from '@/utils/scrollToId'

import styles from './Hero.module.css'

export const Hero: FC = () => {
  const { t } = useTranslation('home')
  const isAboveThreshold = useScreenBreakpoint(476)

  return (
    <Section
      id='hero'
      className={styles.heroSection}
      scrollFade
    >
      <div className='titleContainer'>
        <SectionPill>{t('pillText')}</SectionPill>
        <h1>{t('title')}</h1>
      </div>

      <p className={styles.subtitle}>
        <Trans
          i18nKey='subtitle'
          ns='home'
          components={{
            br: <br />,
          }}
        />
      </p>
      <div className={styles.socials}>
        <a
          className='link'
          href='https://www.linkedin.com/in/udych-yaroslav/'
          target='_blank'
          rel='noopener noreferrer'
        >
          <LinkedinIcon />
          <span>LinkedIn</span>
        </a>
        <a
          className='link'
          href='https://github.com/YaroslavUdych'
          target='_blank'
          rel='noopener noreferrer'
        >
          <GithubIcon />
          <span>GitHub</span>
        </a>
      </div>

      <div className='techStack'>
        {techStack.map((t) => (
          <Pill key={t}>{t}</Pill>
        ))}
      </div>
      <div className={styles.cta}>
        <Link
          type={linkTypes.BUTTON}
          variant={linkVariants.PRIMARY}
          href='#projects'
          onClick={(e) => {
            e.preventDefault()
            scrollToId('projects', { behavior: 'auto' })
          }}
        >
          {isAboveThreshold ? t('toProjectsButtonShort') : t('toProjectsButton')}
          <BriefcaseIcon />
        </Link>
        <Link
          type={linkTypes.BUTTON}
          variant={linkVariants.SECONDARY}
          href='#contacts'
          onClick={(e) => {
            e.preventDefault()
            scrollToId('contacts', { behavior: 'auto' })
          }}
        >
          {t('contactButton')}
          <MailIcon />
        </Link>
      </div>
    </Section>
  )
}
