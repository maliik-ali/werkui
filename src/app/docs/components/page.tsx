import type { Metadata } from "next";
import { CardPreview } from "@/components/site/card-preview";
import { componentGroups, components } from "@/lib/components-registry";
import { FeatureCards } from "@/registry/werkui/feature-cards";

export const metadata: Metadata = {
  title: "Components",
  description: "Every component in the WerkUI design system for SaaS and AI platforms.",
};

export default function ComponentsIndexPage() {
  return (
    <div className="py-10">
      <p className="text-sm text-muted-foreground">Docs / Components</p>
      <h1 className="mt-2 text-4xl font-medium tracking-tight">Components</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        {components.length} components for landing pages and dashboards. Each one is free, copy-paste and yours to edit.
      </p>
      {componentGroups.map((group) => (
        <section key={group.category} aria-labelledby={`group-${group.category}`} className="mt-12">
          <h2 id={`group-${group.category}`} className="scroll-mt-20 text-2xl font-medium tracking-tight">
            {group.category}
          </h2>
          {/* Previews are live, so cards outside the screen are not laid out or painted. */}
          <FeatureCards
            className="mt-5 grid-cols-[repeat(auto-fill,minmax(min(var(--card-min),100%),1fr))] [&>*]:[contain-intrinsic-size:auto_20rem] [&>*]:[content-visibility:auto]"
            items={group.items.map((c) => ({
              title: c.title,
              description: <span className="line-clamp-2 text-sm">{c.description}</span>,
              href: `/docs/components/${c.slug}`,
              badge: c.isNew ? "New" : undefined,
              media: <CardPreview component={c} width={740} className="h-full" />,
            }))}
          />
        </section>
      ))}
    </div>
  );
}
