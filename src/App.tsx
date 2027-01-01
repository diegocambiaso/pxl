import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { ExternalLink, LogIn } from 'lucide-react';
import {
  type AppNotification,
  type AppRoute,
  type EditorScope,
  type Language,
  type Submission,
  type UserProfile,
} from './types';
import { detectInitialLanguage, TRANSLATIONS } from './i18n/translations';
import { auth, getStandaloneUrl, signInWithGoogle, signOutUser } from './lib/firebase';
import {
  getEditorMember,
  markNotificationRead,
  subscribeEditorialNotifications,
  subscribeMySubmissions,
  subscribeUserNotifications,
  subscribeUserProfile,
} from './lib/firestore';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { GuidelinesPage } from './pages/GuidelinesPage';
import { ProfilePage } from './pages/ProfilePage';
import { SubmissionFormPage } from './pages/SubmissionFormPage';
import { MySubmissionsPage } from './pages/MySubmissionsPage';
import { SubmissionDetailPage } from './pages/SubmissionDetailPage';
import { EditorialDashboardPage } from './pages/EditorialDashboardPage';

function parseInitialRoute(): AppRoute {
  try {
    const p = window.location.pathname.replace(/\/+$/, '') || '/';
    if (p === '/guias' || p === '/guidelines') return { page: 'guidelines' };
    if (p === '/politica-ia' || p === '/ai-policy') return { page: 'ai-policy' };
    if (p === '/privacidad' || p === '/privacy') return { page: 'privacy' };
    if (p === '/terminos' || p === '/terms') return { page: 'terms' };
  } catch {
    // ignore URL errors
  }
  return { page: 'landing' };
}

function routeToPath(next: AppRoute): string {
  switch (next.page) {
    case 'guidelines':
      return '/guias';
    case 'ai-policy':
      return '/politica-ia';
    case 'privacy':
      return '/privacidad';
    case 'terms':
      return '/terminos';
    default:
      return '/';
  }
}

