import { BarChart3, CalendarDays, Layers, Users, Zap } from "lucide-react";
import { BentoCard, BentoGrid } from "@/registry/werkui/bento-grid";
import { CtaSection } from "@/registry/werkui/cta-section";
import { FeatureSteps } from "@/registry/werkui/feature-steps";
import { Footer } from "@/registry/werkui/footer";
import { GradientPanel } from "@/registry/werkui/gradient-panel";
import { HeroSection } from "@/registry/werkui/hero-section";
import { MetricCard, MetricCardGrid } from "@/registry/werkui/metric-card";
import { Navbar } from "@/registry/werkui/navbar";
import { SectionHeader } from "@/registry/werkui/section-header";
import { StatCard, StatCardGroup } from "@/registry/werkui/stat-card";
import AreaChartCardDemo from "@/registry/werkui/examples/area-chart-card-demo";
import PricingCardsDemo from "@/registry/werkui/examples/pricing-cards-demo";
import { lightButton, primaryButton } from "./ui";

const glow = <div className="absolute -right-10 -top-10 size-48 rounded-full bg-primary/15 blur-3xl" />;

export default function SaasLanding() {
  return (
    <div className="bg-background">
      <Navbar
        className="static"
        logo={<span className="text-lg font-semibold tracking-tight">Cadence</span>}
        links={[
          { label: "Product", href: "#preview" },
          { label: "Pricing", href: "#preview" },
          { label: "Customers", href: "#preview" },
        ]}
        actions={<a href="#preview" className={primaryButton}>Start free</a>}
      />
      <div className="px-3">
        <GradientPanel>
          <HeroSection
            tone="inverted"
            className="pb-0"
            title="Plan the work. Keep the rhythm."
            description="Cadence shows small teams what is planned, what is late and who has room for more."
            actions={<a href="#preview" className={lightButton}>Start free</a>}
            media={
              <div className="mx-auto max-w-3xl rounded-t-3xl border border-b-0 border-primary-foreground/30 bg-primary-foreground/20 p-3 pb-0 text-left text-foreground">
                <AreaChartCardDemo />
              </div>
            }
          />
        </GradientPanel>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-6 py-24">
        <div>
          <SectionHeader title="One place for the whole week" description="Projects, people and hours on the same page." />
          <FeatureSteps
            className="mt-14"
            items={[
              {
                icon: <CalendarDays />,
                title: "Plan the week",
                description: "Drop projects on a shared calendar and see where the gaps are.",
                media: (
                  <MetricCardGrid>
                    <MetricCard label="Planned hours" value="126" delta={8.2} icon={<CalendarDays />} />
                  </MetricCardGrid>
                ),
              },
              {
                icon: <Users />,
                title: "Share the load",
                description: "Move work between people before anyone is over capacity.",
                tone: "dusk",
                media: (
                  <StatCardGroup>
                    <StatCard label="Capacity" value="82%" caption="Design team" progress={82} />
                  </StatCardGroup>
                ),
              },
              {
                icon: <Zap />,
                title: "Ship on time",
                description: "Get a note when a project is about to run late.",
                tone: "mint",
                media: <MetricCard label="On time" value="94%" delta={3.4} icon={<Zap />} />,
              },
            ]}
          />
        </div>
        <BentoGrid>
          <BentoCard className="md:col-span-2" name="Reports without the spreadsheet" description="Every project, budget and hour in one weekly summary." icon={<BarChart3 />} background={glow} />
          <BentoCard name="Templates for repeat work" description="Start the next project from the last one." icon={<Layers />} background={glow} />
        </BentoGrid>
        <PricingCardsDemo />
        <CtaSection variant="gradient" title="Start your first week" description="Free for teams of three." actions={<a href="#preview" className={lightButton}>Start free</a>} />
      </div>
      <Footer
        logo={<span className="text-lg font-semibold tracking-tight">Cadence</span>}
        description="Planning for small teams."
        columns={[
          { title: "Product", links: [{ label: "Features", href: "#preview" }, { label: "Pricing", href: "#preview" }] },
          { title: "Company", links: [{ label: "About", href: "#preview" }, { label: "Contact", href: "#preview" }] },
        ]}
        bottom={<p>© 2026 Cadence</p>}
      />
    </div>
  );
}
