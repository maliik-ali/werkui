import { buttonVariants } from "@/components/ui/button";
import { installCommand } from "@/lib/site";
import { cn } from "@/lib/utils";
import { CtaSection } from "@/registry/werkui/cta-section";
import AreaChartCardDemo from "@/registry/werkui/examples/area-chart-card-demo";
import PricingCardsDemo from "@/registry/werkui/examples/pricing-cards-demo";
import { HeroSection } from "@/registry/werkui/hero-section";
import { Navbar } from "@/registry/werkui/navbar";
import { PageAssembler, type PageBlock } from "@/registry/werkui/page-assembler";

const button = cn(buttonVariants({ size: "lg" }), "rounded-full px-5");

export const demoBlocks: PageBlock[] = [
  {
    name: "Navbar",
    command: installCommand("navbar"),
    content: (
      <Navbar
        className="static border-border"
        logo={<span className="text-lg font-semibold tracking-tight">Cadence</span>}
        links={[
          { label: "Product", href: "#" },
          { label: "Pricing", href: "#" },
          { label: "Customers", href: "#" },
        ]}
        actions={<span className={button}>Start free</span>}
      />
    ),
  },
  {
    name: "Hero",
    command: installCommand("hero-section"),
    content: (
      <HeroSection
        className="py-12"
        title="Plan the work. Keep the rhythm."
        description="Cadence shows small teams what is planned, what is late and who has room for more."
        actions={<span className={button}>Start free</span>}
      />
    ),
  },
  {
    name: "Chart",
    command: installCommand("area-chart-card"),
    content: (
      <div className="flex justify-center px-6 pb-10">
        <AreaChartCardDemo />
      </div>
    ),
  },
  {
    name: "Pricing",
    command: installCommand("pricing-cards"),
    content: (
      <div className="px-6 pb-10">
        <PricingCardsDemo />
      </div>
    ),
  },
  {
    name: "CTA",
    command: installCommand("cta-section"),
    content: (
      <div className="px-6 pb-6">
        <CtaSection
          variant="gradient"
          title="Start your first week"
          description="Free for teams of three."
          actions={<span className={cn(button, "bg-primary-foreground text-primary")}>Start free</span>}
        />
      </div>
    ),
  },
];

export default function PageAssemblerDemo() {
  return <PageAssembler blocks={demoBlocks} className="max-w-2xl" />;
}
