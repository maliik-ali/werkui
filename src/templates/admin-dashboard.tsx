import { ChartNoAxesColumn, CreditCard, Eye, House, Plus, Star, UserPlus, Users } from "lucide-react";
import { AreaChartCard } from "@/registry/werkui/area-chart-card";
import { GaugeChartCard } from "@/registry/werkui/gauge-chart-card";
import { MetricCard, MetricCardGrid } from "@/registry/werkui/metric-card";
import { PageHeader } from "@/registry/werkui/page-header";
import { SidebarTrigger } from "@/registry/werkui/sidebar";
import { SparklineCard } from "@/registry/werkui/sparkline-card";
import DataTableDemo from "@/registry/werkui/examples/data-table-demo";
import { AppShell } from "./app-shell";
import { months, smallPrimary, thousands, TrendBadge } from "./ui";

export default function AdminDashboard() {
  return (
    <AppShell
      brand="Harbor"
      nav={[
        { label: "Overview", icon: <House />, active: true },
        { label: "Reports", icon: <ChartNoAxesColumn /> },
        { label: "Customers", icon: <Users />, trailing: "12" },
        { label: "Billing", icon: <CreditCard /> },
      ]}
    >
      <PageHeader
        titleAs="h2"
        title="Welcome back, Sam"
        description="Here is how the year is going."
        leading={<SidebarTrigger />}
        actions={
          <a href="#preview" className={smallPrimary}>
            <Plus aria-hidden /> Create report
          </a>
        }
      />
      <MetricCardGrid>
        <MetricCard label="Pageviews" value="50.8K" delta={28.4} icon={<Eye />} />
        <MetricCard label="Monthly users" value="23.6K" delta={-12.6} icon={<Users />} />
        <MetricCard label="New sign ups" value="756" delta={3.1} icon={<UserPlus />} />
        <MetricCard label="Subscriptions" value="2.3K" delta={11.3} icon={<Star />} />
      </MetricCardGrid>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <AreaChartCard
          title="Total revenue"
          value="$240.8K"
          badge={<TrendBadge>+24.6%</TrendBadge>}
          labels={months}
          series={[
            { name: "Revenue", values: thousands([42, 61, 55, 88, 120, 96, 125, 140, 118, 172, 205, 238]) },
            { name: "Expenses", values: thousands([30, 48, 62, 70, 82, 74, 90, 104, 96, 110, 128, 140]) },
          ]}
          formatTick={(v) => (v === 0 ? "0" : `${Math.round(v / 1000)}K`)}
        />
        <GaugeChartCard
          title="Users by device"
          caption="Users"
          segments={[
            { label: "Desktop", value: 15624 },
            { label: "Phone", value: 5546 },
            { label: "Tablet", value: 2478 },
          ]}
        />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <DataTableDemo />
        <SparklineCard
          title="Total profit"
          value="$144.6K"
          badge={<TrendBadge>+28.5%</TrendBadge>}
          variant="bar"
          data={[12, 18, 9, 22, 15, 26, 19, 30, 14, 24, 28, 21, 33, 17, 25, 29]}
          footer="Last 12 months"
        />
      </div>
    </AppShell>
  );
}
