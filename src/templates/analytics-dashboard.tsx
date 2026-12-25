import { Activity, Globe, House, Megaphone, MousePointerClick } from "lucide-react";
import { AreaChartCard } from "@/registry/werkui/area-chart-card";
import { BarChartCard } from "@/registry/werkui/bar-chart-card";
import { PageHeader } from "@/registry/werkui/page-header";
import { ProgressList } from "@/registry/werkui/progress-list";
import { Select } from "@/registry/werkui/select";
import { SidebarTrigger } from "@/registry/werkui/sidebar";
import { SparklineCard } from "@/registry/werkui/sparkline-card";
import { StatCard, StatCardGroup } from "@/registry/werkui/stat-card";
import { AppShell } from "./app-shell";
import { months, thousands, TrendBadge } from "./ui";

const channels = [
  [180, 71], [215, 91], [300, 125], [150, 61], [195, 85], [260, 98], [205, 88], [130, 49], [220, 78], [225, 70], [290, 89], [240, 91],
].map(([above, below], i) => ({ label: months[i], above, below }));

export default function AnalyticsDashboard() {
  return (
    <AppShell
      brand="Signal"
      nav={[
        { label: "Home", icon: <House /> },
        { label: "Traffic", icon: <Activity />, active: true },
        { label: "Campaigns", icon: <Megaphone />, trailing: "4" },
        { label: "Events", icon: <MousePointerClick /> },
        { label: "Sites", icon: <Globe /> },
      ]}
    >
      <PageHeader
        titleAs="h2"
        title="Traffic"
        description="Visits, sources and conversions for all sites."
        leading={<SidebarTrigger />}
        actions={
          <Select aria-label="Period" defaultValue="90">
            <option value="30">Last 30 days</option>
            <option value="90">Last 90 days</option>
          </Select>
        }
      />
      <BarChartCard title="New and returning visitors" aboveLabel="New" belowLabel="Returning" data={channels} />
      <StatCardGroup>
        <StatCard label="Goal completion" value="75%" caption="Newsletter" progress={75} />
        <StatCard label="Bounce rate" value="35%" caption="All pages" progress={35} />
        <StatCard label="Returning" value="48%" caption="All visitors" progress={48} />
      </StatCardGroup>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-2">
        <SparklineCard
          title="Sessions"
          value="18.4K"
          badge={<TrendBadge>+16.8%</TrendBadge>}
          data={[120, 180, 140, 260, 210, 300, 240, 380, 290, 360, 330, 400]}
          footer="Last 90 days"
        />
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <h3 className="mb-4 text-base font-medium">Visitors by country</h3>
          <ProgressList
            items={[
              { label: "Germany", value: 30 },
              { label: "United States", value: 24 },
              { label: "Pakistan", value: 20 },
              { label: "Canada", value: 16 },
              { label: "Spain", value: 10 },
            ]}
          />
        </div>
      </div>
      <AreaChartCard
        title="Visits by source"
        value="312K"
        labels={months}
        series={[
          { name: "Search", values: thousands([12, 16, 15, 21, 24, 22, 28, 31, 29, 36, 38, 42]) },
          { name: "Social", values: thousands([8, 9, 14, 12, 16, 19, 15, 18, 24, 22, 20, 26]) },
        ]}
        formatTick={(v) => (v === 0 ? "0" : `${Math.round(v / 1000)}K`)}
      />
    </AppShell>
  );
}
