"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PromptInput } from "@/components/ui/prompt-input";
import { PromptSuggestions } from "@/components/ui/prompt-suggestions";
import { cn } from "@/lib/utils";

export type PromptExample = {
  /** Text on the suggestion. */
  label: string;
  /** The prompt it writes into the box. */
  prompt: string;
  /** Icon before the label. */
  icon?: React.ReactNode;
  /** Heading of the result panel. */
  title?: React.ReactNode;
  /** What your product makes from the prompt, e.g. a chart, a page or an answer. */
  result?: React.ReactNode;
};

export interface AiPromptHeroProps extends Omit<React.ComponentProps<"section">, "title" | "onSubmit" | "children"> {
  /** Small pill above the title, e.g. an AnnouncementBanner. */
  announcement?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Suggestions under the prompt, each with the result it leads to. The first one is shown at the start. */
  examples?: PromptExample[];
  /** Called when a visitor sends their own prompt, e.g. to open sign up with it. */
  onSubmit?: (prompt: string) => void;
  /** Placeholder of the empty prompt. Pass several and they take turns. */
  placeholder?: string | string[];
  /** Slot in the prompt box, usually a ModelSelector. */
  model?: React.ReactNode;
  /** Label of the badge on a finished result. */
  readyLabel?: string;
  /** Label of the badge while a result is on its way. */
  workingLabel?: string;
  /** How long an example "thinks" before its result appears, in milliseconds. */
  delay?: number;
}

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * A landing page hero for AI products. Visitors pick a suggestion, it runs in
 * the prompt box, and the panel below shows what the product makes from it.
 */
export function AiPromptHero({
  announcement,
  title,
  description,
  examples = [],
  onSubmit,
  placeholder = "Ask anything…",
  model,
  readyLabel = "Answer ready",
  workingLabel = "Working on it…",
  delay = 1200,
  className,
  ...props
}: AiPromptHeroProps) {
  const reduce = useReducedMotion();
  const [value, setValue] = React.useState(examples[0]?.prompt ?? "");
  const [shown, setShown] = React.useState(0);
  // The example that is "thinking", or null.
  const [pending, setPending] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (pending === null) return;
    const id = window.setTimeout(() => {
      setShown(pending);
      setPending(null);
    }, delay);
    return () => window.clearTimeout(id);
  }, [pending, delay]);

  const working = pending !== null;
  const example = examples[shown];

  const enter = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.08 * i, ease },
  });

  return (
    <section className={cn("@container relative isolate w-full overflow-hidden", className)} {...props}>
      <div className="mx-auto flex w-full max-w-[72rem] flex-col items-center px-4 py-16 @2xl:px-6 @4xl:py-24">
        {announcement ? <motion.div {...enter(0)} className="mb-5 max-w-full">{announcement}</motion.div> : null}
        <motion.h1
          {...enter(1)}
          className="text-center text-4xl font-semibold tracking-tight text-balance @2xl:text-5xl @4xl:text-6xl @4xl:font-bold"
        >
          {title}
        </motion.h1>
        {description ? (
          <motion.p {...enter(2)} className="mt-5 max-w-[39rem] text-center text-base text-pretty text-muted-foreground @2xl:text-lg">
            {description}
          </motion.p>
        ) : null}

        <motion.div {...enter(3)} className="relative mt-8 flex w-full flex-col items-center gap-5 @4xl:mt-10">
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[26rem] w-[min(64rem,140cqw)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--primary)_18%,transparent),transparent)]"
          />
          <PromptInput
            value={value}
            onValueChange={setValue}
            generating={working}
            onStop={() => setPending(null)}
            placeholder={placeholder}
            model={model}
            onSubmit={(prompt) => {
              const match = examples.findIndex((item) => item.prompt === prompt);
              if (match >= 0) setPending(match);
              else onSubmit?.(prompt);
            }}
          />
          {examples.length > 0 ? (
            <PromptSuggestions
              aria-label="Examples"
              suggestions={examples}
              onSelect={(prompt) => {
                setValue(prompt);
                setPending(examples.findIndex((item) => item.prompt === prompt));
              }}
            />
          ) : null}
        </motion.div>

        {example?.result ? (
          <motion.div
            {...enter(4)}
            className="mt-8 w-full min-w-0 rounded-2xl border bg-card p-3 text-card-foreground shadow-xl @2xl:p-5 @4xl:mt-10"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="min-w-0 truncate font-medium">{example.title ?? example.label}</p>
              <span
                role="status"
                className={cn(
                  "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
                  working ? "bg-muted text-muted-foreground" : "bg-success/10 text-success",
                )}
              >
                {working ? workingLabel : readyLabel}
              </span>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={shown}
                className="mt-3 min-w-0 @2xl:mt-5"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, filter: "blur(6px)" }}
                animate={{ opacity: working ? 0.45 : 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0.15 : 0.4, ease }}
              >
                {example.result}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
