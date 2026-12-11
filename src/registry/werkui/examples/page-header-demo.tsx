import { Download, Plus } from "lucide-react";
import { PageHeader } from "@/registry/werkui/page-header";

const button =
  "inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export default function PageHeaderDemo() {
  return (
    <div className="w-full max-w-4xl rounded-xl border bg-background p-4 sm:p-6">
      <PageHeader
        titleAs="h2"
        title="Welcome back, Sam"
        description="Measure your advertising ROI and report website traffic."
        actions={
          <>
            <a href="#" className={`${button} border bg-card text-foreground hover:bg-accent`}>
              <Download className="size-4" aria-hidden="true" />
              Export data
            </a>
            <a href="#" className={`${button} bg-primary text-primary-foreground hover:opacity-90`}>
              <Plus className="size-4" aria-hidden="true" />
              Create report
            </a>
          </>
        }
      />
    </div>
  );
}
