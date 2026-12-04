
"use client";

import {
    ExternalLink,
    FolderGit2,
    Globe,
    Lock,
    Play,
    MessageSquare,
    RefreshCw,
} from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import type { Repository } from "@/lib/api";

import { LanguageBadge } from "./language-badge";
import { RepoStatus } from "./repo-status";
import { IndexErrorAlert } from "./index-error-alert";
import { getRepoProgress } from "@/hooks/use-repos";

type RepoCardProps = {
    repo: Repository;
    onIndex?: (repoId: string) => void;
    isIndexing?: boolean;
};

export function RepoCard({
    repo,
    onIndex,
    isIndexing = false,
}: RepoCardProps) {
    const progress = getRepoProgress(repo);

    const isReady = repo.indexStatus === "READY";
    const isFailed = repo.indexStatus === "FAILED";
    const isCurrentlyIndexing =
        repo.indexStatus === "INDEXING" || isIndexing;

    return (
        <Card className="group min-w-0 overflow-hidden transition-colors hover:border-primary/40">
            <CardHeader className="space-y-3">
                <div className="flex w-full min-w-0 items-center gap-3">
                    {/* Repository information */}
                    <div className="flex min-w-0 flex-1 items-center gap-3 overflow-hidden">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                            <FolderGit2 className="size-5 text-muted-foreground" />
                        </div>

                        <div className="min-w-0 flex-1 overflow-hidden">
                            <CardTitle
                                className="block truncate text-base"
                                title={repo.name}
                            >
                                {repo.name}
                            </CardTitle>

                            <CardDescription
                                className="block truncate"
                                title={repo.owner}
                            >
                                {repo.owner}
                            </CardDescription>
                        </div>
                    </div>

                    {/* Private / Public - always visible */}
                    <div className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-muted-foreground">
                        {repo.isPrivate ? (
                            <Lock className="size-4 shrink-0" />
                        ) : (
                            <Globe className="size-4 shrink-0" />
                        )}

                        <span className="text-xs">
                            {repo.isPrivate ? "Private" : "Public"}
                        </span>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <RepoStatus status={repo.indexStatus} />
                    <LanguageBadge language={repo.language} />
                </div>
            </CardHeader>

            <CardContent className="space-y-4">
                <p className="line-clamp-2 min-h-10 text-sm text-muted-foreground">
                    {repo.description || "No description provided."}
                </p>

                <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>Files processed</span>
                        <span>
                            {repo.filesProcessed} / {repo.filesTotal}
                        </span>
                    </div>

                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                        <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                {repo.errorMessage && (
                    <IndexErrorAlert error={repo.errorMessage} />
                )}

                <div className="flex items-center justify-between border-t pt-3">
                    <span className="text-xs text-muted-foreground">
                        {repo.chunkCount} chunks
                    </span>

                    <div className="flex items-center gap-2">
                        {repo.htmlUrl && (
                            <a
                                href={repo.htmlUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${repo.fullName} on GitHub`}
                                className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                            >
                                <ExternalLink className="size-4" />
                            </a>
                        )}

                        {isReady ? (
                            <Link
                                href={`/chat/${repo.id}`}
                                className="inline-flex h-8 items-center justify-center rounded-full bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/80"
                            >
                                <MessageSquare className="mr-2 size-4" />
                                Open Chat
                            </Link>
                        ) : onIndex ? (
                            <Button
                                size="sm"
                                onClick={() => onIndex(repo.id)}
                                disabled={isCurrentlyIndexing}
                            >
                                {isFailed ? (
                                    <RefreshCw className="mr-2 size-4" />
                                ) : (
                                    <Play className="mr-2 size-4" />
                                )}

                                {isCurrentlyIndexing
                                    ? "Indexing..."
                                    : isFailed
                                      ? "Retry"
                                      : "Index"}
                            </Button>
                        ) : null}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
