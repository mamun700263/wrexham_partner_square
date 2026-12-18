import type { IssueStatus, PartnerStatus, Severity } from "@/lib/constants/status";

/**
 * Placeholder shapes. Replace with the real request/response types
 * once the backend team shares their API contract.
 */
export type Issue = {
  id: string;
  partnerName: string;
  courseTitle: string;
  category: string;
  summary: string;
  severity: Severity;
  status: IssueStatus;
  detectedOn: string; // ISO date
  foundText: string;
  approvedText: string;
};

export type Partner = {
  id: string;
  name: string;
  country: string;
  websites: string[];
  courseCount: number;
  openIssueCount: number;
  complianceRate: number;
  lastScanOn: string; // ISO date
  status: PartnerStatus;
};

export type PartnershipType = "" | "validated" | "franchise" | "articulation" | "study-centre";

export type ScanFrequency = "daily" | "weekly" | "fortnightly";

export type WebsiteConnectionState =
  | { status: "untested" }
  | { status: "testing" }
  | { status: "connected"; httpStatus: number; latencyMs: number }
  | { status: "failed"; httpStatus: number; reason: string };

export type PartnerWebsiteDraft = {
  id: string;
  label: string;
  baseUrl: string;
  includePaths: string;
  excludePaths: string;
  connection: WebsiteConnectionState;
};

export type PartnerContactDraft = {
  name: string;
  role: string;
  email: string;
};

export type PartnerFormValues = {
  name: string;
  country: string;
  partnershipType: PartnershipType;
  agreementStartDate: string;
  agreementEndDate: string;
  primaryContact: PartnerContactDraft;
  escalationContact: PartnerContactDraft;
  websites: PartnerWebsiteDraft[];
  approvedCourseIds: string[];
  ruleSetIds: string[];
  scanFrequency: ScanFrequency;
};

export type ApprovedCourseSummary = {
  id: string;
  title: string;
  code: string;
  feeSummary: string;
};

export type MonitoringRuleSetSummary = {
  id: string;
  name: string;
};

export type ComplianceTrendPoint = {
  month: string;
  score: number;
};

export type PartnerIssueItem = {
  id: string;
  summary: string;
  category: string;
  severity: Severity;
  status: IssueStatus;
  detectedOn: string; // ISO date
};

export type PartnerStaffAction = {
  id: string;
  actor: string;
  action: string;
  detail: string;
  timestamp: string;
};

export type PartnerScanRecord = {
  id: string;
  startedAt: string;
  trigger: "Scheduled" | "Manual";
  pagesScanned: number;
  issuesFound: number;
  duration: string;
  status: "completed" | "partial" | "failed";
};

export type PartnerCourseItem = {
  id: string;
  title: string;
  code: string;
  approvedFee: string;
  entryTariff: string;
  deliveryMode: string;
};

export type PartnerCommitmentItem = {
  id: string;
  area: string;
  requirement: string;
  status: "compliant" | "attention";
};

export type PartnerDetail = Partner & {
  partnershipTypeLabel: string;
  agreementStartDate: string;
  agreementEndDate: string;
  lastScanTime: string;
  nextScanLabel: string;
  primaryContact: PartnerContactDraft & { phone: string };
  escalationContact: PartnerContactDraft & { phone: string };
  websiteEntries: PartnerWebsiteDraft[];
  trend: ComplianceTrendPoint[];
  issues: PartnerIssueItem[];
  staffActions: PartnerStaffAction[];
  scanHistory: PartnerScanRecord[];
  approvedCourses: PartnerCourseItem[];
  commitments: PartnerCommitmentItem[];
};
