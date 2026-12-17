import { StatsGrid } from "@/registry/werkui/stats-grid";

export default function StatsGridDemo() {
  return (
    <StatsGrid
      className="max-w-4xl"
      items={[
        { value: 400, suffix: "+", title: "Projects shipped", description: "Landing pages and dashboards for SaaS teams." },
        { value: 98, suffix: "%", title: "On-time delivery", description: "Measured over the last twelve months." },
        { value: 12, title: "Countries", description: "Clients across Europe, the US and Asia." },
      ]}
    />
  );
}
