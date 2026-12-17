import { WordRotate } from "@/registry/werkui/word-rotate";

export default function WordRotateDemo() {
  return (
    <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
      Built for every{" "}
      <WordRotate className="text-primary-text" words={["startup.", "agency.", "SaaS.", "freelancer.", "product team."]} />
    </h2>
  );
}
