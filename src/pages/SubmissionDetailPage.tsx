import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  Lock,
  MessageSquare,
  Send,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import type {
  AppRoute,
  EditorScope,
  InternalNote,
  Language,
  Submission,
  SubmissionComment,
  SubmissionStatus,
} from '../types';
import type { Translations } from '../i18n/translations';
import {
  addComment,
  addInternalNote,
  editorUpdateSubmissionStatus,
  subscribeComments,
  subscribeInternalNotes,
  subscribeSubmission,
} from '../lib/firestore';
import { triggerWebhookNotify } from '../lib/api';
import {
  exportMarkdownWithFrontmatter,
  exportWordPressGutenbergHtml,
  isSafeHttpsUrl,
  slugifyFilename,
} from '../lib/sanitize';
import { formatInstantForLocale, isEmbargoActive, resolveEmbargo, type EmbargoResolution } from '../lib/embargo';
import { SafeHtml } from '../components/SafeHtml';
import { CommercialBadge, EditionBadge, EmbargoBadge, StatusBadge } from '../components/StatusBadges';
import { PixelcoSlash } from '../components/PixelcoLogo';

interface SubmissionDetailPageProps {
  t: Translations;
  lang: Language;
  submissionId: string;
  user: User;
  isEditor: boolean;
  editorScopes: EditorScope[];
  onNavigate: (route: AppRoute) => void;
}

const STATUS_FLOW: SubmissionStatus[] = [
  'received',
  'in_review',
  'changes_requested',
  'approved',
  'published',
];

