import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  FileCheck2,
  Languages,
  PenTool,
  ShieldCheck,
} from 'lucide-react';
import { PIXELCO_CATEGORIES, type AppRoute } from '../types';
import type { Translations } from '../i18n/translations';
import { EditionBadge } from '../components/StatusBadges';
import { PixelcoLogo, PixelcoSlash } from '../components/PixelcoLogo';

interface LandingPageProps {
  t: Translations;
  onNavigate: (route: AppRoute) => void;
}

export function LandingPage({ t, onNavigate }: LandingPageProps) {
  const { preview } = t.landing;

  return (
    <div className="px-container">
      {/* Section 1: Asymmetric Editorial Hero */}
      <section className="px-hero-section">
        <div className="px-hero-grid">
          <div className="px-hero-copy">
            <div className="px-hero-brand-editorial">
              <PixelcoLogo
                variant="editorial"
                height={40}
                alt="Pixelco — Ciencia, Tecnología, Innovación"
              />
            </div>
            <div className="px-hero-brand-wordmark">
              <PixelcoLogo variant="wordmark" height={28} alt="Pixelco" />
            </div>

            <span className="px-kicker px-mono">
              <PixelcoSlash />
              pixelcoblog.com · ES / pixelco.it · IT · 2006–2026
            </span>

            <h1 className="px-hero-title">{t.landing.title}</h1>
            <p className="px-hero-lead">{t.landing.subtitle}</p>

            <div className="px-hero-actions">
              <button
                type="button"
                className="px-btn px-btn-primary px-btn-lg"
                onClick={() => onNavigate({ page: 'submit' })}
              >
                {t.landing.heroPrimaryCta}
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="px-btn px-btn-lg"
                onClick={() => onNavigate({ page: 'guidelines' })}
              >
                {t.landing.heroSecondaryCta}
              </button>
            </div>
          </div>

          {/* Live-coded Newsroom Desk ES <-> IT workflow preview */}
          <aside className="px-desk-card" aria-label={preview.deskLabel}>
            <div className="px-desk-header">
              <div className="px-desk-title-group">
                <span>{preview.deskLabel}</span>
                <PixelcoSlash />
                <span className="px-mono px-muted" style={{ fontSize: '0.75rem' }}>
                  {preview.dispatchId}
                </span>
              </div>
              <span className="px-badge px-badge-es">
                <span className="px-dot px-dot-accent" aria-hidden="true" />
                {preview.status}
              </span>
            </div>

            <div className="px-desk-body">
              <div className="px-badges">
                <span className="px-badge">{preview.type}</span>
                <EditionBadge edition="pixelcoblog.com" />
                <EditionBadge edition="pixelco.it" />
              </div>

              <div className="px-stack-sm" style={{ gap: 4 }}>
                <p className="px-desk-headline">{preview.headline}</p>
                <span className="px-hint">{preview.byline}</span>
              </div>

              <div className="px-stack-sm" style={{ gap: 8 }}>
                <div className="px-between" style={{ gap: 8 }}>
                  <span className="px-hint">{preview.embargoLabel}</span>
                  <span className="px-hint px-mono">{preview.embargoDate}</span>
                </div>
                <div className="px-desk-clocks">
                  <div className="px-desk-clock">
                    <span className="px-desk-clock-city">Bogotá</span>
                    <span className="px-desk-clock-time">08:00 COT</span>
                  </div>
                  <div className="px-desk-clock">
                    <span className="px-desk-clock-city">Madrid</span>
                    <span className="px-desk-clock-time">15:00 CEST</span>
                  </div>
                  <div className="px-desk-clock">
                    <span className="px-desk-clock-city">Roma</span>
                    <span className="px-desk-clock-time">15:00 CEST</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-desk-footer">
              <span className="px-row-sm" style={{ gap: 6 }}>
                <FileCheck2 size={16} strokeWidth={1.5} className="px-icon-muted" aria-hidden="true" />
                <span>{preview.aiLabel}</span>
              </span>
              <div className="px-desk-progress">
                <span className="px-desk-step">{preview.stepReceived}</span>
                <ChevronRight size={14} strokeWidth={1.5} className="px-icon-muted" aria-hidden="true" />
                <span className="px-desk-step is-current">
                  <span className="px-dot px-dot-accent" aria-hidden="true" />
                  {preview.stepReview}
                </span>
                <ChevronRight size={14} strokeWidth={1.5} className="px-icon-muted" aria-hidden="true" />
                <span className="px-desk-step">{preview.stepPublished}</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Section 2: Dual Tracks */}
      <section className="px-landing-block">
        <div className="px-grid-2">
          <article className="px-card px-track-card">
            <div className="px-between">
              <span className="px-kicker">
                <PixelcoSlash />
                {t.landing.contributorBadge}
              </span>
              <PenTool size={16} strokeWidth={1.5} className="px-icon-muted" aria-hidden="true" />
            </div>
            <h2 style={{ fontSize: '1.375rem' }}>{t.landing.contributorTitle}</h2>
            <p className="px-muted" style={{ fontSize: '0.9375rem' }}>
              {t.landing.contributorDesc}
            </p>
            <ul className="px-track-list">
              {t.landing.contributorPoints.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
            <div className="px-track-actions">
              <button
                type="button"
                className="px-btn px-btn-primary"
                onClick={() => onNavigate({ page: 'profile', track: 'contributor', next: 'submit' })}
              >
                {t.landing.contributorCta}
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="px-btn"
                onClick={() => onNavigate({ page: 'submit', track: 'contributor', type: 'pitch' })}
              >
                {t.landing.contributorSecondary}
              </button>
            </div>
          </article>

          <article className="px-card px-track-card">
            <div className="px-between">
              <span className="px-kicker">
                <PixelcoSlash />
                {t.landing.agencyBadge}
              </span>
              <Building2 size={16} strokeWidth={1.5} className="px-icon-muted" aria-hidden="true" />
            </div>
            <h2 style={{ fontSize: '1.375rem' }}>{t.landing.agencyTitle}</h2>
            <p className="px-muted" style={{ fontSize: '0.9375rem' }}>
              {t.landing.agencyDesc}
            </p>
            <ul className="px-track-list">
              {t.landing.agencyPoints.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
            <div className="px-track-actions">
              <button
                type="button"
                className="px-btn px-btn-dark"
                onClick={() => onNavigate({ page: 'profile', track: 'agency', next: 'submit' })}
              >
                {t.landing.agencyCta}
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="px-btn"
                onClick={() => onNavigate({ page: 'submit', track: 'agency', type: 'press_release' })}
              >
                {t.landing.agencySecondary}
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Section 3: Editions & 20 Years Band */}
      <section className="px-editions-band">
        <div className="px-stack" style={{ alignItems: 'flex-start' }}>
          <PixelcoLogo
            variant="20-anos"
            height={36}
            alt={`Pixelco · ${t.anniversaryBadge}`}
          />
          <h2 style={{ fontSize: '1.5rem' }}>{t.landing.editionsHeading}</h2>
          <p className="px-muted" style={{ maxWidth: '42ch', fontSize: '0.9375rem' }}>
            {t.landing.anniversaryColophon}
          </p>
        </div>

        <div className="px-stack">
          <div className="px-edition-card">
            <div className="px-between">
              <span className="px-edition-name">pixelcoblog.com</span>
              <EditionBadge edition="pixelcoblog.com" />
            </div>
            <p className="px-muted">{t.landing.esEditionDesc}</p>
          </div>
          <div className="px-edition-card">
            <div className="px-between">
              <span className="px-edition-name">pixelco.it</span>
              <EditionBadge edition="pixelco.it" />
            </div>
            <p className="px-muted">{t.landing.itEditionDesc}</p>
          </div>
        </div>
      </section>

      {/* Section 4: Editorial Sections Ruled Index */}
      <section className="px-landing-block">
        <div className="px-section-head">
          <h2>{t.landing.sectionsHeading}</h2>
        </div>
        <div className="px-sections-index">
          {PIXELCO_CATEGORIES.map((cat, idx) => (
            <div key={cat} className="px-section-item">
              <span className="px-section-num">{String(idx + 1).padStart(2, '0')}</span>
              <span className="px-section-name">{t.enums.category[cat] || cat}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: Editorial Standards */}
      <section>
        <div className="px-section-head">
          <h2>{t.landing.standardsHeading}</h2>
          <button
            type="button"
            className="px-btn px-btn-sm"
            onClick={() => onNavigate({ page: 'guidelines' })}
          >
            {t.landing.guidelinesCta}
          </button>
        </div>
        <div className="px-grid-4">
          <div className="px-card px-stack-sm">
            <FileCheck2 size={16} strokeWidth={1.5} className="px-icon-muted" aria-hidden="true" />
            <h3 style={{ fontSize: '1rem' }}>{t.landing.aiStandardTitle}</h3>
            <p className="px-muted">{t.landing.aiStandardBody}</p>
          </div>
          <div className="px-card px-stack-sm">
            <CheckCircle2 size={16} strokeWidth={1.5} className="px-icon-muted" aria-hidden="true" />
            <h3 style={{ fontSize: '1rem' }}>{t.landing.humanStandardTitle}</h3>
            <p className="px-muted">{t.landing.humanStandardBody}</p>
          </div>
          <div className="px-card px-stack-sm">
            <ShieldCheck size={16} strokeWidth={1.5} className="px-icon-muted" aria-hidden="true" />
            <h3 style={{ fontSize: '1rem' }}>{t.landing.independenceStandardTitle}</h3>
            <p className="px-muted">{t.landing.independenceStandardBody}</p>
          </div>
          <div className="px-card px-stack-sm">
            <Languages size={16} strokeWidth={1.5} className="px-icon-muted" aria-hidden="true" />
            <h3 style={{ fontSize: '1rem' }}>{t.landing.translationStandardTitle}</h3>
            <p className="px-muted">{t.landing.translationStandardBody}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
