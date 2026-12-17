import * as React from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface FaqItem {
  question: React.ReactNode;
  answer: React.ReactNode;
}

export interface FaqAccordionProps extends React.ComponentProps<"div"> {
  items: FaqItem[];
  /** Only one answer open at a time. */
  exclusive?: boolean;
  /** Index of the item open on first render. */
  defaultOpen?: number;
}

/**
 * Questions and answers built on native details and summary, so it works
 * without JavaScript and with the keyboard out of the box.
 */
export function FaqAccordion({ items, exclusive = true, defaultOpen, className, ...props }: FaqAccordionProps) {
  const name = React.useId();
  return (
    <div className={cn("w-full divide-y border-y", className)} {...props}>
      {items.map((item, i) => (
        <details key={i} name={exclusive ? name : undefined} open={i === defaultOpen} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left text-lg font-medium outline-none focus-visible:rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
            {item.question}
            <span
              aria-hidden
              className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border-[1.5px] border-muted-foreground/60 text-muted-foreground transition-transform group-open:rotate-45 motion-reduce:transition-none"
            >
              <Plus className="size-3.5" strokeWidth={2.5} />
            </span>
          </summary>
          <div className="-mt-2 pb-6 pr-12 text-muted-foreground">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
