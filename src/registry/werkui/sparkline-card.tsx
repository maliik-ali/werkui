import * as React from "react";
import { cn } from "@/lib/utils";

export type SparklineCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode;
  /** Headline number. */
  value: React.ReactNode;
  /** Element next to the value, e.g. a change badge. */
  badge?: React.ReactNode;
  /** The series, oldest first. */
  data: number[];
  /** Line or bars. */
  variant?: "line" | "bar";
  /** Small line at the bottom, e.g. "Last 12 months". */
  footer?: React.ReactNode;
  /** Slot at the bottom right, e.g. a "View report" link. */
  action?: React.ReactNode;
};

const W = 300;
const H = 80;

/** A small card with a value and a compact line or bar chart. Pure SVG. */
export function SparklineCard({
  title,
  value,
  badge,
  data,
  variant = "line",
  footer,
  action,
  className,
  ...props
}: SparklineCardProps) {
  const max = Math.max(1, ...data);
  const min = variant === "bar" ? 0 : Math.min(...data);
  const span = max - min || 1;
  const n = data.length;
  const label = `${typeof title === "string" ? title : "Trend"}: ${n} values from ${data[0] ?? 0} to ${data[n - 1] ?? 0}`;

  return (
    <div className={cn("flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-5 text-card-foreground shadow-sm", className)} {...props}>
      <div className="min-w-0">
        <h3 className="text-sm text-muted-foreground">{title}</h3>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <p className="text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
          {badge}
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-20 w-full overflow-visible" role="img" aria-label={label}>
        {variant === "bar"
          ? data.map((v, i) => {
              const slot = W / n;
              const bw = Math.max(2, slot * 0.45);
              const h = ((v - min) / span) * H;
              return (
                <rect
                  key={i}
                  x={i * slot + (slot - bw) / 2}
                  y={H - h}
                  width={bw}
                  height={h}
                  rx={Math.min(3, bw / 2)}
                  className={i % 2 ? "fill-chart-2" : "fill-chart-1"}
                />
              );
            })
          : (
            <polyline
              fill="none"
              strokeWidth={2}
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="stroke-chart-1"
              points={data.map((v, i) => `${n <= 1 ? W / 2 : (i / (n - 1)) * W},${H - ((v - min) / span) * H}`).join(" ")}
            />
          )}
      </svg>
      {footer || action ? (
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>{footer}</span>
          {action}
        </div>
      ) : null}
    </div>
  );
}
