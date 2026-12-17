import * as React from "react";
import { NumberTicker } from "@/components/ui/number-ticker";
import { cn } from "@/lib/utils";

export interface StatItem {
  /** The number to count up to. */
  value: number;
  prefix?: string;
  suffix?: string;
  /** Intl.NumberFormat options, e.g. { notation: "compact" }. */
  format?: Intl.NumberFormatOptions;
  title: React.ReactNode;
  description?: React.ReactNode;
}

export interface StatsGridProps extends React.ComponentProps<"dl"> {
  items: StatItem[];
}

/** Large brand-coloured numbers that count up on scroll, each with a title and a line of text. */
export function StatsGrid({ items, className, ...props }: StatsGridProps) {
  return (
    <dl
      className={cn("grid w-full grid-cols-[repeat(auto-fit,minmax(min(13rem,100%),1fr))] gap-x-8 gap-y-10", className)}
      {...props}
    >
      {items.map((item, i) => (
        <div key={i} className="flex min-w-0 flex-col">
          <dd className="order-1 text-5xl font-semibold tracking-tight text-primary-text sm:text-6xl">
            <NumberTicker
              value={item.value}
              prefix={item.prefix}
              suffix={item.suffix}
              format={item.format}
              delay={i * 0.1}
              duration={1.4}
            />
          </dd>
          <dt className="order-2 mt-4 text-lg font-semibold">{item.title}</dt>
          {item.description && <dd className="order-3 mt-2 text-muted-foreground">{item.description}</dd>}
        </div>
      ))}
    </dl>
  );
}
