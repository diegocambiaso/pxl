import { AlertTriangle, CheckCircle2, Clock, FileCheck, XCircle } from 'lucide-react';
import type { Edition, Submission, SubmissionStatus } from '../types';
import { isEmbargoActive } from '../lib/embargo';

export function EditionBadge({ edition }: { edition: Edition }) {
  const isEs = edition === 'pixelcoblog.com';
  return (
    <span className={`px-badge ${isEs ? 'px-badge-es' : 'px-badge-it'}`}>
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
  let Icon = Clock;
  if (status === 'published' || status === 'approved') {
    cls += ' px-badge-ok';
    Icon = CheckCircle2;
  } else if (status === 'changes_requested') {
    cls += ' px-badge-warn';
    Icon = AlertTriangle;
  } else if (status === 'rejected') {
    cls += ' px-badge-err';
    Icon = XCircle;
  } else if (status === 'in_review') {
    cls += ' px-badge-es';
    Icon = FileCheck;
  }
  return (
    <span className={cls}>
      <Icon size={13} aria-hidden="true" />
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
      <AlertTriangle size={12} aria-hidden="true" />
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
  return <span className={cls}>{label}</span>;
}

export function CommercialBadge({
  type,
  label,
}: {
  type: Submission['submissionType'];
  label: string;
}) {
  if (type !== 'sponsored' && type !== 'advertising') return null;
  return <span className="px-badge px-badge-comm">{label}</span>;
}
