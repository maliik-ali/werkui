import * as React from "react";
import { cn } from "@/lib/utils";

export type GaugeSegment = {
  label: string;
  value: number;
};

export type GaugeChartCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode;
  /** Slot at the top right. */
  action?: React.ReactNode;
  /** Up to five parts of the whole, coloured chart-1 to chart-5. */
  segments: GaugeSegment[];
  /** Number in the middle. Defaults to the total. */
  value?: React.ReactNode;
  /** Line under the number. */
  caption?: React.ReactNode;
  /** Format the legend values. */
  formatValue?: (value: number) => string;
};

const fills = ["stroke-chart-1", "stroke-chart-2", "stroke-chart-3", "stroke-chart-4", "stroke-chart-5"];
const dots = ["bg-chart-1", "bg-chart-2", "bg-chart-3", "bg-chart-4", "bg-chart-5"];
const R = 80;
const HALF = Math.PI * R;
const GAP = 4;

/** A half-circle gauge split into parts of a whole, with a legend. Pure SVG. */
export function GaugeChartCard({
  title,
  action,
  segments,
  value,
  caption,
  formatValue = (v) => v.toLocaleString("en"),
  className,
  ...props
}: GaugeChartCardProps) {
  const parts = segments.slice(0, 5);
  const total = parts.reduce((sum, s) => sum + Math.max(0, s.value), 0) || 1;
  const usable = HALF - GAP * Math.max(0, parts.length - 1);
  const lengths = parts.map((s) => (Math.max(0, s.value) / total) * usable);
  const offsets = lengths.map((_, i) => lengths.slice(0, i).reduce((sum, l) => sum + l + GAP, 0));

  return (
    <div className={cn("flex min-w-0 flex-col gap-5 rounded-xl border bg-card p-5 text-card-foreground shadow-sm", className)} {...props}>
      {title || action ? (
        <div className="flex min-w-0 items-center justify-between gap-3">
          <h3 className="text-base font-medium">{title}</h3>
          {action}
        </div>
      ) : null}
      <div className="relative mx-auto w-full max-w-64">
        <svg
          viewBox="0 0 200 110"
          className="w-full"
          role="img"
          aria-label={parts.map((s) => `${s.label} ${formatValue(s.value)}`).join(", ")}
        >
          <path d="M20,100 A80,80 0 0 1 180,100" fill="none" strokeWidth={16} strokeLinecap="round" className="stroke-muted" />
          {parts.map((s, i) => {
            const dash = `0 ${offsets[i]} ${lengths[i]} ${HALF * 2}`;
            return (
              <path
                key={s.label}
                d="M20,100 A80,80 0 0 1 180,100"
                fill="none"
                strokeWidth={16}
                strokeDasharray={dash}
                className={fills[i]}
              />
            );
          })}
        </svg>
        <div className="absolute inset-x-0 bottom-1 flex flex-col items-center">
          <p className="text-2xl font-semibold tracking-tight tabular-nums">{value ?? formatValue(total)}</p>
          {caption ? <p className="text-xs text-muted-foreground">{caption}</p> : null}
        </div>
      </div>
      <ul className="flex flex-col gap-3 text-sm">
        {parts.map((s, i) => (
          <li key={s.label} className="flex min-w-0 items-center justify-between gap-3">
            <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
              <span className={cn("size-2 shrink-0 rounded-full", dots[i])} aria-hidden="true" />
              <span className="truncate">{s.label}</span>
            </span>
            <span className="font-medium tabular-nums">{formatValue(s.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
