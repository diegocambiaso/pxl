import { ExternalLink } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { AppRoute } from '../types';
import { PixelcoLogo } from './PixelcoLogo';

interface FooterProps {
  t: Translations;
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ t, onNavigate }: FooterProps) {
  const handleInternalLink = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="px-footer">
      <div className="px-container">
        <div className="px-footer-grid">
          <div>
            <PixelcoLogo
              variant="editorial"
              surface="dark"
              height={32}
              alt="Pixelco — Ciencia, Tecnología, Innovación"
            />
            <p className="px-footer-summary">{t.footer.summary}</p>
            <div className="px-footer-anniv">
              <PixelcoLogo
                variant="20-anos"
                surface="dark"
                height={24}
                alt={`Pixelco · ${t.anniversaryBadge}`}
              />
            </div>
          </div>

          <div className="px-stack-sm">
            <h4 className="px-footer-heading">{t.footer.contactsTitle}</h4>
            <div className="px-footer-links">
              <div>
                {t.footer.general}: <a href="mailto:info@pixelco.us">info@pixelco.us</a>
              </div>
              <div>
                {t.footer.press}: <a href="mailto:press@pixelco.us">press@pixelco.us</a>
              </div>
              <div>
                {t.footer.ads}: <a href="mailto:publicidad@pixelco.us">publicidad@pixelco.us</a>
              </div>
            </div>
            <h4 className="px-footer-heading" style={{ marginTop: 12 }}>
              {t.footer.editionsTitle}
            </h4>
            <div className="px-row" style={{ fontSize: '0.875rem' }}>
              <a
                className="px-footer-ext-link"
                href="https://pixelcoblog.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>pixelcoblog.com</span>
                <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                className="px-footer-ext-link"
                href="https://pixelco.it"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>pixelco.it</span>
                <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="px-stack-sm">
            <h4 className="px-footer-heading">{t.footer.policiesTitle}</h4>
            <div className="px-footer-links">
              <a href="/guias" onClick={(e) => handleInternalLink(e, { page: 'guidelines' })}>
                {t.policies.tabGuidelines}
              </a>
              <a href="/politica-ia" onClick={(e) => handleInternalLink(e, { page: 'ai-policy' })}>
                {t.footer.aiPolicy}
              </a>
              <a href="/privacidad" onClick={(e) => handleInternalLink(e, { page: 'privacy' })}>
                {t.footer.privacy}
              </a>
              <a href="/terminos" onClick={(e) => handleInternalLink(e, { page: 'terms' })}>
                {t.footer.terms}
              </a>
              <a
                className="px-footer-ext-link"
                href="https://pixelcoblog.com/sobre-pixelco-tech/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{t.footer.about}</span>
                <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="px-footer-bottom">
          <span>{t.footer.copyright}</span>
          <span className="px-mono">pixelcoblog.com · pixelco.it</span>
        </div>
      </div>
    </footer>
  );
}
