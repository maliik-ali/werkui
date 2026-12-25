import * as React from "react";
import { cn } from "@/lib/utils";

/** A bento of specimen cards that shows the foundations of a design system. The layout follows the width of its container. */
export function FoundationGrid({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("@container w-full", className)} {...props}>
      <div className="grid grid-cols-1 gap-4 @xl:grid-cols-2 @4xl:grid-cols-6">{children}</div>
    </div>
  );
}

export interface FoundationCardProps extends Omit<React.ComponentProps<"div">, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Share of a full-width row: "default" one third, "wide" two thirds. "stretch" is one third that fills the row on medium widths. */
  size?: "default" | "wide" | "stretch";
}

/** One foundation: the specimen on top, a title and a line of text below. */
export function FoundationCard({ title, description, size = "default", className, children, ...props }: FoundationCardProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-3xl border bg-card text-card-foreground shadow-xs",
        size !== "default" && "@xl:col-span-2",
        size === "wide" ? "@4xl:col-span-4" : "@4xl:col-span-2",
        className,
      )}
      {...props}
    >
      <div className="@container flex min-h-56 flex-1 flex-col justify-center p-5 sm:p-6">{children}</div>
      <div className="border-t px-5 py-5 sm:px-6">
        <h3 className="font-semibold">{title}</h3>
        {description && <p className="mt-1 text-pretty text-sm text-muted-foreground">{description}</p>}
      </div>
    </div>
  );
}

export interface TypeSpecimenProps extends React.ComponentProps<"div"> {
  /** Large sample text. */
  sample?: string;
  /** Rows under the sample. className sets the weight, size or family. */
  styles: { name: string; className: string }[];
}

/** A large type sample with the text styles listed under it, each set in its own style. */
export function TypeSpecimen({ sample = "Aa", styles, className, ...props }: TypeSpecimenProps) {
  return (
    <div className={cn("w-full", className)} {...props}>
      <p aria-hidden className="text-[7rem] font-semibold leading-none tracking-tighter">
        {sample}
      </p>
      <ul className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        {styles.map((style) => (
          <li key={style.name} className={style.className}>
            {style.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

const corners = [
  { name: "sm", className: "rounded-tl-sm" },
  { name: "md", className: "rounded-tl-md" },
  { name: "lg", className: "rounded-tl-lg" },
  { name: "xl", className: "rounded-tl-xl" },
  { name: "2xl", className: "rounded-tl-2xl" },
  { name: "3xl", className: "rounded-tl-3xl" },
];

/** The radius scale of the active theme, one corner per step. */
export function RadiusSpecimen({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul className={cn("grid w-full grid-cols-3 gap-x-4 gap-y-5", className)} {...props}>
      {corners.map((corner) => (
        <li key={corner.name}>
          <span
            aria-hidden
            className={cn("block h-14 border-l-2 border-t-2 border-primary bg-linear-to-br from-primary/15 to-transparent to-70%", corner.className)}
          />
          <code className="mt-1.5 block text-xs text-muted-foreground">{corner.name}</code>
        </li>
      ))}
    </ul>
  );
}

/** Icons on an even grid. Pass the icons as children. */
export function IconSpecimen({ className, children, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul aria-hidden className={cn("grid w-full grid-cols-5 gap-2", className)} {...props}>
      {React.Children.map(children, (icon) => (
        <li className="grid aspect-square place-items-center rounded-xl border bg-background transition-colors hover:border-primary/40 hover:text-primary-text [&_svg]:size-5">
          {icon}
        </li>
      ))}
    </ul>
  );
}

/** The same small card on the theme background and on its inverse, side by side. */
export function ModeSpecimen({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div aria-hidden className={cn("grid w-full grid-cols-2 overflow-hidden rounded-2xl border", className)} {...props}>
      {["bg-background text-foreground", "bg-foreground text-background"].map((tone) => (
        <div key={tone} className={cn("flex min-w-0 flex-col gap-3 p-4 sm:p-5", tone)}>
          <span className="text-3xl font-semibold tracking-tight">Aa</span>
          <span className="h-1.5 w-full rounded-full bg-current opacity-25" />
          <span className="h-1.5 w-2/3 rounded-full bg-current opacity-25" />
          <span className="mt-3 h-8 w-full max-w-24 rounded-full bg-primary" />
        </div>
      ))}
    </div>
  );
}
