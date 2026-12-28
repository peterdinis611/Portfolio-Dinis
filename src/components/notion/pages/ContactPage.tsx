'use client'

import { useEffect, useState } from 'react'
import { BrandIcon } from '@/components/icons/BrandIcon'
import {
  Briefcase,
  ChevronDown,
  Copy,
  FileText,
  Home,
  Leaf,
  Mail,
  MapPin,
  NotebookPen,
  Phone,
  Radio,
  Rocket,
  Wrench,
  Zap,
} from '@/components/icons/pulso'
import { ScrollReveal } from '@/components/streaming/ScrollReveal'
import { EmailDisplay } from '@/components/ui/EmailDisplay'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { MailtoLink } from '@/components/ui/MailtoLink'
import { ProfilePhoto } from '@/components/ui/ProfilePhoto'
import { availability, availabilityTone } from '@/data/availability'
import { profile, socials } from '@/data/portfolio'
import { notionPageBlocks } from '@/i18n/notion-blocks-content'
import { type Lang, translations } from '@/i18n/translations'
import { decodeEmail } from '@/lib/email'
import { pageHref } from '@/lib/portfolio-route'
import { NotionLink } from '../NotionLink'
import { getNotionPages } from '../nav'

const PAGE_ICONS = {
  about: Home,
  now: Radio,
  tech: Zap,
  experience: Briefcase,
  projects: Rocket,
  notes: NotebookPen,
  oss: Leaf,
  uses: Wrench,
  cv: FileText,
  contact: Mail,
} as const

