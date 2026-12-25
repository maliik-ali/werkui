import type { TemplateItem } from "@/registry/werkui/template-gallery";
import { TemplateShot } from "@/components/site/template-shot";
import type { Template } from "./templates";

export const toGalleryItem = (t: Template): TemplateItem => ({
  title: t.title,
  category: t.category,
  href: `/templates/${t.slug}`,
  label: "Preview",
  meta: `${t.uses.length} components`,
  tone: t.tone,
  preview: <TemplateShot slug={t.slug} title={t.title} sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw" />,
});
