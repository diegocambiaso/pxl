import { AlertTriangle } from 'lucide-react';
import type { Edition, Submission, SubmissionStatus } from '../types';
import { isEmbargoActive } from '../lib/embargo';

export function EditionBadge({ edition }: { edition: Edition }) {
  const isEs = edition === 'pixelcoblog.com';
  return (
    <span className="px-badge px-mono">
      <span
        className={`px-dot ${isEs ? 'px-dot-accent' : 'px-dot-ok'}`}
        aria-hidden="true"
      />
      {isEs ? 'pixelcoblog.com · ES' : 'pixelco.it · IT'}
    </span>
  );
}

export function StatusBadge({
  status,
  label,
}: {
  status: SubmissionStatus;
  label: string;
}) {
  let cls = 'px-badge';
  let dotCls = 'px-dot';
  if (status === 'published' || status === 'approved') {
    cls += ' px-badge-ok';
    dotCls += ' px-dot-ok';
  } else if (status === 'changes_requested') {
    cls += ' px-badge-warn';
    dotCls += ' px-dot-warn';
  } else if (status === 'rejected') {
    cls += ' px-badge-err';
    dotCls += ' px-dot-err';
  } else if (status === 'in_review') {
    cls += ' px-badge-es';
    dotCls += ' px-dot-accent';
  }
  return (
    <span className={cls}>
      <span className={dotCls} aria-hidden="true" />
      {label}
    </span>
  );
}

export function EmbargoBadge({
  submission,
  activeLabel,
  liftedLabel,
}: {
  submission: Pick<Submission, 'hasEmbargo' | 'embargoInstantIso' | 'embargoDateTime'>;
  activeLabel: string;
  liftedLabel: string;
}) {
  if (!submission.hasEmbargo) return null;
  const active = isEmbargoActive(submission.embargoInstantIso);
  return (
    <span className={`px-badge ${active ? 'px-badge-embargo' : ''}`}>
      {active ? (
        <AlertTriangle size={14} strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <span className="px-dot" aria-hidden="true" />
      )}
      {active ? activeLabel : liftedLabel}
    </span>
  );
}

export function VerificationBadge({
  status,
  label,
}: {
  status: 'pending' | 'verified' | 'accredited' | 'restricted';
  label: string;
}) {
  const cls =
    status === 'verified' || status === 'accredited'
      ? 'px-badge px-badge-ok'
      : status === 'restricted'
        ? 'px-badge px-badge-err'
        : 'px-badge px-badge-warn';
  const dotCls =
    status === 'verified' || status === 'accredited'
      ? 'px-dot px-dot-ok'
      : status === 'restricted'
        ? 'px-dot px-dot-err'
        : 'px-dot px-dot-warn';
  return (
    <span className={cls}>
      <span className={dotCls} aria-hidden="true" />
      {label}
    </span>
  );
}

export function CommercialBadge({
  type,
  label,
}: {
  type: Submission['submissionType'];
  label: string;
}) {
  if (type !== 'sponsored' && type !== 'advertising') return null;
  return (
    <span className="px-badge px-badge-comm">
      <span className="px-dot px-dot-comm" aria-hidden="true" />
      {label}
    </span>
  );
}
