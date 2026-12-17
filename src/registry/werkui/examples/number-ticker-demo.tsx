import { NumberTicker } from "@/registry/werkui/number-ticker";

const stats = [
  { label: "Revenue", value: 48295, format: { style: "currency", currency: "USD", maximumFractionDigits: 0 } },
  { label: "Visitors", value: 482600, format: { notation: "compact", maximumFractionDigits: 1 } },
  { label: "Conversion", value: 0.038, format: { style: "percent", minimumFractionDigits: 1 } },
] satisfies { label: string; value: number; format: Intl.NumberFormatOptions }[];

export default function NumberTickerDemo() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-[repeat(auto-fit,minmax(min(10rem,100%),1fr))] gap-4">
      {stats.map((stat, i) => (
        <div key={stat.label} className="min-w-0 rounded-2xl border bg-card p-5 text-card-foreground">
          <p className="text-sm text-muted-foreground">{stat.label}</p>
          <NumberTicker
            value={stat.value}
            format={stat.format}
            delay={i * 0.12}
            className="mt-2 text-3xl font-semibold tracking-tight"
          />
        </div>
      ))}
    </div>
  );
}
