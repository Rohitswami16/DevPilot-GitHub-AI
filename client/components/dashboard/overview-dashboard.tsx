"use client";

import {
    FolderGit2,
    Lock,
    Globe,
    Code2,
    ArrowRight,
} from "lucide-react";

import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

import { useRepos } from "@/hooks/use-repos";
import { RepoCard } from "./repo-card";

export function OverviewDashboard() {
    const { data: repos, isLoading, isError } = useRepos();

    if (isLoading) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-8 w-56" />
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <Skeleton key={index} className="h-28 rounded-xl" />
                    ))}
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <p className="text-sm text-destructive">
                Could not load your dashboard data.
            </p>
        );
    }

    const repositoryList = repos ?? [];

    const totalRepos = repositoryList.length;
    const privateRepos = repositoryList.filter((repo) => repo.isPrivate).length;
    const publicRepos = totalRepos - privateRepos;

    const languages = new Set(
        repositoryList
            .map((repo) => repo.language)
            .filter((language): language is string => Boolean(language))
    );

    const recentRepos = [...repositoryList].slice(0, 3);

    const stats = [
        {
            title: "Total Repositories",
            value: totalRepos,
            icon: FolderGit2,
        },
        {
            title: "Private Repositories",
            value: privateRepos,
            icon: Lock,
        },
        {
            title: "Public Repositories",
            value: publicRepos,
            icon: Globe,
        },
        {
            title: "Languages Used",
            value: languages.size,
            icon: Code2,
        },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-semibold tracking-tight">
                    Overview
                </h1>
                <p className="text-sm text-muted-foreground">
                    Here's an overview of your GitHub workspace.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <Card key={stat.title}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    {stat.title}
                                </CardTitle>
                                <Icon className="size-4 text-muted-foreground" />
                            </CardHeader>

                            <CardContent>
                                <p className="text-2xl font-bold">{stat.value}</p>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Recent repositories
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Your synced GitHub repositories.
                        </p>
                    </div>

                    <Link
                        href="/dashboard"
                        className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-input bg-background px-3 text-sm font-medium shadow-xs transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                        View all
                        <ArrowRight className="size-4" />
                    </Link>
                </div>

                {recentRepos.length === 0 ? (
                    <div className="rounded-xl border border-dashed p-8 text-center">
                        <FolderGit2 className="mx-auto mb-3 size-8 text-muted-foreground" />
                        <p className="font-medium">No repositories yet</p>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Sync your GitHub repositories to get started.
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                        {recentRepos.map((repo) => (
                            <RepoCard key={repo.id} repo={repo} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}