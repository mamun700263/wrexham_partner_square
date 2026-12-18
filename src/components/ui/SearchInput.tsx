import { cn } from "@/lib/utils/cn";
import { Icon } from "./Icon";

type SearchInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  /** Accessible name; the placeholder is not enough. */
  label: string;
};

export function SearchInput({ label, className, ...props }: SearchInputProps) {
  return (
    <div className={cn("relative", className)}>
      <Icon
        name="search"
        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-title-md text-outline"
      />
      <input
        type="search"
        aria-label={label}
        className="w-full rounded-md border border-outline-variant bg-surface py-1.5 pr-3 pl-9 font-body text-body-sm text-on-surface placeholder:text-outline focus:border-accent focus:ring-1 focus:ring-accent focus:outline-none"
        {...props}
      />
    </div>
  );
}
