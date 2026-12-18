import { cn } from "@/lib/utils/cn";

type PaginationProps = {
  page: number; // 1-based
  pageCount: number;
  onPageChange: (page: number) => void;
};

const base =
  "inline-flex items-center justify-center rounded-md border border-outline-variant px-2.5 py-1 font-label text-label-md";

export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);
  return (
    <nav aria-label="Pagination" className="flex items-center gap-1">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={cn(base, "text-on-surface hover:bg-surface-container-low disabled:cursor-not-allowed disabled:bg-surface-container-low disabled:text-on-surface-variant")}
      >
        Previous
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          aria-current={p === page ? "page" : undefined}
          onClick={() => onPageChange(p)}
          className={cn(base, "tabular-nums", p === page ? "bg-primary text-on-primary" : "text-on-surface hover:bg-surface-container-low")}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        disabled={page >= pageCount}
        onClick={() => onPageChange(page + 1)}
        className={cn(base, "text-on-surface hover:bg-surface-container-low disabled:cursor-not-allowed disabled:bg-surface-container-low disabled:text-on-surface-variant")}
      >
        Next
      </button>
    </nav>
  );
}
