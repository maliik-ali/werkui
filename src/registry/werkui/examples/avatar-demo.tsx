import { Avatar, AvatarGroup } from "@/registry/werkui/avatar";

export default function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <div className="flex items-center gap-3">
        <Avatar name="Sam Lee" size="sm" />
        <Avatar name="Ava Chen" status="online" />
        <Avatar name="Noah Patel" size="lg" status="away" />
      </div>
      <AvatarGroup max={4}>
        <Avatar name="Sam Lee" />
        <Avatar name="Ava Chen" />
        <Avatar name="Noah Patel" />
        <Avatar name="Mia Lopez" />
        <Avatar name="Leo Brown" />
        <Avatar name="Zoe Kim" />
      </AvatarGroup>
    </div>
  );
}
