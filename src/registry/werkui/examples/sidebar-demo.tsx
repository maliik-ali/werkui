import { House, LayoutTemplate, Plug, Settings, Star, Tag, Users } from "lucide-react";
import { PageHeader } from "@/registry/werkui/page-header";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
  SidebarSearch,
  SidebarSeparator,
  SidebarTrigger,
  SidebarUser,
} from "@/registry/werkui/sidebar";

export default function SidebarDemo() {
  return (
    <SidebarProvider>
      {/* The transform makes the drawer stay inside this preview box on small screens. */}
      <div className="flex h-[40rem] w-full overflow-hidden rounded-xl border bg-background [transform:translateZ(0)]">
        <Sidebar className="lg:h-full">
          <SidebarHeader>
            <span aria-hidden="true" className="size-6 rounded-md bg-primary" />
            <span className="text-lg font-semibold">Acme</span>
          </SidebarHeader>
          <SidebarSearch />
          <SidebarContent>
            <SidebarGroup label="Dashboard" icon={<House />} active defaultOpen>
              <SidebarItem href="#">All pages</SidebarItem>
              <SidebarItem href="#" active>
                Reports
              </SidebarItem>
              <SidebarItem href="#">Products</SidebarItem>
              <SidebarItem href="#">Tasks</SidebarItem>
            </SidebarGroup>
            <SidebarItem href="#" icon={<Star />}>
              Features
            </SidebarItem>
            <SidebarItem href="#" icon={<Users />} trailing="12">
              Users
            </SidebarItem>
            <SidebarItem href="#" icon={<Tag />}>
              Pricing
            </SidebarItem>
            <SidebarItem href="#" icon={<Plug />}>
              Integrations
            </SidebarItem>
            <SidebarItem href="#" icon={<LayoutTemplate />}>
              Template pages
            </SidebarItem>
            <SidebarSeparator />
            <SidebarItem href="#" icon={<Settings />}>
              Settings
            </SidebarItem>
          </SidebarContent>
          <SidebarFooter>
            <SidebarUser href="#" name="Sam Lee" description="Account settings" />
            <a
              href="#"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              Upgrade plan
            </a>
          </SidebarFooter>
        </Sidebar>
        <main className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-6">
          <PageHeader titleAs="h2" title="Reports" leading={<SidebarTrigger />} />
          <div className="grid min-w-0 flex-1 grid-cols-[repeat(auto-fit,minmax(min(12rem,100%),1fr))] gap-4">
            <div className="rounded-xl border border-dashed bg-card" />
            <div className="rounded-xl border border-dashed bg-card" />
            <div className="hidden rounded-xl border border-dashed bg-card sm:block" />
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
