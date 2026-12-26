export type Language = 'es' | 'it' | 'en';
export type Track = 'contributor' | 'agency';
export type Edition = 'pixelcoblog.com' | 'pixelco.it';

export type ContributorModality = 'voluntary' | 'paid' | 'both';
export type ContributorVerification = 'pending' | 'verified' | 'restricted';

export type AgencyOrgType = 'pr_agency' | 'company' | 'institution';
export type AgencySubmissionCapability = 'press_release' | 'sponsored' | 'advertising';
export type AgencyVerification = 'pending' | 'accredited' | 'restricted';

export type SubmissionType =
  | 'pitch'
  | 'article'
  | 'press_release'
  | 'sponsored'
  | 'advertising';

export type SubmissionModality =
  | 'voluntary'
  | 'paid'
  | 'open'
  | 'editorial_free'
  | 'sponsored'
  | 'advertising';

export type SubmissionStatus =
  | 'received'
  | 'in_review'
  | 'changes_requested'
  | 'approved'
  | 'published'
  | 'rejected';

export type AiDisclosure =
  | 'none'
  | 'assisted_human_verified'
  | 'includes_synthetic_media';

export type ExternalLinkKind = 'images' | 'press_kit' | 'document' | 'source' | 'other';

export type EditorRole = 'admin' | 'editor';
export type EditorScope = 'all' | 'es' | 'it' | 'commercial';

export type NotificationAudience = 'user' | 'editorial';
export type NotificationType =
  | 'submission_created'
  | 'status_changed'
  | 'comment_added'
  | 'profile_verified';

export type WebhookProvider = 'slack' | 'discord' | 'telegram' | 'generic';

export const PIXELCO_CATEGORIES = [
  'Audio y video',
  'Inteligencia artificial',
  'Tecnología',
  'Software y desarrollo',
  'Diseño y creatividad',
  'Ciencia y futuro',
  'Cultura digital',
  'Noticias',
] as const;

export type PixelcoCategory = (typeof PIXELCO_CATEGORIES)[number];

export const COMMON_TIMEZONES = [
  'America/Bogota',
  'America/Mexico_City',
  'America/Argentina/Buenos_Aires',
  'America/Santiago',
  'America/Lima',
  'America/New_York',
  'America/Los_Angeles',
  'Europe/Madrid',
  'Europe/Rome',
  'Europe/London',
  'UTC',
] as const;

export const BOOTSTRAP_ADMIN_EMAIL = 'redacted@example.invalid';

export interface ContributorProfile {
  publicByline: string;
  contactEmail: string;
  country: string;
  timezone: string;
  languages: string[];
  editions: Edition[];
  categories: string[];
  bio: string;
  portfolioUrl?: string;
  socialLinks?: string;
  modality: ContributorModality;
  indicativeRate?: string;
  verificationStatus: ContributorVerification;
}

export interface AgencyProfile {
  orgType: AgencyOrgType;
  orgName: string;
  website: string;
  contactName: string;
  contactRole: string;
  pressEmail: string;
  phone?: string;
  representedBrands?: string;
  sectors: string[];
  editions: Edition[];
  regions: string;
  submissionTypes: AgencySubmissionCapability[];
  verificationStatus: AgencyVerification;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  preferredLang: Language;
  primaryTrack: Track;
  enabledTracks: Track[];
  contributorProfile?: ContributorProfile;
  agencyProfile?: AgencyProfile;
  createdAt: string;
  updatedAt: string;
}

export interface ProfileEditorialNote {
  id: string;
  authorUid: string;
  authorEmail: string;
  authorName: string;
  body: string;
  createdAt: string;
}

export interface EditorMember {
  id: string; // lowercased email doc ID
  email: string;
  name: string;
  role: EditorRole;
  scopes: EditorScope[];
  addedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExternalLink {
  label: string;
  url: string;
  kind: ExternalLinkKind;
}

export interface PublishedUrls {
  es?: string;
  it?: string;
}

export interface Submission {
  id: string;
  ownerId: string;
  ownerEmail: string;
  ownerName: string;
  track: Track;
  submissionType: SubmissionType;
  modality: SubmissionModality;
  indicativeRate?: string;
  commercialBudget?: string;
  desiredDates?: string;
  brandOrClient?: string;
  marketRegion?: string;
  targetEditions: Edition[];
  contentLanguage: Language;
  allowCrossEditionTranslation: boolean;
  category: string;
  title: string;
  excerpt: string;
  bodyMarkdown: string;
  tags: string[];
  externalLinks: ExternalLink[];
  hasEmbargo: boolean;
  embargoDateTime?: string;
  embargoTimezone?: string;
  embargoInstantIso?: string;
  offersReviewUnit: boolean;
  offersDemo: boolean;
  offersSpokesperson: boolean;
  pressContactNotes?: string;
  aiDisclosure: AiDisclosure;
  aiDisclosureDetails?: string;
  aiConfidentialityConfirmed?: boolean;
  originalityConfirmed: boolean;
  conflictOfInterest?: string;
  policyAccepted: boolean;
  status: SubmissionStatus;
  publishedUrls?: PublishedUrls;
  assignedEditorEmail?: string;
  statusUpdatedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubmissionComment {
  id: string;
  authorUid: string;
  authorName: string;
  authorRole: 'author' | 'editor';
  body: string;
  createdAt: string;
}

export interface InternalNote {
  id: string;
  authorUid: string;
  authorEmail: string;
  authorName: string;
  body: string;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  audience: NotificationAudience;
  recipientUid: string;
  targetEditions: Edition[];
  type: NotificationType;
  title: string;
  message: string;
  submissionId?: string;
  isCommercial?: boolean;
  read: boolean;
  actorUid: string;
  createdAt: string;
}

export interface WebhookConfig {
  enabled: boolean;
  provider: WebhookProvider;
  webhookUrl: string;
  telegramChatId: string;
  events: {
    submissionCreated: boolean;
    statusChanged: boolean;
    commentAdded: boolean;
  };
  updatedBy?: string;
  updatedAt?: string;
}

export type AppRoute =
  | { page: 'landing' }
  | { page: 'guidelines' }
  | { page: 'ai-policy' }
  | { page: 'privacy' }
  | { page: 'terms' }
  | { page: 'profile'; next?: 'submit'; track?: Track }
  | { page: 'submit'; track?: Track; type?: SubmissionType; editId?: string }
  | { page: 'my-submissions' }
  | { page: 'submission'; id: string; editorial?: boolean }
  | { page: 'editorial'; tab?: 'queue' | 'directory' | 'settings' };
