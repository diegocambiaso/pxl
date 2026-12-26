import { useEffect, useMemo, useState } from 'react';
import { Lock, Send, Shield, Trash2, Users } from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  BOOTSTRAP_ADMIN_EMAIL,
  type AgencyVerification,
  type AppRoute,
  type ContributorVerification,
  type EditorMember,
  type EditorRole,
  type EditorScope,
  type Language,
  type ProfileEditorialNote,
  type Submission,
  type SubmissionStatus,
  type SubmissionType,
  type Track,
  type UserProfile,
  type WebhookConfig,
  type WebhookProvider,
} from '../types';
import type { Translations } from '../i18n/translations';
import {
  addProfileEditorialNote,
  removeEditorMember,
  subscribeScopedSubmissions,
  subscribeAllUsers,
  subscribeEditors,
  subscribeProfileEditorialNotes,
  updateProfileVerification,
  upsertEditorMember,
} from '../lib/firestore';
import { fetchWebhookConfig, saveWebhookConfig, testWebhookConfig } from '../lib/api';
import { formatInstantForLocale, isEmbargoActive } from '../lib/embargo';
import {
  CommercialBadge,
  EditionBadge,
  EmbargoBadge,
  StatusBadge,
  VerificationBadge,
} from '../components/StatusBadges';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { PixelcoSlash } from '../components/PixelcoLogo';

interface EditorialDashboardPageProps {
  t: Translations;
  lang: Language;
  user: User;
  isEditor: boolean;
  isAdmin: boolean;
  editorScopes: EditorScope[];
  initialTab?: 'queue' | 'directory' | 'settings';
  onNavigate: (route: AppRoute) => void;
}