export function ContactPage({ lang }: { lang: Lang }) {
  const t = translations[lang]
  const ui = t.ui
  const blocks = notionPageBlocks[lang].contact
  const tone = availabilityTone[availability.status]
  const [copied, setCopied] = useState(false)
  const copy = {
    eyebrow: lang === 'sk' ? 'Spojme sa' : 'Let’s connect',
    call: lang === 'sk' ? 'Zavolať' : 'Call',
    write: lang === 'sk' ? 'Napísať e-mail' : 'Write an email',
    profiles: lang === 'sk' ? 'Profily' : 'Profiles',
    openMaps: lang === 'sk' ? 'Otvoriť mapu' : 'Open map',
    explore: lang === 'sk' ? 'Ďalej v portfóliu' : 'More in the portfolio',
  }
  const explorePages = getNotionPages(lang).filter((page) => page.id !== 'contact')

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copyEmail = async () => {
    const email = decodeEmail()
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      return
    } catch {
      /* Clipboard API can fail without a focused document — fall back. */
    }
    const field = document.createElement('textarea')
    field.value = email
    field.style.position = 'fixed'
    field.style.left = '-9999px'
    document.body.appendChild(field)
    field.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(field)
    setCopied(ok)
  }

  return (
    <div className="streaming-browse streaming-contact">
      <header className="streaming-browse__header">
        <p className="streaming-browse__eyebrow">{copy.eyebrow}</p>
        <h1 className="streaming-browse__title">{ui.contact}</h1>
        <p className="streaming-browse__subtitle">{ui.contactLead}</p>
      </header>

      <div className="streaming-browse__body">
        <ScrollReveal>
          <section
            className="streaming-panel streaming-contact__hero"
            aria-labelledby="contact-hero"
          >
            <div className="streaming-contact__hero-copy">
              <p className="streaming-kicker">{ui.availabilityNow}</p>
              <h2 id="contact-hero" className="streaming-section-title">
                {ui.getInTouch}
              </h2>
              <p className="streaming-contact__lead">{ui.contactText}</p>
              <p className="streaming-contact__status">
                <span
                  className={`streaming-profile__status-badge streaming-profile__status-badge--${availability.status}`}
                >
                  <span className="streaming-contact__status-dot" aria-hidden />
                  {tone.label[lang]}
                </span>
                <span>{availability.workMode[lang]}</span>
              </p>
              <div className="streaming-contact__actions">
                <MailtoLink
                  className="streaming-btn streaming-btn--primary"
                  mailto={{
                    subject: lang === 'sk' ? 'Spolupráca' : 'Collaboration',
                  }}
                >
                  <Mail size={16} strokeWidth={1.75} aria-hidden />
                  {copy.write}
                </MailtoLink>
                <button
                  type="button"
                  className="streaming-btn streaming-btn--ghost"
                  onClick={() => void copyEmail()}
                >
                  <Copy size={16} strokeWidth={1.75} aria-hidden />
                  {copied ? ui.cmdEmailCopied : ui.cmdCopyEmail}
                </button>
                <a className="streaming-btn streaming-btn--ghost" href={`tel:${profile.phoneHref}`}>
                  <Phone size={16} strokeWidth={1.75} aria-hidden />
                  {copy.call}
                </a>
              </div>
            </div>

            <div className="streaming-contact__portrait">
              <ProfilePhoto
                className="streaming-contact__photo"
                sizes="(max-width: 720px) 7.5rem, 10.5rem"
                priority
              />
              <p className="streaming-contact__name">{profile.name}</p>
              <p className="streaming-contact__role">{t.profile.title}</p>
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal delay={60}>
          <section className="streaming-contact__methods" aria-label={ui.contact}>
            <MailtoLink className="streaming-contact__method">
              <span className="streaming-contact__method-icon" aria-hidden>
                <Mail size={18} strokeWidth={1.75} />
              </span>
              <span className="streaming-contact__method-label">{ui.emailLabel}</span>
              <span className="streaming-contact__method-value">
                <EmailDisplay />
              </span>
            </MailtoLink>

            <a className="streaming-contact__method" href={`tel:${profile.phoneHref}`}>
              <span className="streaming-contact__method-icon" aria-hidden>
                <Phone size={18} strokeWidth={1.75} />
              </span>
              <span className="streaming-contact__method-label">{ui.phoneLabel}</span>
              <span className="streaming-contact__method-value">{profile.phone}</span>
            </a>

            <ExternalLink
              className="streaming-contact__method"
              href={`https://maps.google.com/?q=${encodeURIComponent(ui.contactLocation)}`}
            >
              <span className="streaming-contact__method-icon" aria-hidden>
                <MapPin size={18} strokeWidth={1.75} />
              </span>
              <span className="streaming-contact__method-label">{ui.locationLabel}</span>
              <span className="streaming-contact__method-value">
                {ui.contactLocation}
                <span className="streaming-contact__method-hint">{copy.openMaps}</span>
              </span>
            </ExternalLink>
          </section>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <section className="streaming-contact__faq" aria-labelledby="contact-faq">
            <h2 id="contact-faq" className="streaming-contact__heading">
              {blocks.faqTitle}
            </h2>
            <div className="streaming-contact__faq-list">
              {blocks.faq.map((item, index) => (
                <details key={item.title} className="streaming-faq" open={index === 0}>
                  <summary className="streaming-faq__summary">
                    <span>{item.title}</span>
                    <ChevronDown className="streaming-faq__icon" size={18} strokeWidth={1.75} />
                  </summary>
                  <p className="streaming-faq__body">{item.body}</p>
                </details>
              ))}
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal delay={140}>
          <section className="streaming-contact__profiles" aria-labelledby="contact-profiles">
            <h2 id="contact-profiles" className="streaming-contact__heading">
              {copy.profiles}
            </h2>
            <div className="streaming-contact__profile-grid">
              {blocks.bookmarks.map((bookmark) => {
                const social = socials.find((item) => item.url === bookmark.href)
                return (
                  <ExternalLink
                    key={bookmark.href}
                    href={bookmark.href}
                    className="streaming-contact__profile"
                  >
                    <span className="streaming-contact__profile-icon" aria-hidden>
                      <BrandIcon
                        slug={social?.icon ?? 'github'}
                        size={22}
                        label={bookmark.title}
                        theme="dark"
                      />
                    </span>
                    <span>
                      <span className="streaming-contact__profile-title">{bookmark.title}</span>
                      <span className="streaming-contact__profile-desc">
                        {bookmark.description}
                      </span>
                    </span>
                  </ExternalLink>
                )
              })}
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal delay={180}>
          <section className="streaming-panel" aria-labelledby="contact-steps">
            <p className="streaming-kicker">{blocks.nextStepsTitle}</p>
            <h2 id="contact-steps" className="streaming-section-title">
              {lang === 'sk' ? 'Ako to prebehne' : 'How it works'}
            </h2>
            <ol className="streaming-contact__steps">
              {blocks.nextSteps.map((step, index) => (
                <li key={step.text} className="streaming-contact__step">
                  <span className="streaming-contact__step-num">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{step.text}</span>
                </li>
              ))}
            </ol>
          </section>
        </ScrollReveal>

        <ScrollReveal delay={220}>
          <section
            className="streaming-panel streaming-contact__close"
            aria-labelledby="contact-close"
          >
            <p className="streaming-kicker">{profile.name}</p>
            <h2 id="contact-close" className="streaming-contact__quote">
              {t.profile.tagline}
            </h2>
            <div className="streaming-contact__follow">
              <p className="streaming-contact__follow-label">{ui.followMe}</p>
              <div className="streaming-contact__follow-row">
                {socials.map((social) => (
                  <ExternalLink
                    key={social.name}
                    href={social.url}
                    className="streaming-btn streaming-btn--ghost streaming-contact__follow-link"
                  >
                    <BrandIcon slug={social.icon} size={16} label={social.name} theme="dark" />
                    {social.name}
                  </ExternalLink>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        <ScrollReveal delay={260}>
          <nav className="streaming-contact__explore" aria-labelledby="contact-explore">
            <h2 id="contact-explore" className="streaming-contact__heading">
              {copy.explore}
            </h2>
            <ul className="streaming-contact__explore-grid">
              {explorePages.map((page) => {
                const Icon = PAGE_ICONS[page.id]
                return (
                  <li key={page.id}>
                    <NotionLink
                      href={pageHref(lang, page.id)}
                      className="streaming-contact__explore-link"
                    >
                      <Icon size={16} strokeWidth={1.75} aria-hidden />
                      <span>{page.label}</span>
                    </NotionLink>
                  </li>
                )
              })}
            </ul>
          </nav>
        </ScrollReveal>
      </div>
    </div>
  )
}
