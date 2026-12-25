import { AlertTriangle, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { AppRoute } from '../types';

interface GuidelinesPageProps {
  t: Translations;
  onNavigate: (route: AppRoute) => void;
}

export function GuidelinesPage({ t, onNavigate }: GuidelinesPageProps) {
  return (
    <div className="px-container px-stack" style={{ maxWidth: 960 }}>
      <header className="px-stack-sm">
        <span className="px-eyebrow">pixelcoblog.com · pixelco.it</span>
        <h1 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.3rem)' }}>{t.guidelines.title}</h1>
        <p className="px-muted" style={{ fontSize: '1rem' }}>
          {t.guidelines.subtitle}
        </p>
      </header>

      <div className="px-grid-2">
        <section className="px-card px-stack-sm">
          <h2 style={{ fontSize: '1.25rem' }}>{t.guidelines.contribTitle}</h2>
          <ul className="px-track-list">
            {t.guidelines.contribItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <div style={{ marginTop: 'auto', paddingTop: 8 }}>
            <button
              type="button"
              className="px-btn px-btn-primary px-btn-sm"
              onClick={() => onNavigate({ page: 'submit', track: 'contributor', type: 'pitch' })}
            >
              {t.landing.contributorSecondary}
            </button>
          </div>
        </section>

        <section className="px-card px-stack-sm">
          <h2 style={{ fontSize: '1.25rem' }}>{t.guidelines.agencyTitle}</h2>
          <ul className="px-track-list">
            {t.guidelines.agencyItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <div style={{ marginTop: 'auto', paddingTop: 8 }}>
            <button
              type="button"
              className="px-btn px-btn-dark px-btn-sm"
              onClick={() => onNavigate({ page: 'submit', track: 'agency', type: 'press_release' })}
            >
              {t.landing.agencySecondary}
            </button>
          </div>
        </section>
      </div>

      <section className="px-card px-stack-sm" style={{ borderLeft: '4px solid var(--px-accent)' }}>
        <div className="px-row" style={{ gap: 8 }}>
          <Sparkles size={20} color="var(--px-accent)" aria-hidden="true" />
          <h2 style={{ fontSize: '1.2rem' }}>{t.guidelines.aiTitle}</h2>
        </div>
        <ul className="px-track-list">
          {t.guidelines.aiItems.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
        <p className="px-muted" style={{ paddingTop: 4 }}>
          <a
            href="https://pixelcoblog.com/politica-de-uso-de-inteligencia-artificial-en-pixelco-tech/"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.footer.aiPolicy} →
          </a>
        </p>
      </section>

      <div className="px-grid-2">
        <section className="px-card-subtle px-stack-sm">
          <div className="px-row" style={{ gap: 8 }}>
            <AlertTriangle size={18} color="var(--px-warn)" aria-hidden="true" />
            <h3 style={{ fontSize: '1.05rem' }}>{t.guidelines.embargoTitle}</h3>
          </div>
          <p className="px-muted">{t.guidelines.embargoBody}</p>
        </section>

        <section className="px-card-subtle px-stack-sm">
          <div className="px-row" style={{ gap: 8 }}>
            <ShieldCheck size={18} color="var(--px-accent)" aria-hidden="true" />
            <h3 style={{ fontSize: '1.05rem' }}>{t.guidelines.commercialTitle}</h3>
          </div>
          <p className="px-muted">{t.guidelines.commercialBody}</p>
        </section>
      </div>

      <section className="px-card px-stack-sm">
        <div className="px-row" style={{ gap: 8 }}>
          <Mail size={18} color="var(--px-accent)" aria-hidden="true" />
          <h3 style={{ fontSize: '1.05rem' }}>{t.guidelines.contactsTitle}</h3>
        </div>
        <div className="px-grid-3">
          <div>
            <strong>{t.footer.general}</strong>
            <div>
              <a href="mailto:info@pixelco.us">info@pixelco.us</a>
            </div>
          </div>
          <div>
            <strong>{t.footer.press}</strong>
            <div>
              <a href="mailto:press@pixelco.us">press@pixelco.us</a>
            </div>
          </div>
          <div>
            <strong>{t.footer.ads}</strong>
            <div>
              <a href="mailto:publicidad@pixelco.us">publicidad@pixelco.us</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
