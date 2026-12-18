/** The five semantic tones from the design system. Always shown with a text label. */
export type Tone = "green" | "amber" | "red" | "blue" | "grey";

/**
 * Issue statuses and severities are placeholders until the backend contract is agreed.
 * Change the lists here and the badges follow.
 */
export type IssueStatus =
  | "new"
  | "under_review"
  | "awaiting_partner"
  | "overdue"
  | "escalated"
  | "resolved"
  | "dismissed";

export type Severity = "high" | "medium" | "low";

export type PartnerStatus = "active" | "paused" | "archived";

export const PARTNER_STATUS_META: Record<PartnerStatus, { label: string; tone: Tone }> = {
  active: { label: "Active", tone: "green" },
  paused: { label: "Paused", tone: "amber" },
  archived: { label: "Archived", tone: "grey" },
};

export const ISSUE_STATUS_META: Record<IssueStatus, { label: string; tone: Tone }> = {
  new: { label: "New", tone: "blue" },
  under_review: { label: "Under review", tone: "amber" },
  awaiting_partner: { label: "Awaiting partner", tone: "amber" },
  overdue: { label: "Overdue", tone: "red" },
  escalated: { label: "Escalated", tone: "red" },
  resolved: { label: "Resolved", tone: "green" },
  dismissed: { label: "Dismissed", tone: "grey" },
};

export const SEVERITY_META: Record<Severity, { label: string; tone: Tone }> = {
  high: { label: "High severity", tone: "red" },
  medium: { label: "Due soon", tone: "amber" },
  low: { label: "Low severity", tone: "grey" },
};

/** Tailwind classes per tone. Written out in full so Tailwind can see them. */
export const TONE_CLASSES: Record<Tone, string> = {
  green: "border-status-green-border bg-status-green-bg text-status-green-text",
  amber: "border-status-amber-border bg-status-amber-bg text-status-amber-text",
  red: "border-status-red-border bg-status-red-bg text-status-red-text",
  blue: "border-status-blue-border bg-status-blue-bg text-status-blue-text",
  grey: "border-status-grey-border bg-status-grey-bg text-status-grey-text",
};

export const TONE_DOT_CLASSES: Record<Tone, string> = {
  green: "bg-status-green-text",
  amber: "bg-status-amber-text",
  red: "bg-status-red-text",
  blue: "bg-status-blue-text",
  grey: "bg-status-grey-text",
};
