import Link from "next/link";
import { ArrowRight, Blocks, Copy, Eye, LayoutTemplate, Moon, PenTool, Wand2 } from "lucide-react";
import { glassButton, lightButton, outlineButton, primaryButton } from "@/components/site/buttons";
import { CardPreview } from "@/components/site/card-preview";
import { InstallCommand } from "@/components/site/install-command";
import { TemplateShot } from "@/components/site/template-shot";
import { components, getComponent } from "@/lib/components-registry";
import { installCommand } from "@/lib/site";
import { toGalleryItem } from "@/lib/template-items";
import { templates } from "@/lib/templates";
import { CtaSection } from "@/registry/werkui/cta-section";
import BarChartCardDemo from "@/registry/werkui/examples/bar-chart-card-demo";
import GaugeChartCardDemo from "@/registry/werkui/examples/gauge-chart-card-demo";
import ShimmerButtonDemo from "@/registry/werkui/examples/shimmer-button-demo";
import SparklineCardDemo from "@/registry/werkui/examples/sparkline-card-demo";
import StatCardDemo from "@/registry/werkui/examples/stat-card-demo";
import { FaqAccordion } from "@/registry/werkui/faq-accordion";
import { FeatureSteps } from "@/registry/werkui/feature-steps";
import { FeatureTabs } from "@/registry/werkui/feature-tabs";
import { GradientPanel } from "@/registry/werkui/gradient-panel";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { HeroSection } from "@/registry/werkui/hero-section";
import { LogoCloud } from "@/registry/werkui/logo-cloud";
import { SectionHeader } from "@/registry/werkui/section-header";
import { StatsGrid } from "@/registry/werkui/stats-grid";
import { TemplateGallery } from "@/registry/werkui/template-gallery";
import { TokenSwatches } from "@/registry/werkui/token-swatches";
import { WordRotate } from "@/registry/werkui/word-rotate";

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
      <div className="px-2 pt-2 sm:px-4 sm:pt-4">
        <GradientPanel className="rounded-[2rem] sm:rounded-[3rem]">
          <HeroSection
            tone="inverted"
            className="max-w-6xl px-4 pb-0 pt-16 sm:px-6 sm:pt-24"
            title="Page components you copy into your code"
            description="WerkUI is a free React and Tailwind library for SaaS and agency landing pages and dashboards. Install any block with one command and make it yours."
            actions={
              <div className="flex w-full min-w-0 flex-col items-center gap-5">
                <div className="flex flex-wrap justify-center gap-3">
                  <Link href="/docs/components" className={lightButton}>
                    Browse components
                  </Link>
                  <Link href="/templates" className={glassButton}>
                    See templates
                  </Link>
                </div>
                <div className="w-full max-w-2xl text-left text-foreground">
                  <InstallCommand command={installCommand("stat-card")} />
                </div>
              </div>
            }
            media={
              <div className="rounded-t-3xl border border-b-0 border-primary-foreground/30 bg-primary-foreground/20 p-2 pb-0 sm:rounded-t-[2rem] sm:p-3 sm:pb-0">
                <div className="aspect-[4/3] overflow-hidden rounded-t-2xl bg-background sm:aspect-[16/9] sm:rounded-t-3xl">
                  <TemplateShot
                    slug="admin-dashboard"
                    title="Admin dashboard"
                    sizes="(min-width: 1152px) 1100px, 95vw"
                    className="w-[180%] max-w-none sm:w-full"
                  />
                </div>
              </div>
            }
          />
        </GradientPanel>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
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

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 sm:pb-32">
        <SectionHeader
          title="Design fast. Build consistently."
          description="One design language across code, Figma and templates, so every page you ship feels like the same product."
        />
        <FeatureTabs
          className="mt-10 sm:mt-14"
          label="WerkUI products"
          tabs={[
            {
              label: "Components",
              icon: <Blocks />,
              title: "Copy-paste React components",
              description: "Sections for landing pages and cards for dashboards, installed with the shadcn CLI.",
              points: ["Live preview, code and props for each one", "The source lands in your project", "Light and dark included"],
              action: (
                <Link href="/docs/components" className={primaryButton}>
                  Browse components
                </Link>
              ),
              media: <SparklineCardDemo />,
            },
            {
              label: "Templates",
              icon: <LayoutTemplate />,
              title: "Whole pages from the same parts",
              description: "Landing pages and dashboards assembled only from the library. Previews are open now.",
              points: [`${templates.length} previews you can click through`, "Every page lists the components it uses"],
              action: (
                <Link href="/templates" className={primaryButton}>
                  See templates
                </Link>
              ),
              tone: "sunset",
              media: <StatCardDemo />,
            },
            {
              label: "Figma",
              icon: <PenTool />,
              title: "The same system in Figma",
              description: "The Figma library is in the works, with matching components and variables. It is not released yet.",
              points: ["Variables named like the code tokens", "Light and dark modes", "Auto layout throughout"],
              tone: "dusk",
              media: (
                <TokenSwatches
                  swatches={[
                    { name: "Primary", token: "--primary" },
                    { name: "Accent", token: "--accent" },
                    { name: "Card", token: "--card" },
                    { name: "Chart 2", token: "--chart-2" },
                    { name: "Chart 3", token: "--chart-3" },
                    { name: "Chart 4", token: "--chart-4" },
                  ]}
                />
              ),
            },
          ]}
        />
        <LogoCloud
          className="mt-20"
          title="Works with the tools you already use"
          logos={tools.map((name) => (
            <span key={name} className="text-lg font-semibold tracking-tight">
              {name}
            </span>
          ))}
        />
      </section>

      <GridFrameDivider />
      <GridFrame className="px-6 py-20 sm:py-24">
        <SectionHeader
          title="Templates built on the system"
          description="Landing pages and dashboards made only from WerkUI components."
        />
      </GridFrame>
      <GridFrame className="border-t">
        <TemplateGallery filters={false} items={templates.slice(0, 3).map(toGalleryItem)} />
        <div className="flex justify-center border-t py-10">
          <Link href="/templates" className={outlineButton}>
            See all {templates.length} templates <ArrowRight />
          </Link>
        </div>
      </GridFrame>
      <GridFrameDivider />

      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          title="Every block a landing page needs"
          description="Heroes, pricing, testimonials and dashboard cards. Each one has a live preview, the code and a one-line install."
        />
        <div className="mt-12 grid gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c) => (
            <div key={c.slug} className="group relative overflow-hidden rounded-3xl border bg-card p-2 shadow-xs transition-colors hover:border-primary/40">
              <CardPreview component={c} className="rounded-2xl" />
              <div className="p-4">
                <h3 className="font-semibold">
                  <Link href={`/docs/components/${c.slug}`} className="after:absolute after:inset-0">
                    {c.title}
                  </Link>
                </h3>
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
      </section>

      <section className="border-y bg-card">
        <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <SectionHeader
            align="left"
            title="Built to be owned, not installed"
            description="React 19, Tailwind CSS v4 and TypeScript. No package to depend on: the source lands in your project."
          />
          <FeatureSteps
            className="mt-12 sm:mt-16"
            items={[
              {
                icon: <Copy />,
                title: "Copy, paste, own it",
                description: "One command copies the source into your project. Change the markup, the tokens and the motion.",
                media: (
                  <div className="flex flex-col gap-4">
                    <InstallCommand command={installCommand("bar-chart-card")} />
                    <BarChartCardDemo />
                  </div>
                ),
              },
              {
                icon: <Moon />,
                title: "Light and dark",
                description: "Built on theme tokens, so every component follows your palette and your mode.",
                tone: "dusk",
                media: <GaugeChartCardDemo />,
              },
              {
                icon: <Eye />,
                title: "Accessible by default",
                description: "Semantic markup, visible focus, keyboard-friendly menus and reduced-motion support.",
                tone: "mint",
                media: (
                  <FaqAccordion
                    className="rounded-2xl border bg-card px-6"
                    defaultOpen={0}
                    items={[
                      { question: "Can I use it with a keyboard?", answer: "Yes. Menus, tabs and accordions all work without a mouse." },
                      { question: "What about motion?", answer: "Animations stop when the visitor asks for reduced motion." },
                    ]}
                  />
                ),
              },
              {
                icon: <Wand2 />,
                title: "Animated, not heavy",
                description: "Most motion is plain CSS. Motion is only added where it earns its weight.",
                tone: "sunset",
                media: (
                  <div className="flex justify-center">
                    <ShimmerButtonDemo />
                  </div>
                ),
              },
            ]}
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:py-32 lg:grid-cols-[1fr_2fr]">
        <SectionHeader align="left" title="Frequently asked questions" description="Everything you need to know about WerkUI." />
        <FaqAccordion items={faqs} defaultOpen={0} />
      </section>

      <div className="px-2 pb-2 sm:px-4 sm:pb-4">
        <CtaSection
          variant="gradient"
          className="rounded-[2rem] sm:rounded-[3rem]"
          title="Build your next landing page in an afternoon"
          description="Start with one component and keep going. It is free."
          actions={
            <>
              <Link href="/docs/components" className={lightButton}>
                Browse components
              </Link>
              <Link href="/docs" className={glassButton}>
                Documentation
              </Link>
            </>
          }
        />
      </div>
    </>
  );
}
