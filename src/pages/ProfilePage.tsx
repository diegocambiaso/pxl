import { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  COMMON_TIMEZONES,
  PIXELCO_CATEGORIES,
  type AgencyOrgType,
  type AgencySubmissionCapability,
  type AppRoute,
  type ContributorModality,
  type Edition,
  type Language,
  type Track,
  type UserProfile,
} from '../types';
import type { Translations } from '../i18n/translations';
import { saveUserProfile } from '../lib/firestore';
import { attachAriaValidationSync } from '../lib/formValidation';
import { VerificationBadge } from '../components/StatusBadges';
import { PixelcoSlash } from '../components/PixelcoLogo';

interface ProfilePageProps {
  t: Translations;
  lang: Language;
  user: User | null;
  profile: UserProfile | null;
  initialTrack?: Track;
  nextAfterSave?: 'submit';
  onRequireSignIn: () => Promise<User | null>;
  onNavigate: (route: AppRoute) => void;
}

export function ProfilePage({
  t,
  lang,
  user,
  profile,
  initialTrack,
  nextAfterSave,
  onRequireSignIn,
  onNavigate,
}: ProfilePageProps) {
  const [primaryTrack, setPrimaryTrack] = useState<Track>(
    profile?.primaryTrack || initialTrack || 'contributor',
  );
  const [enableBoth, setEnableBoth] = useState<boolean>(
    Boolean(profile && profile.enabledTracks.length === 2),
  );
  const [displayName, setDisplayName] = useState(profile?.displayName || user?.displayName || '');
  const [preferredLang, setPreferredLang] = useState<Language>(profile?.preferredLang || lang);

  // Contributor fields
  const [publicByline, setPublicByline] = useState(
    profile?.contributorProfile?.publicByline || user?.displayName || '',
  );
  const [contactEmail, setContactEmail] = useState(
    profile?.contributorProfile?.contactEmail || user?.email || '',
  );
  const [country, setCountry] = useState(profile?.contributorProfile?.country || '');
  const [timezone, setTimezone] = useState(
    profile?.contributorProfile?.timezone || 'America/Bogota',
  );
  const [spokenLanguages, setSpokenLanguages] = useState(
    profile?.contributorProfile?.languages.join(', ') || 'Español',
  );
  const [contribEditions, setContribEditions] = useState<Edition[]>(
    profile?.contributorProfile?.editions || ['pixelcoblog.com'],
  );
  const [contribCategories, setContribCategories] = useState<string[]>(
    profile?.contributorProfile?.categories || ['Tecnología', 'Inteligencia artificial'],
  );
  const [bio, setBio] = useState(profile?.contributorProfile?.bio || '');
  const [portfolioUrl, setPortfolioUrl] = useState(profile?.contributorProfile?.portfolioUrl || '');
  const [socialLinks, setSocialLinks] = useState(profile?.contributorProfile?.socialLinks || '');
  const [modality, setModality] = useState<ContributorModality>(
    profile?.contributorProfile?.modality || 'both',
  );
  const [indicativeRate, setIndicativeRate] = useState(
    profile?.contributorProfile?.indicativeRate || '',
  );

  // Agency fields
  const [orgType, setOrgType] = useState<AgencyOrgType>(
    profile?.agencyProfile?.orgType || 'pr_agency',
  );
  const [orgName, setOrgName] = useState(profile?.agencyProfile?.orgName || '');
  const [website, setWebsite] = useState(profile?.agencyProfile?.website || '');
  const [contactName, setContactName] = useState(
    profile?.agencyProfile?.contactName || user?.displayName || '',
  );
  const [contactRole, setContactRole] = useState(profile?.agencyProfile?.contactRole || '');
  const [pressEmail, setPressEmail] = useState(
    profile?.agencyProfile?.pressEmail || user?.email || '',
  );
  const [phone, setPhone] = useState(profile?.agencyProfile?.phone || '');
  const [representedBrands, setRepresentedBrands] = useState(
    profile?.agencyProfile?.representedBrands || '',
  );
  const [sectors, setSectors] = useState<string[]>(
    profile?.agencyProfile?.sectors || ['Tecnología'],
  );
  const [agencyEditions, setAgencyEditions] = useState<Edition[]>(
    profile?.agencyProfile?.editions || ['pixelcoblog.com'],
  );
  const [regions, setRegions] = useState(profile?.agencyProfile?.regions || '');
  const [submissionTypes, setSubmissionTypes] = useState<AgencySubmissionCapability[]>(
    profile?.agencyProfile?.submissionTypes || ['press_release'],
  );

  const [saving, setSaving] = useState(false);
  const [savedOk, setSavedOk] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    return attachAriaValidationSync();
  }, []);

  useEffect(() => {
    if (!profile && initialTrack) {
      setPrimaryTrack(initialTrack);
    }
  }, [initialTrack, profile]);

  useEffect(() => {
    if (profile) {
      setPrimaryTrack(profile.primaryTrack);
      setEnableBoth(profile.enabledTracks.length === 2);
      setDisplayName(profile.displayName);
      setPreferredLang(profile.preferredLang);
      if (profile.contributorProfile) {
        const c = profile.contributorProfile;
        setPublicByline(c.publicByline);
        setContactEmail(c.contactEmail);
        setCountry(c.country);
        setTimezone(c.timezone);
        setSpokenLanguages(c.languages.join(', '));
        setContribEditions(c.editions);
        setContribCategories(c.categories);
        setBio(c.bio);
        setPortfolioUrl(c.portfolioUrl || '');
        setSocialLinks(c.socialLinks || '');
        setModality(c.modality);
        setIndicativeRate(c.indicativeRate || '');
      }
      if (profile.agencyProfile) {
        const a = profile.agencyProfile;
        setOrgType(a.orgType);
        setOrgName(a.orgName);
        setWebsite(a.website);
        setContactName(a.contactName);
        setContactRole(a.contactRole);
        setPressEmail(a.pressEmail);
        setPhone(a.phone || '');
        setRepresentedBrands(a.representedBrands || '');
        setSectors(a.sectors);
        setAgencyEditions(a.editions);
        setRegions(a.regions);
        setSubmissionTypes(a.submissionTypes);
      }
    } else if (user) {
      setDisplayName((prev) => prev || user.displayName || '');
      setPublicByline((prev) => prev || user.displayName || '');
      setContactEmail((prev) => prev || user.email || '');
      setContactName((prev) => prev || user.displayName || '');
      setPressEmail((prev) => prev || user.email || '');
    }
  }, [profile, user]);

  const showContrib = enableBoth || primaryTrack === 'contributor';
  const showAgency = enableBoth || primaryTrack === 'agency';

  const toggleArr = <T,>(arr: T[], item: T, setArr: (next: T[]) => void) => {
    setArr(arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSavedOk(false);

    if (showContrib && contribEditions.length === 0) {
      setErrorMsg(t.submissionForm.errorEdition);
      return;
    }
    if (showAgency && agencyEditions.length === 0) {
      setErrorMsg(t.submissionForm.errorEdition);
      return;
    }

    const activeUser = user || (await onRequireSignIn());
    if (!activeUser) return;

    setSaving(true);
    try {
      const now = new Date().toISOString();
      const enabledTracks: Track[] = enableBoth ? ['contributor', 'agency'] : [primaryTrack];
      const prevC = profile?.contributorProfile;
      const sameArr = (a: string[], b: string[]) =>
        a.length === b.length && a.every((v) => b.includes(v));
      const cIdentityChanged =
        prevC &&
        prevC.verificationStatus === 'verified' &&
        ((publicByline.trim() || displayName.trim()) !== prevC.publicByline ||
          (contactEmail.trim() || activeUser.email || '') !== prevC.contactEmail ||
          (portfolioUrl.trim() || '') !== (prevC.portfolioUrl || '') ||
          (socialLinks.trim() || '') !== (prevC.socialLinks || '') ||
          !sameArr(contribEditions, prevC.editions));
      const nextCStatus = cIdentityChanged ? 'pending' : prevC?.verificationStatus || 'pending';

      const prevA = profile?.agencyProfile;
      const aNextSubTypes = submissionTypes.length ? submissionTypes : ['press_release'];
      const aIdentityChanged =
        prevA &&
        prevA.verificationStatus === 'accredited' &&
        (orgType !== prevA.orgType ||
          orgName.trim() !== prevA.orgName ||
          website.trim() !== prevA.website ||
          (pressEmail.trim() || activeUser.email || '') !== prevA.pressEmail ||
          (contactName.trim() || displayName.trim()) !== prevA.contactName ||
          (representedBrands.trim() || '') !== (prevA.representedBrands || '') ||
          !sameArr(agencyEditions, prevA.editions) ||
          !sameArr(aNextSubTypes, prevA.submissionTypes));
      const nextAStatus = aIdentityChanged ? 'pending' : prevA?.verificationStatus || 'pending';

      const nextProfile: UserProfile = {
        uid: activeUser.uid,
        email: (activeUser.email || '').toLowerCase(),
        displayName: displayName.trim() || activeUser.displayName || activeUser.email || 'User',
        photoURL: activeUser.photoURL || undefined,
        preferredLang,
        primaryTrack,
        enabledTracks,
        contributorProfile: showContrib
          ? {
              publicByline: publicByline.trim() || displayName.trim(),
              contactEmail: contactEmail.trim() || activeUser.email || '',
              country: country.trim(),
              timezone,
              languages: spokenLanguages
                .split(',')
                .map((s) => s.trim().slice(0, 16))
                .filter(Boolean)
                .slice(0, 8),
              editions: contribEditions,
              categories: contribCategories.slice(0, 8),
              bio: bio.trim(),
              portfolioUrl: portfolioUrl.trim() || undefined,
              socialLinks: socialLinks.trim() || undefined,
              modality,
              indicativeRate: indicativeRate.trim() || undefined,
              verificationStatus: nextCStatus,
            }
          : profile?.contributorProfile,
        agencyProfile: showAgency
          ? {
              orgType,
              orgName: orgName.trim(),
              website: website.trim(),
              contactName: contactName.trim() || displayName.trim(),
              contactRole: contactRole.trim(),
              pressEmail: pressEmail.trim() || activeUser.email || '',
              phone: phone.trim() || undefined,
              representedBrands: representedBrands.trim() || undefined,
              sectors: sectors.slice(0, 8),
              editions: agencyEditions,
              regions: regions.trim(),
              submissionTypes: submissionTypes.length ? submissionTypes : ['press_release'],
              verificationStatus: nextAStatus,
            }
          : profile?.agencyProfile,
        createdAt: profile?.createdAt || now,
        updatedAt: now,
      };
      await saveUserProfile(nextProfile);
      setSavedOk(true);
      if (nextAfterSave === 'submit') {
        setTimeout(() => {
          onNavigate({ page: 'submit', track: primaryTrack });
        }, 450);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Error saving profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="px-container" style={{ maxWidth: 920 }}>
      <header className="px-page-header">
        <span className="px-kicker px-mono">
          <PixelcoSlash />
          pixelcoblog.com · pixelco.it
        </span>
        <h1 className="px-page-title">{t.profile.title}</h1>
        <p className="px-muted">{t.profile.subtitle}</p>
        {profile && (
          <div className="px-badges" style={{ marginTop: 4 }}>
            {profile.contributorProfile && (
              <VerificationBadge
                status={profile.contributorProfile.verificationStatus}
                label={`${t.profile.contributorOption}: ${t.enums.contribVerification[profile.contributorProfile.verificationStatus]}`}
              />
            )}
            {profile.agencyProfile && (
              <VerificationBadge
                status={profile.agencyProfile.verificationStatus}
                label={`${t.profile.agencyOption}: ${t.enums.agencyVerification[profile.agencyProfile.verificationStatus]}`}
              />
            )}
          </div>
        )}
      </header>

      {errorMsg && (
        <div className="px-alert px-alert-err" role="alert" style={{ marginBottom: 16 }}>
          {errorMsg}
        </div>
      )}

      {savedOk && (
        <div className="px-alert px-alert-ok px-between" role="status" style={{ marginBottom: 16 }}>
          <span className="px-row" style={{ gap: 8 }}>
            <CheckCircle2 size={16} strokeWidth={1.5} className="px-icon-ok" aria-hidden="true" />
            {t.profile.savedOk}
          </span>
          <button
            type="button"
            className="px-btn px-btn-primary px-btn-sm"
            onClick={() => onNavigate({ page: 'submit', track: primaryTrack })}
          >
            {t.profile.goToSubmit}
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      )}

      <form className="px-form px-card" onSubmit={handleSubmit}>
        <fieldset className="px-fieldset">
          <legend>{t.profile.primaryTrackLabel}</legend>
          <div className="px-pill-grid">
            <button
              type="button"
              className={`px-pill-option ${primaryTrack === 'contributor' ? 'is-selected' : ''}`}
              aria-pressed={primaryTrack === 'contributor'}
              onClick={() => setPrimaryTrack('contributor')}
            >
              {t.profile.contributorOption}
            </button>
            <button
              type="button"
              className={`px-pill-option ${primaryTrack === 'agency' ? 'is-selected' : ''}`}
              aria-pressed={primaryTrack === 'agency'}
              onClick={() => setPrimaryTrack('agency')}
            >
              {t.profile.agencyOption}
            </button>
          </div>
          <label className="px-check-label">
            <input
              type="checkbox"
              checked={enableBoth}
              onChange={(e) => setEnableBoth(e.target.checked)}
            />
            <span>
              <strong>{t.profile.enableBothLabel}</strong>
              <br />
              <span className="px-hint">{t.profile.enableBothHint}</span>
            </span>
          </label>
          <div className="px-grid-2">
            <div className="px-field">
              <label className="px-label" htmlFor="prof-displayName">
                {t.profile.displayName} *
              </label>
              <input
                id="prof-displayName"
                className="px-input"
                type="text"
                required
                maxLength={120}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                data-error="prof-displayName-err"
              />
              <div id="prof-displayName-err" className="px-error-msg">
                <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorRequired}
              </div>
            </div>
            <div className="px-field">
              <label className="px-label" htmlFor="prof-lang">
                {t.profile.preferredLang}
              </label>
              <select
                id="prof-lang"
                className="px-select"
                value={preferredLang}
                onChange={(e) => setPreferredLang(e.target.value as Language)}
              >
                <option value="es">Español</option>
                <option value="it">Italiano</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>
        </fieldset>

        {showContrib && (
          <fieldset className="px-fieldset">
            <legend>{t.profile.contribSectionTitle}</legend>
            <div className="px-grid-2">
              <div className="px-field">
                <label className="px-label" htmlFor="c-byline">
                  {t.profile.publicByline} *
                </label>
                <input
                  id="c-byline"
                  className="px-input"
                  type="text"
                  required={showContrib}
                  maxLength={120}
                  value={publicByline}
                  onChange={(e) => setPublicByline(e.target.value)}
                  data-error="c-byline-err"
                />
                <div id="c-byline-err" className="px-error-msg">
                  <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorRequired}
                </div>
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="c-email">
                  {t.profile.contactEmail} *
                </label>
                <input
                  id="c-email"
                  className="px-input"
                  type="email"
                  required={showContrib}
                  maxLength={254}
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  data-error="c-email-err"
                />
                <div id="c-email-err" className="px-error-msg">
                  <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorEmail}
                </div>
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="c-country">
                  {t.profile.country} *
                </label>
                <input
                  id="c-country"
                  className="px-input"
                  type="text"
                  required={showContrib}
                  maxLength={80}
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  data-error="c-country-err"
                />
                <div id="c-country-err" className="px-error-msg">
                  <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorRequired}
                </div>
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="c-tz">
                  {t.profile.timezone}
                </label>
                <select
                  id="c-tz"
                  className="px-select"
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                >
                  {COMMON_TIMEZONES.map((tz) => (
                    <option key={tz} value={tz}>
                      {tz}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="px-field">
              <span className="px-label">{t.profile.targetEditions} *</span>
              <div className="px-pill-grid">
                {(['pixelcoblog.com', 'pixelco.it'] as Edition[]).map((ed) => (
                  <button
                    key={ed}
                    type="button"
                    className={`px-pill-option ${contribEditions.includes(ed) ? 'is-selected' : ''}`}
                    aria-pressed={contribEditions.includes(ed)}
                    onClick={() => toggleArr(contribEditions, ed, setContribEditions)}
                  >
                    {ed === 'pixelcoblog.com' ? 'pixelcoblog.com · ES' : 'pixelco.it · IT'}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-field">
              <span className="px-label">{t.profile.categories}</span>
              <div className="px-pill-grid">
                {PIXELCO_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`px-pill-option ${contribCategories.includes(cat) ? 'is-selected' : ''}`}
                    aria-pressed={contribCategories.includes(cat)}
                    onClick={() => toggleArr(contribCategories, cat, setContribCategories)}
                  >
                    {t.enums.category[cat] || cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-field">
              <label className="px-label" htmlFor="c-langs">
                {t.profile.spokenLanguages}
              </label>
              <input
                id="c-langs"
                className="px-input"
                type="text"
                maxLength={160}
                value={spokenLanguages}
                onChange={(e) => setSpokenLanguages(e.target.value)}
              />
            </div>

            <div className="px-field">
              <label className="px-label" htmlFor="c-bio">
                {t.profile.bio} *
              </label>
              <span id="c-bio-hint" className="px-hint">
                {t.profile.bioHint}
              </span>
              <textarea
                id="c-bio"
                className="px-textarea"
                required={showContrib}
                maxLength={1500}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                aria-describedby="c-bio-hint"
                data-error="c-bio-err"
              />
              <div id="c-bio-err" className="px-error-msg">
                <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorRequired}
              </div>
            </div>

            <div className="px-grid-2">
              <div className="px-field">
                <label className="px-label" htmlFor="c-portfolio">
                  {t.profile.portfolioUrl}
                </label>
                <input
                  id="c-portfolio"
                  className="px-input"
                  type="url"
                  maxLength={500}
                  placeholder="https://"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  data-error="c-portfolio-err"
                />
                <div id="c-portfolio-err" className="px-error-msg">
                  <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorUrl}
                </div>
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="c-social">
                  {t.profile.socialLinks}
                </label>
                <input
                  id="c-social"
                  className="px-input"
                  type="text"
                  maxLength={500}
                  placeholder="LinkedIn / X / Bluesky / GitHub"
                  value={socialLinks}
                  onChange={(e) => setSocialLinks(e.target.value)}
                />
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="c-modality">
                  {t.profile.modality}
                </label>
                <select
                  id="c-modality"
                  className="px-select"
                  value={modality}
                  onChange={(e) => setModality(e.target.value as ContributorModality)}
                >
                  <option value="voluntary">{t.enums.contribModality.voluntary}</option>
                  <option value="paid">{t.enums.contribModality.paid}</option>
                  <option value="both">{t.enums.contribModality.both}</option>
                </select>
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="c-rate">
                  {t.profile.indicativeRate}
                </label>
                <input
                  id="c-rate"
                  className="px-input"
                  type="text"
                  maxLength={120}
                  placeholder="USD / EUR"
                  value={indicativeRate}
                  onChange={(e) => setIndicativeRate(e.target.value)}
                />
              </div>
            </div>
          </fieldset>
        )}

        {showAgency && (
          <fieldset className="px-fieldset">
            <legend>{t.profile.agencySectionTitle}</legend>
            <div className="px-grid-2">
              <div className="px-field">
                <label className="px-label" htmlFor="a-orgType">
                  {t.profile.orgType}
                </label>
                <select
                  id="a-orgType"
                  className="px-select"
                  value={orgType}
                  onChange={(e) => setOrgType(e.target.value as AgencyOrgType)}
                >
                  <option value="pr_agency">{t.enums.agencyOrgType.pr_agency}</option>
                  <option value="company">{t.enums.agencyOrgType.company}</option>
                  <option value="institution">{t.enums.agencyOrgType.institution}</option>
                </select>
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="a-orgName">
                  {t.profile.orgName} *
                </label>
                <input
                  id="a-orgName"
                  className="px-input"
                  type="text"
                  required={showAgency}
                  maxLength={160}
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  data-error="a-orgName-err"
                />
                <div id="a-orgName-err" className="px-error-msg">
                  <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorRequired}
                </div>
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="a-website">
                  {t.profile.website} *
                </label>
                <input
                  id="a-website"
                  className="px-input"
                  type="url"
                  required={showAgency}
                  maxLength={500}
                  placeholder="https://"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  data-error="a-website-err"
                />
                <div id="a-website-err" className="px-error-msg">
                  <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorUrl}
                </div>
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="a-contactName">
                  {t.profile.contactName} *
                </label>
                <input
                  id="a-contactName"
                  className="px-input"
                  type="text"
                  required={showAgency}
                  maxLength={120}
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  data-error="a-contactName-err"
                />
                <div id="a-contactName-err" className="px-error-msg">
                  <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorRequired}
                </div>
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="a-role">
                  {t.profile.contactRole} *
                </label>
                <input
                  id="a-role"
                  className="px-input"
                  type="text"
                  required={showAgency}
                  maxLength={120}
                  value={contactRole}
                  onChange={(e) => setContactRole(e.target.value)}
                  data-error="a-role-err"
                />
                <div id="a-role-err" className="px-error-msg">
                  <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorRequired}
                </div>
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="a-pressEmail">
                  {t.profile.pressEmail} *
                </label>
                <input
                  id="a-pressEmail"
                  className="px-input"
                  type="email"
                  required={showAgency}
                  maxLength={254}
                  value={pressEmail}
                  onChange={(e) => setPressEmail(e.target.value)}
                  data-error="a-pressEmail-err"
                />
                <div id="a-pressEmail-err" className="px-error-msg">
                  <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorEmail}
                </div>
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="a-phone">
                  {t.profile.phone}
                </label>
                <input
                  id="a-phone"
                  className="px-input"
                  type="tel"
                  maxLength={60}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="px-field">
                <label className="px-label" htmlFor="a-regions">
                  {t.profile.regions} *
                </label>
                <input
                  id="a-regions"
                  className="px-input"
                  type="text"
                  required={showAgency}
                  maxLength={240}
                  value={regions}
                  onChange={(e) => setRegions(e.target.value)}
                  data-error="a-regions-err"
                />
                <div id="a-regions-err" className="px-error-msg">
                  <AlertCircle size={14} strokeWidth={1.5} aria-hidden="true" /> {t.submissionForm.errorRequired}
                </div>
              </div>
            </div>

            <div className="px-field">
              <label className="px-label" htmlFor="a-brands">
                {t.profile.representedBrands}
              </label>
              <textarea
                id="a-brands"
                className="px-textarea"
                style={{ minHeight: 80 }}
                maxLength={1000}
                value={representedBrands}
                onChange={(e) => setRepresentedBrands(e.target.value)}
              />
            </div>

            <div className="px-field">
              <span className="px-label">{t.profile.targetEditions} *</span>
              <div className="px-pill-grid">
                {(['pixelcoblog.com', 'pixelco.it'] as Edition[]).map((ed) => (
                  <button
                    key={ed}
                    type="button"
                    className={`px-pill-option ${agencyEditions.includes(ed) ? 'is-selected' : ''}`}
                    aria-pressed={agencyEditions.includes(ed)}
                    onClick={() => toggleArr(agencyEditions, ed, setAgencyEditions)}
                  >
                    {ed === 'pixelcoblog.com' ? 'pixelcoblog.com · ES' : 'pixelco.it · IT'}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-field">
              <span className="px-label">{t.profile.sectors}</span>
              <div className="px-pill-grid">
                {PIXELCO_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`px-pill-option ${sectors.includes(cat) ? 'is-selected' : ''}`}
                    aria-pressed={sectors.includes(cat)}
                    onClick={() => toggleArr(sectors, cat, setSectors)}
                  >
                    {t.enums.category[cat] || cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="px-field">
              <span className="px-label">{t.profile.submissionTypes}</span>
              <div className="px-pill-grid">
                {(['press_release', 'sponsored', 'advertising'] as AgencySubmissionCapability[]).map(
                  (cap) => (
                    <button
                      key={cap}
                      type="button"
                      className={`px-pill-option ${submissionTypes.includes(cap) ? 'is-selected' : ''}`}
                      aria-pressed={submissionTypes.includes(cap)}
                      onClick={() => toggleArr(submissionTypes, cap, setSubmissionTypes)}
                    >
                      {t.enums.agencyCapability[cap]}
                    </button>
                  ),
                )}
              </div>
            </div>
          </fieldset>
        )}

        <div className="px-row" style={{ justifyContent: 'flex-end' }}>
          <button type="submit" className="px-btn px-btn-primary" disabled={saving}>
            {saving ? t.profile.savingBtn : t.profile.saveBtn}
          </button>
        </div>
      </form>
    </div>
  );
}
