import { GaugeChartCard } from "@/registry/werkui/gauge-chart-card";

export default function GaugeChartCardDemo() {
  return (
    <GaugeChartCard
      className="w-full max-w-sm"
      title="Users by device"
      caption="Users by device"
      segments={[
        { label: "Desktop users", value: 15624 },
        { label: "Phone app users", value: 5546 },
        { label: "Laptop users", value: 2478 },
      ]}
    />
  );
}
