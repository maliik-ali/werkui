"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface SelectionTextProps extends React.ComponentProps<"span"> {
  /** Name shown on the cursor flag. Leave it out for a plain cursor. */
  cursorLabel?: string;
  /** Seconds before the selection starts to draw. */
  delay?: number;
}

/** Text that gets selected by a design-tool cursor: a box with corner handles is dragged across it once. */
export function SelectionText({ cursorLabel, delay = 0.5, className, children, ...props }: SelectionTextProps) {
  const reduce = useReducedMotion();
  return (
    <span className={cn("relative inline-block whitespace-nowrap px-[0.12em] text-primary-text", className)} {...props}>
      {children}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 block border-[1.5px] border-primary bg-primary/10"
        initial={{ width: "0%", height: "0%", opacity: 0 }}
        animate={{ width: "100%", height: "100%", opacity: 1 }}
        transition={reduce ? { duration: 0 } : { duration: 0.9, delay, ease: [0.65, 0, 0.35, 1], opacity: { duration: 0.1, delay } }}
      >
        {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((position) => (
          <span key={position} className={cn("absolute size-2 border-[1.5px] border-primary bg-background", position)} />
        ))}
        <span className="absolute left-full top-full ml-1 mt-1 block">
          <svg viewBox="0 0 16 16" className="size-5 fill-primary stroke-background" strokeWidth={1}>
            <path d="M1 1l5.2 13.5 2.1-6.2 6.2-2.1z" strokeLinejoin="round" />
          </svg>
          {cursorLabel && (
            <span className="absolute right-0 top-5 lg:left-4 lg:right-auto lg:top-4 rounded-md bg-primary px-2 py-0.5 text-xs font-medium leading-5 tracking-normal text-primary-foreground">
              {cursorLabel}
            </span>
          )}
        </span>
      </motion.span>
    </span>
  );
}
