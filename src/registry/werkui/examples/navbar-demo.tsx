import { ChartNoAxesColumn, ShieldCheck, Workflow } from "lucide-react";
import { Navbar } from "@/registry/werkui/navbar";
import { Button } from "@/components/ui/button";

export default function NavbarDemo() {
  return (
    <div className="w-full rounded-xl border bg-background">
      <Navbar
        className="rounded-xl"
        logo={<span className="text-lg font-semibold tracking-tight">Acme</span>}
        links={[
          {
            label: "Product",
            items: [
              { label: "Analytics", href: "#analytics", description: "See what people do", icon: <ChartNoAxesColumn /> },
              { label: "Automation", href: "#automation", description: "Let routine work run itself", icon: <Workflow /> },
              { label: "Security", href: "#security", description: "Roles, logs and single sign-on", icon: <ShieldCheck /> },
            ],
          },
          { label: "Pricing", href: "#pricing" },
          { label: "Customers", href: "#customers" },
          { label: "Docs", href: "#docs" },
        ]}
        actions={
          <>
            <Button variant="ghost" size="sm">Sign in</Button>
            <Button size="sm" className="rounded-full">Get started</Button>
          </>
        }
      />
    </div>
  );
}
