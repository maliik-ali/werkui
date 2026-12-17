import * as React from "react";
import { cn } from "@/lib/utils";

export interface LogoCloudProps extends Omit<React.ComponentProps<"section">, "title"> {
  /** Line above the logos, e.g. "Trusted by teams at". */
  title?: React.ReactNode;
  /** Logos as SVGs, images or wordmarks. Give each an accessible name. */
  logos: React.ReactNode[];
}

/** A centered, wrapping row of muted logos under a short line of text. */
export function LogoCloud({ title, logos, className, ...props }: LogoCloudProps) {
  return (
    <section className={cn("w-full text-center", className)} {...props}>
      {title && <p className="text-sm text-muted-foreground sm:text-base">{title}</p>}
      <ul className="mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-12">
        {logos.map((logo, i) => (
          <li
            key={i}
            className="flex h-8 items-center text-muted-foreground opacity-80 grayscale transition hover:text-foreground hover:opacity-100 hover:grayscale-0 [&_img]:h-full [&_img]:w-auto [&_svg]:h-full [&_svg]:w-auto"
          >
            {logo}
          </li>
        ))}
      </ul>
    </section>
  );
}
