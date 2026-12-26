import type { Metadata } from "next";
import Link from "next/link";
import { outlineButton, primaryButton } from "@/components/site/buttons";
import { SiteShell } from "@/components/site/site-shell";
import { HeroSection } from "@/registry/werkui/hero-section";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SiteShell>
      <HeroSection
        title="This page does not exist"
        description="The link may be old, or the page has moved. The components and templates are all still here."
        actions={
          <>
            <Link href="/docs/components" className={primaryButton}>
              Browse components
            </Link>
            <Link href="/" className={outlineButton}>
              Go to the home page
            </Link>
          </>
        }
      />
    </SiteShell>
  );
}
