import { CalendarDays } from "lucide-react";
import { Select } from "@/registry/werkui/select";

export default function SelectDemo() {
  return (
    <div className="flex w-full max-w-md flex-wrap items-center justify-center gap-3">
      <Select aria-label="Period" defaultValue="month">
        <option value="week">Week</option>
        <option value="month">Month</option>
        <option value="year">Year</option>
      </Select>
      <Select aria-label="Date range" icon={<CalendarDays />} defaultValue="2026">
        <option value="2025">Jan 2025 - Dec 2025</option>
        <option value="2026">Jan 2026 - Dec 2026</option>
      </Select>
      <Select aria-label="Status" size="sm" defaultValue="all">
        <option value="all">All statuses</option>
        <option value="paid">Paid</option>
        <option value="pending">Pending</option>
      </Select>
    </div>
  );
}
