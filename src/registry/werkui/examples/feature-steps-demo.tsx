import { Bell, CalendarDays, Users } from "lucide-react";
import { FeatureSteps } from "@/registry/werkui/feature-steps";
import { AvatarGroup, Avatar } from "@/registry/werkui/avatar";
import { MetricCard } from "@/registry/werkui/metric-card";
import { StatCard, StatCardGroup } from "@/registry/werkui/stat-card";

export default function FeatureStepsDemo() {
  return (
    <FeatureSteps
      className="max-w-5xl"
      items={[
        {
          icon: <CalendarDays />,
          title: "Plan the week",
          description: "Drop projects on a shared calendar and see where the gaps are.",
          media: <MetricCard label="Planned hours" value="126" delta={8.2} icon={<CalendarDays />} />,
        },
        {
          icon: <Users />,
          title: "Share the load",
          description: "Move work between people before anyone is over capacity.",
          tone: "dusk",
          media: (
            <div className="flex justify-center rounded-xl border bg-card p-8 shadow-sm">
              <AvatarGroup max={4}>
                <Avatar name="Sam Lee" />
                <Avatar name="Ava Chen" />
                <Avatar name="Noah Patel" />
                <Avatar name="Mia Lopez" />
              </AvatarGroup>
            </div>
          ),
        },
        {
          icon: <Bell />,
          title: "Hear about it early",
          description: "Get a note when a project is about to run past its budget.",
          tone: "mint",
          media: (
            <StatCardGroup>
              <StatCard label="Budget used" value="82%" caption="Website project" progress={82} />
            </StatCardGroup>
          ),
        },
      ]}
    />
  );
}
