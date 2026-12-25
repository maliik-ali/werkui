import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";

export default function GridFrameDemo() {
  return (
    <div className="w-full bg-background">
      <GridFrame className="px-6 py-16 text-center">
        <p className="text-3xl font-semibold tracking-tight">First section</p>
        <p className="mt-2 text-muted-foreground">Guide lines run down both sides.</p>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="px-6 py-16 text-center">
        <p className="text-3xl font-semibold tracking-tight">Second section</p>
        <p className="mt-2 text-muted-foreground">The hatched band separates the two.</p>
      </GridFrame>
    </div>
  );
}
