import * as React from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface InsightCardProps extends React.ComponentProps<"div"> {
  /** Text of the pill at the top. */
  label?: string;
  /** Icon in the pill. */
  icon?: React.ReactNode;
  /** Shows a round arrow link at the top right. */
  href?: string;
  /** Accessible name of the arrow link. */
  linkLabel?: string;
  /** Progress at the bottom, one bar per step. */
  progress?: { label: string; value: number; max: number };
}

/** A brand-coloured card for one finding, with an optional link and a segmented progress bar. */
export function InsightCard({
  label = "Insight",
  icon = <Star />,
  href,
  linkLabel = "Open insight",
  progress,
  className,
  children,
  ...props
}: InsightCardProps) {
  return (
    <div
      className={cn("flex min-w-0 flex-col justify-between gap-4 rounded-2xl bg-primary p-5 text-primary-foreground", className)}
      {...props}
    >
      <div className="flex min-h-7 items-center justify-between gap-3">
        <span className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-current px-2.5 py-1 text-xs font-medium [&>svg]:size-3 [&>svg]:shrink-0 [&>svg]:[stroke-width:1.5]">
          {icon}
          <span className="truncate">{label}</span>
        </span>
        {href ? (
          <a
            href={href}
            aria-label={linkLabel}
            className="grid size-7 shrink-0 place-items-center rounded-full border border-current transition-colors hover:bg-primary-foreground hover:text-primary focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary focus-visible:outline-none"
          >
            <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden />
          </a>
        ) : null}
      </div>
      <div className="text-pretty text-base leading-snug font-medium">{children}</div>
      {progress ? (
        <div>
          <p className="flex justify-between gap-3 text-xs">
            <span>{progress.label}</span>
            <span className="font-medium tabular-nums">
              {progress.value} / {progress.max}
            </span>
          </p>
          <div aria-hidden className="mt-2 flex gap-1">
            {Array.from({ length: progress.max }, (_, i) => (
              <span key={i} className={cn("h-2.5 min-w-0 flex-1 rounded-[3px] bg-current", i >= progress.value && "opacity-30")} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
