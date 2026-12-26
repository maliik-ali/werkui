import type { MetadataRoute } from "next";
import { components } from "@/lib/components-registry";
import { site } from "@/lib/site";
import { templates } from "@/lib/templates";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/templates",
    ...templates.map((t) => `/templates/${t.slug}`),
    "/pricing",
    "/docs",
    "/docs/installation",
    "/docs/agents",
    "/docs/components",
    ...components.map((c) => `/docs/components/${c.slug}`),
  ].map((path) => ({ url: `${site.url}${path}` }));
}
