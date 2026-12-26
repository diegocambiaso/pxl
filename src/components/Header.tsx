import { useEffect, useRef, useState } from 'react';
import { Bell, LogIn, LogOut, Menu, Moon, Sun, X } from 'lucide-react';
import type { User } from 'firebase/auth';
import type { AppNotification, AppRoute, Language } from '../types';
import type { Translations } from '../i18n/translations';
import { PixelcoLogo, PixelcoSlash } from './PixelcoLogo';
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
  const [menuOpen, setMenuOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const path = e.composedPath();
      const target = e.target as Node;
      if (notifRef.current && !path.includes(notifRef.current) && !notifRef.current.contains(target)) {
        setNotifOpen(false);
      }
      if (headerRef.current && !path.includes(headerRef.current) && !headerRef.current.contains(target)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setNotifOpen(false);
        setMenuOpen(false);
      }
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        const meta = document.querySelector('meta[name="color-scheme"]');
        if (meta) meta.setAttribute('content', e.newValue || 'light dark');
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('storage', onStorage);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const navigateAndClose = (next: AppRoute) => {
    setMenuOpen(false);
    onNavigate(next);
  };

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
    <header className="px-header" ref={headerRef}>
      <div className="px-container px-header-inner">
        <button
          type="button"
          className="px-brand-btn"
          onClick={() => navigateAndClose({ page: 'landing' })}
          aria-label={`Pixelco — ${t.brandSubtitle}`}
        >
          <PixelcoLogo variant="wordmark" height={24} />
          <PixelcoSlash className="px-brand-slash" />
          <span className="px-brand-sub">{t.brandSubtitle}</span>
        </button>

        <nav
          id="px-mobile-nav"
          className={`px-nav ${menuOpen ? 'is-open' : ''}`}
          aria-label="Main navigation"
        >
          <button
            type="button"
            className={`px-nav-btn ${route.page === 'landing' ? 'is-active' : ''}`}
            aria-current={route.page === 'landing' ? 'page' : undefined}
            onClick={() => navigateAndClose({ page: 'landing' })}
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            className={`px-nav-btn ${route.page === 'guidelines' || route.page === 'ai-policy' || route.page === 'privacy' || route.page === 'terms' ? 'is-active' : ''}`}
            aria-current={route.page === 'guidelines' || route.page === 'ai-policy' || route.page === 'privacy' || route.page === 'terms' ? 'page' : undefined}
            onClick={() => navigateAndClose({ page: 'guidelines' })}
          >
            {t.nav.guidelines}
          </button>
          <button
            type="button"
            className={`px-nav-btn ${route.page === 'submit' ? 'is-active' : ''}`}
            aria-current={route.page === 'submit' ? 'page' : undefined}
            onClick={() => navigateAndClose({ page: 'submit' })}
          >
            {t.nav.submit}
          </button>
          {user && (
            <>
              <button
                type="button"
                className={`px-nav-btn ${route.page === 'my-submissions' ? 'is-active' : ''}`}
                aria-current={route.page === 'my-submissions' ? 'page' : undefined}
                onClick={() => navigateAndClose({ page: 'my-submissions' })}
              >
                {t.nav.mySubmissions}
              </button>
              <button
                type="button"
                className={`px-nav-btn ${route.page === 'profile' ? 'is-active' : ''}`}
                aria-current={route.page === 'profile' ? 'page' : undefined}
                onClick={() => navigateAndClose({ page: 'profile' })}
              >
                {t.nav.profile}
              </button>
            </>
          )}
          {isEditor && (
            <button
              type="button"
              className={`px-nav-btn is-editorial ${route.page === 'editorial' ? 'is-active' : ''}`}
              aria-current={route.page === 'editorial' ? 'page' : undefined}
              onClick={() => navigateAndClose({ page: 'editorial', tab: 'queue' })}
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
              <Moon size={16} strokeWidth={1.5} aria-hidden="true" />
              <span className="visually-hidden">{t.nav.switchThemeToDark}</span>
            </span>
            <span className="px-theme-icon-to-light">
              <Sun size={16} strokeWidth={1.5} aria-hidden="true" />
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
                onClick={(e) => { e.stopPropagation(); setNotifOpen((o) => !o); }}
              >
                <Bell size={16} strokeWidth={1.5} aria-hidden="true" />
                {unreadCount > 0 && <span className="px-badge-count">{unreadCount}</span>}
              </button>
              {notifOpen && (
                <div className="px-notif-panel" role="region" aria-label={t.nav.notifications}>
                  <div className="px-notif-head">
                    <span className="px-notif-title">{t.nav.notifications}</span>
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
                        <span className="px-notif-title">{n.title}</span>
                        <span className="px-hint">{n.message}</span>
                        <span className="px-hint px-mono">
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
              className="px-btn px-btn-sm px-auth-btn"
              onClick={onSignOut}
              title={user.email || ''}
              aria-label={t.nav.signOut}
            >
              <LogOut size={16} strokeWidth={1.5} aria-hidden="true" />
              <span className="px-auth-label">{t.nav.signOut}</span>
            </button>
          ) : (
            <button
              type="button"
              className="px-btn px-btn-sm px-auth-btn"
              onClick={onSignIn}
              aria-label={t.nav.signIn}
            >
              <LogIn size={16} strokeWidth={1.5} aria-hidden="true" />
              <span className="px-auth-label">{t.nav.signIn}</span>
            </button>
          )}

          <button
            type="button"
            className="px-icon-btn px-nav-toggle"
            aria-label={t.nav.menu}
            aria-expanded={menuOpen}
            aria-controls="px-mobile-nav"
            onClick={(e) => { e.stopPropagation(); setMenuOpen((o) => !o); }}
          >
            {menuOpen ? (
              <X size={16} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu size={16} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
