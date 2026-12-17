import * as React from "react";
import { cn } from "@/lib/utils";

export interface CtaSectionProps extends Omit<React.ComponentProps<"section">, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons or links. */
  actions?: React.ReactNode;
  /** "plain" sits on the page, "card" puts it in a tinted panel. */
  variant?: "plain" | "card";
  /** Text alignment. */
  align?: "center" | "left";
}

/** A closing call to action: a headline, a line of text and buttons. */
export function CtaSection({
  title,
  description,
  actions,
  variant = "plain",
  align = "center",
  className,
  ...props
}: CtaSectionProps) {
  return (
    <section
      className={cn(
        "flex w-full flex-col gap-8",
        align === "center" ? "items-center text-center" : "items-start text-left lg:flex-row lg:items-end lg:justify-between",
        variant === "card" && "rounded-3xl border bg-muted/50 px-6 py-12 sm:px-12 sm:py-16",
        className,
      )}
      {...props}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        {description && <p className="mt-4 text-balance text-lg text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center justify-center gap-3">{actions}</div>}
    </section>
  );
}
