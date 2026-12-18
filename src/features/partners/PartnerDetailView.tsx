"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ComplianceTrendChart } from "@/components/charts/ComplianceTrendChart";
import { DataTable, type Column } from "@/components/data-table/DataTable";
import { IssueStatusBadge, PartnerStatusBadge, StatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { Select } from "@/components/ui/Select";
import { Tabs, type TabItem } from "@/components/ui/Tabs";
import { useToast } from "@/components/ui/Toast";
import type { Severity } from "@/lib/constants/status";
import { cn } from "@/lib/utils/cn";
import { formatDate } from "@/lib/utils/format";
import type { PartnerCourseItem, PartnerDetail, PartnerIssueItem, PartnerScanRecord } from "@/types";

const RING_RADIUS = 27;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const COMPACT_SEVERITY: Record<Severity, { label: string; className: string }> = {
  high: {
    label: "High",
    className: "border-status-red-border bg-status-red-bg text-status-red-text",
  },
  medium: {
    label: "Due soon",
    className: "border-status-amber-border bg-status-amber-bg text-status-amber-text",
  },
  low: {
    label: "Low",
    className: "border-status-blue-border bg-status-blue-bg text-status-blue-text",
  },
};

function CompactSeverityBadge({ severity }: { severity: Severity }) {
  const meta = COMPACT_SEVERITY[severity];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-2 py-0.5 font-label text-label-md",
        meta.className,
      )}
    >
      {meta.label}
    </span>
  );
}

