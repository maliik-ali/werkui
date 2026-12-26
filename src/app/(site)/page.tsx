import Link from "next/link";
import { ArrowRight, Bot, Copy, Eye, Moon, Wand2 } from "lucide-react";
import { glassButton, lightButton, outlineButton, primaryButton } from "@/components/site/buttons";
import { CodeBlock } from "@/components/site/code-block";
import { CardPreview } from "@/components/site/card-preview";
import { InstallCommand } from "@/components/site/install-command";
import { ScaledDemo } from "@/components/site/scaled-demo";
import { TemplateShot } from "@/components/site/template-shot";
import { components, getComponent } from "@/lib/components-registry";
import { figmaUsers } from "@/lib/figma-files";
import { agentPrompt } from "@/lib/agents";
import { installCommand } from "@/lib/site";
import { templates } from "@/lib/templates";
import { AnnouncementBanner } from "@/registry/werkui/announcement-banner";
import { CtaSection } from "@/registry/werkui/cta-section";
import BarChartCardDemo from "@/registry/werkui/examples/bar-chart-card-demo";
import ConnectedCardsDemo from "@/registry/werkui/examples/connected-cards-demo";
import FoundationGridDemo from "@/registry/werkui/examples/foundation-grid-demo";
import GaugeChartCardDemo from "@/registry/werkui/examples/gauge-chart-card-demo";
import PromptInputDemo from "@/registry/werkui/examples/prompt-input-demo";
import ShimmerButtonDemo from "@/registry/werkui/examples/shimmer-button-demo";
import SpotlightCarouselDemo from "@/registry/werkui/examples/spotlight-carousel-demo";
import { FaqAccordion } from "@/registry/werkui/faq-accordion";
import { FeatureSteps } from "@/registry/werkui/feature-steps";
import { GradientPanel } from "@/registry/werkui/gradient-panel";
import { HeroSection } from "@/registry/werkui/hero-section";
import { LogoCloud } from "@/registry/werkui/logo-cloud";
import { SectionHeader } from "@/registry/werkui/section-header";
import { StatsGrid } from "@/registry/werkui/stats-grid";
import { TiltedShowcase } from "@/registry/werkui/tilted-showcase";
import { WordRotate } from "@/registry/werkui/word-rotate";

const shot = (slug: string) => (
  <div key={slug} className="h-72 overflow-hidden">
    <TemplateShot slug={slug} title="" sizes="480px" className="w-full" />
  </div>
);
const demo = (slug: string) => <ScaledDemo key={slug} slug={slug} className="h-52 bg-muted/30" />;

// Dealt into three columns in this order, so each column alternates whole pages and single components.
const showcase = [
  shot("saas-landing"),
  demo("prompt-input"),
  shot("admin-dashboard"),
  demo("pricing-cards"),
  shot("agency-landing"),
  demo("data-table"),
  shot("analytics-dashboard"),
  demo("bar-chart-card"),
  shot("pricing-page"),
  demo("area-chart-card"),
  shot("store-dashboard"),
  demo("comparison-table"),
];

const tools = ["React", "Next.js", "Tailwind CSS", "TypeScript", "Motion", "shadcn CLI", "Vite"];

const faqs = [
  { question: "What is in the WerkUI design system?", answer: "Theme tokens for colour, type and radius, React components for landing pages and dashboards, and templates built only from those components. A Figma library with the same parts is in the works." },
  { question: "Is WerkUI free?", answer: "Yes. Every component here is free and MIT licensed, for personal and commercial projects. Paid templates come later, built from these same components." },
  { question: "Do I need shadcn/ui?", answer: "You need the shadcn CLI to install with one command, and the cn helper it creates. You can also copy any file by hand: see the Manual tab on each component." },
  { question: "Does it work outside Next.js?", answer: "The components are plain React with Tailwind CSS v4. They work in Next.js, Vite and Remix. A few use the use client directive, which other frameworks ignore." },
  { question: "Can my AI agent use it?", answer: "Yes. Claude Code, Cursor, Codex and other agents can search and install WerkUI through the shadcn MCP server, or read the component list at werkui.com/llms.txt." },
  { question: "Will it match my brand?", answer: "Components only use theme tokens such as primary, card and muted-foreground, so they pick up your colours and your dark mode automatically." },
  { question: "Is there a Figma file?", answer: "The WerkUI library itself is still being built, with the same components, variables and light and dark modes. Until then there are four free Figma files on the Templates page." },
];

