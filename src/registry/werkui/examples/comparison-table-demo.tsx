import { ComparisonTable } from "@/registry/werkui/comparison-table";

export default function ComparisonTableDemo() {
  return (
    <ComparisonTable
      className="max-w-4xl"
      caption="Spreadsheet compared with Acme"
      otherLabel="Spreadsheet"
      oursLabel="Acme"
      rows={[
        { feature: "Setup", other: "Build your own formulas", ours: "Ready in five minutes" },
        { feature: "Teamwork", other: "One editor at a time", ours: "Everyone, live" },
        { feature: "Reports", other: "Copied by hand", ours: "Sent every Monday" },
      ]}
    />
  );
}
