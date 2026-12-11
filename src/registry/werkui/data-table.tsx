"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type DataTableColumn<T> = {
  /** Unique key of the column. */
  key: string;
  header: React.ReactNode;
  /** Renders the cell for a row. */
  cell: (row: T) => React.ReactNode;
  align?: "left" | "right";
  /** Hide this column below a breakpoint, to keep phones readable. */
  hideBelow?: "sm" | "md" | "lg";
  className?: string;
};

export type DataTableProps<T> = Omit<React.ComponentProps<"div">, "title"> & {
  columns: DataTableColumn<T>[];
  rows: T[];
  /** Stable id of a row. */
  getRowId: (row: T) => string;
  /** Adds a checkbox column. */
  selectable?: boolean;
  /** Called with the selected row ids. */
  onSelectionChange?: (ids: string[]) => void;
  /** Card title above the table. */
  title?: React.ReactNode;
  /** Slot at the top right, e.g. a filter. */
  action?: React.ReactNode;
  /** Accessible name of the table. Defaults to the title when it is a string. */
  caption?: string;
  /** Shown when there are no rows. */
  empty?: React.ReactNode;
  /** Area under the table, e.g. pagination. */
  footer?: React.ReactNode;
};

const hide = { sm: "max-sm:hidden", md: "max-md:hidden", lg: "max-lg:hidden" } as const;

function Checkbox({ indeterminate, ...props }: React.ComponentProps<"input"> & { indeterminate?: boolean }) {
  const ref = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = Boolean(indeterminate);
  }, [indeterminate]);
  return (
    <input
      ref={ref}
      type="checkbox"
      className="size-4 cursor-pointer rounded border-border accent-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      {...props}
    />
  );
}

/** A table in a card, with optional row selection and columns that hide on small screens. */
export function DataTable<T>({
  columns,
  rows,
  getRowId,
  selectable,
  onSelectionChange,
  title,
  action,
  caption,
  empty = "No results.",
  footer,
  className,
  ...props
}: DataTableProps<T>) {
  const [selected, setSelected] = React.useState<Set<string>>(() => new Set());
  const ids = rows.map(getRowId);
  const all = ids.length > 0 && ids.every((id) => selected.has(id));
  const some = !all && ids.some((id) => selected.has(id));

  const update = (next: Set<string>) => {
    setSelected(next);
    onSelectionChange?.([...next]);
  };

  return (
    <div className={cn("min-w-0 rounded-xl border bg-card text-card-foreground shadow-sm", className)} {...props}>
      {title || action ? (
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 px-5 pt-5 pb-3">
          <h3 className="text-base font-medium">{title}</h3>
          {action}
        </div>
      ) : null}
      <div className="min-w-0 overflow-x-auto">
        <table className="w-full min-w-max text-sm">
          <caption className="sr-only">{caption ?? (typeof title === "string" ? title : "Table")}</caption>
          <thead>
            <tr className="border-b text-xs text-muted-foreground">
              {selectable ? (
                <th scope="col" className="w-10 py-3 pl-5">
                  <Checkbox
                    aria-label="Select all rows"
                    checked={all}
                    indeterminate={some}
                    onChange={() => update(all ? new Set() : new Set(ids))}
                  />
                </th>
              ) : null}
              {columns.map((c, i) => (
                <th
                  key={c.key}
                  scope="col"
                  className={cn(
                    "px-3 py-3 font-medium whitespace-nowrap",
                    c.align === "right" ? "text-right" : "text-left",
                    !selectable && i === 0 && "pl-5",
                    i === columns.length - 1 && "pr-5",
                    c.hideBelow && hide[c.hideBelow],
                    c.className,
                  )}
                >
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="px-5 py-10 text-center text-muted-foreground">
                  {empty}
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const id = getRowId(row);
                const isSelected = selected.has(id);
                return (
                  <tr
                    key={id}
                    data-state={isSelected ? "selected" : undefined}
                    className="border-b transition-colors last:border-0 hover:bg-muted/40 data-[state=selected]:bg-muted/60"
                  >
                    {selectable ? (
                      <td className="py-3 pl-5">
                        <Checkbox
                          aria-label={`Select row ${id}`}
                          checked={isSelected}
                          onChange={() => {
                            const next = new Set(selected);
                            if (isSelected) next.delete(id);
                            else next.add(id);
                            update(next);
                          }}
                        />
                      </td>
                    ) : null}
                    {columns.map((c, i) => (
                      <td
                        key={c.key}
                        className={cn(
                          "px-3 py-3 whitespace-nowrap",
                          c.align === "right" ? "text-right tabular-nums" : "text-left",
                          !selectable && i === 0 && "pl-5",
                          i === columns.length - 1 && "pr-5",
                          c.hideBelow && hide[c.hideBelow],
                          c.className,
                        )}
                      >
                        {c.cell(row)}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      {footer ? <div className="border-t px-5 py-3">{footer}</div> : null}
    </div>
  );
}

export type StatusBadgeProps = React.ComponentProps<"span"> & {
  tone?: "success" | "warning" | "destructive" | "neutral";
};

const tones = {
  success: "border-success/30 bg-success/10 text-success",
  warning: "border-warning/30 bg-warning/10 text-warning",
  destructive: "border-destructive/30 bg-destructive/10 text-destructive",
  neutral: "border-border bg-muted text-muted-foreground",
} as const;

/** Small coloured label for a row status, e.g. Paid, Pending, Cancelled. */
export function StatusBadge({ tone = "neutral", className, ...props }: StatusBadgeProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium", tones[tone], className)}
      {...props}
    />
  );
}
