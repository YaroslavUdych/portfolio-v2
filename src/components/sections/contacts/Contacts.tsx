import { type FC } from 'react'
import { useTranslation, Trans } from 'react-i18next'

import { ContactForm } from '@/components/forms/contact-form/ContactForm'
import { Section } from '@/components/layout/section/Section'
import { Card } from '@/components/ui/card/Card'
import { MailIcon, LinkedinIcon } from '@/components/ui/icons'
import { SectionPill } from '@/components/ui/section-pill/SectionPill'

import styles from './Contacts.module.css'

export const Contacts: FC = () => {
  const { t } = useTranslation('contacts')

  return (
    <Section
      id='contacts'
      scrollFade
    >
      <div className='titleContainer'>
        <SectionPill>{t('pillText')}</SectionPill>
        <h1>{t('title')}</h1>
      </div>

      <Card className={styles.contactsCard}>
        <p className={styles.contactsText}>
          <Trans
            i18nKey='description'
            ns='contacts'
            components={{ br: <br /> }}
          />
        </p>
        <div className={styles.contactsLinks}>
          <a
            className='link'
            href='mailto:udych.dev@gmail.com'
          >
            <MailIcon /> <span>udych.dev@gmail.com</span>
          </a>
          <a
            className='link'
            href='https://www.linkedin.com/in/udych-yaroslav/'
            target='_blank'
            rel='noopener noreferrer'
          >
            <LinkedinIcon />
            <span>LinkedIn</span>
          </a>
        </div>

        <ContactForm />
      </Card>
    </Section>
  )
}
