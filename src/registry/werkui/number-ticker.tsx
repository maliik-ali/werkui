"use client";

import * as React from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface NumberTickerProps extends Omit<React.ComponentProps<"span">, "children" | "prefix"> {
  /** The number to count up to. */
  value: number;
  /** The number to start from. */
  from?: number;
  /** Length of the count in seconds. */
  duration?: number;
  /** Wait this many seconds after the number scrolls into view. */
  delay?: number;
  /** Intl.NumberFormat options, e.g. { notation: "compact" } for 482.6K or { style: "percent" }. */
  format?: Intl.NumberFormatOptions;
  /** Locale for formatting. Fixed by default so server and client render the same text. */
  locale?: string;
  /** Text before the number, e.g. "$". */
  prefix?: React.ReactNode;
  /** Text after the number, e.g. "+". */
  suffix?: React.ReactNode;
}

/**
 * Counts a number up when it scrolls into view. Plays once, uses tabular
 * figures so digits do not jump, and shows the final value at once when the
 * user prefers reduced motion. Screen readers only hear the final value.
 */
export function NumberTicker({
  value,
  from = 0,
  duration = 1,
  delay = 0,
  format,
  locale = "en-US",
  prefix,
  suffix,
  className,
  ...props
}: NumberTickerProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const formatKey = JSON.stringify(format ?? {});
  const formatter = React.useMemo(
    () => new Intl.NumberFormat(locale, JSON.parse(formatKey) as Intl.NumberFormatOptions),
    [locale, formatKey],
  );

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce) {
      el.textContent = formatter.format(value);
      return;
    }
    if (!inView) return;
    const controls = animate(from, value, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        el.textContent = formatter.format(latest);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, from, value, duration, delay, formatter]);

  return (
    <span className={cn("inline-flex items-baseline tabular-nums", className)} {...props}>
      <span aria-hidden="true">
        {prefix}
        <span ref={ref}>{formatter.format(from)}</span>
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {formatter.format(value)}
        {suffix}
      </span>
    </span>
  );
}
