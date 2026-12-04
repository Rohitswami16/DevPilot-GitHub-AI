
"use client";

import React, { Suspense } from "react";
import Link from "next/link";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { AlertCircle } from "lucide-react";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { GitHubIcon } from "@/components/icons/github-icon";
// import { BrandMark } from "@/components/layout/app-shell";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";

import {buttonVariants } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Spinner } from "@/components/ui/spinner";
import {cn} from "@/lib/utils";
import {getGithubLogoinUrl } from "@/lib/api";
import { useCurrentUser } from "@/hooks/use-auth";

function LoginLoading() {
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <Spinner className="h-8 w-8" />
    </div>
  );
}

function LoginContent() {
   
    
  const params = useSearchParams();
  const router = useRouter();
  const error = params.get("error");
  const next = params.get("next") || "/dashboard";
const {data: user, isLoading} = useCurrentUser();

// if (isLoading || user) {
//     return <LoginLoading />;
// }

useEffect(() => {
    if (!isLoading && user) {
        router.replace(next.startsWith("/") ? next : "/dashboard");
    }
}, [isLoading, user, next, router]);

  const githubLoginUrl =
    "http://localhost:8080/oauth2/authorization/github";

  return (
    <div className="relative flex min-h-svh flex-col overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--primary)/10%,transparent_55%)]" />

      <header className="relative z-10 flex h-14 items-center justify-between px-4">
        <Link href="/">
          <span className="font-semibold">DevPilot</span>
        </Link>
        <ModeToggle />
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10">
        <Card className="w-full max-w-sm border-border/70 bg-card/90 shadow-lg shadow-foreground/5 backdrop-blur-xl">
          <CardHeader className="space-y-4 text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-foreground text-background">
              <GitHubIcon className="size-6" />
            </div>

            <div className="space-y-1">
              <CardTitle className="text-xl">
                Sign in
              </CardTitle>

              <CardDescription>
                Connect GitHub to chat with your repositories.
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle />
                <AlertTitle>Sign-in failed</AlertTitle>
                <AlertDescription>
                  Please try again.
                </AlertDescription>
              </Alert>
            )}

            <a
              href={githubLoginUrl}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              <GitHubIcon className="size-5" />
              Continue with GitHub
            </a>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginLoading />}>
      <LoginContent />
    </Suspense>
  );
}
