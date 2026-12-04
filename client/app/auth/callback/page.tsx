
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";
import { useCurrentUser } from "@/hooks/use-auth";

export default function AuthCallbackPage() {
    const router = useRouter();

    const {
        data: user,
        isLoading,
        isError,
        isFetched,
    } = useCurrentUser();

    useEffect(() => {
        if (!isFetched || isLoading) return;

        if (isError || !user) {
            router.replace("/login?error=session");
            return;
        }

        router.replace("/dashboard");
    }, [user, isLoading, isError, isFetched, router]);

    return (
        <div className="flex h-screen w-screen items-center justify-center">
            <Spinner className="size-6" />
            <p className="ml-2">Finishing GitHub Sign In...</p>
        </div>
    );
}
