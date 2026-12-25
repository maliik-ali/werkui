import { SelectionText } from "@/registry/werkui/selection-text";

export default function SelectionTextDemo() {
  return (
    <p className="px-4 pb-8 text-center text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
      Made with the same <SelectionText cursorLabel="You">system</SelectionText>
    </p>
  );
}
