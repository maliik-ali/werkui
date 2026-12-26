import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PenTool } from "lucide-react";
import { glassButton, lightButton, outlineButton, primaryButton } from "@/components/site/buttons";
import { ScaledDemo } from "@/components/site/scaled-demo";
import { components, getComponent } from "@/lib/components-registry";
import { figmaFiles, figmaUsers } from "@/lib/figma-files";
import { toGalleryItem } from "@/lib/template-items";
import { templates } from "@/lib/templates";
import { ComparisonTable } from "@/registry/werkui/comparison-table";
import { CtaSection } from "@/registry/werkui/cta-section";
import { FeatureCards } from "@/registry/werkui/feature-cards";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { SectionHeader } from "@/registry/werkui/section-header";
import { SelectionText } from "@/registry/werkui/selection-text";
import { TemplateGallery } from "@/registry/werkui/template-gallery";
import { TokenSwatches } from "@/registry/werkui/token-swatches";

export const metadata: Metadata = {
  title: "Templates",
  description: "Landing pages and dashboards assembled from WerkUI components, with one design system underneath.",
};

const shared = ["stat-card", "area-chart-card", "pricing-cards", "data-table", "sidebar", "comparison-table"];

const usedIn = (slug: string) => {
  const names = templates.filter((t) => t.uses.includes(slug)).map((t) => t.title);
  return `Used in ${new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(names)}.`;
};

export default function TemplatesPage() {
  return (
    <>
      <GridFrame className="flex flex-col items-center px-6 pb-20 pt-16 text-center sm:pb-28 sm:pt-24">
        <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
          Different templates, <br className="hidden sm:block" />
          one design <SelectionText cursorLabel="WerkUI">system</SelectionText>
        </h1>
        <p className="mt-14 max-w-2xl text-balance text-lg text-muted-foreground">
          Landing pages and dashboards built only from WerkUI components. Open one, click around, then take the parts you need.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#gallery" className={primaryButton}>
            Browse templates
          </a>
          <Link href="/docs/components" className={outlineButton}>
            See the components
          </Link>
        </div>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame id="gallery" aria-label="Templates" className="scroll-mt-16">
        <TemplateGallery titleAs="h2" items={templates.map(toGalleryItem)} />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame id="figma" className="scroll-mt-16 px-4 py-20 sm:px-10 sm:py-28">
        <SectionHeader
          title="Free Figma files"
          description={`Earlier files by the designer of WerkUI, with ${figmaUsers} users on Figma Community. They come from before this library, so they have their own look.`}
        />
        <FeatureCards
          className="mt-12"
          minCardWidth={15}
          items={figmaFiles.map((file) => ({
            icon: <PenTool />,
            title: file.title,
            description: `${file.description} ${(file.users / 1000).toFixed(1)}k users.`,
            href: file.href,
            linkLabel: "Open in Figma",
          }))}
        />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="px-4 py-20 sm:px-10 sm:py-28">
        <SectionHeader
          title="The system under every template"
          description="Colours, type and spacing come from the same tokens. Change a token and every template on this page follows."
        />
        <TokenSwatches
          className="mt-12 md:grid-cols-7"
          swatches={[
            { name: "Primary", token: "--primary" },
            { name: "Background", token: "--background" },
            { name: "Card", token: "--card" },
            { name: "Muted", token: "--muted" },
            { name: "Accent", token: "--accent" },
            { name: "Foreground", token: "--foreground" },
            { name: "Chart 1", token: "--chart-1" },
            { name: "Chart 2", token: "--chart-2" },
            { name: "Chart 3", token: "--chart-3" },
            { name: "Chart 4", token: "--chart-4" },
            { name: "Chart 5", token: "--chart-5" },
            { name: "Success", token: "--success" },
            { name: "Warning", token: "--warning" },
            { name: "Destructive", token: "--destructive" },
          ]}
        />
        <FeatureCards
          className="mt-6"
          items={shared.map((slug) => ({
            media: <ScaledDemo slug={slug} className="h-full" />,
            title: getComponent(slug)?.title,
            description: usedIn(slug),
            href: `/docs/components/${slug}`,
          }))}
        />
        <div className="mt-10 flex justify-center">
          <Link href="/docs/components" className={outlineButton}>
            See all {components.length} components <ArrowRight />
          </Link>
        </div>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="px-4 py-20 sm:px-10 sm:py-28">
        <SectionHeader title="What a shared system changes" description="A template is only as useful as the second page you build with it." />
        <ComparisonTable
          className="mt-12"
          caption="A one-off template compared with a WerkUI template"
          otherLabel="One-off template"
          oursLabel="WerkUI"
          rows={[
            { feature: "Adding a page", other: "Design the missing parts yourself", ours: "Install another block that already matches" },
            { feature: "Changing the brand", other: "Find and replace colours file by file", ours: "Edit the theme tokens once" },
            { feature: "Dark mode", other: "Depends on the template", ours: "In every component" },
            { feature: "The code", other: "Often tied to a page builder or package", ours: "Plain React and Tailwind in your project" },
            { feature: "Mixing templates", other: "Two styles that do not fit together", ours: "Any two share the same parts" },
          ]}
        />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="p-3">
        <CtaSection
          variant="gradient"
          title="Start with one block"
          description="Every part of these templates is a free component you can install today."
          actions={
            <>
              <Link href="/docs/components" className={lightButton}>
                Browse components
              </Link>
              <Link href="/docs/installation" className={glassButton}>
                Installation
              </Link>
            </>
          }
        />
      </GridFrame>
    </>
  );
}
