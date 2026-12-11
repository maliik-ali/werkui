import { ProgressList } from "@/registry/werkui/progress-list";

export default function ProgressListDemo() {
  return (
    <div className="w-full max-w-sm rounded-xl border bg-card p-5 shadow-sm">
      <h3 className="mb-4 text-base font-medium">Users by country</h3>
      <ProgressList
        items={[
          { label: "United States", value: 30 },
          { label: "United Kingdom", value: 20 },
          { label: "Canada", value: 20 },
          { label: "Australia", value: 15 },
          { label: "Spain", value: 15 },
        ]}
      />
    </div>
  );
}
