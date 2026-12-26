import { useEffect, useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  COMMON_TIMEZONES,
  PIXELCO_CATEGORIES,
  type AiDisclosure,
  type AppRoute,
  type Edition,
  type ExternalLink,
  type ExternalLinkKind,
  type Language,
  type Submission,
  type SubmissionModality,
  type SubmissionType,
  type Track,
  type UserProfile,
} from '../types';
import type { Translations } from '../i18n/translations';
import { createSubmission, ownerUpdateSubmission } from '../lib/firestore';
import { triggerWebhookNotify } from '../lib/api';
import { resolveEmbargo, type EmbargoResolution } from '../lib/embargo';
import { attachAriaValidationSync } from '../lib/formValidation';
import { isSafeHttpsUrl } from '../lib/sanitize';
import { MarkdownEditor } from '../components/MarkdownEditor';
import { PixelcoSlash } from '../components/PixelcoLogo';

interface SubmissionFormPageProps {
  t: Translations;
  lang: Language;
  user: User | null;
  profile: UserProfile | null;
  initialTrack?: Track;
  initialType?: SubmissionType;
  editingSubmission?: Submission | null;
  onRequireSignIn: () => Promise<User | null>;
  onNavigate: (route: AppRoute) => void;
}

export function SubmissionFormPage({
  t,
  lang,
  user,
  profile,
  initialTrack,
  initialType,
  editingSubmission,
  onRequireSignIn,
  onNavigate,
}: SubmissionFormPageProps) {
  const defaultTrack: Track =
    editingSubmission?.track ||
    initialTrack ||
    profile?.primaryTrack ||
    'contributor';

  const [track, setTrack] = useState<Track>(defaultTrack);
  const [submissionType, setSubmissionType] = useState<SubmissionType>(
    editingSubmission?.submissionType ||
      initialType ||
      (defaultTrack === 'agency' ? 'press_release' : 'pitch'),
  );
  const [modality, setModality] = useState<SubmissionModality>(
    editingSubmission?.modality ||
      (defaultTrack === 'agency' ? 'editorial_free' : 'voluntary'),
  );
  const [targetEditions, setTargetEditions] = useState<Edition[]>(
    editingSubmission?.targetEditions ||
      (defaultTrack === 'agency'
        ? profile?.agencyProfile?.editions || ['pixelcoblog.com']
        : profile?.contributorProfile?.editions || ['pixelcoblog.com']),
  );
  const [contentLanguage, setContentLanguage] = useState<Language>(
    editingSubmission?.contentLanguage || lang,
  );
  const [allowCrossEditionTranslation, setAllowCrossEditionTranslation] = useState<boolean>(
    editingSubmission?.allowCrossEditionTranslation ?? true,
  );
  const [category, setCategory] = useState<string>(
    editingSubmission?.category || PIXELCO_CATEGORIES[1],
  );
  const [title, setTitle] = useState(editingSubmission?.title || '');
  const [excerpt, setExcerpt] = useState(editingSubmission?.excerpt || '');
  const [bodyMarkdown, setBodyMarkdown] = useState(editingSubmission?.bodyMarkdown || '');
  const [tagsRaw, setTagsRaw] = useState(editingSubmission?.tags.join(', ') || '');

  const [indicativeRate, setIndicativeRate] = useState(
    editingSubmission?.indicativeRate || profile?.contributorProfile?.indicativeRate || '',
  );
  const [commercialBudget, setCommercialBudget] = useState(
    editingSubmission?.commercialBudget || '',
  );
  const [desiredDates, setDesiredDates] = useState(editingSubmission?.desiredDates || '');
  const [brandOrClient, setBrandOrClient] = useState(editingSubmission?.brandOrClient || '');
  const [marketRegion, setMarketRegion] = useState(
    editingSubmission?.marketRegion || profile?.agencyProfile?.regions || '',
  );

  const [externalLinks, setExternalLinks] = useState<ExternalLink[]>(
    editingSubmission?.externalLinks || [],
  );

  // Embargo & Press resources
  const [hasEmbargo, setHasEmbargo] = useState<boolean>(editingSubmission?.hasEmbargo ?? false);
  const [embargoDateTime, setEmbargoDateTime] = useState(
    editingSubmission?.embargoDateTime || '',
  );
  const [embargoTimezone, setEmbargoTimezone] = useState(
    editingSubmission?.embargoTimezone || 'Europe/Madrid',
  );
  const [embargoPreview, setEmbargoPreview] = useState<EmbargoResolution | null>(null);
  const [offersReviewUnit, setOffersReviewUnit] = useState<boolean>(
    editingSubmission?.offersReviewUnit ?? false,
  );
  const [offersDemo, setOffersDemo] = useState<boolean>(editingSubmission?.offersDemo ?? false);
  const [offersSpokesperson, setOffersSpokesperson] = useState<boolean>(
    editingSubmission?.offersSpokesperson ?? false,
  );
  const [pressContactNotes, setPressContactNotes] = useState(
    editingSubmission?.pressContactNotes || '',
  );

  // AI & confirmations
  const [aiDisclosure, setAiDisclosure] = useState<AiDisclosure>(
    editingSubmission?.aiDisclosure || 'none',
  );
  const [aiDisclosureDetails, setAiDisclosureDetails] = useState(
    editingSubmission?.aiDisclosureDetails || '',
  );
  const [aiConfidentialityConfirmed, setAiConfidentialityConfirmed] = useState<boolean>(
    editingSubmission?.aiConfidentialityConfirmed ?? false,
  );
  const [originalityConfirmed, setOriginalityConfirmed] = useState<boolean>(
    editingSubmission?.originalityConfirmed ?? false,
  );
  const [conflictOfInterest, setConflictOfInterest] = useState(
    editingSubmission?.conflictOfInterest || '',
  );
  const [policyAccepted, setPolicyAccepted] = useState<boolean>(
    editingSubmission?.policyAccepted ?? false,
  );

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    return attachAriaValidationSync();
  }, []);

  useEffect(() => {
    if (!hasEmbargo || !embargoDateTime) {
      setEmbargoPreview(null);
      return;
    }
    let alive = true;
    void resolveEmbargo(embargoDateTime, embargoTimezone, lang).then((res) => {
      if (alive) setEmbargoPreview(res);
    });
    return () => {
      alive = false;
    };
  }, [hasEmbargo, embargoDateTime, embargoTimezone, lang]);

  const handleTrackSwitch = (nextTrack: Track) => {
    setTrack(nextTrack);
    if (nextTrack === 'contributor') {
      if (!['pitch', 'article'].includes(submissionType)) {
        setSubmissionType('pitch');
        setModality('voluntary');
      }
    } else {
      if (!['press_release', 'sponsored', 'advertising'].includes(submissionType)) {
        setSubmissionType('press_release');
        setModality('editorial_free');
      }
    }
  };

  const handleTypeChange = (nextType: SubmissionType) => {
    setSubmissionType(nextType);
    if (nextType === 'press_release') setModality('editorial_free');
    else if (nextType === 'sponsored') setModality('sponsored');
    else if (nextType === 'advertising') setModality('advertising');
    else if (!['voluntary', 'paid', 'open'].includes(modality)) setModality('voluntary');
  };

  const toggleEdition = (ed: Edition) => {
    setTargetEditions((prev) =>
      prev.includes(ed) ? prev.filter((x) => x !== ed) : [...prev, ed],
    );
  };

  const addLinkRow = () => {
    if (externalLinks.length >= 12) return;
    setExternalLinks((prev) => [...prev, { label: '', url: '', kind: 'images' }]);
  };

  const updateLinkRow = (idx: number, patch: Partial<ExternalLink>) => {
    setExternalLinks((prev) => prev.map((row, i) => (i === idx ? { ...row, ...patch } : row)));
  };

  const removeLinkRow = (idx: number) => {
    setExternalLinks((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (targetEditions.length === 0) {
      setErrorMsg(t.submissionForm.errorEdition);
      return;
    }
    if (!bodyMarkdown.trim()) {
      setErrorMsg(t.submissionForm.errorRequired);
      return;
    }
    if (aiDisclosure !== 'none' && aiDisclosureDetails.trim().length < 10) {
      setErrorMsg(t.submissionForm.aiDetailsRequiredError);
      return;
    }

    const cleanLinks = externalLinks
      .filter((l) => l.label.trim() && l.url.trim())
      .map((l) => ({
        label: l.label.trim().slice(0, 120),
        url: l.url.trim().slice(0, 1024),
        kind: l.kind,
      }));
    for (const l of cleanLinks) {
      if (!isSafeHttpsUrl(l.url)) {
        setErrorMsg(`${t.submissionForm.errorUrl} (${l.label})`);
        return;
      }
    }

    const activeUser = user || (await onRequireSignIn());
    if (!activeUser) return;

    setSaving(true);
    try {
      let embargoInstantIso: string | undefined;
      if (hasEmbargo && embargoDateTime) {
        const res = await resolveEmbargo(embargoDateTime, embargoTimezone, lang);
        embargoInstantIso = res?.instantIso;
      }

      const tags = tagsRaw
        .split(',')
        .map((s) => s.trim().slice(0, 48))
        .filter(Boolean)
        .slice(0, 12);

      const commonData = {
        track,
        submissionType,
        modality,
        indicativeRate: track === 'contributor' ? indicativeRate.trim() || undefined : undefined,
        commercialBudget: track === 'agency' ? commercialBudget.trim() || undefined : undefined,
        desiredDates: track === 'agency' ? desiredDates.trim() || undefined : undefined,
        brandOrClient: track === 'agency' ? brandOrClient.trim() || undefined : undefined,
        marketRegion: track === 'agency' ? marketRegion.trim() || undefined : undefined,
        targetEditions,
        contentLanguage,
        allowCrossEditionTranslation,
        category,
        title: title.trim(),
        excerpt: excerpt.trim(),
        bodyMarkdown: bodyMarkdown.trim(),
        tags,
        externalLinks: cleanLinks,
        hasEmbargo: track === 'agency' ? hasEmbargo : false,
        embargoDateTime: track === 'agency' && hasEmbargo ? embargoDateTime : undefined,
        embargoTimezone: track === 'agency' && hasEmbargo ? embargoTimezone : undefined,
        embargoInstantIso: track === 'agency' && hasEmbargo ? embargoInstantIso : undefined,
        offersReviewUnit: track === 'agency' ? offersReviewUnit : false,
        offersDemo: track === 'agency' ? offersDemo : false,
        offersSpokesperson: track === 'agency' ? offersSpokesperson : false,
        pressContactNotes:
          track === 'agency' ? pressContactNotes.trim() || undefined : undefined,
        aiDisclosure,
        aiDisclosureDetails: aiDisclosureDetails.trim() || undefined,
        aiConfidentialityConfirmed,
        originalityConfirmed,
        conflictOfInterest: conflictOfInterest.trim() || undefined,
        policyAccepted,
      };

      const ownerName =
        (track === 'agency'
          ? profile?.agencyProfile?.orgName || profile?.agencyProfile?.contactName
          : profile?.contributorProfile?.publicByline) ||
        profile?.displayName ||
        activeUser.displayName ||
        activeUser.email ||
        'Pixelco contributor';

      if (editingSubmission) {
        const resubmit = editingSubmission.status === 'changes_requested';
        await ownerUpdateSubmission(
          editingSubmission.id,
          activeUser.uid,
          ownerName,
          commonData,
          resubmit,
        );
        if (resubmit) {
          void triggerWebhookNotify('submission_created', editingSubmission.id);
        }
        setSuccessMsg(t.submissionForm.updatedSuccess);
        setTimeout(() => {
          onNavigate({ page: 'submission', id: editingSubmission.id });
        }, 600);
      } else {
        const id = await createSubmission({
          ownerId: activeUser.uid,
          ownerEmail: (activeUser.email || '').toLowerCase(),
          ownerName,
          ...commonData,
        });
        void triggerWebhookNotify('submission_created', id);
        setSuccessMsg(t.submissionForm.createdSuccess);
        setTimeout(() => {
          onNavigate({ page: 'submission', id });
        }, 600);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error submitting');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="px-container" style={{ maxWidth: 960 }}>
      <header className="px-page-header">
        <span className="px-kicker px-mono">
          <PixelcoSlash />
          pixelcoblog.com · pixelco.it
        </span>
        <h1 className="px-page-title">
          {editingSubmission ? t.submissionForm.editTitle : t.submissionForm.newTitle}
        </h1>
        <p className="px-muted">{t.submissionForm.subtitle}</p>
      </header>

      {errorMsg && (
        <div className="px-alert px-alert-err" role="alert" style={{ marginBottom: 16 }}>
          {errorMsg}
        </div>
      )}
      {successMsg && (
        <div className="px-alert px-alert-ok" role="status" style={{ marginBottom: 16 }}>
          <CheckCircle2 size={16} strokeWidth={1.5} className="px-icon-ok" aria-hidden="true" />
          <span>{successMsg}</span>
        </div>
      )}

      {!user && (
        <div className="px-alert" style={{ marginBottom: 16 }}>
          <span>{t.auth.signInPromptBody}</span>
        </div>
      )}

      <form className="px-form px-card" onSubmit={handleSubmit}>
        <fieldset className="px-fieldset">
          <legend>{t.submissionForm.trackLabel}</legend>
          <div className="px-pill-grid">
            <button
              type="button"
              disabled={Boolean(editingSubmission)}
              className={`px-pill-option ${track === 'contributor' ? 'is-selected' : ''}`}
              aria-pressed={track === 'contributor'}
              onClick={() => handleTrackSwitch('contributor')}
            >
              {t.profile.contributorOption}
            </button>
            <button
              type="button"
              disabled={Boolean(editingSubmission)}
              className={`px-pill-option ${track === 'agency' ? 'is-selected' : ''}`}
              aria-pressed={track === 'agency'}
              onClick={() => handleTrackSwitch('agency')}
            >
              {t.profile.agencyOption}
            </button>
          </div>

          <div className="px-grid-2">
            <div className="px-field">
              <label className="px-label" htmlFor="sub-type">
                {t.submissionForm.typeLabel}
              </label>
              <select
                id="sub-type"
                className="px-select"
                disabled={Boolean(editingSubmission)}
                value={submissionType}
                onChange={(e) => handleTypeChange(e.target.value as SubmissionType)}
              >
                {track === 'contributor' ? (
                  <>
                    <option value="pitch">{t.enums.submissionType.pitch}</option>
                    <option value="article">{t.enums.submissionType.article}</option>
                  </>
                ) : (
                  <>
                    <option value="press_release">{t.enums.submissionType.press_release}</option>
                    <option value="sponsored">{t.enums.submissionType.sponsored}</option>
                    <option value="advertising">{t.enums.submissionType.advertising}</option>
                  </>
                )}
              </select>
            </div>

            {track === 'contributor' ? (
              <div className="px-field">
                <label className="px-label" htmlFor="sub-modality">
                  {t.submissionForm.modalityLabel}
                </label>
                <select
                  id="sub-modality"
                  className="px-select"
                  value={modality}
                  onChange={(e) => setModality(e.target.value as SubmissionModality)}
                >
                  <option value="voluntary">{t.enums.contribModality.voluntary}</option>
                  <option value="paid">{t.enums.contribModality.paid}</option>
                  <option value="open">{t.enums.contribModality.both}</option>
                </select>
              </div>
            ) : (
              <div className="px-field">
                <label className="px-label" htmlFor="sub-category">
                  {t.submissionForm.categoryLabel}
                </label>
                <select
                  id="sub-category"
                  className="px-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {PIXELCO_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {t.enums.category[c] || c}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {track === 'agency' && submissionType === 'press_release' && (
            <p className="px-hint">{t.submissionForm.pressDisclaimer}</p>
          )}

          {track === 'contributor' && modality === 'paid' && (
            <div className="px-field">
              <label className="px-label" htmlFor="sub-rate">
                {t.submissionForm.indicativeRateLabel}
              </label>
              <input
                id="sub-rate"
                className="px-input"
                type="text"
                maxLength={160}
                placeholder="USD / EUR"
                value={indicativeRate}
                onChange={(e) => setIndicativeRate(e.target.value)}
              />
            </div>
          )}

          {track === 'agency' && (
            <div className="px-grid-2">
              <div className="px-field">
                <label className="px-label" htmlFor="sub-brand">
                  {t.submissionForm.brandOrClientLabel} *
                </label>
                <input
                  id="sub-brand"
                  className="px-input"
                  type="text"
                  required
                  maxLength={160}
                  value={brandOrClient}
                  onChange={(e) => setBrandOrClient(e.target.value)}
                  data-error="sub-brand-err"
                />
                <div id="sub-brand-err" className="px-error-msg">
                  <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorRequired}
                </div>
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="sub-region">
                  {t.submissionForm.marketRegionLabel}
                </label>
                <input
                  id="sub-region"
                  className="px-input"
                  type="text"
                  maxLength={160}
                  placeholder="Colombia / LATAM / España / Italia"
                  value={marketRegion}
                  onChange={(e) => setMarketRegion(e.target.value)}
                />
              </div>
            </div>
          )}

          {track === 'agency' && (submissionType === 'sponsored' || submissionType === 'advertising') && (
            <div className="px-grid-2">
              <div className="px-field">
                <label className="px-label" htmlFor="sub-budget">
                  {t.submissionForm.commercialBudgetLabel}
                </label>
                <input
                  id="sub-budget"
                  className="px-input"
                  type="text"
                  maxLength={160}
                  placeholder="USD / EUR"
                  value={commercialBudget}
                  onChange={(e) => setCommercialBudget(e.target.value)}
                />
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="sub-dates">
                  {t.submissionForm.desiredDatesLabel}
                </label>
                <input
                  id="sub-dates"
                  className="px-input"
                  type="text"
                  maxLength={160}
                  value={desiredDates}
                  onChange={(e) => setDesiredDates(e.target.value)}
                />
              </div>
            </div>
          )}
        </fieldset>

        <fieldset className="px-fieldset">
          <legend>{t.submissionForm.editionsLabel}</legend>
          <span className="px-hint">{t.submissionForm.editionsHint}</span>
          <div className="px-pill-grid">
            {(['pixelcoblog.com', 'pixelco.it'] as Edition[]).map((ed) => (
              <button
                key={ed}
                type="button"
                disabled={Boolean(editingSubmission)}
                className={`px-pill-option ${targetEditions.includes(ed) ? 'is-selected' : ''}`}
                aria-pressed={targetEditions.includes(ed)}
                onClick={() => toggleEdition(ed)}
              >
                {ed === 'pixelcoblog.com' ? 'pixelcoblog.com · ES' : 'pixelco.it · IT'}
              </button>
            ))}
          </div>
          <div className="px-grid-2">
            <div className="px-field">
              <label className="px-label" htmlFor="sub-lang">
                {t.submissionForm.contentLangLabel}
              </label>
              <select
                id="sub-lang"
                className="px-select"
                value={contentLanguage}
                onChange={(e) => setContentLanguage(e.target.value as Language)}
              >
                <option value="es">Español</option>
                <option value="it">Italiano</option>
                <option value="en">English</option>
              </select>
            </div>
            {track === 'contributor' && (
              <div className="px-field">
                <label className="px-label" htmlFor="sub-category-c">
                  {t.submissionForm.categoryLabel}
                </label>
                <select
                  id="sub-category-c"
                  className="px-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {PIXELCO_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {t.enums.category[c] || c}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
          <label className="px-check-label">
            <input
              type="checkbox"
              checked={allowCrossEditionTranslation}
              onChange={(e) => setAllowCrossEditionTranslation(e.target.checked)}
            />
            <span>{t.submissionForm.allowTranslationLabel}</span>
          </label>
        </fieldset>

        <fieldset className="px-fieldset">
          <legend>{t.submissionForm.bodyLabel}</legend>
          <div className="px-field">
            <label className="px-label" htmlFor="sub-title">
              {t.submissionForm.titleLabel} *
            </label>
            <span id="sub-title-hint" className="px-hint">
              {t.submissionForm.titleHint}
            </span>
            <input
              id="sub-title"
              className="px-input"
              type="text"
              required
              maxLength={220}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              aria-describedby="sub-title-hint"
              data-error="sub-title-err"
            />
            <div id="sub-title-err" className="px-error-msg">
              <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorRequired}
            </div>
          </div>

          <div className="px-field">
            <label className="px-label" htmlFor="sub-excerpt">
              {t.submissionForm.excerptLabel} *
            </label>
            <span id="sub-excerpt-hint" className="px-hint">
              {t.submissionForm.excerptHint}
            </span>
            <textarea
              id="sub-excerpt"
              className="px-textarea"
              style={{ minHeight: 80 }}
              required
              maxLength={600}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              aria-describedby="sub-excerpt-hint"
              data-error="sub-excerpt-err"
            />
            <div id="sub-excerpt-err" className="px-error-msg">
              <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorRequired}
            </div>
          </div>

          <div className="px-field">
            <label className="px-label" htmlFor="sub-body">
              {t.submissionForm.bodyLabel} *
            </label>
            <span id="sub-body-hint" className="px-hint">
              {t.submissionForm.bodyHint}
            </span>
            <MarkdownEditor
              id="sub-body"
              value={bodyMarkdown}
              onChange={setBodyMarkdown}
              required
              writeLabel={t.submissionForm.writeTab}
              previewLabel={t.submissionForm.previewTab}
              wordsLabel={t.submissionForm.wordsCount}
              describedBy="sub-body-hint"
              errorId="sub-body-err"
            />
            <div id="sub-body-err" className="px-error-msg">
              <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorRequired}
            </div>
          </div>

          <div className="px-field">
            <label className="px-label" htmlFor="sub-tags">
              {t.submissionForm.tagsLabel}
            </label>
            <span className="px-hint">{t.submissionForm.tagsHint}</span>
            <input
              id="sub-tags"
              className="px-input"
              type="text"
              maxLength={240}
              value={tagsRaw}
              onChange={(e) => setTagsRaw(e.target.value)}
            />
          </div>
        </fieldset>

        <fieldset className="px-fieldset">
          <legend>{t.submissionForm.linksTitle}</legend>
          <span className="px-hint">{t.submissionForm.linksHint}</span>
          {externalLinks.map((lnk, idx) => (
            <div key={idx} className="px-card-subtle px-stack-sm">
              <div className="px-grid-3">
                <div className="px-field">
                  <label className="px-label" htmlFor={`lnk-label-${idx}`}>
                    {t.submissionForm.linkLabel}
                  </label>
                  <input
                    id={`lnk-label-${idx}`}
                    className="px-input"
                    type="text"
                    maxLength={120}
                    value={lnk.label}
                    onChange={(e) => updateLinkRow(idx, { label: e.target.value })}
                  />
                </div>
                <div className="px-field">
                  <label className="px-label" htmlFor={`lnk-url-${idx}`}>
                    {t.submissionForm.linkUrl}
                  </label>
                  <input
                    id={`lnk-url-${idx}`}
                    className="px-input"
                    type="url"
                    maxLength={1024}
                    placeholder="https://"
                    value={lnk.url}
                    onChange={(e) => updateLinkRow(idx, { url: e.target.value })}
                  />
                </div>
                <div className="px-field">
                  <label className="px-label" htmlFor={`lnk-kind-${idx}`}>
                    {t.submissionForm.linkKind}
                  </label>
                  <div className="px-row" style={{ flexWrap: 'nowrap' }}>
                    <select
                      id={`lnk-kind-${idx}`}
                      className="px-select"
                      value={lnk.kind}
                      onChange={(e) =>
                        updateLinkRow(idx, { kind: e.target.value as ExternalLinkKind })
                      }
                    >
                      <option value="images">{t.enums.linkKind.images}</option>
                      <option value="press_kit">{t.enums.linkKind.press_kit}</option>
                      <option value="document">{t.enums.linkKind.document}</option>
                      <option value="source">{t.enums.linkKind.source}</option>
                      <option value="other">{t.enums.linkKind.other}</option>
                    </select>
                    <button
                      type="button"
                      className="px-btn px-btn-danger px-btn-sm"
                      aria-label={t.submissionForm.remove}
                      onClick={() => removeLinkRow(idx)}
                    >
                      <Trash2 size={16} strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div>
            <button type="button" className="px-btn px-btn-sm" onClick={addLinkRow}>
              <Plus size={16} strokeWidth={1.5} aria-hidden="true" />
              {t.submissionForm.addLink}
            </button>
          </div>
        </fieldset>

        {track === 'agency' && (
          <>
            <fieldset className="px-fieldset">
              <legend>{t.submissionForm.embargoTitle}</legend>
              <label className="px-check-label">
                <input
                  type="checkbox"
                  checked={hasEmbargo}
                  onChange={(e) => setHasEmbargo(e.target.checked)}
                />
                <span>{t.submissionForm.hasEmbargoLabel}</span>
              </label>
              {hasEmbargo && (
                <div className="px-stack-sm">
                  <div className="px-grid-2">
                    <div className="px-field">
                      <label className="px-label" htmlFor="sub-embargo-dt">
                        {t.submissionForm.embargoDateLabel} *
                      </label>
                      <input
                        id="sub-embargo-dt"
                        className="px-input"
                        type="datetime-local"
                        required={hasEmbargo}
                        value={embargoDateTime}
                        onChange={(e) => setEmbargoDateTime(e.target.value)}
                      />
                    </div>
                    <div className="px-field">
                      <label className="px-label" htmlFor="sub-embargo-tz">
                        {t.submissionForm.embargoTzLabel}
                      </label>
                      <select
                        id="sub-embargo-tz"
                        className="px-select"
                        value={embargoTimezone}
                        onChange={(e) => setEmbargoTimezone(e.target.value)}
                      >
                        {COMMON_TIMEZONES.map((tz) => (
                          <option key={tz} value={tz}>
                            {tz}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  {embargoPreview?.hasDstConflict && (
                    <div className="px-alert px-alert-warn" role="alert">
                      <AlertTriangle size={16} strokeWidth={1.5} className="px-icon-warn" aria-hidden="true" />
                      <span>{t.submissionForm.dstWarning}</span>
                    </div>
                  )}
                  {embargoPreview && (
                    <div className="px-grid-4">
                      {embargoPreview.formattedByZone.map((item) => (
                        <div key={item.zone} className="px-card-subtle" style={{ padding: '12px' }}>
                          <div className="px-hint">{item.label}</div>
                          <span className="px-mono" style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--px-ink)' }}>{item.value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </fieldset>

            <fieldset className="px-fieldset">
              <legend>{t.submissionForm.offersTitle}</legend>
              <label className="px-check-label">
                <input
                  type="checkbox"
                  checked={offersReviewUnit}
                  onChange={(e) => setOffersReviewUnit(e.target.checked)}
                />
                <span>{t.submissionForm.offersReviewUnit}</span>
              </label>
              <label className="px-check-label">
                <input
                  type="checkbox"
                  checked={offersDemo}
                  onChange={(e) => setOffersDemo(e.target.checked)}
                />
                <span>{t.submissionForm.offersDemo}</span>
              </label>
              <label className="px-check-label">
                <input
                  type="checkbox"
                  checked={offersSpokesperson}
                  onChange={(e) => setOffersSpokesperson(e.target.checked)}
                />
                <span>{t.submissionForm.offersSpokesperson}</span>
              </label>
              <div className="px-field">
                <label className="px-label" htmlFor="sub-press-notes">
                  {t.submissionForm.pressContactNotes}
                </label>
                <textarea
                  id="sub-press-notes"
                  className="px-textarea"
                  style={{ minHeight: 72 }}
                  maxLength={800}
                  value={pressContactNotes}
                  onChange={(e) => setPressContactNotes(e.target.value)}
                />
              </div>
            </fieldset>
          </>
        )}

        <fieldset className="px-fieldset">
          <legend>{t.submissionForm.aiTitle}</legend>
          <span className="px-hint">{t.submissionForm.aiHint}</span>
          {(['none', 'assisted_human_verified', 'includes_synthetic_media'] as AiDisclosure[]).map(
            (opt) => (
              <label key={opt} className="px-check-label">
                <input
                  type="radio"
                  name="aiDisclosure"
                  checked={aiDisclosure === opt}
                  onChange={() => setAiDisclosure(opt)}
                />
                <span>{t.enums.aiDisclosure[opt]}</span>
              </label>
            ),
          )}
          <div className="px-field">
            <label className="px-label" htmlFor="sub-ai-details">
              {t.submissionForm.aiDetailsLabel}
              {aiDisclosure !== 'none' ? ' *' : ''}
            </label>
            <textarea
              id="sub-ai-details"
              className="px-textarea"
              style={{ minHeight: 80 }}
              required={aiDisclosure !== 'none'}
              minLength={aiDisclosure !== 'none' ? 10 : undefined}
              maxLength={1000}
              placeholder={t.submissionForm.aiDetailsPlaceholder}
              value={aiDisclosureDetails}
              onChange={(e) => setAiDisclosureDetails(e.target.value)}
              data-error="sub-ai-details-err"
            />
            <div id="sub-ai-details-err" className="px-error-msg">
              <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.aiDetailsRequiredError}
            </div>
          </div>
          <label className="px-check-label">
            <input
              type="checkbox"
              required
              checked={aiConfidentialityConfirmed}
              onChange={(e) => setAiConfidentialityConfirmed(e.target.checked)}
            />
            <span>{t.submissionForm.aiConfidentialityLabel} *</span>
          </label>
        </fieldset>

        <fieldset className="px-fieldset">
          <legend>{t.submissionForm.confirmTitle}</legend>
          <label className="px-check-label">
            <input
              type="checkbox"
              required
              checked={originalityConfirmed}
              onChange={(e) => setOriginalityConfirmed(e.target.checked)}
            />
            <span>{t.submissionForm.originalityLabel} *</span>
          </label>
          <div className="px-field">
            <label className="px-label" htmlFor="sub-conflict">
              {t.submissionForm.conflictLabel}
            </label>
            <input
              id="sub-conflict"
              className="px-input"
              type="text"
              maxLength={800}
              value={conflictOfInterest}
              onChange={(e) => setConflictOfInterest(e.target.value)}
            />
          </div>
          <label className="px-check-label">
            <input
              type="checkbox"
              required
              checked={policyAccepted}
              onChange={(e) => setPolicyAccepted(e.target.checked)}
            />
            <span>
              {t.submissionForm.policyLabel} *{' '}
              <span className="px-row-sm" style={{ display: 'inline-flex', gap: 8, marginLeft: 4 }}>
                <a
                  href="/guias"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'guidelines' });
                  }}
                >
                  {t.submissionForm.policyLinkGuidelines}
                </a>
                ·
                <a
                  href="/politica-ia"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'ai-policy' });
                  }}
                >
                  {t.submissionForm.policyLinkAi}
                </a>
                ·
                <a
                  href="/terminos"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ page: 'terms' });
                  }}
                >
                  {t.submissionForm.policyLinkTerms}
                </a>
              </span>
            </span>
          </label>
        </fieldset>

        <div className="px-row" style={{ justifyContent: 'flex-end' }}>
          <button type="submit" className="px-btn px-btn-primary" disabled={saving}>
            {saving
              ? t.submissionForm.savingBtn
              : editingSubmission
                ? t.submissionForm.resubmitBtn
                : user
                  ? t.submissionForm.submitBtn
                  : t.auth.signInToSave}
          </button>
        </div>
      </form>
    </div>
  );
}
