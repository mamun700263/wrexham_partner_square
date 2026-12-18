import { cn } from "@/lib/utils/cn";
import { Icon } from "./Icon";

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  /** Accessible name when no visible <label> is paired with the select. */
  label: string;
};

/** Styled filter/form select matching Wrexham Partner Square inputs. */
export function Select({ label, className, children, ...props }: SelectProps) {
  return (
    <div className={cn("relative inline-flex items-center", className)}>
      <select
        aria-label={label}
        className="w-full appearance-none rounded-md border border-outline-variant bg-surface-container-lowest py-1.5 pr-8 pl-3 font-label text-label-md text-on-surface transition-colors duration-state-change hover:border-surface-container-high focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none"
        {...props}
      >
        {children}
      </select>
      <Icon
        name="expand_more"
        className="pointer-events-none absolute right-2 text-title-md text-on-surface-variant"
      />
    </div>
  );
}
