import { ArrowRight, Building2, CheckCircle2, Globe2, PenTool, ShieldCheck, Sparkles, Languages } from 'lucide-react';
import { PIXELCO_CATEGORIES, type AppRoute } from '../types';
import type { Translations } from '../i18n/translations';
import { EditionBadge } from '../components/StatusBadges';

interface LandingPageProps {
  t: Translations;
  onNavigate: (route: AppRoute) => void;
}

export function LandingPage({ t, onNavigate }: LandingPageProps) {
  return (
    <div className="px-container">
      <div className="px-anniversary">
        <div>
          <strong>{t.anniversaryBadge}</strong> · {t.anniversaryText}
        </div>
        <div className="px-badges">
          <EditionBadge edition="pixelcoblog.com" />
          <EditionBadge edition="pixelco.it" />
        </div>
      </div>

      <section className="px-hero">
        <span className="px-eyebrow">{t.landing.kicker}</span>
        <h1>{t.landing.title}</h1>
        <p className="px-hero-lead">{t.landing.subtitle}</p>
      </section>

      <section className="px-grid-2" style={{ marginBottom: 44 }}>
        <article className="px-card px-track-card">
          <div className="px-between">
            <span className="px-eyebrow">{t.landing.contributorBadge}</span>
            <PenTool size={22} color="var(--px-accent)" aria-hidden="true" />
          </div>
          <h2 style={{ fontSize: '1.55rem' }}>{t.landing.contributorTitle}</h2>
          <p className="px-muted" style={{ fontSize: '0.96rem' }}>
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
              <ArrowRight size={16} aria-hidden="true" />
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

        <article className="px-card px-track-card is-agency">
          <div className="px-between">
            <span className="px-eyebrow">{t.landing.agencyBadge}</span>
            <Building2 size={22} color="var(--px-ink)" aria-hidden="true" />
          </div>
          <h2 style={{ fontSize: '1.55rem' }}>{t.landing.agencyTitle}</h2>
          <p className="px-muted" style={{ fontSize: '0.96rem' }}>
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
              <ArrowRight size={16} aria-hidden="true" />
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
      </section>

      <section style={{ marginBottom: 44 }}>
        <div className="px-between" style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: '1.4rem' }}>{t.landing.editionsHeading}</h2>
        </div>
        <div className="px-grid-2">
          <div className="px-card-subtle px-stack-sm">
            <div className="px-between">
              <strong style={{ fontFamily: 'var(--px-font-heading)', fontSize: '1.1rem', color: 'var(--px-ink)' }}>
                pixelcoblog.com
              </strong>
              <EditionBadge edition="pixelcoblog.com" />
            </div>
            <p className="px-muted">{t.landing.esEditionDesc}</p>
          </div>
          <div className="px-card-subtle px-stack-sm">
            <div className="px-between">
              <strong style={{ fontFamily: 'var(--px-font-heading)', fontSize: '1.1rem', color: 'var(--px-ink)' }}>
                pixelco.it
              </strong>
              <EditionBadge edition="pixelco.it" />
            </div>
            <p className="px-muted">{t.landing.itEditionDesc}</p>
          </div>
        </div>
      </section>

      <section style={{ marginBottom: 44 }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: 16 }}>{t.landing.sectionsHeading}</h2>
        <div className="px-grid-4">
          {PIXELCO_CATEGORIES.map((cat) => (
            <div key={cat} className="px-card-subtle" style={{ padding: '16px 18px' }}>
              <span className="px-eyebrow">{cat}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="px-between" style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: '1.4rem' }}>{t.landing.standardsHeading}</h2>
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
            <Sparkles size={20} color="var(--px-accent)" aria-hidden="true" />
            <h3 style={{ fontSize: '1rem' }}>{t.landing.aiStandardTitle}</h3>
            <p className="px-muted">{t.landing.aiStandardBody}</p>
          </div>
          <div className="px-card px-stack-sm">
            <CheckCircle2 size={20} color="var(--px-accent)" aria-hidden="true" />
            <h3 style={{ fontSize: '1rem' }}>{t.landing.humanStandardTitle}</h3>
            <p className="px-muted">{t.landing.humanStandardBody}</p>
          </div>
          <div className="px-card px-stack-sm">
            <ShieldCheck size={20} color="var(--px-accent)" aria-hidden="true" />
            <h3 style={{ fontSize: '1rem' }}>{t.landing.independenceStandardTitle}</h3>
            <p className="px-muted">{t.landing.independenceStandardBody}</p>
          </div>
          <div className="px-card px-stack-sm">
            <Languages size={20} color="var(--px-accent)" aria-hidden="true" />
            <h3 style={{ fontSize: '1rem' }}>{t.landing.translationStandardTitle}</h3>
            <p className="px-muted">{t.landing.translationStandardBody}</p>
          </div>
        </div>
      </section>
      <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center' }}>
        <span className="px-muted" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Globe2 size={15} aria-hidden="true" />
          info@pixelco.us · press@pixelco.us · publicidad@pixelco.us
        </span>
      </div>
    </div>
  );
}
