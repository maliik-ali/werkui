import type { Metadata } from "next";
import Link from "next/link";
import { glassButton, lightButton } from "@/components/site/buttons";
import { ScaledDemo } from "@/components/site/scaled-demo";
import { comparedOn, compareSources } from "@/lib/compare";
import { components } from "@/lib/components-registry";
import { figmaFiles, figmaUsers } from "@/lib/figma-files";
import { site } from "@/lib/site";
import { templates } from "@/lib/templates";
import { CtaSection } from "@/registry/werkui/cta-section";
import { FaqAccordion } from "@/registry/werkui/faq-accordion";
import { FeatureCards } from "@/registry/werkui/feature-cards";
import { PricingCards, type PricingPlan } from "@/registry/werkui/pricing-cards";
import { SectionHeader } from "@/registry/werkui/section-header";
import { LibraryComparison } from "./library-comparison";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Every WerkUI component is free and MIT licensed. See what comes later and how WerkUI compares with Untitled UI, HeroUI, Magic UI and Kokonut UI.",
};

const plans: PricingPlan[] = [
  {
    name: "Free",
    description: "The whole library as it is today.",
    price: 0,
    priceNote: "MIT license, personal and commercial work",
    featured: true,
    badge: "Available now",
    cta: { label: "Browse components", href: "/docs/components" },
    features: [
      `All ${components.length} components, with source code`,
      `${templates.length} template previews, source on GitHub`,
      "Light and dark theme tokens",
      "Setup for Claude Code, Cursor and Codex",
      `${figmaFiles.length} free Figma files from the same designer`,
    ],
  },
  {
    name: "Pro",
    description: "Finished templates, built from the same components.",
    price: "Later",
    priceNote: "Nothing is on sale yet",
    cta: { label: "Follow on GitHub", href: site.github },
    features: [
      "Planned: landing pages and dashboards for SaaS and AI products",
      "Planned: larger components for AI products",
      "Planned: the full Figma library",
      "Planned: landing pages for Framer and Webflow",
    ],
  },
];

const faqs = [
  { question: "Will free components become paid?", answer: "The code you copy today is MIT licensed, so you can keep using it in any project, including client work. Pro will be new templates and components on top." },
  { question: "What will Pro cost?", answer: "The price is not set. It will be on this page before anything goes on sale." },
  { question: "Can I use the free version for client work?", answer: "Yes. The MIT license covers personal, commercial and client projects. Keep the license notice with the code." },
  {
    question: "When is another library the better choice?",
    answer: "Pick Untitled UI if you need a large, finished Figma kit today. Pick HeroUI for a wide set of form controls and date pickers, Magic UI for animated effects, and Kokonut UI for the widest choice of AI components. WerkUI is younger and smaller. It fits when you want a landing page, a dashboard and an AI screen in one style.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pb-32 sm:pt-24">
        <SectionHeader
          as="h1"
          title="Free to build with today"
          description="Every component is open source. Paid templates come later, and they will use the same system."
        />
        <PricingCards plans={plans} className="mx-auto mt-14 max-w-3xl" />
      </section>

      <section className="border-y bg-muted/60 dark:bg-background">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
          <SectionHeader
            title="Landing page, dashboard and AI in one free library"
            description="None of the libraries compared below covers all three for free. In WerkUI all three share the same tokens, so they look like one product."
          />
          <FeatureCards
            className="mt-12 sm:mt-16"
            items={[
              {
                media: <ScaledDemo slug="feature-cards" className="h-full" />,
                title: "Landing page sections",
                description: "Heroes, pricing, comparisons, FAQs and footers for the page that sells your product.",
                href: "/docs/components#group-Sections",
                linkLabel: "See sections",
              },
              {
                media: <ScaledDemo slug="area-chart-card" className="h-full" />,
                title: "Dashboard parts",
                description: "Charts, metrics, tables and a sidebar for the product behind the page.",
                href: "/docs/components#group-Dashboard",
                linkLabel: "See dashboard parts",
              },
              {
                media: <ScaledDemo slug="prompt-input" className="h-full" />,
                title: "AI components",
                description: "A prompt box, a model selector and prompt suggestions that work together.",
                href: "/docs/components#group-AI",
                linkLabel: "See AI components",
              },
            ]}
          />
        </div>
      </section>

      <section id="compare" className="scroll-mt-16">
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
          <SectionHeader
            title="How WerkUI compares"
            description="Including the places where the others are ahead of us."
          />
          <div className="mt-12 sm:mt-16">
            <LibraryComparison />
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Read on each library&apos;s own pages in {comparedOn}. “Not listed” means we did not find it there. Prices change, so check them at the source:{" "}
            {compareSources.map((source, i) => (
              <span key={source.href}>
                {i > 0 && ", "}
                <a href={source.href} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-foreground">
                  {source.label}
                </a>
              </span>
            ))}
            .
          </p>
        </div>
      </section>

      <section className="border-t">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:py-32 lg:grid-cols-[1fr_2fr]">
          <SectionHeader
            align="left"
            title="Pricing questions"
            description={`From the designer of free Figma files with ${figmaUsers} users.`}
          />
          <FaqAccordion items={faqs} defaultOpen={0} />
        </div>
      </section>

      <div className="px-2 pb-2 sm:px-4 sm:pb-4">
        <CtaSection
          variant="gradient"
          className="rounded-[2rem] sm:rounded-[3rem]"
          title="Start with one component"
          description="Copy it into your project and see if the system fits. No account needed."
          actions={
            <>
              <Link href="/docs/components" className={lightButton}>
                Browse components
              </Link>
              <Link href="/templates" className={glassButton}>
                See templates
              </Link>
            </>
          }
        />
      </div>
    </>
  );
}
