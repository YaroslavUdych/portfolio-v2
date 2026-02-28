import { clsx } from 'clsx'
import { type FC } from 'react'
import { useTranslation } from 'react-i18next'

import { Section } from '@/components/layout/section/Section'
import { Card } from '@/components/ui/card/Card'
import { GithubIcon, LinkIcon } from '@/components/ui/icons'
import { Link } from '@/components/ui/link/Link'
import { linkTypes, linkVariants } from '@/components/ui/link/Link.types'
import { Pill } from '@/components/ui/pill/Pill'
import { SectionPill } from '@/components/ui/section-pill/SectionPill'
import { projectsData, workExperience } from '@/data/projectsData'

import styles from './Work.module.css'

export const Work: FC = () => {
  const { t } = useTranslation('work')

  return (
    <Section
      id='work'
      className={styles.workSection}
      scrollFade
    >
      <div className='titleContainer'>
        <SectionPill>{t('experience.pillText')}</SectionPill>
        <h1>{t('experience.title')}</h1>
      </div>

      {workExperience.map((work) => {
        const responsibilities = t(`experience.${work.id}.responsibilities`, { returnObjects: true }) as string[]
        return (
          <div
            key={work.id}
            id={work.id}
            className={styles.experienceWrapper}
          >
            <div className={styles.companyAndPosition}>
              <h2 className={styles.company}>{t(`experience.${work.id}.company`)}</h2>
              <h3 className={styles.position}>{work.position}</h3>
              <p className={styles.durationOfWork}>{work.duration}</p>
            </div>

            <div className='techStack'>
              {work.techstack.map((tech) => (
                <Pill key={tech}>{tech}</Pill>
              ))}
            </div>

            <ul className={styles.responsibilities}>
              {responsibilities.map((r, index) => (
                <li key={index}>{r}</li>
              ))}
            </ul>
          </div>
        )
      })}

      <div
        id='projects'
        className={styles.projectsWrapper}
      >
        <div className={clsx('titleContainer', styles.experienceTitleContainer)}>
          <SectionPill>{t('pillText')}</SectionPill>
          <h1>{t('title')}</h1>
        </div>

        <div className={styles.projectsGrid}>
          {projectsData.map((project) => (
            <div key={project.id}>
              <Card
                id={project.id}
                className={styles.projectCard}
              >
                <div className={styles.imageCardContent}>
                  <img
                    loading='lazy'
                    decoding='async'
                    src={project.image}
                    alt={project.name}
                  />
                </div>

                <div className={styles.textCardContent}>
                  <h2>{project.name}</h2>
                  <p className={styles.descriptionCard}>{t(`pet-projects.${project.id}.description`)}</p>
                </div>

                <div className={clsx(styles.techStackCardContent, 'techStack')}>
                  {project.technologies.map((tech) => (
                    <Pill key={tech}>{tech}</Pill>
                  ))}
                </div>

                <div className={styles.linksCardContent}>
                  <Link
                    href={project.githubLink}
                    type={linkTypes.BUTTON}
                    variant={linkVariants.PRIMARY}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    {t('buttons.view-code')}
                    <GithubIcon />
                  </Link>

                  {project.liveLink && (
                    <Link
                      href={project.liveLink}
                      type={linkTypes.BUTTON}
                      variant={linkVariants.SECONDARY}
                      target='_blank'
                      rel='noopener noreferrer'
                    >
                      {t('buttons.view-project')}
                      <LinkIcon />
                    </Link>
                  )}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
