import { AreaChartCard } from "@/registry/werkui/area-chart-card";
import { Select } from "@/registry/werkui/select";

const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function AreaChartCardDemo() {
  return (
    <AreaChartCard
      className="w-full max-w-3xl"
      title="Total revenue"
      value="$240.8K"
      badge={
        <span className="rounded-md border border-success/30 bg-success/10 px-1.5 py-0.5 text-xs font-medium text-success">
          +24.6%
        </span>
      }
      action={
        <Select aria-label="Period" size="sm" defaultValue="2026">
          <option value="2026">Jan 2026 - Dec 2026</option>
          <option value="2025">Jan 2025 - Dec 2025</option>
        </Select>
      }
      labels={labels}
      series={[
        { name: "Revenue", values: [42, 61, 55, 88, 120, 96, 125, 140, 118, 172, 205, 238].map((v) => v * 1000) },
        { name: "Expenses", values: [30, 48, 62, 70, 82, 74, 90, 104, 96, 110, 128, 140].map((v) => v * 1000) },
      ]}
      formatTick={(v) => `${Math.round(v / 1000)}K`}
    />
  );
}
