"use client";

import { Download, House, Package, ShoppingBag, Tag, Truck, Users } from "lucide-react";
import { Avatar } from "@/registry/werkui/avatar";
import { DataTable, StatusBadge, type DataTableColumn } from "@/registry/werkui/data-table";
import { MetricCard, MetricCardGrid } from "@/registry/werkui/metric-card";
import { PageHeader } from "@/registry/werkui/page-header";
import { Select } from "@/registry/werkui/select";
import { SidebarTrigger } from "@/registry/werkui/sidebar";
import { AppShell } from "./app-shell";
import { smallOutline } from "./ui";

const tone = { Paid: "success", Pending: "warning", Refunded: "destructive" } as const;
type Order = { id: string; customer: string; items: number; date: string; status: keyof typeof tone; total: string };

const orders: Order[] = [
  { id: "#2048", customer: "Ava Chen", items: 3, date: "Dec 24, 10:06", status: "Paid", total: "$329.40" },
  { id: "#2047", customer: "Noah Patel", items: 1, date: "Dec 24, 09:41", status: "Pending", total: "$117.24" },
  { id: "#2046", customer: "Mia Lopez", items: 2, date: "Dec 23, 18:54", status: "Paid", total: "$52.16" },
  { id: "#2045", customer: "Leo Brown", items: 5, date: "Dec 23, 14:32", status: "Paid", total: "$350.52" },
  { id: "#2044", customer: "Zoe Kim", items: 1, date: "Dec 23, 14:20", status: "Refunded", total: "$246.78" },
  { id: "#2043", customer: "Omar Aziz", items: 4, date: "Dec 22, 20:15", status: "Paid", total: "$198.00" },
  { id: "#2042", customer: "Lina Weber", items: 2, date: "Dec 22, 17:48", status: "Pending", total: "$84.90" },
  { id: "#2041", customer: "Ben Carter", items: 1, date: "Dec 22, 11:02", status: "Paid", total: "$39.00" },
  { id: "#2040", customer: "Sara Idris", items: 6, date: "Dec 21, 16:27", status: "Paid", total: "$612.35" },
  { id: "#2039", customer: "Jun Tanaka", items: 2, date: "Dec 21, 09:13", status: "Paid", total: "$143.10" },
  { id: "#2038", customer: "Eva Novak", items: 1, date: "Dec 20, 21:36", status: "Pending", total: "$27.50" },
  { id: "#2037", customer: "Tom Becker", items: 3, date: "Dec 20, 12:09", status: "Paid", total: "$205.75" },
];

const columns: DataTableColumn<Order>[] = [
  { key: "id", header: "Order", cell: (o) => <span className="font-medium">{o.id}</span> },
  {
    key: "customer",
    header: "Customer",
    hideBelow: "md",
    cell: (o) => (
      <span className="flex items-center gap-2.5">
        <Avatar name={o.customer} size="sm" /> {o.customer}
      </span>
    ),
  },
  { key: "items", header: "Items", cell: (o) => o.items, hideBelow: "lg" },
  { key: "date", header: "Date", cell: (o) => <span className="text-muted-foreground">{o.date}</span>, hideBelow: "sm" },
  { key: "status", header: "Status", cell: (o) => <StatusBadge tone={tone[o.status]}>{o.status}</StatusBadge> },
  { key: "total", header: "Total", align: "right", cell: (o) => o.total },
];

export default function StoreDashboard() {
  return (
    <AppShell
      brand="Basket"
      nav={[
        { label: "Home", icon: <House /> },
        { label: "Orders", icon: <ShoppingBag />, active: true, trailing: "12" },
        { label: "Products", icon: <Package /> },
        { label: "Customers", icon: <Users /> },
        { label: "Shipping", icon: <Truck /> },
        { label: "Discounts", icon: <Tag /> },
      ]}
    >
      <PageHeader
        titleAs="h2"
        title="Orders"
        description="Everything sold in the last seven days."
        leading={<SidebarTrigger />}
        actions={
          <a href="#preview" className={smallOutline}>
            <Download aria-hidden /> Export
          </a>
        }
      />
      <MetricCardGrid>
        <MetricCard label="Orders" value="186" delta={9.2} icon={<ShoppingBag />} />
        <MetricCard label="Items sold" value="412" delta={14.8} icon={<Package />} />
        <MetricCard label="Discounts used" value="38" delta={-4.1} icon={<Tag />} />
        <MetricCard label="In transit" value="57" delta={2.6} icon={<Truck />} />
      </MetricCardGrid>
      <DataTable
        title="Recent orders"
        action={
          <Select aria-label="Status" size="sm" defaultValue="all">
            <option value="all">All statuses</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
          </Select>
        }
        columns={columns}
        rows={orders}
        getRowId={(o) => o.id}
        selectable
      />
    </AppShell>
  );
}
