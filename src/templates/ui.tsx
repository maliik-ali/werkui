import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const primaryButton = cn(buttonVariants({ size: "lg" }), "h-11 rounded-full px-5");
export const outlineButton = cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 rounded-full px-5");
/** For buttons on a brand gradient. */
export const lightButton = cn(buttonVariants({ size: "lg" }), "h-11 rounded-full bg-primary-foreground px-5 text-primary hover:bg-primary-foreground/90 dark:text-primary");
export const smallPrimary = cn(buttonVariants(), "h-9 px-3");
export const smallOutline = cn(buttonVariants({ variant: "outline" }), "h-9 bg-card px-3");

export function TrendBadge({ children }: { children: string }) {
  return <span className="rounded-md bg-success/10 px-1.5 py-0.5 text-xs font-medium text-success">{children}</span>;
}

export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const thousands = (values: number[]) => values.map((v) => v * 1000);
