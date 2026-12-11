"use client";

import { DataTable, StatusBadge, type DataTableColumn } from "@/registry/werkui/data-table";
import { Select } from "@/registry/werkui/select";

type Order = { id: string; date: string; customer: string; status: "Paid" | "Pending" | "Refunded"; total: number };

const orders: Order[] = [
  { id: "#1532", date: "Dec 30, 10:06 AM", customer: "Ava Chen", status: "Paid", total: 329.4 },
  { id: "#1531", date: "Dec 29, 2:59 AM", customer: "Noah Patel", status: "Pending", total: 117.24 },
  { id: "#1530", date: "Dec 29, 12:54 AM", customer: "Mia Lopez", status: "Pending", total: 52.16 },
  { id: "#1529", date: "Dec 28, 2:32 PM", customer: "Leo Brown", status: "Paid", total: 350.52 },
  { id: "#1528", date: "Dec 27, 2:20 PM", customer: "Zoe Kim", status: "Refunded", total: 246.78 },
];

const tone = { Paid: "success", Pending: "warning", Refunded: "destructive" } as const;

const columns: DataTableColumn<Order>[] = [
  { key: "id", header: "Order", cell: (o) => <span className="font-medium">{o.id}</span> },
  { key: "date", header: "Date", cell: (o) => <span className="text-muted-foreground">{o.date}</span>, hideBelow: "sm" },
  { key: "customer", header: "Customer", cell: (o) => o.customer, hideBelow: "md" },
  { key: "status", header: "Status", cell: (o) => <StatusBadge tone={tone[o.status]}>{o.status}</StatusBadge> },
  { key: "total", header: "Total", align: "right", cell: (o) => `$${o.total.toFixed(2)}` },
];

export default function DataTableDemo() {
  return (
    <DataTable
      className="w-full max-w-3xl"
      title="Recent orders"
      action={
        <Select aria-label="Month" size="sm" defaultValue="dec">
          <option value="dec">Dec 2026</option>
          <option value="nov">Nov 2026</option>
        </Select>
      }
      columns={columns}
      rows={orders}
      getRowId={(o) => o.id}
      selectable
    />
  );
}
