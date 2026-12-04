"use client";

import { RefreshCw, FolderGit2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import {
  useRepos,
  useRefreshRepos,
  useStartIndexing,
} from "@/hooks/use-repos";

import { RepoCard } from "./repo-card";

export function RepoDashboard() {
  const reposQuery = useRepos();
  const refreshRepos = useRefreshRepos();
  const startIndexing = useStartIndexing();

  const repos = reposQuery.data ?? [];

  const handleIndex = (repoId: string) => {
    startIndexing.mutate(repoId);
  };

  if (reposQuery.isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-9 w-28" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-64 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (reposQuery.isError) {
    return (
      <div className="space-y-4 rounded-xl border p-8 text-center">
        <p className="text-sm text-destructive">
          {reposQuery.error.message || "Could not load repositories."}
        </p>

        <Button
          variant="outline"
          onClick={() => reposQuery.refetch()}
        >
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Repositories
          </h1>

          <p className="text-sm text-muted-foreground">
            Manage and index your GitHub repositories.
          </p>
        </div>

        <Button
          onClick={() => refreshRepos.mutate()}
          disabled={refreshRepos.isPending}
        >
          <RefreshCw
            className={`mr-2 size-4 ${
              refreshRepos.isPending ? "animate-spin" : ""
            }`}
          />
          {refreshRepos.isPending ? "Syncing..." : "Sync GitHub"}
        </Button>
      </div>

      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <FolderGit2 className="size-4" />
        {repos.length} repositories
      </div>

      {repos.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-16 text-center">
          <FolderGit2 className="mb-4 size-10 text-muted-foreground" />

          <h2 className="text-lg font-medium">
            No repositories found
          </h2>

          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Sync your GitHub account to fetch your repositories.
          </p>

          <Button
            className="mt-5"
            onClick={() => refreshRepos.mutate()}
            disabled={refreshRepos.isPending}
          >
            <RefreshCw className="mr-2 size-4" />
            Sync repositories
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {repos.map((repo) => (
            <RepoCard
              key={repo.id}
              repo={repo}
              onIndex={handleIndex}
              isIndexing={startIndexing.isPending}
            />
          ))}
        </div>
      )}
    </div>
  );
}