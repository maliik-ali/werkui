import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const primaryButton = cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-sm font-semibold");
export const outlineButton = cn(
  buttonVariants({ variant: "outline", size: "lg" }),
  "h-12 rounded-full bg-card px-6 text-sm font-semibold shadow-xs",
);
/** Buttons on the brand gradient. */
export const lightButton = cn(primaryButton, "bg-primary-foreground text-primary hover:bg-primary-foreground/90");
export const glassButton = cn(
  primaryButton,
  "border-primary-foreground/40 bg-black/25 hover:bg-black/35",
);
