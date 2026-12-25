import { TemplateGallery } from "@/registry/werkui/template-gallery";

function Screen() {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <div className="h-3 w-1/3 rounded-full bg-primary/70" />
      <div className="h-24 rounded-lg bg-muted" />
      <div className="grid flex-1 grid-cols-2 gap-3">
        <div className="rounded-lg bg-muted" />
        <div className="rounded-lg bg-primary/15" />
      </div>
    </div>
  );
}

export default function TemplateGalleryDemo() {
  return (
    <div className="w-full max-w-5xl border bg-background">
      <TemplateGallery
        items={[
          { title: "Northwind", category: "Landing page", label: "Free", href: "#northwind", tone: "dusk", meta: "React", preview: <Screen /> },
          { title: "Ledger", category: "Dashboard", label: "$49", href: "#ledger", tone: "sky", meta: "React", preview: <Screen /> },
          { title: "Fable", category: "Portfolio", label: "Free", href: "#fable", tone: "sunset", meta: "React", preview: <Screen /> },
        ]}
      />
    </div>
  );
}
