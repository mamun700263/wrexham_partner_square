import { cn } from "@/lib/utils/cn";

type IconProps = {
  /** Material Symbols name, e.g. "dashboard". Browse at fonts.google.com/icons */
  name: string;
  className?: string;
};

/** Decorative icon. Put a text label or aria-label on the parent control. */
export function Icon({ name, className }: IconProps) {
  return (
    <span className={cn("material-symbols-outlined", className)} aria-hidden="true">
      {name}
    </span>
  );
}
