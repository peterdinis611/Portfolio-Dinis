'use client'

import * as stylex from '@stylexjs/stylex'
import { Download, Printer } from '@/components/icons/pulso'
import { AvailabilityBanner } from '@/components/notion/AvailabilityBanner'
import { EmailDisplay } from '@/components/ui/EmailDisplay'
import { useToast } from '@/components/ui/Toast'
import {
  cvCertifications,
  cvCompetencies,
  cvEducation,
  cvLanguages,
  cvLeadership,
  cvMeta,
  cvSkillGroups,
} from '@/data/cv'
import { profile, projects, socials } from '@/data/portfolio'
import type { Lang } from '@/i18n/translations'
import { translations } from '@/i18n/translations'
import { celebrateCvExport } from '@/lib/cv-celebrate'
import { noteHref, pageHref, projectHref } from '@/lib/portfolio-route'
import { sx } from '@/lib/sx'
import { shared } from '@/styles/shared.stylex'
import { colors } from '@/styles/tokens.stylex'
import {
  BlockDivider,
  BlockHeading,
  BlockText,
  PageShell,
  PageTitle,
  PropertyRow,
  TagList,
} from '../blocks'
import { MotionSection } from '../motion'

const styles = stylex.create({
  toolbar: {
    marginBottom: '0.25rem',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '0.375rem',
    '@media print': {
      display: 'none',
    },
  },
  download: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.375rem',
    borderRadius: 4,
    paddingInline: '0.625rem',
    paddingBlock: '0.375rem',
    fontSize: 13,
    fontWeight: 500,
    color: {
      default: colors.mutedForeground,
      ':hover': colors.foreground,
    },
    backgroundColor: {
      default: 'transparent',
      ':hover': {
        default: 'rgba(55,53,47,0.08)',
        [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.055)',
      },
    },
    transitionProperty: 'color, background-color',
    transitionDuration: '150ms',
  },
  printBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.375rem',
    borderRadius: 4,
    backgroundColor: colors.primary,
    paddingInline: '0.625rem',
    paddingBlock: '0.375rem',
    fontSize: 13,
    fontWeight: 500,
    color: colors.primaryForeground,
    opacity: {
      default: 1,
      ':hover': 0.9,
    },
    transitionProperty: 'opacity',
    transitionDuration: '150ms',
  },
  availability: {
    borderRadius: 3,
    backgroundColor: {
      default: 'rgba(55,53,47,0.06)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.08)',
    },
    paddingInline: '0.375rem',
    paddingBlock: '0.125rem',
    fontSize: 12,
    fontWeight: 500,
    color: colors.mutedForeground,
  },
  headerSection: {
    marginTop: '0.5rem',
  },
  header: {
    marginBottom: '0.25rem',
  },
  name: {
    fontSize: 32,
    fontWeight: 700,
    lineHeight: 1.15,
    letterSpacing: '-0.02em',
    color: colors.foreground,
    '@media (min-width: 640px)': {
      fontSize: 36,
    },
  },
  role: {
    marginTop: '0.25rem',
    fontSize: 16,
    fontWeight: 600,
    color: colors.foreground,
  },
  subtitle: {
    marginTop: '0.25rem',
    fontSize: 15,
    color: colors.mutedForeground,
  },
  contact: {
    marginBlock: '1rem',
  },
  contactList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.125rem',
  },
  textLink: {
    color: 'var(--link)',
    textDecorationLine: {
      default: 'none',
      ':hover': 'underline',
    },
  },
  socials: {
    display: 'flex',
    flexWrap: 'wrap',
    columnGap: '0.75rem',
    rowGap: '0.25rem',
  },
  layout: {
    display: 'grid',
    gap: '2.5rem',
    '@media (min-width: 1280px)': {
      gridTemplateColumns: 'minmax(0,1fr) minmax(280px,0.42fr)',
      gap: '3rem',
    },
  },
  main: {
    minWidth: 0,
  },
  headingFlush: {
    marginTop: 0,
  },
  jobs: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  avoidBreak: {
    breakInside: 'avoid',
  },
  jobHead: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    columnGap: '0.75rem',
    rowGap: '0.25rem',
  },
  jobRole: {
    fontSize: 17,
    fontWeight: 600,
    letterSpacing: '-0.01em',
    color: colors.foreground,
  },
  jobPeriod: {
    fontSize: 13,
    color: colors.mutedForeground,
    fontVariantNumeric: 'tabular-nums',
  },
  jobCompany: {
    marginTop: '0.125rem',
    fontSize: 14,
    color: colors.mutedForeground,
  },
  jobSummary: {
    marginTop: '0.5rem',
    fontSize: 15,
    lineHeight: 1.55,
    color: 'color-mix(in srgb, var(--foreground) 90%, transparent)',
  },
  highlights: {
    marginTop: '0.5rem',
    listStyleType: 'disc',
    paddingInlineStart: '1.5rem',
    fontSize: 15,
    lineHeight: 1.55,
    color: 'color-mix(in srgb, var(--foreground) 85%, transparent)',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.375rem',
    '::marker': {
      color: colors.mutedForeground,
    },
  },
  highlightItem: {
    paddingLeft: '0.25rem',
  },
  jobProjects: {
    marginTop: '0.5rem',
    fontSize: 13,
    lineHeight: 1.625,
    color: colors.mutedForeground,
  },
  jobProjectsLabel: {
    fontWeight: 500,
    color: 'color-mix(in srgb, var(--foreground) 75%, transparent)',
  },
  jobTech: {
    marginTop: '0.625rem',
  },
  earlyJobs: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  earlyRole: {
    fontSize: 15,
    fontWeight: 600,
    color: colors.foreground,
  },
  earlyPeriod: {
    fontSize: 12.5,
    color: colors.mutedForeground,
    fontVariantNumeric: 'tabular-nums',
  },
  earlyCompany: {
    fontSize: 13.5,
    color: colors.mutedForeground,
  },
  earlySummary: {
    marginTop: '0.25rem',
    fontSize: 14,
    lineHeight: 1.625,
    color: 'color-mix(in srgb, var(--foreground) 85%, transparent)',
  },
  projectGrid: {
    display: 'grid',
    gap: '0.5rem',
    '@media (min-width: 640px)': {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    },
  },
  projectCard: {
    display: 'flex',
    height: '100%',
    flexDirection: 'column',
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: {
      default: 'rgba(55,53,47,0.09)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.09)',
    },
    padding: '0.75rem',
    backgroundColor: {
      default: 'transparent',
      ':hover': {
        default: 'rgba(55,53,47,0.04)',
        [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.04)',
      },
    },
    transitionProperty: 'background-color',
    transitionDuration: '150ms',
  },
  projectName: {
    fontSize: 15,
    fontWeight: 600,
    color: {
      default: colors.foreground,
      [stylex.when.ancestor(':hover')]: 'var(--link)',
    },
  },
  projectTech: {
    marginTop: '0.25rem',
    fontSize: 12.5,
    lineHeight: 1.375,
    color: colors.mutedForeground,
  },
  projectDesc: {
    marginTop: '0.5rem',
    fontSize: 13.5,
    lineHeight: 1.625,
    color: 'color-mix(in srgb, var(--foreground) 80%, transparent)',
  },
  more: {
    marginTop: '2rem',
    '@media print': {
      display: 'none',
    },
  },
  moreLinks: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  aside: {
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
    '@media (min-width: 1280px)': {
      position: 'sticky',
      top: '1.5rem',
      alignSelf: 'flex-start',
    },
  },
  skillGroups: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  skillTitle: {
    marginBottom: '0.375rem',
    fontSize: 13,
    fontWeight: 600,
    color: colors.foreground,
  },
  competencyList: {
    listStyleType: 'disc',
    paddingInlineStart: '1.25rem',
    fontSize: 14,
    lineHeight: 1.55,
    color: 'color-mix(in srgb, var(--foreground) 85%, transparent)',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.375rem',
    '::marker': {
      color: colors.mutedForeground,
    },
  },
  eduList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  eduSchool: {
    fontSize: 14,
    fontWeight: 600,
    color: colors.foreground,
  },
  eduPeriod: {
    fontSize: 12.5,
    color: colors.mutedForeground,
    fontVariantNumeric: 'tabular-nums',
  },
  eduDetail: {
    marginTop: '0.25rem',
    fontSize: 13.5,
    lineHeight: 1.625,
    color: colors.mutedForeground,
  },
  eduBullets: {
    marginTop: '0.375rem',
    listStyleType: 'disc',
    paddingInlineStart: '1.25rem',
    fontSize: 13,
    color: colors.mutedForeground,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
    '::marker': {
      color: colors.mutedForeground,
    },
  },
  langList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  langRow: {
    display: 'grid',
    gridTemplateColumns: '1fr auto',
    gap: '0.5rem',
    borderRadius: 4,
    paddingInline: '0.25rem',
    paddingBlock: '0.375rem',
    fontSize: 14,
    backgroundColor: {
      default: 'transparent',
      ':hover': {
        default: 'rgba(55,53,47,0.04)',
        [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.04)',
      },
    },
  },
  langName: {
    fontWeight: 500,
    color: colors.foreground,
  },
  langLevel: {
    color: colors.mutedForeground,
  },
  leadership: {
    fontSize: 14,
  },
  contactCard: {
    borderRadius: 4,
    backgroundColor: {
      default: 'rgba(55,53,47,0.04)',
      [stylex.when.ancestor('[class~="dark"]')]: 'rgba(255,255,255,0.04)',
    },
    paddingInline: '0.875rem',
    paddingBlock: '0.75rem',
  },
  contactTitle: {
    fontSize: 13,
    fontWeight: 600,
    color: colors.foreground,
  },
  contactBio: {
    marginTop: '0.375rem',
    fontSize: 14,
    lineHeight: 1.55,
    color: colors.mutedForeground,
  },
  contactCta: {
    marginTop: '0.5rem',
    display: 'inline-flex',
    fontSize: 14,
    fontWeight: 500,
    color: 'var(--link)',
    textDecorationLine: {
      default: 'none',
      ':hover': 'underline',
    },
  },
})

