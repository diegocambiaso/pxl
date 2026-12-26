import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { AppRoute, Language, Submission, SubmissionStatus } from '../types';
import type { Translations } from '../i18n/translations';
import { CommercialBadge, EditionBadge, EmbargoBadge, StatusBadge } from '../components/StatusBadges';
import { formatInstantForLocale } from '../lib/embargo';
import { PixelcoSlash } from '../components/PixelcoLogo';

interface MySubmissionsPageProps {
  t: Translations;
  lang: Language;
  submissions: Submission[];
  onNavigate: (route: AppRoute) => void;
}

export function MySubmissionsPage({
  t,
  lang,
  submissions,
  onNavigate,
}: MySubmissionsPageProps) {
  const [statusFilter, setStatusFilter] = useState<SubmissionStatus | 'all'>('all');

  const filtered =
    statusFilter === 'all' ? submissions : submissions.filter((s) => s.status === statusFilter);

  return (
    <div className="px-container px-stack-lg">
      <div className="px-between">
        <div className="px-page-header" style={{ marginBottom: 0 }}>
          <span className="px-kicker px-mono">
            <PixelcoSlash />
            pixelcoblog.com · pixelco.it
          </span>
          <h1 className="px-page-title">{t.mySubmissions.title}</h1>
          <p className="px-muted">{t.mySubmissions.subtitle}</p>
        </div>
        <button
          type="button"
          className="px-btn px-btn-primary"
          onClick={() => onNavigate({ page: 'submit' })}
        >
          <Plus size={16} strokeWidth={1.5} aria-hidden="true" />
          {t.mySubmissions.newCta}
        </button>
      </div>

      <div className="px-pill-grid">
        {(['all', 'received', 'in_review', 'changes_requested', 'approved', 'published', 'rejected'] as const).map(
          (st) => (
            <button
              key={st}
              type="button"
              className={`px-pill-option ${statusFilter === st ? 'is-selected' : ''}`}
              aria-pressed={statusFilter === st}
              onClick={() => setStatusFilter(st)}
            >
              {st === 'all' ? t.mySubmissions.filterAll : t.enums.status[st]}
            </button>
          ),
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="px-card px-stack" style={{ alignItems: 'flex-start' }}>
          <p className="px-muted">{t.mySubmissions.empty}</p>
          <button
            type="button"
            className="px-btn px-btn-primary"
            onClick={() => onNavigate({ page: 'submit' })}
          >
            {t.mySubmissions.newCta}
          </button>
        </div>
      ) : (
        <div className="px-stack-sm">
          {filtered.map((sub) => (
            <article key={sub.id} className="px-card px-stack-sm">
              <div className="px-between">
                <div className="px-badges">
                  <span className="px-kicker">
                    <PixelcoSlash />
                    {t.enums.submissionType[sub.submissionType]}
                  </span>
                  <StatusBadge status={sub.status} label={t.enums.status[sub.status]} />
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
                <span className="px-hint px-mono">{formatInstantForLocale(sub.updatedAt, lang)}</span>
              </div>

              <h2 style={{ fontSize: '1.125rem' }}>{sub.title}</h2>
              <p className="px-muted">{sub.excerpt}</p>

              <div className="px-row" style={{ paddingTop: 4 }}>
                <button
                  type="button"
                  className="px-btn px-btn-primary px-btn-sm"
                  onClick={() => onNavigate({ page: 'submission', id: sub.id })}
                >
                  {t.mySubmissions.openDetail}
                </button>
                {(sub.status === 'received' || sub.status === 'changes_requested') && (
                  <button
                    type="button"
                    className="px-btn px-btn-sm"
                    onClick={() => onNavigate({ page: 'submit', editId: sub.id })}
                  >
                    {t.mySubmissions.editResubmit}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
