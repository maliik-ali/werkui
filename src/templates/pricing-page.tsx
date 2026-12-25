import { AnnouncementBanner } from "@/registry/werkui/announcement-banner";
import { ComparisonTable } from "@/registry/werkui/comparison-table";
import { CtaSection } from "@/registry/werkui/cta-section";
import { FaqAccordion } from "@/registry/werkui/faq-accordion";
import { Footer } from "@/registry/werkui/footer";
import { HeroSection } from "@/registry/werkui/hero-section";
import { LogoCloud } from "@/registry/werkui/logo-cloud";
import { Navbar } from "@/registry/werkui/navbar";
import { SectionHeader } from "@/registry/werkui/section-header";
import PricingCardsDemo from "@/registry/werkui/examples/pricing-cards-demo";
import { outlineButton, primaryButton } from "./ui";

export default function PricingPage() {
  return (
    <div className="bg-background">
      <Navbar
        className="static"
        logo={<span className="text-lg font-semibold tracking-tight">Tally</span>}
        links={[
          { label: "Product", href: "#preview" },
          { label: "Pricing", href: "#preview" },
          { label: "Help", href: "#preview" },
        ]}
        actions={<a href="#preview" className={primaryButton}>Try it free</a>}
      />
      <HeroSection
        className="pb-10"
        announcement={<AnnouncementBanner href="#preview" badge="New">Yearly plans are here</AnnouncementBanner>}
        title="A price for every size of team"
        description="Start free. Upgrade when invoices start going out every week."
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24">
        <PricingCardsDemo />
        <LogoCloud
          title="Connects to the tools you already pay for"
          logos={["Banking", "Payroll", "Tax", "Calendar", "Email"].map((name) => (
            <span key={name} className="text-xl font-semibold tracking-tight">{name}</span>
          ))}
        />
        <div>
          <SectionHeader title="Why not a spreadsheet?" className="mb-12" />
          <ComparisonTable
            caption="A spreadsheet compared with Tally"
            otherLabel="Spreadsheet"
            oursLabel="Tally"
            rows={[
              { feature: "Setup", other: "Build your own formulas", ours: "Ready in five minutes" },
              { feature: "Late invoices", other: "Remember to check", ours: "Reminders go out for you" },
              { feature: "Tax season", other: "A long weekend", ours: "One export" },
              { feature: "Teamwork", other: "One editor at a time", ours: "Everyone, live" },
            ]}
          />
        </div>
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <SectionHeader align="left" title="Questions about billing" />
          <FaqAccordion
            defaultOpen={0}
            items={[
              { question: "Can I change plans later?", answer: "Yes, at any time. The difference is worked out by the day." },
              { question: "What happens when I cancel?", answer: "You keep access until the end of the period and can export everything." },
              { question: "Do you offer invoices?", answer: "Every payment comes with a PDF invoice." },
            ]}
          />
        </div>
        <CtaSection variant="card" title="Send your first invoice today" actions={<a href="#preview" className={outlineButton}>Try it free</a>} />
      </div>
      <Footer
        logo={<span className="text-lg font-semibold tracking-tight">Tally</span>}
        columns={[
          { title: "Product", links: [{ label: "Pricing", href: "#preview" }] },
          { title: "Company", links: [{ label: "Contact", href: "#preview" }] },
        ]}
        bottom={<p>© 2026 Tally</p>}
      />
    </div>
  );
}