export function CvPage({ lang }: { lang: Lang }) {
  const t = translations[lang]
  const ui = t.ui
  const { toast } = useToast()
  const productionJobs = t.experience.filter((job) => job.tier === 'production')
  const earlyJobs = t.experience.filter((job) => job.tier === 'early')

  const onDownload = () => {
    celebrateCvExport('download', lang, toast)
  }

  const onPrint = () => {
    celebrateCvExport('print', lang, toast)
    window.setTimeout(() => window.print(), 280)
  }

  return (
    <PageShell className="cv-page">
      <MotionSection>
        <div {...sx(styles.toolbar)}>
          <a
            href={cvMeta.pdfHref}
            download={cvMeta.pdfFileName}
            onClick={onDownload}
            {...sx(styles.download)}
          >
            <Download {...sx(shared.iconXs)} strokeWidth={2} />
            {ui.cvDownload}
          </a>
          <button type="button" onClick={onPrint} {...sx(styles.printBtn)}>
            <Printer {...sx(shared.iconXs)} strokeWidth={2} />
            {ui.cvPrint}
          </button>
        </div>

        <PageTitle
          icon="📄"
          description={ui.cvIntro}
          meta={<span {...sx(styles.availability)}>{cvMeta.availabilityLine[lang]}</span>}
        >
          {ui.cv}
        </PageTitle>

        <AvailabilityBanner lang={lang} />
      </MotionSection>

      <MotionSection delay={0.04} className={sx(styles.headerSection).className}>
        <header {...sx(styles.header)}>
          <h2 {...sx(styles.name)}>{profile.name}</h2>
          <p {...sx(styles.role)}>{t.profile.title}</p>
          <p {...sx(styles.subtitle)}>{t.profile.subtitle}</p>
        </header>

        <section {...sx(styles.contact)} aria-label={ui.cvContact}>
          <dl {...sx(styles.contactList)}>
            <PropertyRow icon="🎯" label={ui.cvTarget}>
              {cvMeta.targetRole[lang]}
            </PropertyRow>
            <PropertyRow icon="📍" label={ui.locationLabel}>
              {ui.contactLocation}
            </PropertyRow>
            <PropertyRow icon="📞" label={ui.phoneLabel}>
              <a href={`tel:${profile.phoneHref}`} {...sx(styles.textLink)}>
                {profile.phone}
              </a>
            </PropertyRow>
            <PropertyRow icon="✉️" label={ui.emailLabel}>
              <EmailDisplay />
            </PropertyRow>
            <PropertyRow icon="🔗" label={ui.followMe}>
              <span {...sx(styles.socials)}>
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    {...sx(styles.textLink)}
                  >
                    {social.name}
                  </a>
                ))}
              </span>
            </PropertyRow>
          </dl>
        </section>

        <BlockDivider />
      </MotionSection>

      <MotionSection delay={0.06}>
        <div {...sx(styles.layout, 'cv-layout')}>
          <div {...sx(styles.main, 'cv-main')}>
            <BlockHeading className={sx(styles.headingFlush).className}>
              {ui.cvSummary}
            </BlockHeading>
            <BlockText>{cvMeta.summary[lang]}</BlockText>

            <BlockHeading>{ui.cvExperience}</BlockHeading>
            <div {...sx(styles.jobs)}>
              {productionJobs.map((job) => (
                <article key={job.id} {...sx(styles.avoidBreak, 'cv-job')}>
                  <div {...sx(styles.jobHead)}>
                    <h3 {...sx(styles.jobRole)}>{job.role}</h3>
                    <time {...sx(styles.jobPeriod)}>{job.period}</time>
                  </div>
                  <p {...sx(styles.jobCompany)}>{job.company}</p>
                  {'summary' in job && job.summary ? (
                    <p {...sx(styles.jobSummary)}>{job.summary}</p>
                  ) : null}
                  <ul {...sx(styles.highlights)}>
                    {job.highlights.map((item) => (
                      <li key={item} {...sx(styles.highlightItem)}>
                        {item}
                      </li>
                    ))}
                  </ul>
                  {'projects' in job && job.projects ? (
                    <p {...sx(styles.jobProjects)}>
                      <span {...sx(styles.jobProjectsLabel)}>{ui.expProjects}: </span>
                      {job.projects}
                    </p>
                  ) : null}
                  {'tech' in job && job.tech ? (
                    <div {...sx(styles.jobTech)}>
                      <TagList tags={job.tech.split(' · ').map((item) => item.trim())} />
                    </div>
                  ) : null}
                </article>
              ))}
            </div>

            {earlyJobs.length > 0 ? (
              <>
                <BlockHeading>{ui.expEarly}</BlockHeading>
                <div {...sx(styles.earlyJobs)}>
                  {earlyJobs.map((job) => (
                    <article key={job.id} {...sx(styles.avoidBreak)}>
                      <div {...sx(styles.jobHead)}>
                        <h3 {...sx(styles.earlyRole)}>{job.role}</h3>
                        <time {...sx(styles.earlyPeriod)}>{job.period}</time>
                      </div>
                      <p {...sx(styles.earlyCompany)}>{job.company}</p>
                      {'summary' in job && job.summary ? (
                        <p {...sx(styles.earlySummary)}>{job.summary}</p>
                      ) : null}
                    </article>
                  ))}
                </div>
              </>
            ) : null}

            <BlockHeading>{ui.cvProjects}</BlockHeading>
            <ul {...sx(styles.projectGrid, 'notion-gallery-grid cv-projects-grid')}>
              {projects.map((project) => {
                const copy = t.projects.find((item) => item.id === project.id)
                return (
                  <li key={project.id}>
                    <a
                      href={projectHref(lang, project.id)}
                      {...sx(styles.projectCard, 'notion-gallery-card', stylex.defaultMarker())}
                    >
                      <span {...sx(styles.projectName)}>{project.name}</span>
                      <span {...sx(styles.projectTech)}>{project.tech}</span>
                      {copy?.description ? (
                        <span {...sx(styles.projectDesc)}>{copy.description}</span>
                      ) : null}
                    </a>
                  </li>
                )
              })}
            </ul>

            <div {...sx(styles.more)}>
              <BlockHeading className={sx(styles.headingFlush).className}>{ui.cvMore}</BlockHeading>
              <div {...sx(styles.moreLinks)}>
                <a href={pageHref(lang, 'notes')} className="notion-page-link">
                  ✍️ {ui.notes}
                </a>
                <a href={pageHref(lang, 'contact')} className="notion-page-link">
                  ✉️ {ui.contact}
                </a>
                <a href={noteHref(lang, 'mentoring-juniors')} className="notion-page-link">
                  🧭 {ui.cvLeadership}
                </a>
              </div>
            </div>
          </div>

          <aside {...sx(styles.aside, 'cv-aside')}>
            <section>
              <BlockHeading className={sx(styles.headingFlush).className}>
                {ui.cvStack}
              </BlockHeading>
              <div {...sx(styles.skillGroups)}>
                {cvSkillGroups.map((group) => (
                  <div key={group.id}>
                    <p {...sx(styles.skillTitle)}>{group.title[lang]}</p>
                    <TagList tags={group.items} />
                  </div>
                ))}
              </div>
            </section>

            <section>
              <BlockHeading>{ui.cvCompetencies}</BlockHeading>
              <ul {...sx(styles.competencyList)}>
                {cvCompetencies.map((item) => (
                  <li key={item.en}>{item[lang]}</li>
                ))}
              </ul>
            </section>

            <section>
              <BlockHeading>{ui.cvEducation}</BlockHeading>
              <div {...sx(styles.eduList)}>
                {cvEducation.map((item) => (
                  <div key={item.id} {...sx(styles.avoidBreak)}>
                    <p {...sx(styles.eduSchool)}>{item.school[lang]}</p>
                    <p {...sx(styles.eduPeriod)}>{item.period}</p>
                    <p {...sx(styles.eduDetail)}>{item.detail[lang]}</p>
                    {item.bullets ? (
                      <ul {...sx(styles.eduBullets)}>
                        {item.bullets.map((bullet) => (
                          <li key={bullet.en}>{bullet[lang]}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <BlockHeading>{ui.cvLanguages}</BlockHeading>
              <dl {...sx(styles.langList)}>
                {cvLanguages.map((item) => (
                  <div key={item.name.en} {...sx(styles.langRow)}>
                    <dt {...sx(styles.langName)}>{item.name[lang]}</dt>
                    <dd {...sx(styles.langLevel)}>{item.level[lang]}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section>
              <BlockHeading>{ui.cvCerts}</BlockHeading>
              <ul {...sx(styles.competencyList)}>
                {cvCertifications.map((item) => (
                  <li key={item.en}>{item[lang]}</li>
                ))}
              </ul>
            </section>

            <section>
              <BlockHeading>{ui.cvLeadership}</BlockHeading>
              <BlockText className={sx(styles.leadership).className}>
                {cvLeadership[lang]}
              </BlockText>
            </section>

            <section {...sx(styles.contactCard)}>
              <p {...sx(styles.contactTitle)}>{ui.cvContact}</p>
              <p {...sx(styles.contactBio)}>{t.profile.bio}</p>
              <a href={pageHref(lang, 'contact')} {...sx(styles.contactCta)}>
                {ui.getInTouch} →
              </a>
            </section>
          </aside>
        </div>
      </MotionSection>
    </PageShell>
  )
}
