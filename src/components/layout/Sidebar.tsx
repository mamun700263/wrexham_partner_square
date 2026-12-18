"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants/nav";
import { cn } from "@/lib/utils/cn";
import { Icon } from "@/components/ui/Icon";
import { CountBadge } from "@/components/ui/Badge";

type SidebarProps = {
  /** Open-issue count shown next to "Issues". Comes from the API later. */
  openIssueCount?: number;
};

export function Sidebar({ openIssueCount }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 flex h-dvh w-60 shrink-0 flex-col justify-between border-r border-outline-variant bg-surface-container-lowest">
      <div className="flex flex-col">
        <div className="flex h-16 items-center gap-3 border-b border-outline-variant px-4">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm bg-primary text-on-primary">
            <Icon name="account_balance" className="text-headline-md" />
          </div>
          <div className="min-w-0">
            <p className="font-title text-title-md leading-tight text-primary">Northbridge</p>
            <p className="font-label text-label-sm leading-tight text-on-surface-variant">Partner Compliance</p>
          </div>
        </div>

        <nav aria-label="Main navigation" className="flex flex-col gap-1 p-3">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-sm px-3 py-2 transition-colors duration-state-change",
                  active
                    ? "bg-accent-container text-on-accent-container"
                    : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface",
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon name={item.icon} className="text-headline-md" />
                  <span className="font-label text-label-lg">{item.label}</span>
                </span>
                {item.href === "/issues" && openIssueCount ? <CountBadge count={openIssueCount} /> : null}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-outline-variant p-4">
        <p className="font-label text-label-md text-on-surface">Northbridge University</p>
        <p className="font-body text-body-sm text-on-surface-variant">Partnerships Office</p>
      </div>
    </aside>
  );
}
