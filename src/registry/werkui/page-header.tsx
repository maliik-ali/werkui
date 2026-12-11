import * as React from "react";
import { cn } from "@/lib/utils";

export type PageHeaderProps = Omit<React.ComponentProps<"header">, "title"> & {
  /** Page title. */
  title: React.ReactNode;
  /** Heading level of the title. Use h1 once per page. */
  titleAs?: "h1" | "h2";
  /** One line under the title. */
  description?: React.ReactNode;
  /** Element before the title, e.g. a SidebarTrigger or a back link. */
  leading?: React.ReactNode;
  /** Buttons or filters on the right. They wrap under the title on phones. */
  actions?: React.ReactNode;
};

/**
 * Title row at the top of a dashboard page: title, description and actions.
 * Stacks on phones and sits in one row from the sm breakpoint up.
 */
export function PageHeader({ title, titleAs: Title = "h1", description, leading, actions, className, children, ...props }: PageHeaderProps) {
  return (
    <header
      className={cn("flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between", className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        {leading}
        <div className="flex min-w-0 flex-col gap-1">
          <Title className="truncate text-xl font-semibold tracking-tight text-foreground sm:text-2xl">{title}</Title>
          {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
        </div>
      </div>
      {actions ? <div className="flex min-w-0 flex-wrap items-center gap-2 sm:shrink-0">{actions}</div> : null}
      {children}
    </header>
  );
}
