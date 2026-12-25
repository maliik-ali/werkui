import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
  SidebarSearch,
  SidebarSeparator,
  SidebarUser,
} from "@/registry/werkui/sidebar";
import { Settings } from "lucide-react";

/** Shared frame of the dashboard templates: the WerkUI sidebar next to the page content. */
export function AppShell({
  brand,
  nav,
  children,
}: {
  brand: string;
  nav: { label: string; icon: React.ReactNode; active?: boolean; trailing?: string }[];
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex w-full bg-background">
        <Sidebar className="lg:static lg:h-auto lg:w-60">
          <SidebarHeader>
            <span aria-hidden className="size-6 rounded-md bg-primary" />
            <span className="text-lg font-semibold">{brand}</span>
          </SidebarHeader>
          <SidebarSearch />
          <SidebarContent>
            {nav.map((item) => (
              <SidebarItem key={item.label} href="#preview" icon={item.icon} active={item.active} trailing={item.trailing}>
                {item.label}
              </SidebarItem>
            ))}
            <SidebarSeparator />
            <SidebarItem href="#preview" icon={<Settings />}>
              Settings
            </SidebarItem>
          </SidebarContent>
          <SidebarFooter>
            <SidebarUser href="#preview" name="Sam Lee" description="Account settings" />
          </SidebarFooter>
        </Sidebar>
        <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-6">{children}</div>
      </div>
    </SidebarProvider>
  );
}
