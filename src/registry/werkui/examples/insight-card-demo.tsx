import { InsightCard } from "@/registry/werkui/insight-card";

export default function InsightCardDemo() {
  return (
    <InsightCard className="w-full max-w-xs" href="#" progress={{ label: "Weeks above target", value: 9, max: 12 }}>
      Organic search brought 34% more visitors this quarter.
    </InsightCard>
  );
}
