import { CardBridge } from "@/registry/werkui/card-bridge";

const steps = ["Plan", "Build", "Ship"];

export default function CardBridgeDemo() {
  return (
    <ol className="flex drop-shadow-lg">
      {steps.map((step, i) => (
        <li key={step} className="flex items-center">
          {i > 0 && <CardBridge />}
          <span className="grid h-36 w-20 place-items-center rounded-3xl bg-card font-semibold sm:w-32">{step}</span>
        </li>
      ))}
    </ol>
  );
}