const SECONDARY_LINK_CLASS =
  "inline-flex items-center justify-center gap-2 rounded-md border border-outline-variant bg-surface-container-lowest px-4 py-2 font-label text-label-lg text-on-surface shadow-sm transition-colors duration-state-change hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function PartnerDetailView({ partner }: { partner: PartnerDetail }) {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");
  const [issueScope, setIssueScope] = useState<"open" | "all">("open");

  const openIssues = useMemo(
    () => partner.issues.filter((i) => i.status !== "resolved" && i.status !== "dismissed"),
    [partner.issues],
  );

  const severityCounts = useMemo(() => {
    let high = 0;
    let medium = 0;
    let low = 0;
    for (const issue of openIssues) {
      if (issue.severity === "high") high += 1;
      else if (issue.severity === "medium") medium += 1;
      else low += 1;
    }
    return { high, medium, low };
  }, [openIssues]);

  const firstScore = partner.trend[0]?.score ?? partner.complianceRate;
  const latestScore = partner.trend[partner.trend.length - 1]?.score ?? partner.complianceRate;
  const trendDelta = latestScore - firstScore;
  const trendDeltaLabel = `${trendDelta >= 0 ? "+" : ""}${trendDelta}%`;

  const ringOffset = RING_CIRCUMFERENCE * (1 - Math.max(0, Math.min(100, partner.complianceRate)) / 100);
  const primaryDomain =
    partner.websites[0]?.replace(/^https?:\/\//, "").replace(/^www\./, "") ?? partner.name;

  const tabs: TabItem[] = [
    { id: "overview", label: "Overview" },
    { id: "websites", label: "Websites" },
    { id: "courses", label: "Approved courses and commitments" },
    { id: "issues", label: "Issues", badge: openIssues.length, badgeTone: "red" },
    { id: "scans", label: "Scan history" },
    { id: "activity", label: "Activity log" },
    { id: "contacts", label: "Contacts" },
  ];

  const visibleIssues = issueScope === "open" ? openIssues : partner.issues;

  const issueColumns: Column<PartnerIssueItem>[] = [
    {
      key: "summary",
      header: "Discrepancy",
      cell: (i) => (
        <Link
          href={`/issues/${i.id}`}
          className="font-body text-body-sm text-on-surface transition-colors duration-state-change hover:text-accent"
        >
          {i.summary}
        </Link>
      ),
    },
    {
      key: "category",
      header: "Category",
      className: "min-w-28",
      cell: (i) => <span className="font-body text-body-sm text-on-surface-variant">{i.category}</span>,
    },
    {
      key: "severity",
      header: "Severity",
      className: "min-w-24",
      cell: (i) => <CompactSeverityBadge severity={i.severity} />,
    },
    {
      key: "status",
      header: "Status",
      className: "min-w-32",
      cell: (i) => <IssueStatusBadge status={i.status} />,
    },
    {
      key: "detected",
      header: "Detected",
      align: "right",
      className: "min-w-28",
      cell: (i) => (
        <span className="font-body text-body-sm text-on-surface-variant">{formatDate(i.detectedOn)}</span>
      ),
    },
  ];

  const courseColumns: Column<PartnerCourseItem>[] = [
    {
      key: "title",
      header: "Course title",
      cell: (c) => <span className="font-title text-title-md text-on-surface">{c.title}</span>,
    },
    {
      key: "code",
      header: "Code",
      cell: (c) => <span className="font-label text-label-md text-on-surface-variant tabular-nums">{c.code}</span>,
    },
    {
      key: "fee",
      header: "Approved fee",
      align: "right",
      cell: (c) => <span className="font-body text-body-sm text-on-surface">{c.approvedFee}</span>,
    },
    {
      key: "tariff",
      header: "Entry requirement",
      cell: (c) => <span className="font-body text-body-sm text-on-surface-variant">{c.entryTariff}</span>,
    },
    {
      key: "mode",
      header: "Delivery mode",
      cell: (c) => <span className="font-body text-body-sm text-on-surface-variant">{c.deliveryMode}</span>,
    },
  ];

  const scanColumns: Column<PartnerScanRecord>[] = [
    {
      key: "id",
      header: "Scan ID",
      cell: (s) => <span className="font-label text-label-md text-on-surface tabular-nums">{s.id}</span>,
    },
    {
      key: "startedAt",
      header: "Date & time",
      cell: (s) => <span className="font-body text-body-sm text-on-surface tabular-nums">{s.startedAt}</span>,
    },
    {
      key: "trigger",
      header: "Trigger",
      cell: (s) => <span className="font-body text-body-sm text-on-surface-variant">{s.trigger}</span>,
    },
    {
      key: "pages",
      header: "Pages scanned",
      align: "right",
      cell: (s) => <span className="font-body text-body-sm text-on-surface">{s.pagesScanned}</span>,
    },
    {
      key: "issues",
      header: "Open issues",
      align: "right",
      cell: (s) => <span className="font-label text-label-md text-on-surface">{s.issuesFound}</span>,
    },
    {
      key: "duration",
      header: "Duration",
      align: "right",
      cell: (s) => <span className="font-body text-body-sm text-on-surface-variant">{s.duration}</span>,
    },
    {
      key: "status",
      header: "Status",
      cell: (s) => (
        <StatusBadge
          tone={s.status === "completed" ? "green" : s.status === "partial" ? "amber" : "red"}
          label={s.status === "completed" ? "Completed" : s.status === "partial" ? "Partial" : "Failed"}
        />
      ),
    },
  ];

  return (
    <>
      {/* Partner Summary Header Card */}
      <section
        aria-label="Partner summary"
        className="flex flex-wrap items-center justify-between gap-6 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-lg shadow-sm"
      >
        <div className="flex items-center gap-5">
          {/* Compliance Score Ring */}
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
            <svg
              viewBox="0 0 64 64"
              className="h-16 w-16 -rotate-90"
              role="img"
              aria-label={`Compliance score ${partner.complianceRate} percent`}
            >
              <circle cx="32" cy="32" r={RING_RADIUS} fill="none" stroke="#E2E8F0" strokeWidth="6" />
              <circle
                cx="32"
                cy="32"
                r={RING_RADIUS}
                fill="none"
                stroke="#2563EB"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE.toFixed(2)}
                strokeDashoffset={ringOffset.toFixed(2)}
              />
            </svg>
            <span className="absolute font-title text-title-md text-on-surface tabular-nums">
              {partner.complianceRate}%
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-headline text-headline-lg text-on-surface">{partner.name}</h2>
              <PartnerStatusBadge status={partner.status} />
            </div>
            <div className="flex flex-wrap items-center gap-3 font-body text-body-sm text-on-surface-variant tabular-nums">
              <span>
                Last scan: {formatDate(partner.lastScanOn)}, {partner.lastScanTime}
              </span>
              <span aria-hidden="true">·</span>
              <span>Next scan: {partner.nextScanLabel}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link href={`/partners/${partner.id}/edit`} className={SECONDARY_LINK_CLASS}>
            <Icon name="edit" className="text-title-md text-on-surface-variant" />
            <span>Edit</span>
          </Link>
          <Button
            icon="radar"
            onClick={() => showToast(`Manual scan started for ${partner.name}`)}
          >
            Run scan
          </Button>
        </div>
      </section>

      {/* Navigation Tabs */}
      <Tabs label="Partner detail sections" tabs={tabs} activeId={activeTab} onChange={setActiveTab} />

      {/* Active Tab Panel */}
      <div role="tabpanel" className="flex flex-col gap-gutter-lg">
        {activeTab === "overview" && (
          <>
            {/* Top Overview Row */}
            <div className="grid grid-cols-1 items-stretch gap-gutter-md lg:grid-cols-12">
              {/* Open Issues by Severity */}
              <article className="flex h-full flex-col justify-between gap-4 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md shadow-sm lg:col-span-3">
                <header>
                  <h3 className="font-title text-title-md text-on-surface">Open issues by severity</h3>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {openIssues.length} open {openIssues.length === 1 ? "discrepancy" : "discrepancies"}
                  </p>
                </header>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 rounded-md border border-status-red-border bg-status-red-bg p-2.5">
                    <span className="font-label text-label-md text-status-red-text">High severity</span>
                    <span className="font-title text-title-md text-status-red-text tabular-nums">
                      {severityCounts.high}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-md border border-status-amber-border bg-status-amber-bg p-2.5">
                    <span className="font-label text-label-md text-status-amber-text">Medium / Due soon</span>
                    <span className="font-title text-title-md text-status-amber-text tabular-nums">
                      {severityCounts.medium}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-md border border-status-blue-border bg-status-blue-bg p-2.5">
                    <span className="font-label text-label-md text-status-blue-text">Low / New</span>
                    <span className="font-title text-title-md text-status-blue-text tabular-nums">
                      {severityCounts.low}
                    </span>
                  </div>
                </div>
              </article>

              {/* Compliance Trend Chart */}
              <article className="flex h-full flex-col justify-between gap-4 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md shadow-sm lg:col-span-5">
                <header className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">Compliance trend</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      6-month score history (Jul – Dec 2026)
                    </p>
                  </div>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-label text-label-md tabular-nums",
                      trendDelta >= 0
                        ? "border-status-green-border bg-status-green-bg text-status-green-text"
                        : "border-status-red-border bg-status-red-bg text-status-red-text",
                    )}
                  >
                    {trendDeltaLabel}
                  </span>
                </header>
                <ComplianceTrendChart
                  data={partner.trend}
                  ariaLabel={`${partner.name} compliance score trend from ${firstScore} percent in July to ${latestScore} percent in December 2026`}
                />
              </article>

              {/* Agreement Summary */}
              <article className="flex h-full flex-col justify-between gap-4 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md shadow-sm lg:col-span-4">
                <header>
                  <h3 className="font-title text-title-md text-on-surface">Agreement summary</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Northbridge Partnerships Registry
                  </p>
                </header>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
                  <div>
                    <dt className="font-label text-label-md text-on-surface-variant">Partnership type</dt>
                    <dd className="font-body text-body-sm text-on-surface">{partner.partnershipTypeLabel}</dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-md text-on-surface-variant">Country</dt>
                    <dd className="font-body text-body-sm text-on-surface">{partner.country}</dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-md text-on-surface-variant">Agreement term</dt>
                    <dd className="font-body text-body-sm text-on-surface tabular-nums">
                      {formatDate(partner.agreementStartDate)} – {formatDate(partner.agreementEndDate)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label text-label-md text-on-surface-variant">Approved courses</dt>
                    <dd className="font-body text-body-sm text-on-surface tabular-nums">
                      {partner.courseCount} courses · {partner.websites.length}{" "}
                      {partner.websites.length === 1 ? "website" : "websites"}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="font-label text-label-md text-on-surface-variant">Primary partner contact</dt>
                    <dd className="font-body text-body-sm text-on-surface">
                      {partner.primaryContact.name} · {partner.primaryContact.role} ({partner.primaryContact.email})
                    </dd>
                  </div>
                </dl>
              </article>
            </div>

            {/* Bottom Overview Row */}
            <div className="grid grid-cols-1 items-start gap-gutter-md lg:grid-cols-12">
              {/* Latest 5 Issues */}
              <article className="overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest shadow-sm lg:col-span-8">
                <header className="flex items-center justify-between gap-4 border-b border-outline-variant px-gutter-md py-3.5">
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">Latest 5 issues</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Most recent discrepancies detected on {primaryDomain}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("issues")}
                    className="font-label text-label-md text-accent hover:underline"
                  >
                    View all {partner.issues.length}
                  </button>
                </header>

                {openIssues.length === 0 ? (
                  <div className="p-gutter-lg text-center">
                    <p className="font-title text-title-md text-on-surface">No open discrepancies</p>
                    <p className="mt-1 font-body text-body-sm text-on-surface-variant">
                      All scanned pages on {primaryDomain} match approved University records.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead className="border-b border-outline-variant bg-surface-container-low">
                        <tr>
                          <th scope="col" className="px-3 py-2.5 font-label text-label-md text-on-surface-variant">
                            Discrepancy
                          </th>
                          <th scope="col" className="min-w-28 px-3 py-2.5 font-label text-label-md text-on-surface-variant">
                            Category
                          </th>
                          <th scope="col" className="min-w-24 px-3 py-2.5 font-label text-label-md text-on-surface-variant">
                            Severity
                          </th>
                          <th scope="col" className="min-w-32 px-3 py-2.5 font-label text-label-md text-on-surface-variant">
                            Status
                          </th>
                          <th
                            scope="col"
                            className="min-w-28 px-3 py-2.5 text-right font-label text-label-md text-on-surface-variant"
                          >
                            Detected
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant">
                        {openIssues.slice(0, 5).map((issue) => (
                          <tr
                            key={issue.id}
                            className="transition-colors duration-state-change hover:bg-surface"
                          >
                            <td className="px-3 py-3">
                              <Link
                                href={`/issues/${issue.id}`}
                                className="font-body text-body-sm text-on-surface transition-colors duration-state-change hover:text-accent"
                              >
                                {issue.summary}
                              </Link>
                            </td>
                            <td className="px-3 py-3 font-body text-body-sm text-on-surface-variant">
                              {issue.category}
                            </td>
                            <td className="px-3 py-3">
                              <CompactSeverityBadge severity={issue.severity} />
                            </td>
                            <td className="px-3 py-3">
                              <IssueStatusBadge status={issue.status} />
                            </td>
                            <td className="px-3 py-3 text-right font-body text-body-sm text-on-surface-variant tabular-nums">
                              {formatDate(issue.detectedOn)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </article>

              {/* Recent Staff Actions */}
              <article className="flex flex-col gap-3 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md shadow-sm lg:col-span-4">
                <header className="flex items-center justify-between gap-2">
                  <h3 className="font-title text-title-md text-on-surface">Recent staff actions</h3>
                  <button
                    type="button"
                    onClick={() => setActiveTab("activity")}
                    className="font-label text-label-md text-accent hover:underline"
                  >
                    Full log
                  </button>
                </header>

                <ul className="divide-y divide-outline-variant">
                  {partner.staffActions.slice(0, 3).map((item) => (
                    <li key={item.id} className="flex flex-col gap-0.5 py-2.5 first:pt-0 last:pb-0">
                      <p className="font-label text-label-md text-on-surface">
                        {item.actor} {item.action}
                      </p>
                      <p className="font-body text-body-sm text-on-surface-variant">{item.detail}</p>
                      <p className="font-body text-body-sm text-outline tabular-nums">{item.timestamp}</p>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </>
        )}

        {activeTab === "websites" && (
          <section aria-label="Monitored websites" className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-title text-title-md text-on-surface">Monitored partner websites</h3>
                <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  {partner.websiteEntries.length}{" "}
                  {partner.websiteEntries.length === 1 ? "domain configured" : "domains configured"} for automated scans
                </p>
              </div>
              <Link href={`/partners/${partner.id}/edit`} className={SECONDARY_LINK_CLASS}>
                <Icon name="edit" className="text-title-md text-on-surface-variant" />
                <span>Manage websites</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              {partner.websiteEntries.map((site) => (
                <article
                  key={site.id}
                  className="flex flex-col gap-4 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-title text-title-md text-on-surface">{site.label}</h4>
                      <a
                        href={site.baseUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-body text-body-sm text-accent hover:underline"
                      >
                        {site.baseUrl}
                        <Icon name="open_in_new" className="text-label-md" />
                      </a>
                    </div>
                    <StatusBadge
                      tone="green"
                      label={
                        site.connection.status === "connected"
                          ? `200 OK (${site.connection.latencyMs} ms)`
                          : "Connected"
                      }
                    />
                  </div>

                  <dl className="grid grid-cols-1 gap-2 rounded-md border border-outline-variant bg-surface p-3">
                    <div>
                      <dt className="font-label text-label-md text-on-surface-variant">Included paths</dt>
                      <dd className="font-body text-body-sm text-on-surface">{site.includePaths}</dd>
                    </div>
                    <div>
                      <dt className="font-label text-label-md text-on-surface-variant">Excluded paths</dt>
                      <dd className="font-body text-body-sm text-on-surface">{site.excludePaths}</dd>
                    </div>
                  </dl>

                  <div className="flex justify-end">
                    <Button
                      variant="secondary"
                      className="px-3 py-1.5 text-label-md"
                      onClick={() => showToast(`Tested ${site.baseUrl}: 200 OK`)}
                    >
                      Test connection
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeTab === "courses" && (
          <div className="flex flex-col gap-gutter-lg">
            <section aria-label="Approved courses" className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-title text-title-md text-on-surface">Approved Northbridge courses</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Authorised course titles, fees, and entry tariffs used as the compliance baseline.
                  </p>
                </div>
                <Link href="/approved-information/courses" className="font-label text-label-md text-accent hover:underline">
                  Manage course catalogue
                </Link>
              </div>
              <DataTable
                caption="Approved courses for partner"
                columns={courseColumns}
                rows={partner.approvedCourses}
                rowKey={(c) => c.id}
              />
            </section>

            <section
              aria-label="Partnership commitments"
              className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md shadow-sm"
            >
              <header className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-title text-title-md text-on-surface">
                    Branding &amp; partnership commitments
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Obligations verified during each scheduled website sweep.
                  </p>
                </div>
                <Link href="/approved-information/branding" className="font-label text-label-md text-accent hover:underline">
                  View guidelines
                </Link>
              </header>
              <ul className="divide-y divide-outline-variant">
                {partner.commitments.map((c) => (
                  <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1 last:pb-1">
                    <div className="min-w-0 flex-1">
                      <p className="font-label text-label-md text-on-surface">{c.area}</p>
                      <p className="font-body text-body-sm text-on-surface-variant">{c.requirement}</p>
                    </div>
                    <StatusBadge
                      tone={c.status === "compliant" ? "green" : "amber"}
                      label={c.status === "compliant" ? "Compliant" : "Under review"}
                    />
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {activeTab === "issues" && (
          <DataTable
            caption="Partner issues"
            columns={issueColumns}
            rows={visibleIssues}
            rowKey={(i) => i.id}
            toolbar={
              <div className="flex w-full flex-wrap items-center justify-between gap-3">
                <p className="font-title text-title-md text-on-surface tabular-nums">
                  {visibleIssues.length} {issueScope === "open" ? "open" : "total"}{" "}
                  {visibleIssues.length === 1 ? "discrepancy" : "discrepancies"}
                </p>
                <Select
                  label="Filter partner issues"
                  value={issueScope}
                  onChange={(e) => setIssueScope(e.target.value as "open" | "all")}
                >
                  <option value="open">Open issues ({openIssues.length})</option>
                  <option value="all">All issues including resolved ({partner.issues.length})</option>
                </Select>
              </div>
            }
            emptyState={
              <EmptyState
                icon="fact_check"
                title="No open issues for this partner"
                description={`All scanned pages on ${primaryDomain} currently match Northbridge University approved records.`}
                actions={
                  <Button variant="secondary" onClick={() => setIssueScope("all")}>
                    Show resolved issues
                  </Button>
                }
              />
            }
          />
        )}

        {activeTab === "scans" && (
          <DataTable
            caption="Partner scan history"
            columns={scanColumns}
            rows={partner.scanHistory}
            rowKey={(s) => s.id}
            toolbar={
              <div className="flex w-full flex-wrap items-center justify-between gap-3">
                <p className="font-title text-title-md text-on-surface">Recent compliance scans</p>
                <Button
                  icon="radar"
                  className="px-3 py-1.5 text-label-md"
                  onClick={() => showToast(`Manual scan started for ${partner.name}`)}
                >
                  Run scan
                </Button>
              </div>
            }
          />
        )}

        {activeTab === "activity" && (
          <section
            aria-label="Partner activity log"
            className="rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md shadow-sm"
          >
            <header className="mb-3 border-b border-outline-variant pb-3">
              <h3 className="font-title text-title-md text-on-surface">Full activity log</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                Chronological record of staff outreach, resolutions, rule updates, and automated scans.
              </p>
            </header>
            <ul className="divide-y divide-outline-variant">
              {partner.staffActions.map((item) => (
                <li key={item.id} className="flex flex-wrap items-start justify-between gap-2 py-3 first:pt-1 last:pb-1">
                  <div className="flex flex-col gap-0.5">
                    <p className="font-label text-label-md text-on-surface">
                      {item.actor} {item.action}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant">{item.detail}</p>
                  </div>
                  <span className="font-body text-body-sm text-outline tabular-nums">{item.timestamp}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {activeTab === "contacts" && (
          <section aria-label="Partner contacts" className="flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-title text-title-md text-on-surface">Designated partner contacts</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Partners are notified by email when discrepancies require action or become overdue.
                </p>
              </div>
              <Link href={`/partners/${partner.id}/edit`} className={SECONDARY_LINK_CLASS}>
                <Icon name="edit" className="text-title-md text-on-surface-variant" />
                <span>Edit contacts</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-2">
              {[
                { label: "Primary contact", subtitle: "Receives initial discrepancy notices", contact: partner.primaryContact },
                { label: "Escalation contact", subtitle: "Copied when issues pass their deadline", contact: partner.escalationContact },
              ].map((entry) => (
                <article
                  key={entry.label}
                  className="flex flex-col gap-4 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md shadow-sm"
                >
                  <div>
                    <h4 className="font-title text-title-md text-on-surface">{entry.label}</h4>
                    <p className="font-body text-body-sm text-on-surface-variant">{entry.subtitle}</p>
                  </div>
                  <dl className="flex flex-col gap-2">
                    <div>
                      <dt className="font-label text-label-md text-on-surface-variant">Full name</dt>
                      <dd className="font-body text-body-md text-on-surface">{entry.contact.name}</dd>
                    </div>
                    <div>
                      <dt className="font-label text-label-md text-on-surface-variant">Role / title</dt>
                      <dd className="font-body text-body-sm text-on-surface">{entry.contact.role}</dd>
                    </div>
                    <div>
                      <dt className="font-label text-label-md text-on-surface-variant">Email address</dt>
                      <dd>
                        <a
                          href={`mailto:${entry.contact.email}`}
                          className="font-body text-body-sm text-accent hover:underline"
                        >
                          {entry.contact.email}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="font-label text-label-md text-on-surface-variant">Telephone</dt>
                      <dd className="font-body text-body-sm text-on-surface tabular-nums">
                        {entry.contact.phone}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
