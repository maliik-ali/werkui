"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export type PromptSuggestion = {
  /** Text on the button. */
  label: string;
  /** Text sent to onSelect. Defaults to the label. */
  prompt?: string;
  /** Icon before the label. */
  icon?: React.ReactNode;
};

export interface PromptSuggestionsProps extends Omit<React.ComponentProps<"ul">, "onSelect" | "children"> {
  suggestions: PromptSuggestion[];
  /** Called with the prompt of the chosen suggestion. */
  onSelect?: (prompt: string, suggestion: PromptSuggestion) => void;
  /** Pills that wrap, or full-width rows. */
  variant?: "chip" | "row";
}

/**
 * Prompt starters under an AI composer. They arrive one after another, and
 * choosing one hands its prompt to onSelect.
 */
export function PromptSuggestions({
  suggestions,
  onSelect,
  variant = "chip",
  className,
  "aria-label": label = "Suggestions",
  ...props
}: PromptSuggestionsProps) {
  const reduce = useReducedMotion();
  const chip = variant === "chip";

  return (
    <ul
      aria-label={label}
      className={cn(chip ? "flex flex-wrap justify-center gap-2" : "flex w-full flex-col gap-0.5", className)}
      {...props}
    >
      {suggestions.map((s, i) => (
        <motion.li
          key={s.label}
          className="max-w-full min-w-0"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06 * i, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            type="button"
            onClick={() => onSelect?.(s.prompt ?? s.label, s)}
            className={cn(
              "group flex max-w-full cursor-pointer items-center text-left text-foreground transition-[background-color,scale] hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.97] motion-reduce:transition-colors motion-reduce:active:scale-100",
              chip
                ? "gap-2 rounded-full border bg-card py-2 pr-4 pl-3 text-sm font-medium"
                : "w-full gap-3 rounded-lg px-3 py-2.5 text-base",
            )}
          >
            {s.icon ? (
              <span
                aria-hidden
                className="flex shrink-0 text-muted-foreground transition-[color,rotate,scale] duration-200 group-hover:scale-110 group-hover:-rotate-6 group-hover:text-foreground motion-reduce:transition-colors motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0 [&>svg]:size-4 [&>svg]:[stroke-width:1.5]"
              >
                {s.icon}
              </span>
            ) : null}
            <span className="truncate">{s.label}</span>
          </button>
        </motion.li>
      ))}
    </ul>
  );
}
