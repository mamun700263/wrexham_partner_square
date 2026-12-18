"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants/nav";
import { findPartnerById } from "@/mocks/partners";
import { Icon } from "@/components/ui/Icon";
import { CountBadge } from "@/components/ui/Badge";
import { SearchInput } from "@/components/ui/SearchInput";
import { useToast } from "@/components/ui/Toast";

type TopbarProps = {
  /** Replace with the signed-in user from the auth session. */
  user?: { name: string; role: string };
  unreadCount?: number;
};

type Breadcrumb = {
  parentLabel: string;
  parentHref: string;
  currentLabel: string;
};

const DEFAULT_USER = { name: "Hannah Vance", role: "Partnerships Lead" };

function resolveBreadcrumb(pathname: string): Breadcrumb | null {
  if (pathname === "/partners/new") {
    return { parentLabel: "Partners", parentHref: "/partners", currentLabel: "Add partner" };
  }
  const editMatch = pathname.match(/^\/partners\/([^/]+)\/edit$/);
  if (editMatch) {
    const partner = findPartnerById(editMatch[1]);
    return {
      parentLabel: partner ? partner.name : "Partners",
      parentHref: partner ? `/partners/${partner.id}` : "/partners",
      currentLabel: "Edit partner",
    };
  }
  const detailMatch = pathname.match(/^\/partners\/([^/]+)$/);
  if (detailMatch) {
    const partner = findPartnerById(detailMatch[1]);
    return {
      parentLabel: "Partners",
      parentHref: "/partners",
      currentLabel: partner ? partner.name : "Partner detail",
    };
  }
  if (/^\/issues\/[^/]+$/.test(pathname)) {
    return { parentLabel: "Issues", parentHref: "/issues", currentLabel: "Issue detail" };
  }
  return null;
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Topbar({ user = DEFAULT_USER, unreadCount = 0 }: TopbarProps) {
  const pathname = usePathname();
  const { showToast } = useToast();
  const current = NAV_ITEMS.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
  const breadcrumb = resolveBreadcrumb(pathname);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-outline-variant bg-surface-container-lowest px-gutter-lg">
      {breadcrumb ? (
        <div className="flex min-w-0 items-center gap-2">
          <Link
            href={breadcrumb.parentHref}
            className="inline-flex shrink-0 items-center gap-1 font-label text-label-md text-on-surface-variant transition-colors duration-state-change hover:text-on-surface"
          >
            <Icon name="arrow_back" className="text-title-md" />
            {breadcrumb.parentLabel}
          </Link>
          <span className="text-outline" aria-hidden="true">
            /
          </span>
          <h1 className="min-w-0 truncate font-headline text-headline-md text-on-surface">
            {breadcrumb.currentLabel}
          </h1>
        </div>
      ) : (
        <h1 className="min-w-0 truncate font-headline text-headline-md text-on-surface">
          {current?.label ?? "Wrexham Partner Square"}
        </h1>
      )}

      <div className="flex items-center gap-4">
        <SearchInput label="Global search" placeholder="Search partners, courses, issues..." className="w-72" />

        <button
          type="button"
          aria-label={`Notifications, ${unreadCount} unread`}
          onClick={() => showToast(`${unreadCount} unread compliance alerts`)}
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-outline-variant bg-surface-container-lowest text-on-surface-variant transition-colors duration-state-change hover:bg-surface-container-low hover:text-on-surface"
        >
          <Icon name="notifications" className="text-headline-md" />
          {unreadCount > 0 && <CountBadge count={unreadCount} className="absolute -top-1.5 -right-1.5" />}
        </button>

        <button
          type="button"
          className="inline-flex items-center gap-2.5 rounded-md border border-outline-variant bg-surface-container-lowest py-1 pr-2.5 pl-2 transition-colors duration-state-change hover:bg-surface-container-low"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary font-label text-label-md text-on-primary">
            {initials(user.name)}
          </span>
          <span className="text-left">
            <span className="block font-label text-label-md leading-tight text-on-surface">{user.name}</span>
            <span className="block font-body text-body-sm leading-tight text-on-surface-variant">{user.role}</span>
          </span>
          <Icon name="expand_more" className="text-title-md text-on-surface-variant" />
        </button>
      </div>
    </header>
  );
}
