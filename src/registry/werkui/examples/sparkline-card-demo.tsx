import { SparklineCard } from "@/registry/werkui/sparkline-card";

const badge = (text: string) => (
  <span className="rounded-md border border-success/30 bg-success/10 px-1.5 py-0.5 text-xs font-medium text-success">{text}</span>
);

export default function SparklineCardDemo() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-[repeat(auto-fit,minmax(min(16rem,100%),1fr))] gap-4">
      <SparklineCard
        title="Total profit"
        value="$144.6K"
        badge={badge("+28.5%")}
        variant="bar"
        data={[12, 18, 9, 22, 15, 26, 19, 30, 14, 24, 28, 21, 33, 17, 25, 29]}
        footer="Last 12 months"
        action={<a href="#" className="font-medium text-primary hover:underline">View report</a>}
      />
      <SparklineCard
        title="Total sessions"
        value="400"
        badge={badge("+16.8%")}
        data={[120, 180, 140, 260, 210, 300, 240, 380, 290, 360, 330, 400]}
        footer="+ 10K visitors"
        action={<a href="#" className="font-medium text-primary hover:underline">View report</a>}
      />
    </div>
  );
}
