"use client";

import {
  User,
  ShieldCheck,
  Settings,
} from "lucide-react";

import { GitHubIcon } from "../icons/github-icon";
import { useCurrentUser } from "@/hooks/use-auth";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function SettingsDashboard() {
  const { data: user, isLoading, isError } = useCurrentUser();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-48 rounded-xl" />
      </div>
    );
  }

  if (isError || !user) {
    return (
      <p className="text-sm text-destructive">
        Could not load your account information.
      </p>
    );
  }

  const initials =
    user.displayName
      ?.split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Settings
        </h1>
        <p className="text-sm text-muted-foreground">
          Manage your DevPilot account and preferences.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <User className="size-5 text-muted-foreground" />
            <CardTitle>GitHub Account</CardTitle>
          </div>

          <CardDescription>
            Your connected GitHub account information.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <Avatar className="size-16">
              <AvatarImage
                src={user.avatarUrl}
                alt={user.displayName}
              />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold">
                {user.displayName}
              </h3>

              <p className="text-sm text-muted-foreground">
                @{user.githubUsername}
              </p>
            </div>

            <Badge variant="outline" className="w-fit">
              <ShieldCheck className="mr-1 size-3" />
              Connected
            </Badge>
          </div>

          <div className="mt-6 grid gap-4 border-t pt-5 sm:grid-cols-2">
            <div>
              <p className="text-xs text-muted-foreground">
                Display Name
              </p>
              <p className="mt-1 text-sm font-medium">
                {user.displayName}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                GitHub Username
              </p>
              <p className="mt-1 text-sm font-medium">
                {user.githubUsername}
              </p>
            </div>


          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Settings className="size-5 text-muted-foreground" />
            <CardTitle>Application</CardTitle>
          </div>

          <CardDescription>
            DevPilot application information.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium">Application</p>
              <p className="text-sm text-muted-foreground">
                AI-powered GitHub repository assistant
              </p>
            </div>

            <Badge variant="secondary">DevPilot</Badge>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <GitHubIcon className="size-5 text-muted-foreground" />
            <CardTitle>GitHub Integration</CardTitle>
          </div>

          <CardDescription>
            Your GitHub account is connected through OAuth.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-muted-foreground">
            DevPilot uses your authorized GitHub connection to
            retrieve repositories and their contents.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}