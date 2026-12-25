import Link from "next/link";
import { primaryButton } from "@/components/site/buttons";
import { TemplateShot } from "@/components/site/template-shot";
import { templates } from "@/lib/templates";
import { GradientPanel } from "@/registry/werkui/gradient-panel";
import { SpotlightCarousel } from "@/registry/werkui/spotlight-carousel";

export default function SpotlightCarouselDemo() {
  return (
    <SpotlightCarousel
      label="Templates"
      items={templates.map((template) => ({
        title: template.title,
        description: template.description,
        tags: [template.category, `${template.uses.length} components`],
        action: (
          <Link href={`/templates/${template.slug}`} className={primaryButton}>
            Open template
          </Link>
        ),
        media: (
          <GradientPanel tone={template.tone} className="h-full rounded-none">
            <TemplateShot
              slug={template.slug}
              title={template.title}
              sizes="(min-width: 1024px) 460px, 90vw"
              className="absolute left-4 top-4 w-[calc(100%-2rem)] min-w-72 rounded-xl lg:left-7 lg:top-7 lg:w-[calc(100%-3.5rem)]"
            />
          </GradientPanel>
        ),
      }))}
    />
  );
}
