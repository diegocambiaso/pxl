import { ExternalLink } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import { PixelcoLogo } from './PixelcoLogo';

export function Footer({ t }: { t: Translations }) {
  return (
    <footer className="px-footer">
      <div className="px-container">
        <div className="px-footer-grid">
          <div>
            <div className="px-row" style={{ gap: 10 }}>
              <PixelcoLogo lightOnDark />
              <div>
                <div style={{ fontFamily: 'var(--px-font-heading)', fontWeight: 800, fontSize: '1.25rem', color: '#FFFFFF' }}>
                  Pixelco
                </div>
                <div style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.75)' }}>
                  {t.brandSubtitle}
                </div>
              </div>
            </div>
            <p style={{ marginTop: 14, color: 'rgba(255,255,255,0.85)', maxWidth: 380, fontSize: '0.9rem' }}>
              {t.footer.summary}
            </p>
            <div className="px-anniv-box">2006–2026 · {t.anniversaryBadge}</div>
          </div>

          <div className="px-stack-sm">
            <h4 style={{ color: '#FFFFFF', fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {t.footer.contactsTitle}
            </h4>
            <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.82)' }}>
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
            <h4 style={{ color: '#FFFFFF', fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: 10 }}>
              {t.footer.editionsTitle}
            </h4>
            <div className="px-row" style={{ gap: 14, fontSize: '0.88rem' }}>
              <a href="https://pixelcoblog.com" target="_blank" rel="noopener noreferrer">
                pixelcoblog.com <ExternalLink size={12} style={{ verticalAlign: '-1px' }} aria-hidden="true" />
              </a>
              <a href="https://pixelco.it" target="_blank" rel="noopener noreferrer">
                pixelco.it <ExternalLink size={12} style={{ verticalAlign: '-1px' }} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="px-stack-sm">
            <h4 style={{ color: '#FFFFFF', fontSize: '0.88rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {t.footer.policiesTitle}
            </h4>
            <div className="px-stack-sm" style={{ gap: 6, fontSize: '0.88rem' }}>
              <a
                href="https://pixelcoblog.com/politica-de-uso-de-inteligencia-artificial-en-pixelco-tech/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.footer.aiPolicy}
              </a>
              <a href="https://pixelcoblog.com/sobre-pixelco-tech/" target="_blank" rel="noopener noreferrer">
                {t.footer.about}
              </a>
              <a href="https://pixelcoblog.com/politica-de-privacidad/" target="_blank" rel="noopener noreferrer">
                {t.footer.privacy}
              </a>
              <a href="https://pixelcoblog.com/terminos-del-servicio/" target="_blank" rel="noopener noreferrer">
                {t.footer.terms}
              </a>
            </div>
          </div>
        </div>

        <div className="px-footer-bottom">
          <span>{t.footer.copyright}</span>
          <span>pixelcoblog.com · pixelco.it</span>
        </div>
      </div>
    </footer>
  );
}
