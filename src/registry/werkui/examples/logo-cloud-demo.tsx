import { LogoCloud } from "@/registry/werkui/logo-cloud";

const names = ["Northwind", "Acme", "Globex", "Initech", "Umbrella", "Hooli"];

export default function LogoCloudDemo() {
  return (
    <LogoCloud
      title="Placeholder logos: swap in your customers"
      logos={names.map((n) => (
        <span key={n} className="text-xl font-semibold tracking-tight">
          {n}
        </span>
      ))}
    />
  );
}
