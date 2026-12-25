import { Compass, MonitorSmartphone, PenTool } from "lucide-react";
import { ComparisonTable } from "@/registry/werkui/comparison-table";
import { FaqAccordion } from "@/registry/werkui/faq-accordion";
import { FeatureCards } from "@/registry/werkui/feature-cards";
import { Footer } from "@/registry/werkui/footer";
import { GradientPanel } from "@/registry/werkui/gradient-panel";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { Marquee } from "@/registry/werkui/marquee";
import { Navbar } from "@/registry/werkui/navbar";
import { SectionHeader } from "@/registry/werkui/section-header";
import { SelectionText } from "@/registry/werkui/selection-text";
import { StatsGrid } from "@/registry/werkui/stats-grid";
import { outlineButton, primaryButton } from "./ui";

export default function AgencyLanding() {
  return (
    <div className="bg-background">
      <Navbar
        className="static"
        logo={<span className="text-lg font-semibold tracking-tight">Fieldwork</span>}
        links={[
          { label: "Work", href: "#preview" },
          { label: "Services", href: "#preview" },
          { label: "Studio", href: "#preview" },
        ]}
        actions={<a href="#preview" className={primaryButton}>Book a call</a>}
      />
      <GridFrame className="px-6 py-24 sm:px-12">
        <h2 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-7xl">
          Brands and sites with a point of <SelectionText cursorLabel="Fieldwork">view</SelectionText>
        </h2>
        <p className="mt-14 max-w-xl text-lg text-muted-foreground">
          A four-person studio for founders who want the site to look like the product feels.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#preview" className={primaryButton}>Book a call</a>
          <a href="#preview" className={outlineButton}>See the work</a>
        </div>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="grid gap-4 p-4 sm:grid-cols-2">
        <GradientPanel tone="sunset" className="flex aspect-[4/3] items-end p-8 text-foreground">
          <p className="text-3xl font-semibold tracking-tight">Tidewater, brand and site</p>
        </GradientPanel>
        <GradientPanel tone="brand" className="flex aspect-[4/3] items-end p-8">
          <p className="text-3xl font-semibold tracking-tight">Lumen, product launch</p>
        </GradientPanel>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="px-6 py-20 sm:px-12">
        <SectionHeader align="left" title="What we do" description="Three services, one team from first sketch to launch." />
        <FeatureCards
          className="mt-10"
          minCardWidth={15}
          items={[
            { icon: <Compass />, title: "Strategy", description: "Positioning, naming and the story behind the page." },
            { icon: <PenTool />, title: "Design", description: "Identity, interface and a system you can keep using." },
            { icon: <MonitorSmartphone />, title: "Build", description: "Fast, responsive sites your team can edit." },
          ]}
        />
      </GridFrame>
      <GridFrame className="border-y py-6">
        <Marquee className="p-0 [--gap:3rem]">
          {["Brand identity", "Web design", "Design systems", "Launch films", "Art direction"].map((word) => (
            <span key={word} className="text-2xl font-semibold tracking-tight text-muted-foreground">{word}</span>
          ))}
        </Marquee>
      </GridFrame>
      <GridFrame className="px-6 py-20 sm:px-12">
        <StatsGrid
          items={[
            { value: 48, title: "Projects shipped" },
            { value: 6, suffix: " wk", title: "Average project" },
            { value: 9, title: "Countries" },
          ]}
        />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="px-4 py-20 sm:px-12">
        <ComparisonTable
          caption="A big agency compared with Fieldwork"
          otherLabel="Big agency"
          oursLabel="Fieldwork"
          rows={[
            { feature: "Who you talk to", other: "An account manager", ours: "The designer" },
            { feature: "First concept", other: "Five weeks", ours: "Five days" },
            { feature: "Handover", other: "A PDF", ours: "A working design system" },
          ]}
        />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="px-6 py-20 sm:px-12">
        <FaqAccordion
          items={[
            { question: "How do projects start?", answer: "With a 30-minute call and a one-page plan." },
            { question: "Do you work with existing brands?", answer: "Yes. We often extend an identity instead of replacing it." },
          ]}
        />
      </GridFrame>
      <Footer
        logo={<span className="text-lg font-semibold tracking-tight">Fieldwork</span>}
        columns={[{ title: "Studio", links: [{ label: "Work", href: "#preview" }, { label: "Contact", href: "#preview" }] }]}
        wordmark="Fieldwork"
      />
    </div>
  );
}
