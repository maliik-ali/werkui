import Image from "next/image";
import { cn } from "@/lib/utils";

/** Screenshot of a template in the visitor's theme. Files are made by scripts/template-shots.mjs. */
export function TemplateShot({ slug, title, sizes, className }: { slug: string; title: string; sizes: string; className?: string }) {
  return (["light", "dark"] as const).map((theme) => (
    <Image
      key={theme}
      src={`/templates/${slug}-${theme}.webp`}
      alt={`${title} template`}
      width={1280}
      height={2400}
      sizes={sizes}
      className={cn(theme === "light" ? "dark:hidden" : "hidden dark:block", className)}
    />
  ));
}
