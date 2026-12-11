"use client";

import * as React from "react";
import { ChevronDown, PanelLeft, Search } from "lucide-react";
import { cn } from "@/lib/utils";

type SidebarContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  id: string;
};

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

function useSidebarContext() {
  return React.useContext(SidebarContext);
}

/**
 * Holds the open state of the sidebar on phones and tablets, so a SidebarTrigger
 * elsewhere on the page can open it. From the lg breakpoint up the sidebar is always shown.
 */
export function SidebarProvider({
  defaultOpen = false,
  children,
}: {
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  const id = React.useId();
  const value = React.useMemo(() => ({ open, setOpen, id }), [open, id]);
  return <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>;
}

/** Button that opens the sidebar below the lg breakpoint. Hidden on desktop. */
export function SidebarTrigger({ className, onClick, children, ...props }: React.ComponentProps<"button">) {
  const ctx = useSidebarContext();
  return (
    <button
      type="button"
      aria-label="Open navigation"
      aria-expanded={ctx?.open ?? false}
      aria-controls={ctx?.id}
      onClick={(e) => {
        ctx?.setOpen(true);
        onClick?.(e);
      }}
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-lg border bg-card text-foreground transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none lg:hidden",
        className,
      )}
      {...props}
    >
      {children ?? <PanelLeft strokeWidth={1.5} className="size-4" aria-hidden="true" />}
    </button>
  );
}

export type SidebarProps = React.ComponentProps<"aside">;

/**
 * App navigation panel. Sticky beside the content from lg up; an off-canvas drawer
 * with a backdrop below lg (open it with SidebarTrigger, close with Escape or the backdrop).
 */
export function Sidebar({ className, children, onKeyDown, ...props }: SidebarProps) {
  const ctx = useSidebarContext();
  const open = ctx?.open ?? false;

  return (
    <>
      <div
        aria-hidden="true"
        onClick={() => ctx?.setOpen(false)}
        className={cn(
          "fixed inset-0 z-40 bg-black/50 transition-opacity motion-reduce:transition-none lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        id={ctx?.id}
        data-state={open ? "open" : "closed"}
        onKeyDown={(e) => {
          if (e.key === "Escape") ctx?.setOpen(false);
          onKeyDown?.(e);
        }}
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[translate,visibility] duration-300 motion-reduce:transition-none",
          open ? "visible translate-x-0" : "invisible -translate-x-full",
          "lg:visible lg:sticky lg:top-0 lg:z-auto lg:h-svh lg:max-w-none lg:shrink-0 lg:translate-x-0",
          className,
        )}
        {...props}
      >
        {children}
      </aside>
    </>
  );
}

/** Top area, usually the logo. */
export function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex min-w-0 items-center gap-2 px-5 pt-6 pb-4", className)} {...props} />;
}

/** Search field styled for the sidebar. */
export function SidebarSearch({
  className,
  placeholder = "Search for...",
  "aria-label": ariaLabel = "Search",
  ...props
}: React.ComponentProps<"input">) {
  return (
    <div className={cn("relative mx-5 mb-4", className)} role="search">
      <Search
        strokeWidth={1.5}
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-sidebar-foreground/60"
        aria-hidden="true"
      />
      <input
        type="search"
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="h-10 w-full min-w-0 rounded-lg border border-sidebar-border bg-sidebar-accent/40 pr-3 pl-9 text-sm text-sidebar-foreground placeholder:text-sidebar-foreground/60 focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none"
        {...props}
      />
    </div>
  );
}

/** Scrollable navigation area. */
export function SidebarContent({
  className,
  "aria-label": ariaLabel = "Main",
  ...props
}: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label={ariaLabel}
      className={cn("flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-3 py-2", className)}
      {...props}
    />
  );
}

const itemBase =
  "relative flex min-h-10 w-full min-w-0 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:outline-none";

export type SidebarItemProps = React.ComponentProps<"a"> & {
  /** Icon shown before the label. */
  icon?: React.ReactNode;
  /** Marks the current page: accent background, bar on the left and aria-current. */
  active?: boolean;
  /** Small element on the right, e.g. a count or a chevron. */
  trailing?: React.ReactNode;
};

/** A navigation link. Closes the drawer on phones when clicked. */
export function SidebarItem({ icon, active, trailing, className, children, onClick, ...props }: SidebarItemProps) {
  const ctx = useSidebarContext();
  return (
    <a
      aria-current={active ? "page" : undefined}
      onClick={(e) => {
        ctx?.setOpen(false);
        onClick?.(e);
      }}
      className={cn(
        itemBase,
        active
          ? "bg-sidebar-accent text-sidebar-accent-foreground before:absolute before:inset-y-1.5 before:left-0 before:w-0.5 before:rounded-full before:bg-sidebar-primary"
          : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
        className,
      )}
      {...props}
    >
      {icon ? <span className="flex size-4 shrink-0 items-center justify-center [&>svg]:size-4 [&>svg]:[stroke-width:1.5]">{icon}</span> : null}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {trailing ? <span className="shrink-0 text-xs text-sidebar-foreground/60">{trailing}</span> : null}
    </a>
  );
}

export type SidebarGroupProps = Omit<React.ComponentProps<"details">, "title"> & {
  /** Label of the collapsible group. */
  label: React.ReactNode;
  icon?: React.ReactNode;
  /** Highlights the group label when one of its pages is current. */
  active?: boolean;
  defaultOpen?: boolean;
};

/** A collapsible group of SidebarItems, built on a native details element. */
export function SidebarGroup({ label, icon, active, defaultOpen, className, children, ...props }: SidebarGroupProps) {
  return (
    <details open={defaultOpen} className={cn("group/sidebar-group", className)} {...props}>
      <summary
        className={cn(
          itemBase,
          "cursor-pointer list-none [&::-webkit-details-marker]:hidden",
          active ? "text-sidebar-primary" : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
        )}
      >
        {icon ? <span className="flex size-4 shrink-0 items-center justify-center [&>svg]:size-4 [&>svg]:[stroke-width:1.5]">{icon}</span> : null}
        <span className="min-w-0 flex-1 truncate">{label}</span>
        <ChevronDown
          strokeWidth={1.5}
          className="size-4 shrink-0 opacity-60 transition-transform group-open/sidebar-group:rotate-180 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </summary>
      <div className="mt-1 flex flex-col gap-1 pl-4">{children}</div>
    </details>
  );
}

/** Thin line between sections. */
export function SidebarSeparator({ className, ...props }: React.ComponentProps<"hr">) {
  return <hr className={cn("mx-3 my-3 border-sidebar-border", className)} {...props} />;
}

/** Bottom area: user card, call to action. */
export function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("mt-auto flex flex-col gap-3 px-3 pt-2 pb-6", className)} {...props} />;
}

export type SidebarUserProps = Omit<React.ComponentProps<"a">, "children"> & {
  name: string;
  /** Second line, e.g. "Account settings". */
  description?: string;
  /** Image URL. Initials are shown when missing. */
  avatar?: string;
};

/** The signed-in user, linking to their account. */
export function SidebarUser({ name, description, avatar, className, ...props }: SidebarUserProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <a className={cn(itemBase, "min-h-12 text-sidebar-foreground hover:bg-sidebar-accent/60", className)} {...props}>
      {avatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={avatar} alt="" className="size-8 shrink-0 rounded-full object-cover" />
      ) : (
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-sidebar-primary text-xs font-semibold text-sidebar-primary-foreground"
        >
          {initials}
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate">{name}</span>
        {description ? <span className="truncate text-xs font-normal text-sidebar-foreground/60">{description}</span> : null}
      </span>
    </a>
  );
}
