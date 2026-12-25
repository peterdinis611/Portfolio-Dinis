'use client'

import type { ReactNode } from 'react'
import { BrandIcon } from '@/components/icons/BrandIcon'
import {
  GraduationCap,
  Languages,
  MapPin,
  Phone,
  type PulsoIcon,
  Sparkles,
} from '@/components/icons/pulso'
import { NotionLink } from '@/components/notion/NotionLink'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { MailtoLink } from '@/components/ui/MailtoLink'
import { ProfilePhoto } from '@/components/ui/ProfilePhoto'
import { availability, availabilityTone } from '@/data/availability'
import { profile, socials } from '@/data/portfolio'
import { aboutTemplateContent } from '@/i18n/portfolio-template'
import { type Lang, translations } from '@/i18n/translations'
import { pageHref } from '@/lib/portfolio-route'
import { cn } from '@/lib/utils'

type ProfileDialogProps = {
  lang: Lang
  open: boolean
  onOpenChange: (open: boolean) => void
}

type Fact = {
  id: string
  Icon: PulsoIcon
  label: string
  value: ReactNode
}

export function ProfileDialog({ lang, open, onOpenChange }: ProfileDialogProps) {
  const t = translations[lang]
  const ui = t.ui
  const template = aboutTemplateContent[lang]
  const factsData = template.profileFacts
  const tone = availabilityTone[availability.status]

  const close = () => onOpenChange(false)

  const facts: Fact[] = [
    { id: 'lives', Icon: MapPin, label: template.livesInLabel, value: factsData.livesIn },
    {
      id: 'edu',
      Icon: GraduationCap,
      label: template.educationLabel,
      value: factsData.education,
    },
    { id: 'speaks', Icon: Languages, label: template.speaksLabel, value: factsData.speaks },
    { id: 'loves', Icon: Sparkles, label: template.lovesLabel, value: factsData.loves },
    {
      id: 'phone',
      Icon: Phone,
      label: lang === 'sk' ? 'Telefón' : 'Phone',
      value: (
        <a href={`tel:${profile.phoneHref}`} className="streaming-profile__phone">
          {profile.phone}
        </a>
      ),
    },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        overlayClassName="streaming-search-overlay"
        className="streaming-profile-dialog"
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">{profile.name}</DialogTitle>

        <div className="streaming-profile">
          <div className="streaming-profile__hero" aria-hidden>
            <div className="streaming-profile__hero-glow" />
          </div>

          <div className="streaming-profile__body">
            <ProfilePhoto className="streaming-profile__avatar" priority sizes="5.5rem" />

            <h2 className="streaming-profile__name">{profile.name}</h2>
            <p className="streaming-profile__title">{t.profile.title}</p>
            <p className="streaming-profile__tagline">{template.aboutShort}</p>

            <div className="streaming-profile__status" role="status">
              <span
                className={cn(
                  'streaming-profile__status-badge',
                  `streaming-profile__status-badge--${availability.status}`,
                )}
              >
                <span
                  className={cn(
                    'streaming-profile__status-dot',
                    `streaming-profile__status-dot--${availability.status}`,
                  )}
                  aria-hidden
                />
                {ui.availabilityNow} · {tone.label[lang]}
              </span>
              <p className="streaming-profile__status-text">{availability.workMode[lang]}</p>
            </div>

            <ul className="streaming-profile__facts">
              {facts.map(({ id, Icon, label, value }) => (
                <li key={id} className="streaming-profile__fact">
                  <span className="streaming-profile__fact-icon" aria-hidden>
                    <Icon size={16} strokeWidth={2} absoluteStrokeWidth />
                  </span>
                  <span className="streaming-profile__fact-copy">
                    <span className="streaming-profile__fact-label">{label}</span>
                    <span className="streaming-profile__fact-value">{value}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="streaming-profile__actions">
              <MailtoLink className="streaming-btn streaming-btn--play streaming-profile__cta">
                {ui.getInTouch}
              </MailtoLink>
              <div className="streaming-profile__links">
                <NotionLink href={pageHref(lang, 'about')} onClick={close}>
                  {ui.about}
                </NotionLink>
                <span aria-hidden>·</span>
                <NotionLink href={pageHref(lang, 'cv')} onClick={close}>
                  {ui.cv}
                </NotionLink>
                <span aria-hidden>·</span>
                <NotionLink href={pageHref(lang, 'now')} onClick={close}>
                  {ui.now}
                </NotionLink>
              </div>
            </div>

            <div className="streaming-profile__socials">
              {socials.map((s) => (
                <ExternalLink
                  key={s.name}
                  href={s.url}
                  className="streaming-profile__social"
                  aria-label={s.name}
                >
                  <BrandIcon slug={s.icon} size={18} label={s.name} theme="dark" />
                </ExternalLink>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
