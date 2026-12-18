import { Icon } from "./Icon";
import { StatusBadge } from "./Badge";
import type { Tone } from "@/lib/constants/status";

type StatCardProps = {
  title: string;
  value: string | number;
  icon: string;
  /** Tailwind text colour class for the icon, e.g. "text-primary". */
  iconClassName?: string;
  badge?: { label: string; tone: Tone };
  caption?: string;
};

export function StatCard({ title, value, icon, iconClassName = "text-primary", badge, caption }: StatCardProps) {
  return (
    <article className="flex h-full flex-col justify-between gap-3 rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md shadow-sm">
      <header className="flex items-center justify-between gap-2">
        <h3 className="font-label text-label-md text-on-surface-variant">{title}</h3>
        <Icon name={icon} className={`text-headline-md ${iconClassName}`} />
      </header>
      <div className="flex items-baseline justify-between gap-2">
        <p className="font-display text-display-md tabular-nums text-on-surface">{value}</p>
        {badge && <StatusBadge tone={badge.tone} label={badge.label} />}
      </div>
      {caption && <p className="font-body text-body-sm text-on-surface-variant tabular-nums">{caption}</p>}
    </article>
  );
}
