import { cn } from "@/lib/utils/cn";
import {
  ISSUE_STATUS_META,
  PARTNER_STATUS_META,
  SEVERITY_META,
  TONE_CLASSES,
  TONE_DOT_CLASSES,
  type IssueStatus,
  type PartnerStatus,
  type Severity,
  type Tone,
} from "@/lib/constants/status";
import { Icon } from "./Icon";

/** Pill badge with a dot and a text label. Colour is never the only signal. */
export function StatusBadge({ tone, label, className }: { tone: Tone; label: string; className?: string }) {
  return (
    <span
      role="status"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-label text-label-md",
        TONE_CLASSES[tone],
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", TONE_DOT_CLASSES[tone])} aria-hidden="true" />
      {label}
    </span>
  );
}

/** Status badge driven by an issue status key. */
export function IssueStatusBadge({ status }: { status: IssueStatus }) {
  const meta = ISSUE_STATUS_META[status];
  return <StatusBadge tone={meta.tone} label={meta.label} />;
}

/** Status badge driven by a partner status key. */
export function PartnerStatusBadge({ status }: { status: PartnerStatus }) {
  const meta = PARTNER_STATUS_META[status];
  return <StatusBadge tone={meta.tone} label={meta.label} />;
}

/** Rectangular badge for severity (pills are reserved for status). */
export function SeverityBadge({ severity, withIcon }: { severity: Severity; withIcon?: boolean }) {
  const meta = SEVERITY_META[severity];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm border px-2.5 py-0.5 font-label text-label-md",
        TONE_CLASSES[meta.tone],
      )}
    >
      {withIcon && <Icon name="error" className="text-label-md" />}
      {meta.label}
    </span>
  );
}

/** Small filled counter, e.g. unread notifications. */
export function CountBadge({ count, className }: { count: number; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 font-label text-label-sm text-on-accent tabular-nums",
        className,
      )}
    >
      {count}
    </span>
  );
}
