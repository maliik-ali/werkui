"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface WordRotateProps extends Omit<React.ComponentProps<"span">, "children"> {
  /** Words or short phrases shown one after another. */
  words: string[];
  /** Seconds each word stays on screen. */
  interval?: number;
}

/**
 * Cycles through words in place with a short slide. Screen readers hear the
 * full list once instead of every change. With reduced motion the first word
 * stays put.
 */
export function WordRotate({ words, interval = 2.5, className, ...props }: WordRotateProps) {
  const reduce = useReducedMotion();
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    if (reduce || words.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval * 1000);
    return () => window.clearInterval(id);
  }, [reduce, words.length, interval]);

  return (
    <span className={cn("relative inline-grid overflow-hidden align-bottom", className)} {...props}>
      <span className="sr-only">{words.join(", ")}</span>
      {/* Reserve the width of the longest word so the line does not jump. */}
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {words.reduce((a, b) => (b.length > a.length ? b : a), "")}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          aria-hidden
          className="col-start-1 row-start-1"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
