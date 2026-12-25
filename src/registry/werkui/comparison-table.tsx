import * as React from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ComparisonRow {
  /** What is compared, e.g. "Dark mode". */
  feature: React.ReactNode;
  /** The answer for the alternative. */
  other: React.ReactNode;
  /** The answer for your product. */
  ours: React.ReactNode;
}

export interface ComparisonTableProps extends React.ComponentProps<"div"> {
  rows: ComparisonRow[];
  /** Column heading of the alternative. */
  otherLabel: React.ReactNode;
  /** Column heading of your product. */
  oursLabel: React.ReactNode;
  featureLabel?: React.ReactNode;
  /** Accessible name of the table. */
  caption: string;
}

const cell = "border-b px-4 py-4 text-left align-top group-last/row:border-b-0 sm:px-6";

/** Three solid columns: what is compared, the alternative, and your product in the brand colour. */
export function ComparisonTable({
  rows,
  otherLabel,
  oursLabel,
  featureLabel = "Feature",
  caption,
  className,
  ...props
}: ComparisonTableProps) {
  // Roles are set by hand because the phone layout turns the rows into grids, which drops table semantics.
  return (
    <div className={cn("w-full overflow-hidden rounded-3xl border bg-card", className)} {...props}>
      <table role="table" className="w-full table-fixed border-separate border-spacing-0 text-sm max-sm:block sm:text-base">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="max-sm:block">
          <tr role="row" className="text-lg max-sm:grid max-sm:grid-cols-2">
            <th role="columnheader" scope="col" className="px-6 pb-8 pt-6 text-left font-semibold max-sm:sr-only">
              {featureLabel}
            </th>
            <th role="columnheader" scope="col" className="bg-muted px-4 pb-6 pt-6 text-left font-semibold sm:px-6 sm:pb-8">
              {otherLabel}
            </th>
            <th role="columnheader" scope="col" className="bg-primary px-4 pb-6 pt-6 text-left font-semibold text-primary-foreground sm:px-6 sm:pb-8">
              {oursLabel}
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:block">
          {rows.map((row, i) => (
            <tr key={i} role="row" className="group/row max-sm:grid max-sm:grid-cols-2">
              <th role="rowheader" scope="row" className={cn(cell, "font-medium max-sm:col-span-2 max-sm:border-b-0 max-sm:pb-3")}>
                {row.feature}
              </th>
              <td role="cell" className={cn(cell, "bg-muted text-muted-foreground")}>
                <span className="flex items-start gap-2.5">
                  <X aria-hidden className="mt-0.5 size-4 shrink-0 sm:mt-1" />
                  <span className="min-w-0">{row.other}</span>
                </span>
              </td>
              <td role="cell" className={cn(cell, "border-primary-foreground/20 bg-primary text-primary-foreground")}>
                <span className="flex items-start gap-2.5">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 sm:mt-1" />
                  <span className="min-w-0">{row.ours}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
