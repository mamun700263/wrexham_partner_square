import { cn } from "@/lib/utils/cn";
import { Icon } from "./Icon";

type Variant = "primary" | "secondary" | "ghost";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  /** Material Symbols name shown before the label. */
  icon?: string;
};

const VARIANTS: Record<Variant, string> = {
  primary: "bg-accent text-on-accent shadow-sm hover:bg-primary",
  secondary:
    "border border-outline-variant bg-surface-container-lowest text-on-surface shadow-sm hover:bg-surface-container-low",
  ghost: "text-accent hover:bg-accent-container",
};

export function Button({
  variant = "primary",
  icon,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 font-label text-label-lg transition-colors duration-state-change ease-state-change",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50",
        VARIANTS[variant],
        className,
      )}
      {...props}
    >
      {icon && <Icon name={icon} className="text-headline-md" />}
      {children}
    </button>
  );
}

type IconButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: string;
  /** Required: icon-only buttons need an accessible name. */
  label: string;
};

export function IconButton({ icon, label, className, type = "button", ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-md text-on-surface-variant transition-colors duration-state-change hover:bg-surface-container-low hover:text-on-surface",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        className,
      )}
      {...props}
    >
      <Icon name={icon} className="text-headline-md" />
    </button>
  );
}
