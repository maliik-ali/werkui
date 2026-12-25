export const site = {
  name: "WerkUI",
  tagline: "The design system for SaaS and agency sites",
  description:
    "A free, open-source design system: theme tokens, React components and templates for SaaS and agency landing pages and dashboards. Built with Tailwind CSS and installed with the shadcn CLI.",
  url: "https://www.werkui.com",
  github: "https://github.com/maliik-ali/werkui",
  githubRepo: "maliik-ali/werkui",
};

export const installCommand = (slug: string) =>
  `npx shadcn@latest add ${site.url}/r/${slug}.json`;
