import { CreditCard, LineChart, Users } from "lucide-react";
import { FeatureTabs } from "@/registry/werkui/feature-tabs";
import { ProgressList } from "@/registry/werkui/progress-list";
import { SparklineCard } from "@/registry/werkui/sparkline-card";
import { StatCard, StatCardGroup } from "@/registry/werkui/stat-card";

export default function FeatureTabsDemo() {
  return (
    <FeatureTabs
      className="max-w-5xl"
      label="Product areas"
      tabs={[
        {
          label: "Revenue",
          icon: <LineChart />,
          title: "See revenue as it lands",
          description: "Every payment, refund and renewal in one chart.",
          points: ["Daily, monthly and yearly views", "Export to CSV"],
          media: <SparklineCard title="Total profit" value="$144.6K" data={[120, 180, 140, 260, 210, 300, 240, 380, 290, 360, 330, 400]} />,
        },
        {
          label: "Customers",
          icon: <Users />,
          title: "Know who is staying",
          description: "Retention, churn and growth by segment.",
          points: ["Saved segments", "Weekly email summary"],
          tone: "dusk",
          media: (
            <StatCardGroup>
              <StatCard label="Customers" value="320" caption="Last 90 days" progress={75} />
              <StatCard label="Churned" value="20" caption="Last 90 days" progress={35} />
            </StatCardGroup>
          ),
        },
        {
          label: "Billing",
          icon: <CreditCard />,
          title: "Bill in any country",
          description: "Local currencies and tax without extra setup.",
          tone: "sunset",
          media: (
            <div className="rounded-xl border bg-card p-5 shadow-sm">
              <ProgressList items={[{ label: "Germany", value: 45 }, { label: "Pakistan", value: 30 }, { label: "Canada", value: 25 }]} />
            </div>
          ),
        },
      ]}
    />
  );
}
