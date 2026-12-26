export type FigmaFile = { title: string; description: string; href: string; users: number };

// Counts as shown on Figma Community on 2026-12-26. Update them by hand now and then.
export const figmaFiles: FigmaFile[] = [
  {
    title: "Free Dark Admin Dashboards",
    description: "Dark dashboard screens with sign-in pages.",
    href: "https://www.figma.com/community/file/1325597018063319916/free-dark-admin-dashboards",
    users: 65700,
  },
  {
    title: "Free Admin Dashboard UI Kit",
    description: "Pre-made admin screens and the components behind them.",
    href: "https://www.figma.com/community/file/1244293267600418871/free-admin-dashboard-ui-kit",
    users: 18200,
  },
  {
    title: "Free Admin Dashboard",
    description: "A light admin dashboard with three sign-in pages.",
    href: "https://www.figma.com/community/file/1338165781528249556/free-admin-dashboard",
    users: 4700,
  },
  {
    title: "Free Agency Template",
    description: "An agency landing page in light and dark, with variables.",
    href: "https://www.figma.com/community/file/1139461043419966408/free-agency-template",
    users: 1900,
  },
];

const total = figmaFiles.reduce((sum, file) => sum + file.users, 0);

/** For example "90k+". Rounded down to the nearest ten thousand. */
export const figmaUsers = `${Math.floor(total / 10000) * 10}k+`;