export function App() {
  const [lang, setLang] = useState<Language>(detectInitialLanguage);
  const [route, setRoute] = useState<AppRoute>(parseInitialRoute);
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [mySubmissions, setMySubmissions] = useState<Submission[]>([]);
  const [userNotifs, setUserNotifs] = useState<AppNotification[]>([]);
  const [editorialNotifs, setEditorialNotifs] = useState<AppNotification[]>([]);

  const [isEditor, setIsEditor] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [editorScopes, setEditorScopes] = useState<EditorScope[]>([]);
  const [authNotice, setAuthNotice] = useState<string>('');

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseInitialRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('pixelco-lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    let unsubProfile: (() => void) | undefined;
    let unsubSubs: (() => void) | undefined;
    let unsubUserNotifs: (() => void) | undefined;
    let unsubEdNotifs: (() => void) | undefined;

    const unsubAuth = onAuthStateChanged(auth, async (nextUser) => {
      unsubProfile?.();
      unsubSubs?.();
      unsubUserNotifs?.();
      unsubEdNotifs?.();
      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser) {
        setProfile(null);
        setMySubmissions([]);
        setUserNotifs([]);
        setEditorialNotifs([]);
        setIsEditor(false);
        setIsAdmin(false);
        setEditorScopes([]);
        return;
      }

      unsubProfile = subscribeUserProfile(nextUser.uid, setProfile);
      unsubSubs = subscribeMySubmissions(nextUser.uid, setMySubmissions);
      const emailLower = (nextUser.email || '').toLowerCase();
      const verified = nextUser.emailVerified === true;
      const isSuperAdmin = verified
        && (await nextUser.getIdTokenResult()).claims.superAdmin === true;
      if (verified) {
        unsubUserNotifs = subscribeUserNotifications(nextUser.uid, setUserNotifs);
      }
      if (isSuperAdmin) {
        setIsEditor(true);
        setIsAdmin(true);
        setEditorScopes(['all']);
        unsubEdNotifs = subscribeEditorialNotifications(['all'], setEditorialNotifs);
      } else if (verified && emailLower) {
        const ed = await getEditorMember(emailLower);
        if (ed) {
          setIsEditor(true);
          setIsAdmin(ed.role === 'admin' && ed.scopes.includes('all'));
          setEditorScopes(ed.scopes);
          unsubEdNotifs = subscribeEditorialNotifications(ed.scopes, setEditorialNotifs);
        } else {
          setIsEditor(false);
          setIsAdmin(false);
          setEditorScopes([]);
        }
      } else {
        setIsEditor(false);
        setIsAdmin(false);
        setEditorScopes([]);
      }
    });

    return () => {
      unsubAuth();
      unsubProfile?.();
      unsubSubs?.();
      unsubUserNotifs?.();
      unsubEdNotifs?.();
    };
  }, []);

  const handleNavigate = (next: AppRoute) => {
    setRoute(next);
    try {
      const targetPath = routeToPath(next);
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
    } catch {
      // ignore history errors
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignIn = async (): Promise<User | null> => {
    setAuthNotice('');
    const result = await signInWithGoogle();
    if (result.needsStandaloneBrowser) {
      setAuthNotice(result.errorCode || 'popup');
    }
    return result.user;
  };

  const handleSignOut = async () => {
    await signOutUser();
    handleNavigate({ page: 'landing' });
  };

  const allNotifications = [...userNotifs, ...(isEditor ? editorialNotifs : [])].sort((a, b) =>
    (b.createdAt || '').localeCompare(a.createdAt || ''),
  );

  const handleOpenNotification = async (n: AppNotification) => {
    if (!n.read) {
      await markNotificationRead(n.id);
    }
    if (n.submissionId) {
      handleNavigate({
        page: 'submission',
        id: n.submissionId,
        editorial: n.audience === 'editorial',
      });
    }
  };

  const handleMarkAllRead = async () => {
    const unread = allNotifications.filter((n) => !n.read);
    await Promise.all(unread.map((n) => markNotificationRead(n.id)));
  };

  const editingSubmission =
    route.page === 'submit' && route.editId
      ? mySubmissions.find((s) => s.id === route.editId) || null
      : null;

  const renderAuthGate = () => (
    <div className="px-container" style={{ maxWidth: 640 }}>
      <div className="px-card px-stack" style={{ alignItems: 'flex-start' }}>
        <h2>{t.auth.signInPromptTitle}</h2>
        <p className="px-muted">{t.auth.signInPromptBody}</p>
        <button type="button" className="px-btn px-btn-primary" onClick={() => void handleSignIn()}>
          <LogIn size={16} strokeWidth={1.5} aria-hidden="true" />
          {t.nav.signIn}
        </button>
        {authNotice && (
          <div className="px-alert px-alert-warn px-stack-sm">
            <span>{t.auth.popupBlockedHint}</span>
            <a
              className="px-btn px-btn-sm"
              href={getStandaloneUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.auth.openInBrowser}
              <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="px-shell">
      <Header
        t={t}
        lang={lang}
        onChangeLang={setLang}
        route={route}
        onNavigate={handleNavigate}
        user={user}
        isEditor={isEditor}
        onSignIn={() => void handleSignIn()}
        onSignOut={() => void handleSignOut()}
        notifications={allNotifications}
        onOpenNotification={(n) => void handleOpenNotification(n)}
        onMarkAllRead={() => void handleMarkAllRead()}
      />

      {authNotice && route.page !== 'my-submissions' && route.page !== 'submission' && route.page !== 'editorial' && (
        <div className="px-container" style={{ marginTop: 16 }}>
          <div className="px-alert px-alert-warn px-between">
            <span>{t.auth.popupBlockedHint}</span>
            <a
              className="px-btn px-btn-sm"
              href={getStandaloneUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.auth.openInBrowser}
              <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <main className="px-main">
        {route.page === 'landing' && <LandingPage t={t} onNavigate={handleNavigate} />}
        {(route.page === 'guidelines' ||
          route.page === 'ai-policy' ||
          route.page === 'privacy' ||
          route.page === 'terms') && (
          <GuidelinesPage t={t} activeDoc={route.page} onNavigate={handleNavigate} />
        )}
        {route.page === 'profile' && (
          <ProfilePage
            t={t}
            lang={lang}
            user={user}
            profile={profile}
            initialTrack={route.track}
            nextAfterSave={route.next}
            onRequireSignIn={handleSignIn}
            onNavigate={handleNavigate}
          />
        )}
        {route.page === 'submit' && (
          <SubmissionFormPage
            key={route.editId || `${route.track || 'default'}-${route.type || 'default'}`}
            t={t}
            lang={lang}
            user={user}
            profile={profile}
            initialTrack={route.track}
            initialType={route.type}
            editingSubmission={editingSubmission}
            onRequireSignIn={handleSignIn}
            onNavigate={handleNavigate}
          />
        )}
        {route.page === 'my-submissions' &&
          (!authReady ? null : !user ? (
            renderAuthGate()
          ) : (
            <MySubmissionsPage
              t={t}
              lang={lang}
              submissions={mySubmissions}
              onNavigate={handleNavigate}
            />
          ))}
        {route.page === 'submission' &&
          (!authReady ? null : !user ? (
            renderAuthGate()
          ) : (
            <SubmissionDetailPage
              t={t}
              lang={lang}
              submissionId={route.id}
              user={user}
              isEditor={isEditor}
              editorScopes={editorScopes}
              onNavigate={handleNavigate}
            />
          ))}
        {route.page === 'editorial' &&
          (!authReady ? null : !user ? (
            renderAuthGate()
          ) : (
            <EditorialDashboardPage
              t={t}
              lang={lang}
              user={user}
              isEditor={isEditor}
              isAdmin={isAdmin}
              editorScopes={editorScopes}
              initialTab={route.tab}
              onNavigate={handleNavigate}
            />
          ))}
      </main>

      <Footer t={t} onNavigate={handleNavigate} />
    </div>
  );
}
export default App;
