export type NavItem = {
  label: string;
  href: string;
  icon: string; // Material Symbols name
};

/** Sidebar navigation, in the order set by the design system. */
export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { label: "Partners", href: "/partners", icon: "domain" },
  { label: "Approved Information", href: "/approved-information", icon: "verified" },
  { label: "Monitoring Rules", href: "/monitoring-rules", icon: "rule" },
  { label: "Scans", href: "/scans", icon: "radar" },
  { label: "Issues", href: "/issues", icon: "error" },
  { label: "Follow-ups", href: "/follow-ups", icon: "assignment_turned_in" },
  { label: "Reports", href: "/reports", icon: "bar_chart" },
  { label: "Settings", href: "/settings", icon: "settings" },
];
