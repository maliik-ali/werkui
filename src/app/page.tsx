import Link from "next/link";
import type { ComponentType } from "react";
import { ArrowRight, Blocks, BookOpen, Code2, Copy, Eye, LayoutTemplate, PenTool, Moon, Wand2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { AnnouncementBanner } from "@/registry/werkui/announcement-banner";
import { CtaSection } from "@/registry/werkui/cta-section";
import { FaqAccordion } from "@/registry/werkui/faq-accordion";
import { FeatureCards } from "@/registry/werkui/feature-cards";
import { HeroSection } from "@/registry/werkui/hero-section";
import { LogoCloud } from "@/registry/werkui/logo-cloud";
import { SectionHeader } from "@/registry/werkui/section-header";
import { StatsGrid } from "@/registry/werkui/stats-grid";
import { TiltedShowcase } from "@/registry/werkui/tilted-showcase";
import { WordRotate } from "@/registry/werkui/word-rotate";
import { CardPreview } from "@/components/site/card-preview";
import { InstallCommand } from "@/components/site/install-command";
import { components, getComponent } from "@/lib/components-registry";
import { installCommand } from "@/lib/site";
import { cn } from "@/lib/utils";

const primaryButton = cn(buttonVariants({ size: "lg" }), "h-11 rounded-[10px] px-5 text-sm font-semibold");
const outlineButton = cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 rounded-[10px] px-5 text-sm font-semibold shadow-xs");

/** Renders a docs demo at desktop width and scales it down to fit a card. */
function ScaledDemo({ slug, scale = 0.5, className }: { slug: string; scale?: number; className?: string }) {
  const Demo = getComponent(slug)?.Demo as ComponentType;
  return (
    <div className={cn("relative overflow-hidden bg-muted/30", className)}>
      <div className="absolute left-0 top-0 origin-top-left p-6" style={{ width: `${100 / scale}%`, transform: `scale(${scale})` }}>
        <Demo />
      </div>
    </div>
  );
}

const showcase = [
  "stat-card",
  "area-chart-card",
  "pricing-cards",
  "sparkline-card",
  "bar-chart-card",
  "progress-list",
  "gauge-chart-card",
  "data-table",
  "metric-card",
  "navbar",
  "bento-grid",
  "page-header",
].map((slug) => <ScaledDemo key={slug} slug={slug} className="h-56" />);

const countIn = (category: string) => components.filter((c) => c.category === category).length;

const tools = ["React", "Next.js", "Tailwind CSS", "TypeScript", "Motion", "shadcn CLI", "Vite"];

const faqs = [
  { question: "Is WerkUI free?", answer: "Yes. Every component here is free and MIT licensed, for personal and commercial projects. Paid templates come later, built from these same components." },
  { question: "Do I need shadcn/ui?", answer: "You need the shadcn CLI to install with one command, and the cn helper it creates. You can also copy any file by hand: see the Manual tab on each component." },
  { question: "Does it work outside Next.js?", answer: "The components are plain React with Tailwind CSS v4. They work in Next.js, Vite and Remix. A few use the use client directive, which other frameworks ignore." },
  { question: "Will it match my brand?", answer: "Components only use theme tokens such as primary, card and muted-foreground, so they pick up your colours and your dark mode automatically." },
  { question: "Is there a Figma file?", answer: "Yes, a WerkUI Figma library with the same components, variables and light and dark modes is in the works and will be released alongside the templates." },
];

export default function HomePage() {
  const featured = ["hero-section", "pricing-cards", "tilted-showcase", "bento-grid", "testimonials-marquee", "stats-grid"]
    .map((slug) => getComponent(slug))
    .filter((c) => c !== undefined);

  return (
    <>
      <div className="overflow-hidden border-b">
        <HeroSection
          layout="split"
          className="max-w-6xl"
          announcement={
            <AnnouncementBanner href="/docs/components/number-ticker" badge="New">
              Number Ticker is live
            </AnnouncementBanner>
          }
          title="Page components you copy into your code"
          description="WerkUI is a free React and Tailwind library for SaaS and agency landing pages and dashboards. Install any block with one command and make it yours."
          actions={
            <div className="flex w-full flex-col gap-6">
              <div className="flex flex-wrap gap-3">
                <Link href="/docs/components" className={primaryButton}>
                  Browse components <ArrowRight />
                </Link>
                <Link href="/docs/installation" className={outlineButton}>
                  <BookOpen /> Installation
                </Link>
              </div>
              <div className="w-full max-w-xl">
                <InstallCommand command={installCommand("stat-card")} />
              </div>
            </div>
          }
          media={<TiltedShowcase items={showcase} className="h-[26rem] sm:h-[34rem] lg:h-[46rem]" />}
        />
      </div>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          The starting point for any{" "}
          <WordRotate className="text-primary-text" words={["SaaS site.", "agency.", "dashboard.", "startup.", "portfolio."]} />
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Real sections, not just buttons. Each one has a live preview, the source code and a one-line install.
        </p>
        <StatsGrid
          className="mt-14 sm:mt-16"
          items={[
            { value: components.length, title: "Components and blocks", description: "Heroes, pricing, charts and tables, each with a live preview." },
            { value: countIn("Dashboard"), title: "Dashboard components", description: "Stat cards, charts, sidebars and tables for admin templates." },
            { value: 2, title: "Themes in every block", description: "Light and dark from the same tokens. No extra work." },
            { value: 100, suffix: "%", title: "Free and open source", description: "MIT licensed for personal and commercial projects." },
          ]}
        />
      </section>

      <section className="border-t">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <SectionHeader
            eyebrow="WerkUI"
            title="Design fast. Build consistently."
            description="One design language across code, Figma and templates, so every page you ship feels like the same product."
          />
          <FeatureCards
            className="mt-12 sm:mt-16"
            items={[
              {
                media: <ScaledDemo slug="stat-card" scale={0.6} className="h-full" />,
                icon: <Blocks />,
                title: "WerkUI Components",
                description: "Copy-paste React components for landing pages and dashboards, installed with the shadcn CLI.",
                href: "/docs/components",
                linkLabel: "Browse components",
              },
              {
                media: <ScaledDemo slug="gauge-chart-card" scale={0.6} className="h-full" />,
                icon: <PenTool />,
                title: "WerkUI Figma",
                badge: "Soon",
                description: "The same components as a Figma library, with variables, light and dark modes and auto layout.",
              },
              {
                media: <ScaledDemo slug="sidebar" scale={0.5} className="h-full" />,
                icon: <LayoutTemplate />,
                title: "WerkUI Templates",
                badge: "Soon",
                description: "Complete dashboards and landing pages assembled from the library. The admin dashboard comes first.",
              },
            ]}
          />
          <LogoCloud
            className="mt-20"
            title="Works with the tools you already use"
            logos={tools.map((name) => (
              <span key={name} className="font-mono text-lg font-semibold tracking-tight">
                {name}
              </span>
            ))}
          />
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <Link href="/docs" className={outlineButton}>
              <BookOpen /> Documentation
            </Link>
            <Link href="/docs/components" className={primaryButton}>
              Browse components
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y bg-muted/40 bg-[repeating-linear-gradient(135deg,transparent_0_10px,color-mix(in_oklch,var(--border)_45%,transparent)_10px_11px)]">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
          <SectionHeader
            icon={<Blocks />}
            eyebrow="WerkUI Components"
            title="Every block a landing page needs"
            description="Heroes, pricing, testimonials and dashboard cards. Each one has a live preview, the code and a one-line install."
          />
          <div className="mt-12 grid gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((c) => (
              <div key={c.slug} className="group relative overflow-hidden rounded-2xl border bg-card shadow-xs transition-colors hover:border-primary/40">
                <CardPreview component={c} />
                <div className="border-t p-5">
                  <Link href={`/docs/components/${c.slug}`} className="font-semibold after:absolute after:inset-0">
                    {c.title}
                  </Link>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{c.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <Link href="/docs/components" className={outlineButton}>
              See all {components.length} components <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
        <SectionHeader
          align="left"
          eyebrow="For developers"
          title="Built to be owned, not installed"
          description="React 19, Tailwind CSS v4 and TypeScript. No package to depend on: the source lands in your project."
        />
        <FeatureCards
          className="mt-12"
          minCardWidth={15}
          items={[
            { icon: <Copy />, title: "Copy, paste, own it", description: "One command copies the source into your project. Change the markup, the tokens and the motion.", href: "/docs/installation", linkLabel: "Installation" },
            { icon: <Moon />, title: "Light and dark", description: "Built on theme tokens, so every component follows your palette and your mode.", href: "/docs", linkLabel: "Theming" },
            { icon: <Eye />, title: "Accessible by default", description: "Semantic markup, visible focus, keyboard-friendly menus and reduced-motion support.", href: "/docs", linkLabel: "Docs" },
            { icon: <Wand2 />, title: "Animated, not heavy", description: "Most motion is plain CSS. Motion is only added where it earns its weight.", href: "/docs/components", linkLabel: "Components" },
          ]}
        />
      </section>

      <section className="border-t">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 sm:py-24 lg:grid-cols-[1fr_2fr]">
          <SectionHeader
            align="left"
            eyebrow="FAQ"
            title="Frequently asked questions"
            description="Everything you need to know about WerkUI."
          />
          <FaqAccordion items={faqs} defaultOpen={0} />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 pb-20 sm:pb-24">
        <CtaSection
          variant="card"
          title="Build your next landing page in an afternoon"
          description="Start with one component and keep going. It is free."
          actions={
            <>
              <Link href="/docs" className={outlineButton}>
                <Code2 /> Documentation
              </Link>
              <Link href="/docs/components" className={primaryButton}>
                Browse components <ArrowRight />
              </Link>
            </>
          }
        />
      </div>
    </>
  );
}
