
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  Code2,
  MessageSquare,
  GitBranch,
} from "lucide-react";

import { GitHubIcon } from "@/components/icons/github-icon";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { DevPilotIcon } from "@/components/icons/devpilot-icon";

export default function Home() {
  return (
    <main className="min-h-svh bg-background">
      {/* Navbar */}
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2">
            <DevPilotIcon className="size-8" />
            <span className="text-lg font-bold tracking-tight">
              DevPilot
            </span>
          </Link>

          <nav className="flex items-center gap-3">
            <ModeToggle />

            <Link
              href="/login"
              className="inline-flex h-9 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              Log in
            </Link>

            <Link
              href="/login"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
            >
              Get Started
              <ArrowRight className="size-4" />
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto flex max-w-7xl flex-col items-center px-6 pb-24 pt-28 text-center">
        <div className="mb-8 flex items-center gap-2 rounded-full border px-4 py-2 text-sm text-muted-foreground">
          <Sparkles className="size-4 text-primary" />
          Your AI-powered GitHub companion
        </div>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Your GitHub Repository,
          <span className="block text-primary">
            Explained by AI.
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          Stop digging through unfamiliar codebases.
          Connect your GitHub repository, ask questions,
          and understand your code with DevPilot.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/login"
            className="inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            <GitHubIcon className="mr-2 size-5" />
            Continue with GitHub
            <ArrowRight className="ml-2 size-4" />
          </Link>

          <Link
            href="#features"
            className="inline-flex h-11 items-center justify-center rounded-md border bg-background px-6 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Explore Features
          </Link>
        </div>

        <p className="mt-5 text-xs text-muted-foreground">
          Connect your GitHub account to get started.
        </p>

        {/* Product Preview */}
        <div className="mt-20 w-full max-w-5xl rounded-xl border bg-card p-3 shadow-2xl">
          <div className="flex items-center gap-2 border-b px-3 pb-3">
            <span className="size-3 rounded-full bg-red-400" />
            <span className="size-3 rounded-full bg-yellow-400" />
            <span className="size-3 rounded-full bg-green-400" />

            <span className="ml-3 text-xs text-muted-foreground">
              DevPilot Workspace
            </span>
          </div>

          <div className="grid min-h-72 gap-4 p-5 text-left md:grid-cols-[1fr_2fr]">
            {/* Repository Panel */}
            <div className="rounded-lg border p-4">
              <p className="mb-4 text-sm font-semibold">
                Repository
              </p>

              <div className="flex items-center gap-2 rounded-md bg-muted p-3 text-sm">
                <GitBranch className="size-4" />
                my-awesome-project
              </div>

              <p className="mt-5 text-xs text-muted-foreground">
                Repository overview
              </p>

              <div className="mt-3 space-y-3">
                <div className="h-2 w-4/5 rounded bg-muted" />
                <div className="h-2 w-3/5 rounded bg-muted" />
                <div className="h-2 w-2/3 rounded bg-muted" />
              </div>
            </div>

            {/* AI Chat Panel */}
            <div className="flex flex-col rounded-lg border p-4">
              <div className="flex items-center gap-2 border-b pb-3">
                <Sparkles className="size-4 text-primary" />
                <span className="text-sm font-semibold">
                  Ask DevPilot
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-center gap-4 py-6">
                <div className="max-w-sm rounded-lg bg-muted p-3 text-sm">
                  How does authentication work in this project?
                </div>

                <div className="ml-auto max-w-md rounded-lg border p-3 text-sm">
                  <p className="mb-2 font-medium">
                    DevPilot AI
                  </p>

                  I can help explain the authentication flow,
                  identify key files, and trace how the components
                  work together.
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-lg border p-3 text-sm text-muted-foreground">
                <MessageSquare className="size-4" />
                Ask anything about your repository...
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Understand code. Faster.
            </h2>

            <p className="mt-4 text-muted-foreground">
              Everything you need to explore and understand your
              GitHub repositories.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: GitHubIcon,
                title: "GitHub Integration",
                description:
                  "Connect your repositories and explore your codebase in one workspace.",
              },
              {
                icon: Sparkles,
                title: "AI-Powered Understanding",
                description:
                  "Use retrieval-augmented generation to get context-aware answers about your code.",
              },
              {
                icon: Code2,
                title: "Repository Intelligence",
                description:
                  "Navigate unfamiliar projects and understand their structure and implementation.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border bg-card p-7 transition-colors hover:border-primary/50"
              >
                <feature.icon className="mb-5 size-8 text-primary" />

                <h3 className="text-lg font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Ready to understand your codebase?
        </h2>

        <p className="mt-4 text-muted-foreground">
          Bring your GitHub repositories and let DevPilot help you
          explore them.
        </p>

        <Link
          href="/login"
          className="mt-8 inline-flex h-11 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
        >
          <GitHubIcon className="mr-2 size-5" />
          Get Started with GitHub
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-7 text-sm text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <DevPilotIcon className="size-6" />
            <span className="font-semibold text-foreground">
              DevPilot
            </span>
          </div>

          <p>Built to make understanding code easier.</p>
        </div>
      </footer>
    </main>
  );
}
