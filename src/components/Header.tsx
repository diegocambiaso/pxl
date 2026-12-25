import { useEffect, useRef, useState } from 'react';
import { Bell, LogIn, LogOut, Moon, Sun } from 'lucide-react';
import type { User } from 'firebase/auth';
import type { AppNotification, AppRoute, Language } from '../types';
import type { Translations } from '../i18n/translations';
import { PixelcoLogo } from './PixelcoLogo';
import { formatInstantForLocale } from '../lib/embargo';

interface HeaderProps {
  t: Translations;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  user: User | null;
  isEditor: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  notifications: AppNotification[];
  onOpenNotification: (n: AppNotification) => void;
  onMarkAllRead: () => void;
}

export function Header({
  t,
  lang,
  onChangeLang,
  route,
  onNavigate,
  user,
  isEditor,
  onSignIn,
  onSignOut,
  notifications,
  onOpenNotification,
  onMarkAllRead,
}: HeaderProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.setAttribute('content', e.newValue || 'light dark');
      }
    };
    document.addEventListener('click', onDocClick);
    window.addEventListener('storage', onStorage);
    return () => {
      document.removeEventListener('click', onDocClick);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const toggleTheme = () => {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (!meta) return;
    const stored = (() => {
      try {
        return localStorage.getItem('color-scheme');
      } catch {
        return null;
      }
    })();
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const currentRendered =
      stored === 'dark' || stored === 'light' ? stored : systemDark ? 'dark' : 'light';
    const target = currentRendered === 'dark' ? 'light' : 'dark';
    const systemCurrent = systemDark ? 'dark' : 'light';
    try {
      if (target === systemCurrent) {
        localStorage.removeItem('color-scheme');
        meta.setAttribute('content', 'light dark');
      } else {
        localStorage.setItem('color-scheme', target);
        meta.setAttribute('content', target);
      }
    } catch {
      meta.setAttribute('content', target);
    }
  };

  return (
    <header className="px-header">
      <div className="px-container px-header-inner">
        <button
          type="button"
          className="px-brand-btn"
          onClick={() => onNavigate({ page: 'landing' })}
        >
          <PixelcoLogo />
          <span className="px-brand-mark">
            <span className="px-brand-title">Pixelco</span>
            <span className="px-brand-sub">{t.brandSubtitle}</span>
          </span>
        </button>

        <nav className="px-nav" aria-label="Main navigation">
          <button
            type="button"
            className={`px-nav-btn ${route.page === 'landing' ? 'is-active' : ''}`}
            onClick={() => onNavigate({ page: 'landing' })}
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            className={`px-nav-btn ${route.page === 'guidelines' ? 'is-active' : ''}`}
            onClick={() => onNavigate({ page: 'guidelines' })}
          >
            {t.nav.guidelines}
          </button>
          <button
            type="button"
            className={`px-nav-btn ${route.page === 'submit' ? 'is-active' : ''}`}
            onClick={() => onNavigate({ page: 'submit' })}
          >
            {t.nav.submit}
          </button>
          {user && (
            <>
              <button
                type="button"
                className={`px-nav-btn ${route.page === 'my-submissions' ? 'is-active' : ''}`}
                onClick={() => onNavigate({ page: 'my-submissions' })}
              >
                {t.nav.mySubmissions}
              </button>
              <button
                type="button"
                className={`px-nav-btn ${route.page === 'profile' ? 'is-active' : ''}`}
                onClick={() => onNavigate({ page: 'profile' })}
              >
                {t.nav.profile}
              </button>
            </>
          )}
          {isEditor && (
            <button
              type="button"
              className={`px-nav-btn is-editorial ${route.page === 'editorial' ? 'is-active' : ''}`}
              onClick={() => onNavigate({ page: 'editorial', tab: 'queue' })}
            >
              {t.nav.editorial}
            </button>
          )}
        </nav>

        <div className="px-header-actions">
          <div className="px-lang-group" role="group" aria-label="Language">
            {(['es', 'it', 'en'] as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                className={`px-lang-btn ${lang === code ? 'is-active' : ''}`}
                aria-pressed={lang === code}
                onClick={() => onChangeLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button type="button" className="px-icon-btn" onClick={toggleTheme}>
            <span className="px-theme-icon-to-dark">
              <Moon size={16} aria-hidden="true" />
              <span className="visually-hidden">{t.nav.switchThemeToDark}</span>
            </span>
            <span className="px-theme-icon-to-light">
              <Sun size={16} aria-hidden="true" />
              <span className="visually-hidden">{t.nav.switchThemeToLight}</span>
            </span>
          </button>

          {user && (
            <div className="px-notif-wrap" ref={notifRef}>
              <button
                type="button"
                className="px-icon-btn"
                aria-label={t.nav.notifications}
                aria-expanded={notifOpen}
                onClick={() => setNotifOpen((o) => !o)}
              >
                <Bell size={16} aria-hidden="true" />
                {unreadCount > 0 && <span className="px-badge-count">{unreadCount}</span>}
              </button>
              {notifOpen && (
                <div className="px-notif-panel" role="region" aria-label={t.nav.notifications}>
                  <div className="px-between" style={{ padding: '10px 14px', borderBottom: '1px solid var(--px-border)' }}>
                    <strong style={{ fontSize: '0.85rem' }}>{t.nav.notifications}</strong>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        className="px-btn px-btn-sm"
                        onClick={() => onMarkAllRead()}
                      >
                        {t.nav.markAllRead}
                      </button>
                    )}
                  </div>
                  {notifications.length === 0 ? (
                    <p className="px-muted" style={{ padding: 16 }}>
                      {t.nav.noNotifications}
                    </p>
                  ) : (
                    notifications.slice(0, 20).map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        className={`px-notif-item ${!n.read ? 'is-unread' : ''}`}
                        onClick={() => {
                          setNotifOpen(false);
                          onOpenNotification(n);
                        }}
                      >
                        <strong style={{ fontSize: '0.82rem' }}>{n.title}</strong>
                        <span style={{ fontSize: '0.8rem', color: 'var(--px-muted)' }}>{n.message}</span>
                        <span style={{ fontSize: '0.72rem', color: 'var(--px-muted)' }}>
                          {formatInstantForLocale(n.createdAt, lang)}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          )}

          {user ? (
            <button
              type="button"
              className="px-btn px-btn-sm"
              onClick={onSignOut}
              title={user.email || ''}
            >
              <LogOut size={14} aria-hidden="true" />
              {t.nav.signOut}
            </button>
          ) : (
            <button type="button" className="px-btn px-btn-primary px-btn-sm" onClick={onSignIn}>
              <LogIn size={14} aria-hidden="true" />
              {t.nav.signIn}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
