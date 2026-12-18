"use client";

import { useState } from "react";
import { DataTable, type Column } from "@/components/data-table/DataTable";
import { Pagination } from "@/components/data-table/Pagination";
import { Button } from "@/components/ui/Button";
import { Drawer, Modal } from "@/components/ui/Dialog";
import { IssueStatusBadge, SeverityBadge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { SearchInput } from "@/components/ui/SearchInput";
import { Tabs } from "@/components/ui/Tabs";
import { useToast } from "@/components/ui/Toast";
import { formatDate } from "@/lib/utils/format";
import type { Issue } from "@/types";

const TABS = [
  { id: "issues", label: "Active discrepancies" },
  { id: "empty", label: "Empty state sample" },
];

/** Demo of tabs + table + drawer + modal + toast working together, using sample data. */
export function AttentionTable({ issues }: { issues: Issue[] }) {
  const { showToast } = useToast();
  const [tab, setTab] = useState("issues");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Issue | null>(null);
  const [followUpFor, setFollowUpFor] = useState<Issue | null>(null);

  const rows = issues.filter((i) =>
    `${i.partnerName} ${i.summary}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const columns: Column<Issue>[] = [
    {
      key: "partner",
      header: "Partner organisation",
      className: "min-w-56",
      cell: (i) => <span className="font-title text-title-md text-on-surface">{i.partnerName}</span>,
    },
    {
      key: "summary",
      header: "Discrepancy",
      cell: (i) => <span className="font-body text-body-sm text-on-surface-variant">{i.summary}</span>,
    },
    { key: "severity", header: "Severity", className: "min-w-36", cell: (i) => <SeverityBadge severity={i.severity} /> },
    { key: "status", header: "Status", className: "min-w-36", cell: (i) => <IssueStatusBadge status={i.status} /> },
    {
      key: "detected",
      header: "Detected",
      align: "right",
      className: "min-w-28",
      cell: (i) => <span className="font-body text-body-sm text-on-surface-variant">{formatDate(i.detectedOn)}</span>,
    },
    {
      key: "action",
      header: "Action",
      align: "right",
      cell: (i) => (
        <Button variant="ghost" className="border border-outline-variant px-2.5 py-1 text-label-md" onClick={() => setSelected(i)}>
          Inspect
        </Button>
      ),
    },
  ];

  return (
    <section aria-label="Discrepancies" className="flex flex-col gap-gutter-md">
      <Tabs label="Issue queue views" tabs={TABS} activeId={tab} onChange={setTab} />

      <div role="tabpanel">
        {tab === "issues" ? (
          <DataTable
            caption="Active discrepancies"
            columns={columns}
            rows={rows}
            rowKey={(i) => i.id}
            toolbar={
              <SearchInput
                label="Filter partner or discrepancy"
                placeholder="Filter partner or discrepancy..."
                className="min-w-64 max-w-sm flex-1"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            }
            footer={
              <>
                <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                  Showing {rows.length} of {issues.length} discrepancies
                </span>
                <Pagination page={page} pageCount={1} onPageChange={setPage} />
              </>
            }
          />
        ) : (
          <EmptyState
            title="No discrepancies match these filters"
            description="All scanned partner pages currently match Northbridge University approved course, fee, and branding records."
            actions={
              <>
                <Button variant="secondary" onClick={() => setTab("issues")}>
                  Reset filters
                </Button>
                <Button onClick={() => showToast("Manual compliance scan queued")}>Run manual scan</Button>
              </>
            }
          />
        )}
      </div>

      <Drawer
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.partnerName ?? ""}
        description={selected ? `${selected.courseTitle} · ${selected.category}` : undefined}
        footer={
          <Button
            onClick={() => {
              setFollowUpFor(selected);
              setSelected(null);
            }}
          >
            Log follow-up
          </Button>
        }
      >
        {selected && (
          <>
            <div className="flex items-center gap-2">
              <SeverityBadge severity={selected.severity} />
              <IssueStatusBadge status={selected.status} />
            </div>
            <div className="flex flex-col gap-2 rounded-md border border-outline-variant bg-surface p-4">
              <p className="font-label text-label-md text-on-surface-variant">
                Partner website copy (detected {formatDate(selected.detectedOn)})
              </p>
              <p className="font-body text-body-md text-status-red-text">&ldquo;{selected.foundText}&rdquo;</p>
            </div>
            <div className="flex flex-col gap-2 rounded-md border border-status-green-border bg-status-green-bg p-4">
              <p className="font-label text-label-md text-status-green-text">Northbridge University approved record</p>
              <p className="font-body text-body-md text-on-surface">&ldquo;{selected.approvedText}&rdquo;</p>
            </div>
          </>
        )}
      </Drawer>

      <Modal
        open={followUpFor !== null}
        onClose={() => setFollowUpFor(null)}
        title="Log partner follow-up"
        description="Record outreach sent to the partner's academic registry contact."
        footer={
          <>
            <Button variant="secondary" onClick={() => setFollowUpFor(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                showToast(`Follow-up logged for ${followUpFor?.partnerName}`);
                setFollowUpFor(null);
              }}
            >
              Save follow-up
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-1.5">
          <label htmlFor="followup-notes" className="font-label text-label-md text-on-surface">
            Outreach summary
          </label>
          <textarea
            id="followup-notes"
            rows={3}
            placeholder="Emailed the registrar requesting a fee table update by 08 Dec 2026..."
            className="w-full rounded-md border border-outline-variant bg-surface font-body text-body-sm text-on-surface focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none"
          />
        </div>
      </Modal>
    </section>
  );
}
