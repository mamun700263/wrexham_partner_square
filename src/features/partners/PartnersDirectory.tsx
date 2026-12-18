"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DataTable, type Column } from "@/components/data-table/DataTable";
import { Pagination } from "@/components/data-table/Pagination";
import { PartnerStatusBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { SearchInput } from "@/components/ui/SearchInput";
import { Select } from "@/components/ui/Select";
import { useToast } from "@/components/ui/Toast";
import type { PartnerStatus } from "@/lib/constants/status";
import { cn } from "@/lib/utils/cn";
import { formatDate } from "@/lib/utils/format";
import type { Partner } from "@/types";

const PAGE_SIZE = 8;

type StatusFilter = "all" | PartnerStatus;
type ComplianceFilter = "all" | "high" | "medium" | "low";

function openIssuesTone(count: number) {
  if (count >= 3) return "text-status-red-text";
  if (count >= 1) return "text-status-amber-text";
  return "text-on-surface-variant";
}

function complianceTone(partner: Partner) {
  if (partner.status === "archived") return "text-on-surface-variant";
  if (partner.complianceRate < 75) return "text-status-red-text";
  if (partner.complianceRate < 90) return "text-status-amber-text";
  return "text-status-green-text";
}

const ROW_ACTION_BASE =
  "inline-flex h-7 w-7 items-center justify-center rounded-md text-on-surface-variant transition-colors duration-state-change hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-40";

const PRIMARY_LINK_CLASS =
  "inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-2 font-label text-label-lg text-on-accent shadow-sm transition-colors duration-state-change ease-state-change hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function PartnersDirectory({ initialPartners }: { initialPartners: Partner[] }) {
  const { showToast } = useToast();
  const [partners, setPartners] = useState<Partner[]>(initialPartners);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [countryFilter, setCountryFilter] = useState("all");
  const [complianceFilter, setComplianceFilter] = useState<ComplianceFilter>("all");
  const [page, setPage] = useState(1);

  const countries = useMemo(() => {
    const unique = new Set<string>();
    for (const p of partners) unique.add(p.country);
    return Array.from(unique);
  }, [partners]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return partners.filter((p) => {
      if (q) {
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesCountry = p.country.toLowerCase().includes(q);
        const matchesWebsite = p.websites.some((w) => w.toLowerCase().includes(q));
        if (!matchesName && !matchesCountry && !matchesWebsite) return false;
      }
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (countryFilter !== "all" && p.country !== countryFilter) return false;
      if (complianceFilter === "high" && p.complianceRate < 90) return false;
      if (complianceFilter === "medium" && (p.complianceRate < 75 || p.complianceRate >= 90)) return false;
      if (complianceFilter === "low" && p.complianceRate >= 75) return false;
      return true;
    });
  }, [partners, query, statusFilter, countryFilter, complianceFilter]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const pageRows = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  function resetFilters() {
    setQuery("");
    setStatusFilter("all");
    setCountryFilter("all");
    setComplianceFilter("all");
    setPage(1);
  }

  function toggleMonitoring(partner: Partner) {
    if (partner.status === "archived") return;
    const nextStatus: PartnerStatus = partner.status === "paused" ? "active" : "paused";
    setPartners((prev) => prev.map((p) => (p.id === partner.id ? { ...p, status: nextStatus } : p)));
    showToast(
      nextStatus === "paused"
        ? `Monitoring paused for ${partner.name}`
        : `Monitoring resumed for ${partner.name}`,
    );
  }

  const columns: Column<Partner>[] = [
    {
      key: "name",
      header: "Partner name",
      className: "min-w-52",
      cell: (p) => (
        <div>
          <Link
            href={`/partners/${p.id}`}
            className="font-title text-title-md text-on-surface transition-colors duration-state-change hover:text-accent"
          >
            {p.name}
          </Link>
          <p className="font-body text-body-sm text-on-surface-variant">{p.country}</p>
        </div>
      ),
    },
    {
      key: "websites",
      header: "Websites",
      align: "right",
      cell: (p) => <span className="font-body text-body-md text-on-surface">{p.websites.length}</span>,
    },
    {
      key: "courses",
      header: "Courses",
      align: "right",
      cell: (p) => <span className="font-body text-body-md text-on-surface">{p.courseCount}</span>,
    },
    {
      key: "openIssues",
      header: "Open issues",
      align: "right",
      cell: (p) => (
        <span className={cn("font-label text-label-md", openIssuesTone(p.openIssueCount))}>
          {p.openIssueCount}
        </span>
      ),
    },
    {
      key: "compliance",
      header: "Compliance",
      align: "right",
      cell: (p) => (
        <span className={cn("font-label text-label-md", complianceTone(p))}>{p.complianceRate}%</span>
      ),
    },
    {
      key: "lastScan",
      header: "Last scan",
      align: "right",
      className: "min-w-28",
      cell: (p) => <span className="font-body text-body-sm text-on-surface-variant">{formatDate(p.lastScanOn)}</span>,
    },
    {
      key: "status",
      header: "Status",
      className: "min-w-28",
      cell: (p) => <PartnerStatusBadge status={p.status} />,
    },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      cell: (p) => {
        const isPaused = p.status === "paused";
        const isArchived = p.status === "archived";
        return (
          <div className="inline-flex items-center gap-1">
            <Link
              href={`/partners/${p.id}`}
              title="View partner"
              aria-label={`View ${p.name}`}
              className={cn(ROW_ACTION_BASE, "hover:text-accent")}
            >
              <Icon name="visibility" className="text-title-md" />
            </Link>
            <Link
              href={`/partners/${p.id}/edit`}
              title="Edit partner"
              aria-label={`Edit ${p.name}`}
              className={cn(ROW_ACTION_BASE, "hover:text-on-surface")}
            >
              <Icon name="edit" className="text-title-md" />
            </Link>
            <button
              type="button"
              title="Run scan"
              aria-label={`Run scan for ${p.name}`}
              onClick={() => showToast(`Scan queued for ${p.name}`)}
              className={cn(ROW_ACTION_BASE, "hover:text-accent")}
            >
              <Icon name="radar" className="text-title-md" />
            </button>
            <button
              type="button"
              disabled={isArchived}
              title={
                isArchived
                  ? "Monitoring inactive for archived partner"
                  : isPaused
                    ? "Resume monitoring"
                    : "Pause monitoring"
              }
              aria-label={isPaused ? `Resume ${p.name}` : `Pause ${p.name}`}
              onClick={() => toggleMonitoring(p)}
              className={cn(
                ROW_ACTION_BASE,
                isPaused ? "hover:text-status-green-text" : "hover:text-status-amber-text",
              )}
            >
              <Icon name={isPaused ? "play_circle" : "pause_circle"} className="text-title-md" />
            </button>
          </div>
        );
      },
    },
  ];

  const showingFrom = filtered.length === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(startIndex + PAGE_SIZE, filtered.length);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <h2 className="font-headline text-headline-lg text-on-surface">Partner organisations</h2>
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {partners.length} partner {partners.length === 1 ? "institution" : "institutions"} registered across{" "}
            {countries.length} {countries.length === 1 ? "country" : "countries"}
          </p>
        </div>
        <Link href="/partners/new" className={PRIMARY_LINK_CLASS}>
          <Icon name="add" className="text-title-md" />
          <span>Add partner</span>
        </Link>
      </div>

      {partners.length === 0 ? (
        <section aria-label="Empty partner directory">
          <EmptyState
            icon="domain_add"
            title="No partner organisations added yet"
            description="Add your first partner institution and website URL to begin monitoring advertised courses, fees, and Northbridge University branding."
            actions={
              <Link href="/partners/new" className={PRIMARY_LINK_CLASS}>
                <Icon name="add" className="text-title-md" />
                <span>Add your first partner</span>
              </Link>
            }
          />
        </section>
      ) : (
        <section aria-label="Partner directory">
          <DataTable
            caption="Partner organisations directory"
            columns={columns}
            rows={pageRows}
            rowKey={(p) => p.id}
            toolbar={
              <>
                <SearchInput
                  label="Search partners"
                  placeholder="Search partner name or website..."
                  className="min-w-64 max-w-sm flex-1"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <Select
                    label="Filter by status"
                    value={statusFilter}
                    onChange={(e) => {
                      setStatusFilter(e.target.value as StatusFilter);
                      setPage(1);
                    }}
                  >
                    <option value="all">Status: All</option>
                    <option value="active">Active</option>
                    <option value="paused">Paused</option>
                    <option value="archived">Archived</option>
                  </Select>

                  <Select
                    label="Filter by country"
                    value={countryFilter}
                    onChange={(e) => {
                      setCountryFilter(e.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="all">Country: All</option>
                    {countries.map((country) => (
                      <option key={country} value={country}>
                        {country}
                      </option>
                    ))}
                  </Select>

                  <Select
                    label="Filter by compliance level"
                    value={complianceFilter}
                    onChange={(e) => {
                      setComplianceFilter(e.target.value as ComplianceFilter);
                      setPage(1);
                    }}
                  >
                    <option value="all">Compliance: All</option>
                    <option value="high">Compliant (90%+)</option>
                    <option value="medium">Needs review (75–89%)</option>
                    <option value="low">At risk (&lt;75%)</option>
                  </Select>
                </div>
              </>
            }
            emptyState={
              <div className="flex flex-col items-center gap-3 py-6 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary-container text-primary">
                  <Icon name="search_off" className="text-headline-lg" />
                </div>
                <div className="flex max-w-md flex-col gap-1">
                  <h3 className="font-title text-title-md text-on-surface">No partner organisations match these filters</h3>
                  <p className="text-pretty font-body text-body-sm text-on-surface-variant">
                    Try adjusting your search query or clearing the active status, country, or compliance filters.
                  </p>
                </div>
                <Button variant="secondary" onClick={resetFilters}>
                  Reset filters
                </Button>
              </div>
            }
            footer={
              <>
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  {filtered.length === 0
                    ? "Showing 0 partners"
                    : `Showing ${showingFrom}–${showingTo} of ${filtered.length} ${filtered.length === 1 ? "partner" : "partners"}`}
                </span>
                <Pagination page={safePage} pageCount={pageCount} onPageChange={setPage} />
              </>
            }
          />
        </section>
      )}
    </>
  );
}
