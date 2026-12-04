"use client";

import { usePathname, useRouter } from "next/navigation";
import { LogOut, Settings } from "lucide-react";

import { useCurrentUser, useLogout } from "@/hooks/use-auth";
import { ModeToggle } from "@/components/ui/mode-toggle";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function getPageTitle(pathname: string) {
  if (pathname === "/dashboard/overview") return "Overview";
  if (pathname === "/dashboard") return "Repositories";
  if (pathname === "/dashboard/settings") return "Settings";

  return "Dashboard";
}

export function DashboardHeader() {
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
      .toUpperCase() || "U";

  return (
    <header className="flex h-16 items-center justify-between border-b px-4 sm:px-6">
      <div>
        <h1 className="text-lg font-semibold">
          {getPageTitle(pathname)}
        </h1>
        <p className="hidden text-xs text-muted-foreground sm:block">
          Manage your DevPilot workspace
        </p>
      </div>

      <div className="flex items-center gap-3">
        <ModeToggle />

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
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>

            <span className="hidden text-sm sm:inline">
              {user?.displayName ?? "Account"}
            </span>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span>{user?.displayName ?? "My Account"}</span>
                <span className="text-xs font-normal text-muted-foreground">
                  @{user?.githubUsername ?? "github-user"}
                </span>
              </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={() => router.push("/dashboard/settings")}
            >
              <Settings className="mr-2 size-4" />
              Settings
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={() => logout.mutate()}
              disabled={logout.isPending}
              className="text-destructive focus:text-destructive"
            >
              <LogOut className="mr-2 size-4" />
              {logout.isPending ? "Signing out..." : "Logout"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}