import { StatCard } from "@/components/ui/StatCard";
import { AttentionTable } from "@/features/dashboard/AttentionTable";
import { MOCK_ISSUES } from "@/mocks/issues";

export const metadata = { title: "Dashboard | Wrexham Partner Square" };

/**
 * Starter dashboard using the shared components and sample data.
 * Build the full Stitch dashboard (charts, ranking, activity feed) on top of this.
 */
export default function DashboardPage() {
  return (
    <>
      <div className="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-3">
        <StatCard
          title="Monitored partner sites"
          value={24}
          icon="domain"
          badge={{ label: "19 compliant", tone: "green" }}
          caption="Last full sweep: 03 Dec 2026"
        />
        <StatCard
          title="Open discrepancies"
          value={14}
          icon="gpp_maybe"
          iconClassName="text-status-red-text"
          badge={{ label: "4 overdue", tone: "red" }}
          caption="Fees, course titles, and crest usage"
        />
        <StatCard
          title="Pending follow-ups"
          value={6}
          icon="schedule"
          iconClassName="text-status-amber-text"
          badge={{ label: "3 due soon", tone: "amber" }}
          caption="Awaiting partner registry confirmation"
        />
      </div>
      <AttentionTable issues={MOCK_ISSUES} />
    </>
  );
}