export function EditorialDashboardPage({
  t,
  lang,
  user,
  isEditor,
  isAdmin,
  editorScopes,
  initialTab = 'queue',
  onNavigate,
}: EditorialDashboardPageProps) {
  const [tab, setTab] = useState<'queue' | 'directory' | 'settings'>(initialTab);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [editors, setEditors] = useState<EditorMember[]>([]);

  // Filters
  const [search, setSearch] = useState('');
  const [trackFilter, setTrackFilter] = useState<'all' | Track>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | SubmissionType>('all');
  const [editionFilter, setEditionFilter] = useState<'all' | 'pixelcoblog.com' | 'pixelco.it'>(
    editorScopes.includes('all') || editorScopes.length === 0
      ? 'all'
      : editorScopes.includes('es') && !editorScopes.includes('it')
        ? 'pixelcoblog.com'
        : editorScopes.includes('it') && !editorScopes.includes('es')
          ? 'pixelco.it'
          : 'all',
  );
  const [statusFilter, setStatusFilter] = useState<'all' | SubmissionStatus>('all');
  const [embargoOnly, setEmbargoOnly] = useState(false);

  // Directory drawer/selection
  const [dirTrack, setDirTrack] = useState<'all' | Track>('all');
  const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null);
  const [profileNotes, setProfileNotes] = useState<ProfileEditorialNote[]>([]);
  const [profileNoteDraft, setProfileNoteDraft] = useState('');
  const [contribVerif, setContribVerif] = useState<ContributorVerification>('pending');
  const [agencyVerif, setAgencyVerif] = useState<AgencyVerification>('pending');

  // Team management
  const [edEmail, setEdEmail] = useState('');
  const [edName, setEdName] = useState('');
  const [edRole, setEdRole] = useState<EditorRole>('editor');
  const [edScopes, setEdScopes] = useState<EditorScope[]>(['all']);
  const [confirmRemove, setConfirmRemove] = useState<EditorMember | null>(null);

  // Webhooks
  const [whConfig, setWhConfig] = useState<WebhookConfig>({
    enabled: false,
    provider: 'slack',
    webhookUrl: '',
    telegramChatId: '',
    events: {
      submissionCreated: true,
      statusChanged: true,
      commentAdded: true,
    },
  });
  const [whMessage, setWhMessage] = useState('');
  const [whError, setWhError] = useState('');

  const hasScopeAll = editorScopes.includes('all');

  useEffect(() => {
    if (!isEditor) return;
    const u1 = subscribeScopedSubmissions(editorScopes, setSubmissions);
    const u2 = hasScopeAll ? subscribeAllUsers(setUsers) : undefined;
    const u3 = isAdmin && hasScopeAll ? subscribeEditors(setEditors) : undefined;
    return () => {
      u1();
      u2?.();
      u3?.();
    };
  }, [isEditor, isAdmin, editorScopes, hasScopeAll]);

  useEffect(() => {
    if (!selectedUser || !hasScopeAll) {
      setProfileNotes([]);
      return;
    }
    setContribVerif(selectedUser.contributorProfile?.verificationStatus || 'pending');
    setAgencyVerif(selectedUser.agencyProfile?.verificationStatus || 'pending');
    return subscribeProfileEditorialNotes(selectedUser.uid, setProfileNotes);
  }, [selectedUser, hasScopeAll]);

  useEffect(() => {
    if (!isAdmin || tab !== 'settings') return;
    void fetchWebhookConfig()
      .then((cfg) => {
        setWhConfig(cfg);
        setWhError('');
      })
      .catch((err) => {
        setWhError(err instanceof Error ? err.message : 'Could not load webhooks');
      });
  }, [isAdmin, tab]);

  const kpis = useMemo(() => {
    return {
      received: submissions.filter((s) => s.status === 'received').length,
      inReview: submissions.filter((s) => s.status === 'in_review').length,
      changes: submissions.filter((s) => s.status === 'changes_requested').length,
      embargo: submissions.filter((s) => s.hasEmbargo && isEmbargoActive(s.embargoInstantIso)).length,
      commercial: submissions.filter(
        (s) => s.submissionType === 'sponsored' || s.submissionType === 'advertising',
      ).length,
      published: submissions.filter((s) => s.status === 'published').length,
    };
  }, [submissions]);

  const filteredQueue = useMemo(() => {
    const q = search.trim().toLowerCase();
    return submissions.filter((s) => {
      if (trackFilter !== 'all' && s.track !== trackFilter) return false;
      if (typeFilter !== 'all' && s.submissionType !== typeFilter) return false;
      if (editionFilter !== 'all' && !s.targetEditions.includes(editionFilter)) return false;
      if (statusFilter !== 'all' && s.status !== statusFilter) return false;
      if (embargoOnly && !s.hasEmbargo) return false;
      if (q) {
        const hay = `${s.title} ${s.ownerName} ${s.ownerEmail} ${s.brandOrClient || ''} ${s.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [submissions, search, trackFilter, typeFilter, editionFilter, statusFilter, embargoOnly]);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      if (dirTrack === 'all') return true;
      return u.enabledTracks.includes(dirTrack);
    });
  }, [users, dirTrack]);

  if (!isEditor) {
    return (
      <div className="px-container">
        <div className="px-alert px-alert-err" role="alert">
          {t.editorial.accessDenied}
        </div>
      </div>
    );
  }

  const toggleScope = (sc: EditorScope) => {
    setEdScopes((prev) =>
      prev.includes(sc) ? prev.filter((x) => x !== sc) : [...prev, sc],
    );
  };

  const handleSaveEditor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!edEmail.trim() || !edName.trim()) return;
    if (edRole !== 'admin' && edScopes.length === 0) return;
    await upsertEditorMember({
      email: edEmail,
      name: edName,
      role: edRole,
      scopes: edRole === 'admin' ? ['all'] : edScopes,
      addedBy: (user.email || '').toLowerCase(),
    });
    setEdEmail('');
    setEdName('');
    setEdRole('editor');
    setEdScopes(['all']);
  };

  const handleConfirmRemove = async () => {
    if (!confirmRemove) return;
    await removeEditorMember(confirmRemove.id);
    setConfirmRemove(null);
  };

  const handleSaveVerification = async (track: Track) => {
    if (!selectedUser) return;
    const next = track === 'contributor' ? contribVerif : agencyVerif;
    await updateProfileVerification(selectedUser.uid, track, next, selectedUser, user.uid);
    const updated = users.find((u) => u.uid === selectedUser.uid);
    if (updated) setSelectedUser(updated);
  };

  const handleAddProfileNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser || !profileNoteDraft.trim()) return;
    await addProfileEditorialNote(selectedUser.uid, {
      authorUid: user.uid,
      authorEmail: (user.email || '').toLowerCase(),
      authorName: user.displayName || user.email || 'Editor',
      body: profileNoteDraft.trim(),
    });
    setProfileNoteDraft('');
  };

  const handleSaveWebhook = async (e: React.FormEvent) => {
    e.preventDefault();
    setWhError('');
    setWhMessage('');
    try {
      const saved = await saveWebhookConfig(whConfig);
      setWhConfig(saved);
      setWhMessage(t.editorial.webhooksSaved);
    } catch (err) {
      setWhError(err instanceof Error ? err.message : 'Error saving webhook');
    }
  };

  const handleTestWebhook = async () => {
    setWhError('');
    setWhMessage('');
    try {
      await testWebhookConfig({
        provider: whConfig.provider,
        webhookUrl: whConfig.webhookUrl,
        telegramChatId: whConfig.telegramChatId,
      });
      setWhMessage(t.editorial.webhooksTestOk);
    } catch (err) {
      setWhError(err instanceof Error ? err.message : 'Webhook test failed');
    }
  };

  return (
    <div className="px-container px-stack">
      <header className="px-page-header" style={{ marginBottom: 0 }}>
        <span className="px-kicker px-mono">
          <PixelcoSlash />
          pixelcoblog.com · pixelco.it
        </span>
        <h1 className="px-page-title">{t.editorial.title}</h1>
        <p className="px-muted">{t.editorial.subtitle}</p>
      </header>

      <div className="px-tabs">
        <button
          type="button"
          className={`px-tab ${tab === 'queue' ? 'is-active' : ''}`}
          onClick={() => setTab('queue')}
        >
          {t.editorial.tabQueue} ({submissions.length})
        </button>
        {hasScopeAll && (
          <button
            type="button"
            className={`px-tab ${tab === 'directory' ? 'is-active' : ''}`}
            onClick={() => setTab('directory')}
          >
            <Users size={16} strokeWidth={1.5} aria-hidden="true" />
            {t.editorial.tabDirectory} ({users.length})
          </button>
        )}
        {isAdmin && (
          <button
            type="button"
            className={`px-tab ${tab === 'settings' ? 'is-active' : ''}`}
            onClick={() => setTab('settings')}
          >
            <Shield size={16} strokeWidth={1.5} aria-hidden="true" />
            {t.editorial.tabSettings}
          </button>
        )}
      </div>

      {tab === 'queue' && (
        <div className="px-stack">
          <div className="px-kpi-grid">
            <div className="px-kpi">
              <div className="px-kpi-label">{t.editorial.kpiReceived}</div>
              <div className="px-kpi-value">{kpis.received}</div>
            </div>
            <div className="px-kpi">
              <div className="px-kpi-label">
                {kpis.inReview > 0 && <span className="px-dot px-dot-accent" aria-hidden="true" />}
                {t.editorial.kpiInReview}
              </div>
              <div className="px-kpi-value">{kpis.inReview}</div>
            </div>
            <div className="px-kpi">
              <div className="px-kpi-label">
                {kpis.changes > 0 && <span className="px-dot px-dot-warn" aria-hidden="true" />}
                {t.editorial.kpiChanges}
              </div>
              <div className="px-kpi-value">{kpis.changes}</div>
            </div>
            <div className="px-kpi">
              <div className="px-kpi-label">
                {kpis.embargo > 0 && <span className="px-dot px-dot-err" aria-hidden="true" />}
                {t.editorial.kpiEmbargo}
              </div>
              <div className="px-kpi-value">{kpis.embargo}</div>
            </div>
            <div className="px-kpi">
              <div className="px-kpi-label">
                {kpis.commercial > 0 && <span className="px-dot px-dot-comm" aria-hidden="true" />}
                {t.editorial.kpiCommercial}
              </div>
              <div className="px-kpi-value">{kpis.commercial}</div>
            </div>
            <div className="px-kpi">
              <div className="px-kpi-label">
                {kpis.published > 0 && <span className="px-dot px-dot-ok" aria-hidden="true" />}
                {t.editorial.kpiPublished}
              </div>
              <div className="px-kpi-value">{kpis.published}</div>
            </div>
          </div>

          <div className="px-card-subtle px-stack-sm">
            <div className="px-grid-4">
              <input
                type="search"
                className="px-input"
                placeholder={t.editorial.filterSearch}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                className="px-select"
                aria-label={t.editorial.filterTrack}
                value={trackFilter}
                onChange={(e) => setTrackFilter(e.target.value as 'all' | Track)}
              >
                <option value="all">{t.editorial.filterTrack}: {t.mySubmissions.filterAll}</option>
                <option value="contributor">{t.profile.contributorOption}</option>
                <option value="agency">{t.profile.agencyOption}</option>
              </select>
              <select
                className="px-select"
                aria-label={t.editorial.filterEdition}
                value={editionFilter}
                onChange={(e) => setEditionFilter(e.target.value as typeof editionFilter)}
              >
                <option value="all">{t.editorial.filterEdition}: {t.mySubmissions.filterAll}</option>
                <option value="pixelcoblog.com">pixelcoblog.com · ES</option>
                <option value="pixelco.it">pixelco.it · IT</option>
              </select>
              <select
                className="px-select"
                aria-label={t.editorial.filterStatus}
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | SubmissionStatus)}
              >
                <option value="all">{t.editorial.filterStatus}: {t.mySubmissions.filterAll}</option>
                {(
                  ['received', 'in_review', 'changes_requested', 'approved', 'published', 'rejected'] as SubmissionStatus[]
                ).map((st) => (
                  <option key={st} value={st}>
                    {t.enums.status[st]}
                  </option>
                ))}
              </select>
            </div>
            <div className="px-row">
              <select
                className="px-select"
                style={{ maxWidth: 240 }}
                aria-label={t.editorial.filterType}
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as 'all' | SubmissionType)}
              >
                <option value="all">{t.editorial.filterType}: {t.mySubmissions.filterAll}</option>
                {(
                  ['pitch', 'article', 'press_release', 'sponsored', 'advertising'] as SubmissionType[]
                ).map((tp) => (
                  <option key={tp} value={tp}>
                    {t.enums.submissionType[tp]}
                  </option>
                ))}
              </select>
              <label className="px-check-label">
                <input
                  type="checkbox"
                  checked={embargoOnly}
                  onChange={(e) => setEmbargoOnly(e.target.checked)}
                />
                <span>{t.editorial.filterEmbargoOnly}</span>
              </label>
            </div>
          </div>

          {filteredQueue.length === 0 ? (
            <div className="px-card">
              <p className="px-muted">{t.editorial.emptyQueue}</p>
            </div>
          ) : (
            <div className="px-table-wrap">
              <table className="px-table">
                <thead>
                  <tr>
                    <th>{t.submissionForm.titleLabel}</th>
                    <th>{t.editorial.filterType}</th>
                    <th>{t.editorial.filterEdition}</th>
                    <th>{t.editorial.filterStatus}</th>
                    <th>{t.editorial.tableDate}</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredQueue.map((s) => (
                    <tr key={s.id}>
                      <td>
                        <div className="px-stack-sm" style={{ gap: 4 }}>
                          <strong style={{ color: 'var(--px-ink)' }}>{s.title}</strong>
                          <span className="px-hint">
                            {s.ownerName}
                            {s.brandOrClient ? ` · ${s.brandOrClient}` : ''}
                          </span>
                          <EmbargoBadge
                            submission={s}
                            activeLabel={t.detail.embargoBanner}
                            liftedLabel={t.detail.embargoLifted}
                          />
                        </div>
                      </td>
                      <td>
                        <div className="px-badges">
                          <span className="px-badge">{t.enums.submissionType[s.submissionType]}</span>
                          <CommercialBadge
                            type={s.submissionType}
                            label={t.enums.submissionType[s.submissionType]}
                          />
                        </div>
                      </td>
                      <td>
                        <div className="px-badges">
                          {s.targetEditions.map((ed) => (
                            <EditionBadge key={ed} edition={ed} />
                          ))}
                        </div>
                      </td>
                      <td>
                        <StatusBadge status={s.status} label={t.enums.status[s.status]} />
                      </td>
                      <td className="px-mono" style={{ whiteSpace: 'nowrap', fontSize: '0.8125rem', color: 'var(--px-muted)' }}>
                        {formatInstantForLocale(s.updatedAt, lang)}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="px-btn px-btn-primary px-btn-sm"
                          onClick={() => onNavigate({ page: 'submission', id: s.id, editorial: true })}
                        >
                          {t.editorial.openReview}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'directory' && hasScopeAll && (
        <div className="px-stack">
          <div className="px-pill-grid">
            {(['all', 'contributor', 'agency'] as const).map((k) => (
              <button
                key={k}
                type="button"
                className={`px-pill-option ${dirTrack === k ? 'is-selected' : ''}`}
                onClick={() => setDirTrack(k)}
              >
                {k === 'all'
                  ? t.mySubmissions.filterAll
                  : k === 'contributor'
                    ? t.profile.contributorOption
                    : t.profile.agencyOption}
              </button>
            ))}
          </div>

          <div className="px-grid-2">
            <div className="px-stack-sm">
              {filteredUsers.length === 0 ? (
                <div className="px-card">
                  <p className="px-muted">{t.editorial.dirEmpty}</p>
                </div>
              ) : (
                filteredUsers.map((u) => {
                  const count = submissions.filter((s) => s.ownerId === u.uid).length;
                  return (
                    <button
                      key={u.uid}
                      type="button"
                      className={`px-card px-stack-sm px-dir-item ${selectedUser?.uid === u.uid ? 'is-selected' : ''}`}
                      onClick={() => setSelectedUser(u)}
                    >
                      <div className="px-between">
                        <strong style={{ color: 'var(--px-ink)' }}>{u.displayName}</strong>
                        <span className="px-badge">
                          {t.editorial.dirSubmissionsCount}: {count}
                        </span>
                      </div>
                      <span className="px-hint">{u.email}</span>
                      <div className="px-badges">
                        {u.contributorProfile && (
                          <VerificationBadge
                            status={u.contributorProfile.verificationStatus}
                            label={`${t.profile.contributorOption}: ${t.enums.contribVerification[u.contributorProfile.verificationStatus]}`}
                          />
                        )}
                        {u.agencyProfile && (
                          <VerificationBadge
                            status={u.agencyProfile.verificationStatus}
                            label={`${u.agencyProfile.orgName || t.profile.agencyOption}: ${t.enums.agencyVerification[u.agencyProfile.verificationStatus]}`}
                          />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div>
              {selectedUser && (
                <div className="px-card px-stack">
                  <div>
                    <h2 style={{ fontSize: '1.25rem' }}>{selectedUser.displayName}</h2>
                    <span className="px-hint">{selectedUser.email}</span>
                  </div>

                  {selectedUser.contributorProfile && (
                    <div className="px-card-subtle px-stack-sm">
                      <span className="px-kicker"><PixelcoSlash />{t.profile.contribSectionTitle}</span>
                      <p style={{ fontSize: '0.88rem' }}>{selectedUser.contributorProfile.bio}</p>
                      <div className="px-hint">
                        {selectedUser.contributorProfile.country} ·{' '}
                        {t.enums.contribModality[selectedUser.contributorProfile.modality]}
                        {selectedUser.contributorProfile.indicativeRate
                          ? ` · ${selectedUser.contributorProfile.indicativeRate}`
                          : ''}
                      </div>
                      <div className="px-row">
                        <select
                          className="px-select"
                          style={{ maxWidth: 200 }}
                          value={contribVerif}
                          onChange={(e) => setContribVerif(e.target.value as ContributorVerification)}
                        >
                          <option value="pending">{t.enums.contribVerification.pending}</option>
                          <option value="verified">{t.enums.contribVerification.verified}</option>
                          <option value="restricted">{t.enums.contribVerification.restricted}</option>
                        </select>
                        <button
                          type="button"
                          className="px-btn px-btn-primary px-btn-sm"
                          onClick={() => void handleSaveVerification('contributor')}
                        >
                          {t.editorial.dirSaveStatus}
                        </button>
                      </div>
                    </div>
                  )}

                  {selectedUser.agencyProfile && (
                    <div className="px-card-subtle px-stack-sm">
                      <span className="px-kicker"><PixelcoSlash />{t.profile.agencySectionTitle}</span>
                      <strong>{selectedUser.agencyProfile.orgName}</strong>
                      <div className="px-hint">
                        {selectedUser.agencyProfile.contactName} ({selectedUser.agencyProfile.contactRole}) ·{' '}
                        {selectedUser.agencyProfile.pressEmail}
                      </div>
                      <div className="px-hint">
                        {selectedUser.agencyProfile.website} · {selectedUser.agencyProfile.regions}
                      </div>
                      <div className="px-row">
                        <select
                          className="px-select"
                          style={{ maxWidth: 200 }}
                          value={agencyVerif}
                          onChange={(e) => setAgencyVerif(e.target.value as AgencyVerification)}
                        >
                          <option value="pending">{t.enums.agencyVerification.pending}</option>
                          <option value="accredited">{t.enums.agencyVerification.accredited}</option>
                          <option value="restricted">{t.enums.agencyVerification.restricted}</option>
                        </select>
                        <button
                          type="button"
                          className="px-btn px-btn-primary px-btn-sm"
                          onClick={() => void handleSaveVerification('agency')}
                        >
                          {t.editorial.dirSaveStatus}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="px-stack-sm">
                    <h3 className="px-row-sm" style={{ fontSize: '1rem' }}>
                      <Lock size={16} strokeWidth={1.5} className="px-icon-muted" aria-hidden="true" />
                      {t.editorial.dirNotesTitle}
                    </h3>
                    {profileNotes.map((n) => (
                      <div key={n.id} className="px-thread-item is-internal">
                        <div className="px-hint">
                          {n.authorName} · {formatInstantForLocale(n.createdAt, lang)}
                        </div>
                        <p style={{ fontSize: '0.88rem' }}>{n.body}</p>
                      </div>
                    ))}
                    <form className="px-stack-sm" onSubmit={handleAddProfileNote}>
                      <textarea
                        className="px-textarea"
                        style={{ minHeight: 72 }}
                        placeholder={t.editorial.dirNotePlaceholder}
                        value={profileNoteDraft}
                        onChange={(e) => setProfileNoteDraft(e.target.value)}
                      />
                      <div>
                        <button type="submit" className="px-btn px-btn-dark px-btn-sm">
                          {t.editorial.dirAddNote}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'settings' && isAdmin && (
        <div className="px-grid-2">
          <section className="px-card px-stack">
            <div>
              <h2 style={{ fontSize: '1.2rem' }}>{t.editorial.teamTitle}</h2>
              <p className="px-hint">{t.editorial.teamHint}</p>
            </div>

            <div className="px-stack-sm">
              <div className="px-card-subtle px-between">
                <div>
                  <strong>{BOOTSTRAP_ADMIN_EMAIL}</strong>
                  <div className="px-hint">Super Admin · {t.enums.scope.all}</div>
                </div>
                <span className="px-badge px-badge-ok">Admin</span>
              </div>
              {editors
                .filter((ed) => ed.id !== BOOTSTRAP_ADMIN_EMAIL)
                .map((ed) => (
                  <div key={ed.id} className="px-card-subtle px-between">
                    <div>
                      <strong>{ed.name}</strong>
                      <div className="px-hint">
                        {ed.email} · {ed.role} · {ed.scopes.map((s) => t.enums.scope[s]).join(', ')}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="px-btn px-btn-danger px-btn-sm"
                      onClick={() => setConfirmRemove(ed)}
                    >
                      <Trash2 size={16} strokeWidth={1.5} aria-hidden="true" />
                      {t.editorial.removeEditor}
                    </button>
                  </div>
                ))}
            </div>

            <form className="px-stack-sm" onSubmit={handleSaveEditor}>
              <div className="px-field">
                <label className="px-label" htmlFor="ed-email">
                  {t.editorial.editorEmailLabel}
                </label>
                <input
                  id="ed-email"
                  className="px-input"
                  type="email"
                  required
                  value={edEmail}
                  onChange={(e) => setEdEmail(e.target.value)}
                />
              </div>
              <div className="px-grid-2">
                <div className="px-field">
                  <label className="px-label" htmlFor="ed-name">
                    {t.editorial.editorNameLabel}
                  </label>
                  <input
                    id="ed-name"
                    className="px-input"
                    type="text"
                    required
                    value={edName}
                    onChange={(e) => setEdName(e.target.value)}
                  />
                </div>
                <div className="px-field">
                  <label className="px-label" htmlFor="ed-role">
                    {t.editorial.editorRoleLabel}
                  </label>
                  <select
                    id="ed-role"
                    className="px-select"
                    value={edRole}
                    onChange={(e) => {
                      const nextRole = e.target.value as EditorRole;
                      setEdRole(nextRole);
                      if (nextRole === 'admin') {
                        setEdScopes(['all']);
                      }
                    }}
                  >
                    <option value="editor">Editor</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
              <div className="px-field">
                <span className="px-label">{t.editorial.editorScopesLabel}</span>
                <div className="px-pill-grid">
                  {(['all', 'es', 'it', 'commercial'] as EditorScope[]).map((sc) => (
                    <button
                      key={sc}
                      type="button"
                      disabled={edRole === 'admin' && sc === 'all'}
                      className={`px-pill-option ${edScopes.includes(sc) ? 'is-selected' : ''}`}
                      onClick={() => toggleScope(sc)}
                    >
                      {t.enums.scope[sc]}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <button type="submit" className="px-btn px-btn-primary px-btn-sm">
                  {t.editorial.addEditorBtn}
                </button>
              </div>
            </form>
          </section>

          <section className="px-card px-stack">
            <div>
              <h2 style={{ fontSize: '1.2rem' }}>{t.editorial.webhooksTitle}</h2>
              <p className="px-hint">{t.editorial.webhooksHint}</p>
            </div>

            {whError && (
              <div className="px-alert px-alert-err" role="alert">
                {whError}
              </div>
            )}
            {whMessage && (
              <div className="px-alert px-alert-ok" role="status">
                {whMessage}
              </div>
            )}

            <form className="px-stack-sm" onSubmit={handleSaveWebhook}>
              <label className="px-check-label">
                <input
                  type="checkbox"
                  checked={whConfig.enabled}
                  onChange={(e) => setWhConfig({ ...whConfig, enabled: e.target.checked })}
                />
                <span>{t.editorial.webhooksEnabled}</span>
              </label>

              <div className="px-field">
                <label className="px-label" htmlFor="wh-provider">
                  {t.editorial.webhooksProvider}
                </label>
                <select
                  id="wh-provider"
                  className="px-select"
                  value={whConfig.provider}
                  onChange={(e) =>
                    setWhConfig({ ...whConfig, provider: e.target.value as WebhookProvider })
                  }
                >
                  <option value="slack">Slack</option>
                  <option value="discord">Discord</option>
                  <option value="telegram">Telegram</option>
                  <option value="generic">Generic JSON</option>
                </select>
              </div>

              <div className="px-field">
                <label className="px-label" htmlFor="wh-url">
                  {t.editorial.webhooksUrl}
                </label>
                <input
                  id="wh-url"
                  className="px-input"
                  type="url"
                  placeholder="https://hooks.slack.com/..."
                  value={whConfig.webhookUrl}
                  onChange={(e) => setWhConfig({ ...whConfig, webhookUrl: e.target.value })}
                />
              </div>

              {whConfig.provider === 'telegram' && (
                <div className="px-field">
                  <label className="px-label" htmlFor="wh-chat">
                    {t.editorial.webhooksChatId}
                  </label>
                  <input
                    id="wh-chat"
                    className="px-input"
                    type="text"
                    value={whConfig.telegramChatId}
                    onChange={(e) => setWhConfig({ ...whConfig, telegramChatId: e.target.value })}
                  />
                </div>
              )}

              <div className="px-stack-sm" style={{ gap: 6 }}>
                <span className="px-label">{t.editorial.webhooksEvents}</span>
                <label className="px-check-label">
                  <input
                    type="checkbox"
                    checked={whConfig.events.submissionCreated}
                    onChange={(e) =>
                      setWhConfig({
                        ...whConfig,
                        events: { ...whConfig.events, submissionCreated: e.target.checked },
                      })
                    }
                  />
                  <span>submission_created</span>
                </label>
                <label className="px-check-label">
                  <input
                    type="checkbox"
                    checked={whConfig.events.statusChanged}
                    onChange={(e) =>
                      setWhConfig({
                        ...whConfig,
                        events: { ...whConfig.events, statusChanged: e.target.checked },
                      })
                    }
                  />
                  <span>status_changed</span>
                </label>
                <label className="px-check-label">
                  <input
                    type="checkbox"
                    checked={whConfig.events.commentAdded}
                    onChange={(e) =>
                      setWhConfig({
                        ...whConfig,
                        events: { ...whConfig.events, commentAdded: e.target.checked },
                      })
                    }
                  />
                  <span>comment_added</span>
                </label>
              </div>

              <div className="px-row">
                <button type="submit" className="px-btn px-btn-primary px-btn-sm">
                  {t.editorial.webhooksSave}
                </button>
                <button
                  type="button"
                  className="px-btn px-btn-sm"
                  onClick={() => void handleTestWebhook()}
                >
                  <Send size={16} strokeWidth={1.5} aria-hidden="true" />
                  {t.editorial.webhooksTest}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(confirmRemove)}
        title={t.editorial.confirmRemoveTitle}
        body={`${t.editorial.confirmRemoveBody} ${confirmRemove?.email || ''}?`}
        confirmLabel={t.editorial.confirm}
        cancelLabel={t.editorial.cancel}
        danger
        onConfirm={() => void handleConfirmRemove()}
        onCancel={() => setConfirmRemove(null)}
      />
    </div>
  );
}
