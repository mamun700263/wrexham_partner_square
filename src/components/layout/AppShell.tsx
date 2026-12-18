import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { ToastProvider } from "@/components/ui/Toast";

/** Sidebar + sticky top bar + content area, shared by every signed-in page. */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <div className="flex min-h-dvh bg-surface">
        {/* Counts are hard-coded until the API provides them. */}
        <Sidebar openIssueCount={14} />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar unreadCount={3} />
          <main className="flex flex-1 flex-col gap-gutter-lg p-gutter-lg pb-24">{children}</main>
        </div>
      </div>
    </ToastProvider>
  );
}
