"use client";

import * as React from "react";
import { ThemeScope, ThemeSwitcher, type ThemeOption } from "@/registry/werkui/theme-switcher";
import { StatCard, StatCardGroup } from "@/registry/werkui/stat-card";

const themes: ThemeOption[] = [
  { value: "default", label: "Default", swatch: "var(--primary)" },
  {
    value: "elegant",
    label: "Elegant",
    light: { primary: "#ff8e29", "chart-2": "#27d095", background: "#fff4ea" },
    dark: { primary: "#fda665", "chart-2": "#27d095", background: "#151d32", card: "#1d2439" },
  },
  {
    value: "shopzy",
    label: "Shopzy",
    light: { primary: "#0f54f0", "chart-2": "#f3a522" },
    dark: { primary: "#447cf1", "chart-2": "#f3a522", background: "#181618", card: "#1f1e1f" },
  },
];

export default function ThemeSwitcherDemo() {
  const [value, setValue] = React.useState("default");
  const theme = themes.find((t) => t.value === value);

  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-6">
      <ThemeSwitcher options={themes} value={value} onValueChange={setValue} label="Preview theme" />
      <ThemeScope theme={theme} className="w-full rounded-2xl bg-background p-4">
        <StatCardGroup>
          <StatCard label="Customers" value="320" caption="Last 90 days" progress={75} />
          <StatCard label="Orders" value="500" caption="Last 90 days" progress={65} />
          <StatCard label="Refunds" value="20" caption="Last 90 days" progress={35} />
        </StatCardGroup>
      </ThemeScope>
    </div>
  );
}