export default function HomePage() {
  const featured = ["hero-section", "area-chart-card", "pricing-cards", "data-table", "bento-grid", "bar-chart-card"]
    .map((slug) => getComponent(slug))
    .filter((c) => c !== undefined);

  return (
    <>
      <div className="overflow-hidden border-b">
        <HeroSection
          layout="split"
          className="max-w-6xl"
          announcement={
            <AnnouncementBanner href="/docs/components#group-AI" badge="New">
              Components for AI products
            </AnnouncementBanner>
          }
          title="The design system for SaaS and AI platforms"
          description="Free, open-source React components and templates. One visual language, from your landing page to your dashboard."
          actions={
            <div className="flex w-full flex-col gap-6">
              <div className="flex flex-wrap gap-3">
                <Link href="/docs/components" className={primaryButton}>
                  Browse components <ArrowRight />
                </Link>
                <Link href="/templates" className={outlineButton}>
                  See templates
                </Link>
              </div>
              <div className="w-full max-w-lg">
                <InstallCommand command={installCommand("stat-card")} />
              </div>
              <p className="text-sm text-muted-foreground">
                From the designer of free Figma files with{" "}
                <Link href="/templates#figma" className="font-medium text-foreground underline underline-offset-4">
                  {figmaUsers} users
                </Link>
                .
              </p>
            </div>
          }
          media={
            // Runs past the page column to the right edge of the window.
            <TiltedShowcase items={showcase} className="h-[26rem] sm:h-[34rem] lg:h-[48rem] lg:w-[calc(100%+max(0px,(100vw-72rem)/2)+1.5rem)]" />
          }
        />
      </div>

      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          One design system for any{" "}
          <WordRotate className="text-primary-text" words={["SaaS site.", "AI platform.", "dashboard.", "startup.", "portfolio."]} />
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
          Tokens set the rules, components follow them, and templates put them together. You own all of the code.
        </p>
        <StatsGrid
          className="mt-14 sm:mt-16"
          items={[
            { value: 34, title: "Colour tokens", description: "Named by role, each with a light and a dark value." },
            { value: components.length, title: "Components", description: "From navbars and heroes to charts and data tables." },
            { value: templates.length, title: "Template previews", description: "Landing pages and dashboards made from the components." },
            { value: 100, suffix: "%", title: "Free and open source", description: "MIT licensed for personal and commercial projects." },
          ]}
        />
        <LogoCloud
          className="mt-20 sm:mt-24"
          title="Works with the tools you already use"
          logos={tools.map((name) => (
            <span key={name} className="text-lg font-semibold tracking-tight">
              {name}
            </span>
          ))}
        />
      </section>

      <section className="border-t bg-muted/60 dark:bg-background">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32">
          <SectionHeader title="From tokens to a finished page" description="Four steps, and every one of them leaves you with code you own." />
          <div className="mt-12 sm:mt-16">
            <ConnectedCardsDemo />
          </div>
        </div>
      </section>

      <section id="foundations" className="scroll-mt-16 border-y">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
          <SectionHeader
            title="Change one token. Every page follows."
            description="These are the foundations this site runs on, drawn from the live theme. Switch to dark mode and they change with it."
          />
          <div className="mt-12 sm:mt-16">
            <FoundationGridDemo />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <SectionHeader
          title="Components for the whole product"
          description="From the hero to the data table, every component follows the same tokens. Each one has a live preview, the code and a one-line install."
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

      <section id="ai" className="scroll-mt-16 border-t">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
          <SectionHeader
            title="Start your AI product here"
            description="A prompt box, a model selector and prompt suggestions that work together. This one is live: type, pick a model or tap a suggestion."
          />
          <div className="mt-12 flex justify-center sm:mt-16">
            <PromptInputDemo />
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="/docs/components#group-AI" className={outlineButton}>
              See the AI components <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <GradientPanel tone="fade" className="rounded-none px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-32">
        <SectionHeader
          title="Templates built on the system"
          description="Landing pages and dashboards made only from WerkUI components, so any two of them fit together."
          className="[&_p]:text-primary-foreground/90"
        />
        <div className="mx-auto mt-12 max-w-7xl text-foreground sm:mt-16">
          <SpotlightCarouselDemo />
        </div>
        <div className="mt-8 flex justify-center text-foreground">
          <Link href="/templates" className={outlineButton}>
            See all {templates.length} templates <ArrowRight />
          </Link>
        </div>
      </GradientPanel>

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
                icon: <Bot />,
                title: "Ready for AI agents",
                description: "Give Claude Code, Cursor or Codex one prompt. It finds the right component and installs it.",
                tone: "dusk",
                media: (
                  <div className="flex flex-col items-center gap-4">
                    <CodeBlock code={agentPrompt} lang="md" className="w-full [&_pre]:whitespace-pre-wrap [&_pre]:pr-10" />
                    <Link href="/docs/agents" className={outlineButton}>
                      Set up your agent <ArrowRight />
                    </Link>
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
          title="Build your next product on one design system"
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
