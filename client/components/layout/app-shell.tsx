
"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, Settings } from "lucide-react";

import { DevPilotIcon } from "@/components/icons/devpilot-icon";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { useCurrentUser, useLogout } from "@/hooks/use-auth";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Separator } from "@/components/ui/separator";

import {
  Sidebar,
  SidebarContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import {
  dashboardNavGroups,
  isDashboardNavActive,
} from "@/lib/dashboard-nav";

type AppShellProps = {
  children: ReactNode;
  title?: string;
  description?: string;
  actions?: ReactNode;
  hideHeader?: boolean;
};

export function AppShell({
  children,
  title,
  description,
  actions,
  hideHeader = false,
}: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  const { data: user } = useCurrentUser();
  const logout = useLogout();

  const initials =
    user?.displayName
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() ?? "U";

  return (
    <SidebarProvider>
      {/* Sidebar */}
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-2 py-2"
          >
            <DevPilotIcon className="size-8" />

            <span className="font-semibold group-data-[collapsible=icon]:hidden">
              DevPilot
            </span>
          </Link>
        </SidebarHeader>

        <SidebarContent>
          {dashboardNavGroups.map((group) => (
            <div key={group.label}>
              <SidebarGroupLabel>
                {group.label}
              </SidebarGroupLabel>

              <SidebarMenu>
                {group.items.map((item) => {
                  const active = isDashboardNavActive(
                    pathname,
                    item.href,
                    item.exact
                  );

                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        isActive={active}
                        tooltip={item.label}
                        onClick={() => router.push(item.href)}
                      >
                        <item.icon />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </div>
          ))}
        </SidebarContent>
      </Sidebar>

      {/* Main Workspace */}
      <SidebarInset>
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b px-4">
          {/* Left Header */}
          <div className="flex items-center gap-3">
            <SidebarTrigger />

            <Separator
              orientation="vertical"
              className="h-5"
            />

            <span className="text-sm font-medium">
              DevPilot Workspace
            </span>
          </div>

          {/* Right Header */}
          <div className="flex items-center gap-2">
            <ModeToggle />

            {/* Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    className="flex items-center gap-2"
                  />
                }
              >
                <Avatar className="size-8">
                  <AvatarImage
                    src={user?.avatarUrl}
                    alt={user?.displayName ?? "User"}
                  />

                  <AvatarFallback>
                    {initials}
                  </AvatarFallback>
                </Avatar>

                <span className="hidden text-sm sm:inline">
                  {user?.displayName ?? "Account"}
                </span>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                align="end"
                className="w-56"
              >
                <DropdownMenuLabel>
                  {user?.githubUsername ?? "My Account"}
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                <DropdownMenuGroup>
                  <DropdownMenuItem
                    onClick={() =>
                      router.push("/dashboard/settings")
                    }
                  >
                    <Settings className="mr-2 size-4" />
                    Settings
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Always Visible Logout Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => logout.mutate()}
              disabled={logout.isPending}
            >
              <LogOut className="mr-2 size-4" />

              {logout.isPending
                ? "Signing out..."
                : "Logout"}
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6">
          {!hideHeader &&
            (title || description || actions) && (
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  {title && (
                    <h1 className="text-2xl font-bold tracking-tight">
                      {title}
                    </h1>
                  )}

                  {description && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {description}
                    </p>
                  )}
                </div>

                {actions && <div>{actions}</div>}
              </div>
            )}

          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
