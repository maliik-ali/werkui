import Link from "next/link";
import { site } from "@/lib/site";
import { templates } from "@/lib/templates";
import { Footer } from "@/registry/werkui/footer";

const link = "underline underline-offset-4 hover:text-foreground";

export function SiteFooter() {
  return (
    <Footer
      logo={
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span aria-hidden className="grid size-8 place-items-center rounded-lg bg-primary text-sm text-primary-foreground">W</span>
          WerkUI
        </Link>
      }
      description="The free, open-source design system for SaaS and AI landing pages and dashboards."
      columns={[
        {
          title: "Design system",
          links: [
            { label: "Foundations", href: "/#foundations" },
            { label: "Components", href: "/docs/components" },
            { label: "Introduction", href: "/docs" },
            { label: "Installation", href: "/docs/installation" },
            { label: "AI agents", href: "/docs/agents" },
          ],
        },
        { title: "Templates", links: templates.map((t) => ({ label: t.title, href: `/templates/${t.slug}` })) },
        {
          title: "Project",
          links: [
            { label: "Pricing", href: "/pricing" },
            { label: "GitHub", href: site.github },
            { label: "Malik Ali", href: "https://malikali.de" },
            { label: "Rayvens", href: "https://rayvens.com" },
          ],
        },
      ]}
      bottom={
        <p>
          Designed by <a href="https://malikali.de" className={link}>Malik</a> and code by{" "}
          <a href="https://rayvens.com" className={link}>Rayvens</a>. Open source under the MIT license.
        </p>
      }
      wordmark="WerkUI"
    />
  );
}
