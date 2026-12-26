"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, LoaderCircle, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export type AILoaderStep = {
  label: string;
  status: "done" | "active" | "waiting";
};

export interface AILoaderProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** dots: waiting for the first word. thinking: reasoning. steps: agent progress. skeleton: a long answer. */
  variant?: "dots" | "thinking" | "steps" | "skeleton";
  /** Text of the thinking variant, and what screen readers hear in the others. */
  label?: string;
  /** Shows the spark before the text of the thinking variant. */
  showIcon?: boolean;
  /** Rows of the steps variant. */
  steps?: AILoaderStep[];
  /** Number of lines in the skeleton variant. */
  lines?: number;
}

const ease = [0.16, 1, 0.3, 1] as const;

function Dots({ reduce }: { reduce: boolean | null }) {
  return (
    <span aria-hidden className="flex items-center gap-1 py-2">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="size-2 rounded-full bg-primary"
          initial={{ opacity: 1 - i * 0.35 }}
          animate={reduce ? { opacity: 1 - i * 0.35 } : { opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
          transition={reduce ? undefined : { duration: 1.1, delay: i * 0.14, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </span>
  );
}

function Thinking({ label, showIcon, reduce }: { label: string; showIcon: boolean; reduce: boolean | null }) {
  return (
    <span className="flex items-center gap-2 text-sm font-medium">
      {showIcon ? (
        <motion.span
          aria-hidden
          className="flex shrink-0 text-primary"
          animate={reduce ? undefined : { rotate: [0, 12, -8, 0], scale: [1, 1.15, 0.95, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkles className="size-4" strokeWidth={1.5} />
        </motion.span>
      ) : null}
      {reduce ? (
        <span>{label}</span>
      ) : (
        <motion.span
          className="bg-[linear-gradient(90deg,var(--muted-foreground)_35%,var(--foreground)_50%,var(--muted-foreground)_65%)] bg-[length:250%_100%] bg-clip-text text-transparent"
          initial={{ backgroundPosition: "100% 0%" }}
          animate={{ backgroundPosition: "0% 0%" }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
        >
          {label}
        </motion.span>
      )}
    </span>
  );
}

const statusText = { done: "Done", active: "In progress", waiting: "Waiting" } as const;

function Steps({ steps, reduce }: { steps: AILoaderStep[]; reduce: boolean | null }) {
  return (
    <ul className="flex flex-col gap-3">
      {steps.map((step, i) => (
        <motion.li
          key={i}
          className="flex items-start gap-2 text-sm"
          initial={reduce ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: i * 0.06, ease }}
        >
          <span aria-hidden className="relative mt-0.5 flex size-4 shrink-0 items-center justify-center">
            <AnimatePresence initial={false}>
              <motion.span
                key={step.status}
                className="absolute flex"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.4 }}
                transition={{ duration: 0.25, ease }}
              >
                {step.status === "done" ? (
                  <Check className="size-4 text-success" strokeWidth={1.5} />
                ) : step.status === "active" ? (
                  <LoaderCircle className="size-4 animate-spin text-primary motion-reduce:animate-none" strokeWidth={1.5} />
                ) : (
                  <span className="size-2.5 rounded-full border border-muted-foreground" />
                )}
              </motion.span>
            </AnimatePresence>
          </span>
          <span
            className={cn(
              "min-w-0 break-words transition-colors duration-300",
              step.status === "active" ? "text-foreground" : "text-muted-foreground",
            )}
          >
            {step.label}
            <span className="sr-only">, {statusText[step.status]}</span>
          </span>
        </motion.li>
      ))}
    </ul>
  );
}

function Skeleton({ lines, reduce }: { lines: number; reduce: boolean | null }) {
  return (
    <span aria-hidden className="flex w-full flex-col gap-3">
      {Array.from({ length: lines }, (_, i) => (
        <span
          key={i}
          className="relative block h-3 overflow-hidden rounded-full bg-border"
          style={{ width: i === lines - 1 && lines > 1 ? "60%" : i % 2 ? "92%" : "100%" }}
        >
          {reduce ? null : (
            <motion.span
              className="absolute inset-0 bg-[linear-gradient(90deg,transparent,var(--background),transparent)] opacity-70"
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.4, delay: i * 0.12, repeat: Infinity, repeatDelay: 0.3, ease: "easeInOut" }}
            />
          )}
        </span>
      ))}
    </span>
  );
}

/**
 * Shows that an AI is working, in four forms: dots, a shimmering label, the
 * steps of an agent, or skeleton lines. Changes are announced to screen readers.
 */
export function AILoader({
  variant = "dots",
  label = "Thinking…",
  showIcon = true,
  steps = [],
  lines = 3,
  className,
  ...props
}: AILoaderProps) {
  const reduce = useReducedMotion();

  return (
    <div role="status" className={cn("max-w-full", variant === "skeleton" ? "w-full" : "w-fit", className)} {...props}>
      {variant === "dots" || variant === "skeleton" ? <span className="sr-only">{label}</span> : null}
      {variant === "dots" ? <Dots reduce={reduce} /> : null}
      {variant === "thinking" ? <Thinking label={label} showIcon={showIcon} reduce={reduce} /> : null}
      {variant === "steps" ? <Steps steps={steps} reduce={reduce} /> : null}
      {variant === "skeleton" ? <Skeleton lines={lines} reduce={reduce} /> : null}
    </div>
  );
}
