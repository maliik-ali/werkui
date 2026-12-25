import type { ComponentType } from "react";
import type { GradientTone } from "@/registry/werkui/gradient-panel";
import AdminDashboard from "@/templates/admin-dashboard";
import AgencyLanding from "@/templates/agency-landing";
import AnalyticsDashboard from "@/templates/analytics-dashboard";
import PricingPage from "@/templates/pricing-page";
import SaasLanding from "@/templates/saas-landing";
import StoreDashboard from "@/templates/store-dashboard";

export type Template = {
  slug: string;
  title: string;
  description: string;
  category: "Landing page" | "Dashboard";
  tone: GradientTone;
  Page: ComponentType;
  /** Slugs of the library components the page is built from. */
  uses: string[];
};

// Screenshots live in public/templates. Rebuild them with `npm run templates:shots` after changing a template.
export const templates: Template[] = [
  {
    slug: "saas-landing",
    title: "SaaS landing",
    description: "A product page with a gradient hero, a feature walkthrough, pricing and a closing call to action.",
    category: "Landing page",
    tone: "sunset",
    Page: SaasLanding,
    uses: ["navbar", "gradient-panel", "hero-section", "area-chart-card", "section-header", "feature-steps", "metric-card", "stat-card", "bento-grid", "pricing-cards", "cta-section", "footer"],
  },
  {
    slug: "admin-dashboard",
    title: "Admin dashboard",
    description: "An overview screen with metrics, a revenue chart, a device gauge and recent orders.",
    category: "Dashboard",
    tone: "sky",
    Page: AdminDashboard,
    uses: ["sidebar", "page-header", "metric-card", "area-chart-card", "gauge-chart-card", "data-table", "select", "sparkline-card"],
  },
  {
    slug: "agency-landing",
    title: "Agency landing",
    description: "A studio page on a lined grid with case studies, services, numbers and a comparison.",
    category: "Landing page",
    tone: "dusk",
    Page: AgencyLanding,
    uses: ["navbar", "grid-frame", "selection-text", "gradient-panel", "section-header", "feature-cards", "marquee", "stats-grid", "comparison-table", "faq-accordion", "footer"],
  },
  {
    slug: "analytics-dashboard",
    title: "Analytics dashboard",
    description: "Traffic, goals and sources for a marketing team, with a period filter.",
    category: "Dashboard",
    tone: "dusk",
    Page: AnalyticsDashboard,
    uses: ["sidebar", "page-header", "select", "bar-chart-card", "stat-card", "sparkline-card", "progress-list", "area-chart-card"],
  },
  {
    slug: "pricing-page",
    title: "Pricing page",
    description: "Plans with a billing toggle, a comparison, billing questions and a closing call to action.",
    category: "Landing page",
    tone: "mint",
    Page: PricingPage,
    uses: ["navbar", "announcement-banner", "hero-section", "pricing-cards", "logo-cloud", "section-header", "comparison-table", "faq-accordion", "cta-section", "footer"],
  },
  {
    slug: "store-dashboard",
    title: "Store dashboard",
    description: "Orders, stock movement and shipping for a small online shop.",
    category: "Dashboard",
    tone: "sunset",
    Page: StoreDashboard,
    uses: ["sidebar", "page-header", "metric-card", "data-table", "avatar", "select"],
  },
];

export const getTemplate = (slug: string) => templates.find((t) => t.slug === slug);
