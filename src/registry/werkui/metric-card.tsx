import * as React from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

export type MetricCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Name of the metric, e.g. "Pageviews". */
  label: string;
  /** The headline number. */
  value: React.ReactNode;
  /** Icon before the label. */
  icon?: React.ReactNode;
  /** Change in percent. Positive shows a success badge, negative a destructive one. */
  delta?: number;
  /** Small line under the value, e.g. "vs last month". */
  description?: React.ReactNode;
  /** Element at the top right, e.g. a menu button. */
  action?: React.ReactNode;
};

/** A KPI card: label with icon, large value and a change badge. */
export function MetricCard({ label, value, icon, delta, description, action, className, ...props }: MetricCardProps) {
  const up = delta !== undefined && delta >= 0;
  return (
    <div
      className={cn("flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-5 text-card-foreground shadow-sm", className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
          {icon ? <span className="flex size-4 shrink-0 items-center justify-center [&>svg]:size-4 [&>svg]:[stroke-width:1.5]">{icon}</span> : null}
          <span className="truncate">{label}</span>
        </p>
        {action}
      </div>
      <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
        <p className="text-2xl leading-none font-semibold tracking-tight tabular-nums">{value}</p>
        {delta !== undefined ? (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-xs font-medium tabular-nums",
              up ? "border-success/30 bg-success/10 text-success" : "border-destructive/30 bg-destructive/10 text-destructive",
            )}
          >
            {up ? <TrendingUp strokeWidth={1.5} className="size-3" aria-hidden="true" /> : <TrendingDown strokeWidth={1.5} className="size-3" aria-hidden="true" />}
            <span className="sr-only">{up ? "Up" : "Down"}</span>
            {Math.abs(delta)}%
          </span>
        ) : null}
      </div>
      {description ? <p className="text-xs text-muted-foreground">{description}</p> : null}
    </div>
  );
}

/** Responsive grid for MetricCards: one column on phones, as many 14rem columns as fit above. */
export function MetricCardGrid({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(14rem,100%),1fr))] gap-4", className)}
      {...props}
    />
  );
}
