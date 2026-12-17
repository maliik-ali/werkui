import { TiltedShowcase } from "@/registry/werkui/tilted-showcase";

const screens = Array.from({ length: 12 }, (_, i) => (
  <div key={i} className="flex h-40 flex-col gap-2 p-3">
    <div className="h-2 w-1/3 rounded-full bg-primary/70" />
    <div className="h-2 w-2/3 rounded-full bg-muted" />
    <div className="mt-auto flex h-16 items-end gap-1">
      {[40, 70, 55, 90, 65, 80].map((h, j) => (
        <div key={j} className="flex-1 rounded-sm bg-chart-1/60" style={{ height: `${(h + i * 7) % 100}%` }} />
      ))}
    </div>
  </div>
));

export default function TiltedShowcaseDemo() {
  return <TiltedShowcase items={screens} className="h-[28rem]" />;
}
