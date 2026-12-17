import { CtaSection } from "@/registry/werkui/cta-section";

export default function CtaSectionDemo() {
  return (
    <CtaSection
      variant="card"
      title="Ready to launch your next page?"
      description="Start with one block and keep going."
      actions={
        <>
          <a href="#" className="inline-flex h-11 items-center rounded-[10px] border bg-card px-5 text-sm font-semibold hover:bg-accent">Docs</a>
          <a href="#" className="inline-flex h-11 items-center rounded-[10px] bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Get started</a>
        </>
      }
    />
  );
}
