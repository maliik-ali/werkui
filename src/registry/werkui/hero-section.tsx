"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface HeroSectionProps extends Omit<React.ComponentProps<"section">, "title"> {
  /** Small pill above the title, e.g. an AnnouncementBanner. */
  announcement?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons or links rendered under the description. */
  actions?: React.ReactNode;
  /** Product screenshot or demo rendered below. */
  media?: React.ReactNode;
  /** "centered" stacks everything in the middle. "split" puts the text on the left and the media on the right from the lg breakpoint. */
  layout?: "centered" | "split";
  /** "inverted" sets light text for heroes on a brand-coloured or dark surface such as GradientPanel. */
  tone?: "default" | "inverted";
}

export function HeroSection({
  announcement,
  title,
  description,
  actions,
  media,
  layout = "centered",
  tone = "default",
  className,
  ...props
}: HeroSectionProps) {
  const reduce = useReducedMotion();
  const muted = tone === "inverted" ? "text-primary-foreground/90" : "text-muted-foreground";
  const item = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.5, delay, ease: "easeOut" as const },
  });

  if (layout === "split") {
    return (
      <section
        className={cn(
          "relative mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-6 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-8 lg:py-0",
          tone === "inverted" && "text-primary-foreground",
          className,
        )}
        {...props}
      >
        <div className="flex min-w-0 flex-col items-start text-left lg:py-24">
          {announcement && <motion.div {...item(0)}>{announcement}</motion.div>}
          <motion.h1
            {...item(0.08)}
            className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl xl:text-6xl"
          >
            {title}
          </motion.h1>
          {description && (
            <motion.p {...item(0.16)} className={cn("mt-5 max-w-xl text-pretty text-lg sm:text-xl", muted)}>
              {description}
            </motion.p>
          )}
          {actions && (
            <motion.div {...item(0.24)} className="mt-8 flex w-full min-w-0 flex-wrap items-center gap-3">
              {actions}
            </motion.div>
          )}
        </div>
        {media && (
          <motion.div {...item(0.34)} className="relative min-w-0 lg:h-full">
            {media}
          </motion.div>
        )}
      </section>
    );
  }

  return (
    <section
      className={cn(
        "relative mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-20 text-center",
        tone === "inverted" && "text-primary-foreground",
        className,
      )}
      {...props}
    >
      {announcement && <motion.div {...item(0)}>{announcement}</motion.div>}
      <motion.h1
        {...item(0.08)}
        className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-6xl"
      >
        {title}
      </motion.h1>
      {description && (
        <motion.p {...item(0.16)} className={cn("mt-5 max-w-2xl text-balance text-lg", muted)}>
          {description}
        </motion.p>
      )}
      {actions && (
        <motion.div {...item(0.24)} className="mt-8 flex w-full min-w-0 flex-wrap items-center justify-center gap-3">
          {actions}
        </motion.div>
      )}
      {media && (
        <motion.div {...item(0.34)} className="mt-14 w-full">
          {media}
        </motion.div>
      )}
    </section>
  );
}
