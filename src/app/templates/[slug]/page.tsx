import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { ScaledDemo } from "@/components/site/scaled-demo";
import { getComponent } from "@/lib/components-registry";
import { toGalleryItem } from "@/lib/template-items";
import { site } from "@/lib/site";
import { getTemplate, templates } from "@/lib/templates";
import { FeatureCards } from "@/registry/werkui/feature-cards";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { SectionHeader } from "@/registry/werkui/section-header";
import { TemplateGallery } from "@/registry/werkui/template-gallery";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const t = getTemplate((await params).slug);
  if (!t) return {};
  return {
    title: `${t.title} template`,
    description: t.description,
    openGraph: {
      type: "website",
      siteName: site.name,
      images: [{ url: `/templates/${t.slug}-share.jpg`, width: 1200, height: 630, alt: `${t.title} template` }],
    },
  };
}

export default function TemplatePage({ params }: Params) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
      <TemplateDetail params={params} />
    </Suspense>
  );
}

async function TemplateDetail({ params }: Params) {
  const { slug } = await params;
  const template = getTemplate(slug);
  if (!template) notFound();
  const parts = template.uses.map((s) => getComponent(s)).filter((c) => c !== undefined);
  const more = templates.filter((t) => t.slug !== slug).slice(0, 3);

  return (
    <>
      <GridFrame className="px-6 py-14 sm:px-10 sm:py-20">
        <Link href="/templates" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden /> All templates
        </Link>
        <SectionHeader as="h1" align="left" className="mt-6" title={template.title} description={template.description} />
      </GridFrame>
      <div className="mx-auto max-w-[84rem] px-4 pb-16">
        {/* The transform keeps drawers and other fixed elements of the template inside this frame. */}
        <div
          id="preview"
          className="scroll-mt-20 overflow-hidden rounded-2xl border bg-background shadow-xl shadow-foreground/5 [transform:translateZ(0)]"
        >
          <template.Page />
        </div>
      </div>
      <GridFrameDivider />
      <GridFrame className="px-4 py-20 sm:px-10">
        <SectionHeader
          title={`Built from ${parts.length} components`}
          description="Each one has its own page with the code, the props and a one-line install."
        />
        <FeatureCards
          className="mt-12"
          items={parts.map((c) => ({
            media: <ScaledDemo slug={c.slug} className="h-full" />,
            title: c.title,
            description: c.description,
            href: `/docs/components/${c.slug}`,
          }))}
        />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame aria-label="More templates">
        <TemplateGallery filters={false} titleAs="h2" items={more.map(toGalleryItem)} />
      </GridFrame>
    </>
  );
}
