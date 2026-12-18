import { cn } from "@/lib/utils/cn";

export type Column<T> = {
  key: string;
  header: string;
  /** Renders the cell. */
  cell: (row: T) => React.ReactNode;
  align?: "left" | "right";
  className?: string;
};

type DataTableProps<T> = {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Search and filters, shown above the table. */
  toolbar?: React.ReactNode;
  /** Pagination or row count, shown below the table. */
  footer?: React.ReactNode;
  /** Rendered inside the table body area when rows is empty. */
  emptyState?: React.ReactNode;
  /** Describes the table for screen readers. */
  caption: string;
};

/**
 * Presentational table matching the design system's "table-interactive".
 * Sorting, filtering and paging state belong to the page that uses it.
 */
export function DataTable<T>({ columns, rows, rowKey, toolbar, footer, emptyState, caption }: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-md border border-outline-variant bg-surface-container-lowest shadow-sm">
      {toolbar && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant p-gutter-md">
          {toolbar}
        </div>
      )}
      {rows.length === 0 && emptyState ? (
        <div className="p-gutter-xl">{emptyState}</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{caption}</caption>
            <thead className="border-b border-outline-variant bg-surface-container-low">
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    className={cn(
                      "px-4 py-3 font-label text-label-md text-on-surface-variant",
                      col.align === "right" && "text-right",
                      col.className,
                    )}
                  >
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {rows.map((row) => (
                <tr key={rowKey(row)} className="transition-colors duration-state-change hover:bg-surface">
                  {columns.map((col) => (
                    <td key={col.key} className={cn("px-4 py-3", col.align === "right" && "text-right tabular-nums")}>
                      {col.cell(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {footer && (
        <div className="flex items-center justify-between gap-4 border-t border-outline-variant px-4 py-3">{footer}</div>
      )}
    </div>
  );
}
