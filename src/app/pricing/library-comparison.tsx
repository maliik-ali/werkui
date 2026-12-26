"use client";

import { Check, Minus } from "lucide-react";
import { compareRows, libraries, type CompareCell, type CompareRow } from "@/lib/compare";
import { cn } from "@/lib/utils";
import { DataTable, type DataTableColumn } from "@/registry/werkui/data-table";

function Cell({ cell, ours }: { cell: CompareCell; ours: boolean }) {
  return (
    <span className="flex w-36 items-start gap-2 whitespace-normal lg:w-40">
      {cell.status === "yes" && <Check aria-label="Yes" className="mt-0.5 size-4 shrink-0 text-primary-text" />}
      {cell.status === "no" && <Minus aria-label="No" className="mt-0.5 size-4 shrink-0 text-muted-foreground" />}
      <span className={cn("min-w-0", ours ? "font-medium" : "text-muted-foreground")}>{cell.text}</span>
    </span>
  );
}

const columns: DataTableColumn<CompareRow>[] = [
  {
    key: "feature",
    header: <span className="sr-only">Feature</span>,
    // Stays in view while the libraries scroll sideways on small screens.
    className: "sticky left-0 z-10 bg-card py-4 align-top",
    cell: (row) => <span className="block w-24 whitespace-normal font-medium sm:w-40">{row.feature}</span>,
  },
  ...libraries.map(({ key, name }): DataTableColumn<CompareRow> => ({
    key,
    header: <span className={cn("text-sm", key === "werkui" ? "font-semibold text-primary-text" : "text-foreground")}>{name}</span>,
    className: cn("py-4 align-top", key === "werkui" && "bg-primary/5"),
    cell: (row) => <Cell cell={row[key]} ours={key === "werkui"} />,
  })),
];

/** The rows live in a client file because the table takes render functions. */
export function LibraryComparison() {
  return (
    <DataTable
      columns={columns}
      rows={compareRows}
      getRowId={(row) => row.feature}
      caption="WerkUI compared with Untitled UI, HeroUI, Magic UI and Kokonut UI"
      className="overflow-hidden rounded-3xl"
    />
  );
}
