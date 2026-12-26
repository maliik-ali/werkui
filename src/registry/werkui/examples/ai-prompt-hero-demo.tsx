"use client";

import * as React from "react";
import { ChartColumn, CodeXml, Eye, Lightbulb, PenLine, Star, UserPlus, Users } from "lucide-react";
import { AiPromptHero, type PromptExample } from "@/registry/werkui/ai-prompt-hero";
import { AnnouncementBanner } from "@/registry/werkui/announcement-banner";
import { AreaChartCard } from "@/registry/werkui/area-chart-card";
import { InsightCard } from "@/registry/werkui/insight-card";
import { MetricCard, MetricCardGrid } from "@/registry/werkui/metric-card";
import { ModelSelector } from "@/registry/werkui/model-selector";
import { ProgressList } from "@/registry/werkui/progress-list";
import { SparklineCard } from "@/registry/werkui/sparkline-card";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const thousands = (values: number[]) => values.map((v) => v * 1000);
const badge = (text: string) => (
  <span className="rounded-md bg-success/10 px-1.5 py-0.5 text-xs font-medium text-success">{text}</span>
);
const split = "grid gap-3 @2xl:gap-4 @3xl:grid-cols-[minmax(0,1fr)_20rem]";

const examples: PromptExample[] = [
  {
    label: "Revenue report",
    prompt: "Show this year's revenue against expenses and flag anything unusual",
    icon: <ChartColumn />,
    title: "Revenue vs expenses, 2026",
    result: (
      <div className={split}>
        <AreaChartCard
          title="Revenue in December"
          value="$238K"
          badge={badge("+16.1%")}
          labels={months}
          series={[
            { name: "Revenue", values: thousands([42, 61, 55, 88, 120, 96, 125, 140, 118, 172, 205, 238]) },
            { name: "Expenses", values: thousands([30, 48, 62, 70, 82, 74, 90, 104, 96, 110, 128, 140]) },
          ]}
          formatTick={(v) => (v === 0 ? "0" : `${Math.round(v / 1000)}K`)}
        />
        <div className="flex min-w-0 flex-col gap-3 @2xl:gap-4">
          <MetricCard label="New customers" value="1,284" delta={11.3} icon={<UserPlus />} />
          <InsightCard className="flex-1" progress={{ label: "Months above expenses", value: 11, max: 12 }}>
            Revenue dipped in June and September, then beat every earlier month from October.
          </InsightCard>
        </div>
      </div>
    ),
  },
  {
    label: "Sum up feedback",
    prompt: "What did customers ask for most this month?",
    icon: <PenLine />,
    title: "Customer requests, December",
    result: (
      <div className={split}>
        <div className="min-w-0 rounded-xl border bg-card p-5 shadow-sm">
          <h3 className="mb-4 text-base font-medium">Share of requests by topic</h3>
          <ProgressList
            items={[
              { label: "Export to CSV", value: 34 },
              { label: "Slack alerts", value: 26 },
              { label: "Team roles", value: 18 },
              { label: "Dark mode", value: 13 },
              { label: "Other", value: 9 },
            ]}
          />
        </div>
        <InsightCard label="Summary">
          Export to CSV and Slack alerts make up 60% of all requests. Most of them come from teams, not solo users.
        </InsightCard>
      </div>
    ),
  },
  {
    label: "Build a KPI page",
    prompt: "Build a KPI page for the Monday growth meeting",
    icon: <CodeXml />,
    title: "Growth KPIs, this week",
    result: (
      <div className="space-y-3 @2xl:space-y-4">
        <MetricCardGrid>
          <MetricCard label="Pageviews" value="50.8K" delta={28.4} icon={<Eye />} />
          <MetricCard label="Active users" value="23.6K" delta={-12.6} icon={<Users />} />
          <MetricCard label="New sign ups" value="756" delta={3.1} icon={<UserPlus />} />
          <MetricCard label="Subscriptions" value="2.3K" delta={11.3} icon={<Star />} />
        </MetricCardGrid>
        <InsightCard>Active users fell while sign ups grew. Check whether new users come back after their first day.</InsightCard>
      </div>
    ),
  },
  {
    label: "Find growth ideas",
    prompt: "Which channel should we invest in next quarter?",
    icon: <Lightbulb />,
    title: "Channels worth more budget",
    result: (
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(16rem,100%),1fr))] gap-3 @2xl:gap-4">
        <SparklineCard title="Organic search" value="8.4K" badge={badge("+34%")} data={[42, 45, 44, 52, 58, 61, 66, 70, 74, 80, 83, 84]} footer="Visits, last 12 weeks" />
        <SparklineCard title="Referrals" value="2.1K" badge={badge("+12%")} variant="bar" data={[14, 16, 15, 17, 16, 18, 19, 18, 20, 19, 21, 21]} footer="Visits, last 12 weeks" />
        <InsightCard label="Suggestion">Put the next budget into organic search. It grew almost three times faster than referrals.</InsightCard>
      </div>
    ),
  },
];

const models = [
  { id: "fast", name: "Werk Fast", description: "Quick answers for everyday tasks" },
  { id: "pro", name: "Werk Pro", description: "Best for writing, code and analysis" },
];

export default function AiPromptHeroDemo() {
  const [sent, setSent] = React.useState("");
  return (
    <div className="w-full min-w-0">
      <AiPromptHero
        announcement={<AnnouncementBanner badge="New">Ask your data anything</AnnouncementBanner>}
        title="Ask a question. Get the dashboard."
        description="Type what you want to know. Your AI analyst pulls the numbers, draws the charts and points out what changed."
        placeholder={["Ask about your data…", "Compare this month with last month…", "Find our best customers…"]}
        examples={examples}
        model={<ModelSelector models={models} defaultValue="pro" />}
        onSubmit={setSent}
      />
      <p aria-live="polite" className="text-center text-sm text-muted-foreground">
        {sent ? `Your own prompt goes to onSubmit: ${sent}` : ""}
      </p>
    </div>
  );
}
