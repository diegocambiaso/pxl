import { AlertTriangle, ExternalLink, FileCheck2, Lock, Mail, Scale, ShieldCheck } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { AppRoute } from '../types';
import { PixelcoSlash } from '../components/PixelcoLogo';

type PolicyDocPage = 'guidelines' | 'ai-policy' | 'privacy' | 'terms';

interface GuidelinesPageProps {
  t: Translations;
  activeDoc: PolicyDocPage;
  onNavigate: (route: AppRoute) => void;
}

export function GuidelinesPage({ t, activeDoc, onNavigate }: GuidelinesPageProps) {
  const renderDocSections = (
    doc: {
      title: string;
      subtitle: string;
      updated: string;
      sections: Array<{ title: string; body?: string; items?: string[] }>;
    },
    extraRef?: { label: string; href: string },
  ) => (
    <div className="px-stack-lg">
      <div className="px-card px-stack">
        <div className="px-between">
          <h2 style={{ fontSize: '1.375rem' }}>{doc.title}</h2>
          <span className="px-badge px-mono">
            {t.policies.updatedLabel}: {doc.updated}
          </span>
        </div>
        <p className="px-muted" style={{ fontSize: '0.9375rem' }}>
          {doc.subtitle}
        </p>
        {extraRef && (
          <p className="px-muted">
            <a
              className="px-footer-ext-link"
              href={extraRef.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{extraRef.label}</span>
              <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </p>
        )}
      </div>

      <div className="px-stack">
        {doc.sections.map((sec) => (
          <section key={sec.title} className="px-card px-stack-sm">
            <h3 style={{ fontSize: '1.0625rem' }}>{sec.title}</h3>
            {sec.body && <p className="px-body">{sec.body}</p>}
            {sec.items && sec.items.length > 0 && (
              <ul className="px-track-list">
                {sec.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  );

  return (
    <div className="px-container px-stack-lg" style={{ maxWidth: 960 }}>
      <header className="px-page-header" style={{ marginBottom: 0 }}>
        <span className="px-kicker px-mono">
          <PixelcoSlash />
          pixelcoblog.com · pixelco.it
        </span>
        <h1 className="px-page-title">{t.policies.hubTitle}</h1>
        <p className="px-muted" style={{ fontSize: '1rem' }}>
          {t.policies.hubSubtitle}
        </p>
      </header>

      <nav className="px-tabs" aria-label={t.policies.hubTitle} style={{ marginBottom: 0 }}>
        <button
          type="button"
          className={`px-tab ${activeDoc === 'guidelines' ? 'is-active' : ''}`}
          aria-current={activeDoc === 'guidelines' ? 'page' : undefined}
          onClick={() => onNavigate({ page: 'guidelines' })}
        >
          <ShieldCheck size={16} strokeWidth={1.5} aria-hidden="true" />
          {t.policies.tabGuidelines}
        </button>
        <button
          type="button"
          className={`px-tab ${activeDoc === 'ai-policy' ? 'is-active' : ''}`}
          aria-current={activeDoc === 'ai-policy' ? 'page' : undefined}
          onClick={() => onNavigate({ page: 'ai-policy' })}
        >
          <FileCheck2 size={16} strokeWidth={1.5} aria-hidden="true" />
          {t.policies.tabAi}
        </button>
        <button
          type="button"
          className={`px-tab ${activeDoc === 'privacy' ? 'is-active' : ''}`}
          aria-current={activeDoc === 'privacy' ? 'page' : undefined}
          onClick={() => onNavigate({ page: 'privacy' })}
        >
          <Lock size={16} strokeWidth={1.5} aria-hidden="true" />
          {t.policies.tabPrivacy}
        </button>
        <button
          type="button"
          className={`px-tab ${activeDoc === 'terms' ? 'is-active' : ''}`}
          aria-current={activeDoc === 'terms' ? 'page' : undefined}
          onClick={() => onNavigate({ page: 'terms' })}
        >
          <Scale size={16} strokeWidth={1.5} aria-hidden="true" />
          {t.policies.tabTerms}
        </button>
      </nav>

      {activeDoc === 'guidelines' && (
        <div className="px-stack-lg">
          <div className="px-grid-2">
            <section className="px-card px-stack-sm">
              <h2 style={{ fontSize: '1.25rem' }}>{t.guidelines.contribTitle}</h2>
              <ul className="px-track-list">
                {t.guidelines.contribItems.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <div style={{ marginTop: 'auto', paddingTop: 12 }}>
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
              <div style={{ marginTop: 'auto', paddingTop: 12 }}>
                <button
                  type="button"
                  className="px-btn px-btn-dark px-btn-sm"
                  onClick={() =>
                    onNavigate({ page: 'submit', track: 'agency', type: 'press_release' })
                  }
                >
                  {t.landing.agencySecondary}
                </button>
              </div>
            </section>
          </div>

          <section className="px-card px-stack-sm" style={{ borderLeft: '2px solid var(--px-accent)' }}>
            <div className="px-between">
              <div className="px-row-sm">
                <FileCheck2 size={16} strokeWidth={1.5} className="px-icon-muted" aria-hidden="true" />
                <h2 style={{ fontSize: '1.125rem' }}>{t.guidelines.aiTitle}</h2>
              </div>
              <button
                type="button"
                className="px-btn px-btn-sm"
                onClick={() => onNavigate({ page: 'ai-policy' })}
              >
                {t.policies.tabAi} →
              </button>
            </div>
            <ul className="px-track-list">
              {t.guidelines.aiItems.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          <div className="px-grid-2">
            <section className="px-card-subtle px-stack-sm">
              <div className="px-row-sm">
                <AlertTriangle size={16} strokeWidth={1.5} className="px-icon-warn" aria-hidden="true" />
                <h3 style={{ fontSize: '1rem' }}>{t.guidelines.embargoTitle}</h3>
              </div>
              <p className="px-muted">{t.guidelines.embargoBody}</p>
            </section>

            <section className="px-card-subtle px-stack-sm">
              <div className="px-row-sm">
                <ShieldCheck size={16} strokeWidth={1.5} className="px-icon-muted" aria-hidden="true" />
                <h3 style={{ fontSize: '1rem' }}>{t.guidelines.commercialTitle}</h3>
              </div>
              <p className="px-muted">{t.guidelines.commercialBody}</p>
            </section>
          </div>

          <section className="px-card px-stack-sm">
            <div className="px-row-sm">
              <Mail size={16} strokeWidth={1.5} className="px-icon-muted" aria-hidden="true" />
              <h3 style={{ fontSize: '1rem' }}>{t.guidelines.contactsTitle}</h3>
            </div>
            <div className="px-grid-3">
              <div>
                <div className="px-label">{t.footer.general}</div>
                <div>
                  <a href="mailto:info@pixelco.us">info@pixelco.us</a>
                </div>
              </div>
              <div>
                <div className="px-label">{t.footer.press}</div>
                <div>
                  <a href="mailto:press@pixelco.us">press@pixelco.us</a>
                </div>
              </div>
              <div>
                <div className="px-label">{t.footer.ads}</div>
                <div>
                  <a href="mailto:publicidad@pixelco.us">publicidad@pixelco.us</a>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {activeDoc === 'ai-policy' &&
        renderDocSections(t.policies.ai, {
          label: `${t.policies.externalRefTitle}: pixelcoblog.com`,
          href: 'https://pixelcoblog.com/politica-de-uso-de-inteligencia-artificial-en-pixelco-tech/',
        })}

      {activeDoc === 'privacy' &&
        renderDocSections(t.policies.privacy, {
          label: `${t.policies.externalRefTitle}: pixelcoblog.com`,
          href: 'https://pixelcoblog.com/politica-de-privacidad/',
        })}

      {activeDoc === 'terms' &&
        renderDocSections(t.policies.terms, {
          label: `${t.policies.externalRefTitle}: pixelcoblog.com`,
          href: 'https://pixelcoblog.com/terminos-del-servicio/',
        })}
    </div>
  );
}