export function SubmissionDetailPage({
  t,
  lang,
  submissionId,
  user,
  isEditor,
  editorScopes,
  onNavigate,
}: SubmissionDetailPageProps) {
  const [sub, setSub] = useState<Submission | null>(null);
  const [comments, setComments] = useState<SubmissionComment[]>([]);
  const [internalNotes, setInternalNotes] = useState<InternalNote[]>([]);
  const [embargoInfo, setEmbargoInfo] = useState<EmbargoResolution | null>(null);

  const [commentBody, setCommentBody] = useState('');
  const [noteBody, setNoteBody] = useState('');
  const [threadTab, setThreadTab] = useState<'comments' | 'internal'>('comments');

  const [nextStatus, setNextStatus] = useState<SubmissionStatus>('received');
  const [pubEs, setPubEs] = useState('');
  const [pubIt, setPubIt] = useState('');
  const [statusSaved, setStatusSaved] = useState(false);
  const [copiedWhich, setCopiedWhich] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState('');

  const canEditAsEditorial = Boolean(
    sub &&
      isEditor &&
      (editorScopes.includes('all') ||
        (editorScopes.includes('es') && sub.targetEditions.includes('pixelcoblog.com')) ||
        (editorScopes.includes('it') && sub.targetEditions.includes('pixelco.it')) ||
        (editorScopes.includes('commercial') &&
          (sub.submissionType === 'sponsored' || sub.submissionType === 'advertising'))),
  );

  useEffect(() => {
    const unsubSub = subscribeSubmission(submissionId, (item) => {
      setSub(item);
      if (item) {
        setNextStatus(item.status);
        setPubEs(item.publishedUrls?.es || '');
        setPubIt(item.publishedUrls?.it || '');
      }
    });
    const unsubComments = subscribeComments(submissionId, setComments);
    return () => {
      unsubSub();
      unsubComments();
    };
  }, [submissionId]);

  useEffect(() => {
    if (!canEditAsEditorial) {
      setInternalNotes([]);
      return;
    }
    return subscribeInternalNotes(submissionId, setInternalNotes);
  }, [submissionId, canEditAsEditorial]);

  useEffect(() => {
    if (!sub?.hasEmbargo || !sub.embargoDateTime) {
      setEmbargoInfo(null);
      return;
    }
    void resolveEmbargo(sub.embargoDateTime, sub.embargoTimezone || 'UTC', lang).then(setEmbargoInfo);
  }, [sub?.hasEmbargo, sub?.embargoDateTime, sub?.embargoTimezone, lang]);

  if (!sub) {
    return (
      <div className="px-container">
        <button
          type="button"
          className="px-btn px-btn-sm"
          onClick={() => onNavigate({ page: isEditor ? 'editorial' : 'my-submissions' })}
        >
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          {t.detail.back}
        </button>
        <p className="px-muted" style={{ marginTop: 20 }}>…</p>
      </div>
    );
  }

  const isOwner = sub.ownerId === user.uid;
  const activeStepIdx = STATUS_FLOW.indexOf(sub.status);

  const handleCopy = async (kind: 'gutenberg' | 'markdown') => {
    const text =
      kind === 'gutenberg' ? exportWordPressGutenbergHtml(sub) : exportMarkdownWithFrontmatter(sub);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedWhich(kind);
      setTimeout(() => setCopiedWhich(''), 2000);
    } catch {
      setErrorMsg('Clipboard access denied.');
    }
  };

  const handleDownload = (kind: 'html' | 'md') => {
    const content =
      kind === 'html' ? exportWordPressGutenbergHtml(sub) : exportMarkdownWithFrontmatter(sub);
    const mime = kind === 'html' ? 'text/html;charset=utf-8' : 'text/markdown;charset=utf-8';
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = slugifyFilename(sub.title, kind);
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleStatusSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setStatusSaved(false);
    try {
      await editorUpdateSubmissionStatus(
        sub,
        nextStatus,
        { es: pubEs, it: pubIt },
        (user.email || '').toLowerCase(),
        user.uid,
      );
      void triggerWebhookNotify('status_changed', sub.id);
      setStatusSaved(true);
      setTimeout(() => setStatusSaved(false), 3000);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error updating status');
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentBody.trim()) return;
    setErrorMsg('');
    try {
      await addComment(sub, {
        authorUid: user.uid,
        authorName: user.displayName || user.email || 'Pixelco user',
        authorRole: canEditAsEditorial ? 'editor' : 'author',
        body: commentBody.trim(),
      });
      setCommentBody('');
      void triggerWebhookNotify('comment_added', sub.id);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error sending comment');
    }
  };

  const handleAddInternalNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteBody.trim()) return;
    setErrorMsg('');
    try {
      await addInternalNote(sub.id, {
        authorUid: user.uid,
        authorEmail: (user.email || '').toLowerCase(),
        authorName: user.displayName || user.email || 'Editor',
        body: noteBody.trim(),
      });
      setNoteBody('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error saving note');
    }
  };

  return (
    <div className="px-container px-stack" style={{ maxWidth: 1080 }}>
      <div className="px-between">
        <button
          type="button"
          className="px-btn px-btn-sm"
          onClick={() => onNavigate({ page: isEditor ? 'editorial' : 'my-submissions' })}
        >
          <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
          {t.detail.back}
        </button>
        {isOwner && (sub.status === 'received' || sub.status === 'changes_requested') && (
          <button
            type="button"
            className="px-btn px-btn-primary px-btn-sm"
            onClick={() => onNavigate({ page: 'submit', editId: sub.id })}
          >
            {t.detail.editBtn}
          </button>
        )}
      </div>

      {errorMsg && (
        <div className="px-alert px-alert-err" role="alert">
          {errorMsg}
        </div>
      )}

      {sub.hasEmbargo && (
        <div
          className={`px-alert ${isEmbargoActive(sub.embargoInstantIso) ? 'px-alert-warn' : ''}`}
          role="alert"
        >
          <AlertTriangle size={16} strokeWidth={1.5} className="px-icon-warn" aria-hidden="true" />
          <div className="px-stack-sm" style={{ gap: 6, flex: 1 }}>
            <strong>
              {isEmbargoActive(sub.embargoInstantIso)
                ? t.detail.embargoBanner
                : t.detail.embargoLifted}
              : {sub.embargoDateTime} ({sub.embargoTimezone || 'UTC'})
            </strong>
            {embargoInfo && (
              <div className="px-grid-4">
                {embargoInfo.formattedByZone.map((z) => (
                  <div key={z.zone} style={{ fontSize: '0.8rem' }}>
                    <span className="px-muted">{z.label}: </span>
                    <span className="px-mono" style={{ fontWeight: 500, color: 'var(--px-ink)' }}>{z.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <article className="px-card px-stack">
        <div className="px-badges">
          <span className="px-kicker"><PixelcoSlash />{t.enums.category[sub.category] || sub.category}</span>
          <StatusBadge status={sub.status} label={t.enums.status[sub.status]} />
          <span className="px-badge">{t.enums.submissionType[sub.submissionType]}</span>
          <CommercialBadge
            type={sub.submissionType}
            label={t.enums.submissionType[sub.submissionType]}
          />
          {sub.targetEditions.map((ed) => (
            <EditionBadge key={ed} edition={ed} />
          ))}
          <EmbargoBadge
            submission={sub}
            activeLabel={t.detail.embargoBanner}
            liftedLabel={t.detail.embargoLifted}
          />
        </div>

        <h1 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.1rem)' }}>{sub.title}</h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--px-muted)' }}>{sub.excerpt}</p>

        <div className="px-row" style={{ fontSize: '0.85rem', color: 'var(--px-muted)' }}>
          <strong>{sub.ownerName}</strong>
          <span>({sub.ownerEmail})</span>
          {sub.brandOrClient && <span>· {sub.brandOrClient}</span>}
          {sub.marketRegion && <span>· {sub.marketRegion}</span>}
          <span className="px-mono">· {formatInstantForLocale(sub.createdAt, lang)}</span>
        </div>

        <div>
          <span className="px-hint" style={{ marginBottom: 6 }}>
            {t.detail.statusStepper}
          </span>
          <ol className="px-stepper">
            {STATUS_FLOW.map((st, idx) => {
              const cls =
                sub.status === 'rejected'
                  ? 'px-step'
                  : st === sub.status
                    ? 'px-step is-current'
                    : activeStepIdx > idx
                      ? 'px-step is-done'
                      : 'px-step';
              return (
                <li key={st} className={cls}>
                  {t.enums.status[st]}
                </li>
              );
            })}
            {sub.status === 'rejected' && (
              <li className="px-step is-rejected">{t.enums.status.rejected}</li>
            )}
          </ol>
        </div>

        {(sub.publishedUrls?.es || sub.publishedUrls?.it) && (
          <div className="px-card-subtle px-stack-sm">
            <strong style={{ fontSize: '0.9rem' }}>{t.detail.publishedUrls}</strong>
            <div className="px-row">
              {sub.publishedUrls?.es && isSafeHttpsUrl(sub.publishedUrls.es) && (
                <a
                  className="px-btn px-btn-sm"
                  href={sub.publishedUrls.es}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  pixelcoblog.com <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
              {sub.publishedUrls?.it && isSafeHttpsUrl(sub.publishedUrls.it) && (
                <a
                  className="px-btn px-btn-sm"
                  href={sub.publishedUrls.it}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  pixelco.it <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        )}

        <hr className="px-divider" />

        <SafeHtml markdown={sub.bodyMarkdown} />

        <hr className="px-divider" />

        <div className="px-grid-2">
          <div className="px-card-subtle px-stack-sm">
            <strong style={{ fontSize: '0.9rem' }}>{t.detail.aiDisclosureTitle}</strong>
            <span style={{ fontSize: '0.88rem' }}>{t.enums.aiDisclosure[sub.aiDisclosure]}</span>
            {sub.aiDisclosureDetails && <p className="px-muted">{sub.aiDisclosureDetails}</p>}
            <span className="px-hint">
              {sub.allowCrossEditionTranslation ? t.detail.translationYes : t.detail.translationNo}
            </span>
          </div>

          <div className="px-card-subtle px-stack-sm">
            <strong style={{ fontSize: '0.9rem' }}>{t.detail.linksTitle}</strong>
            {sub.externalLinks.length === 0 ? (
              <p className="px-muted">—</p>
            ) : (
              <ul className="px-track-list">
                {sub.externalLinks.map((lnk, i) => (
                  <li key={i}>
                    {isSafeHttpsUrl(lnk.url) ? (
                      <a href={lnk.url} target="_blank" rel="noopener noreferrer">
                        {lnk.label}
                      </a>
                    ) : (
                      <span>{lnk.label}</span>
                    )}{' '}
                    <span className="px-hint">({t.enums.linkKind[lnk.kind]})</span>
                  </li>
                ))}
              </ul>
            )}
            {(sub.offersReviewUnit || sub.offersDemo || sub.offersSpokesperson) && (
              <div style={{ marginTop: 6 }}>
                <strong style={{ fontSize: '0.85rem' }}>{t.detail.offersTitle}:</strong>
                <div className="px-badges" style={{ marginTop: 4 }}>
                  {sub.offersReviewUnit && <span className="px-badge">{t.submissionForm.offersReviewUnit}</span>}
                  {sub.offersDemo && <span className="px-badge">{t.submissionForm.offersDemo}</span>}
                  {sub.offersSpokesperson && <span className="px-badge">{t.submissionForm.offersSpokesperson}</span>}
                </div>
              </div>
            )}
          </div>
        </div>

        {(sub.indicativeRate || sub.commercialBudget || sub.desiredDates || sub.conflictOfInterest || sub.pressContactNotes) && (
          <div className="px-card-subtle px-stack-sm" style={{ fontSize: '0.88rem' }}>
            {sub.indicativeRate && (
              <div>
                <strong>{t.submissionForm.indicativeRateLabel}:</strong> {sub.indicativeRate}
              </div>
            )}
            {sub.commercialBudget && (
              <div>
                <strong>{t.submissionForm.commercialBudgetLabel}:</strong> {sub.commercialBudget}
              </div>
            )}
            {sub.desiredDates && (
              <div>
                <strong>{t.submissionForm.desiredDatesLabel}:</strong> {sub.desiredDates}
              </div>
            )}
            {sub.pressContactNotes && (
              <div>
                <strong>{t.submissionForm.pressContactNotes}:</strong> {sub.pressContactNotes}
              </div>
            )}
            {sub.conflictOfInterest && (
              <div>
                <strong>{t.submissionForm.conflictLabel}:</strong> {sub.conflictOfInterest}
              </div>
            )}
          </div>
        )}
      </article>

      {canEditAsEditorial && (
        <div className="px-grid-2">
          <section className="px-card px-stack-sm">
            <h2 style={{ fontSize: '1.15rem' }}>{t.detail.editorialActionsTitle}</h2>
            <form className="px-stack-sm" onSubmit={handleStatusSave}>
              <div className="px-field">
                <label className="px-label" htmlFor="ed-status">
                  {t.detail.statusSelect}
                </label>
                <select
                  id="ed-status"
                  className="px-select"
                  value={nextStatus}
                  onChange={(e) => setNextStatus(e.target.value as SubmissionStatus)}
                >
                  {(
                    [
                      'received',
                      'in_review',
                      'changes_requested',
                      'approved',
                      'published',
                      'rejected',
                    ] as SubmissionStatus[]
                  ).map((st) => (
                    <option key={st} value={st}>
                      {t.enums.status[st]}
                    </option>
                  ))}
                </select>
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="ed-pub-es">
                  {t.detail.publishedEsUrl}
                </label>
                <input
                  id="ed-pub-es"
                  className="px-input"
                  type="url"
                  placeholder="https://pixelcoblog.com/..."
                  value={pubEs}
                  onChange={(e) => setPubEs(e.target.value)}
                />
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="ed-pub-it">
                  {t.detail.publishedItUrl}
                </label>
                <input
                  id="ed-pub-it"
                  className="px-input"
                  type="url"
                  placeholder="https://pixelco.it/..."
                  value={pubIt}
                  onChange={(e) => setPubIt(e.target.value)}
                />
              </div>
              <div className="px-row">
                <button type="submit" className="px-btn px-btn-primary px-btn-sm">
                  {t.detail.saveStatusBtn}
                </button>
                {statusSaved && (
                  <span style={{ color: 'var(--px-ok)', fontSize: '0.85rem', fontWeight: 600 }}>
                    {t.detail.statusSaved}
                  </span>
                )}
              </div>
            </form>
          </section>

          <section className="px-card px-stack-sm">
            <h2 style={{ fontSize: '1.15rem' }}>{t.detail.exportTitle}</h2>
            <p className="px-hint">
              pixelcoblog.com · pixelco.it
            </p>
            <div className="px-stack-sm">
              <button
                type="button"
                className="px-btn px-btn-primary"
                onClick={() => void handleCopy('gutenberg')}
              >
                {copiedWhich === 'gutenberg' ? <Check size={16} strokeWidth={1.5} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.5} aria-hidden="true" />}
                {copiedWhich === 'gutenberg' ? t.detail.copied : t.detail.copyGutenberg}
              </button>
              <button
                type="button"
                className="px-btn"
                onClick={() => void handleCopy('markdown')}
              >
                {copiedWhich === 'markdown' ? <Check size={16} strokeWidth={1.5} aria-hidden="true" /> : <Copy size={16} strokeWidth={1.5} aria-hidden="true" />}
                {copiedWhich === 'markdown' ? t.detail.copied : t.detail.copyMarkdown}
              </button>
              <div className="px-row">
                <button type="button" className="px-btn px-btn-sm" onClick={() => handleDownload('html')}>
                  <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                  {t.detail.downloadHtml}
                </button>
                <button type="button" className="px-btn px-btn-sm" onClick={() => handleDownload('md')}>
                  <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                  {t.detail.downloadMd}
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      <section className="px-card px-stack-sm">
        <div className="px-tabs" style={{ marginBottom: 8 }}>
          <button
            type="button"
            className={`px-tab ${threadTab === 'comments' ? 'is-active' : ''}`}
            onClick={() => setThreadTab('comments')}
          >
            <MessageSquare size={16} strokeWidth={1.5} aria-hidden="true" />
            {t.detail.commentsTitle} ({comments.length})
          </button>
          {canEditAsEditorial && (
            <button
              type="button"
              className={`px-tab ${threadTab === 'internal' ? 'is-active' : ''}`}
              onClick={() => setThreadTab('internal')}
            >
              <Lock size={16} strokeWidth={1.5} aria-hidden="true" />
              {t.detail.internalNotesTitle} ({internalNotes.length})
            </button>
          )}
        </div>

        {threadTab === 'comments' ? (
          <div className="px-stack-sm">
            {comments.length === 0 ? (
              <p className="px-muted">{t.detail.commentsEmpty}</p>
            ) : (
              comments.map((c) => (
                <div
                  key={c.id}
                  className={`px-thread-item ${c.authorRole === 'editor' ? 'is-editor' : ''}`}
                >
                  <div className="px-between" style={{ marginBottom: 4 }}>
                    <span className="px-row" style={{ gap: 8 }}>
                      <strong style={{ fontSize: '0.88rem' }}>{c.authorName}</strong>
                      <span className={`px-badge ${c.authorRole === 'editor' ? 'px-badge-es' : ''}`}>
                        {c.authorRole === 'editor' ? t.detail.authorRoleEditor : t.detail.authorRoleAuthor}
                      </span>
                    </span>
                    <span className="px-hint px-mono">{formatInstantForLocale(c.createdAt, lang)}</span>
                  </div>
                  <p style={{ whiteSpace: 'pre-wrap', fontSize: '0.92rem' }}>{c.body}</p>
                </div>
              ))
            )}
            <form className="px-stack-sm" onSubmit={handleAddComment}>
              <textarea
                className="px-textarea"
                style={{ minHeight: 84 }}
                maxLength={4000}
                placeholder={t.detail.commentPlaceholder}
                value={commentBody}
                onChange={(e) => setCommentBody(e.target.value)}
              />
              <div>
                <button type="submit" className="px-btn px-btn-primary px-btn-sm">
                  <Send size={16} strokeWidth={1.5} aria-hidden="true" />
                  {t.detail.sendComment}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="px-stack-sm">
            <p className="px-hint">{t.detail.internalNotesHint}</p>
            {internalNotes.length === 0 ? (
              <p className="px-muted">{t.detail.internalNotesEmpty}</p>
            ) : (
              internalNotes.map((n) => (
                <div key={n.id} className="px-thread-item is-internal">
                  <div className="px-between" style={{ marginBottom: 4 }}>
                    <strong style={{ fontSize: '0.88rem' }}>
                      {n.authorName} ({n.authorEmail})
                    </strong>
                    <span className="px-hint px-mono">{formatInstantForLocale(n.createdAt, lang)}</span>
                  </div>
                  <p style={{ whiteSpace: 'pre-wrap', fontSize: '0.92rem' }}>{n.body}</p>
                </div>
              ))
            )}
            <form className="px-stack-sm" onSubmit={handleAddInternalNote}>
              <textarea
                className="px-textarea"
                style={{ minHeight: 84 }}
                maxLength={4000}
                placeholder={t.detail.notePlaceholder}
                value={noteBody}
                onChange={(e) => setNoteBody(e.target.value)}
              />
              <div>
                <button type="submit" className="px-btn px-btn-dark px-btn-sm">
                  <Lock size={16} strokeWidth={1.5} aria-hidden="true" />
                  {t.detail.addNote}
                </button>
              </div>
            </form>
          </div>
        )}
      </section>
    </div>
  );
}
