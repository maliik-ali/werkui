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
  /** Element at the top right, e.g. a menu button. Hidden in the compact variant. */
  action?: React.ReactNode;
  /**
   * "compact" always stacks the badge under the value and hides the action.
   * The default variant also stacks the badge by itself when the card is narrower than 13rem.
   */
  variant?: "default" | "compact";
};

/** A KPI card: label with icon, large value and a change badge. */
export function MetricCard({
  label,
  value,
  icon,
  delta,
  description,
  action,
  variant = "default",
  className,
  ...props
}: MetricCardProps) {
  const compact = variant === "compact";
  const up = delta !== undefined && delta >= 0;
  return (
    <div
      className={cn("@container flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-4 sm:p-5 text-card-foreground shadow-sm", className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
          {icon ? <span className="flex size-4 shrink-0 items-center justify-center [&>svg]:size-4 [&>svg]:[stroke-width:1.5]">{icon}</span> : null}
          <span className="truncate">{label}</span>
        </p>
        {compact || !action ? null : <div className="shrink-0 @max-[13rem]:hidden">{action}</div>}
      </div>
      <div
        className={cn(
          "flex min-w-0",
          compact
            ? "flex-col items-start gap-2"
            : "flex-wrap items-center justify-between gap-x-2 gap-y-2 @max-[13rem]:flex-col @max-[13rem]:items-start",
        )}
      >
        <p className="text-2xl leading-none font-semibold tracking-tight tabular-nums">{value}</p>
        {delta !== undefined ? (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-xs font-medium tabular-nums",
              up ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive",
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

/**
 * Responsive grid for MetricCards: two columns on phones (pair it with variant="compact"),
 * as many 14rem columns as fit from the sm breakpoint up.
 */
export function MetricCardGrid({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(min(14rem,100%),1fr))] sm:gap-4",
        className,
      )}
      {...props}
    />
  );
}
