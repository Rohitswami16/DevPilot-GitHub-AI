"use client";

import Link from "next/link";
import type { ChatSession } from "@/lib/api";

interface ChatSidebarProps {
  sessions: ChatSession[];
  activeSessionId: string | null;
  loading?: boolean;
  onSelectSession: (session: ChatSession) => void;
  onNewChat: () => void;
}

export function ChatSidebar({
  sessions,
  activeSessionId,
  loading = false,
  onSelectSession,
  onNewChat,
}: ChatSidebarProps) {
  return (
    <aside className="flex h-full min-h-0 w-64 shrink-0 flex-col overflow-hidden border-r border-border bg-background">

      {/* Back to Dashboard */}
      <div className="shrink-0 border-b border-border p-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-foreground"
        >
          <span className="text-lg">←</span>
          Back to Dashboard
        </Link>
      </div>

      {/* Conversations Header */}
      <div className="shrink-0 border-b border-border p-4">
        <h2 className="mb-3 text-lg font-semibold tracking-tight">
          Conversations
        </h2>

        <button
          type="button"
          onClick={onNewChat}
          className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:opacity-90 active:scale-[0.98]"
        >
          + New Chat
        </button>
      </div>

      {/* Scrollable Conversation List */}
      <div className="min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain p-3">
        {loading ? (
          <p className="p-3 text-sm text-muted-foreground">
            Loading conversations...
          </p>
        ) : sessions.length === 0 ? (
          <p className="p-3 text-sm text-muted-foreground">
            No conversations yet.
          </p>
        ) : (
          sessions.map((session) => (
            <button
              key={session.id}
              type="button"
              onClick={() => onSelectSession(session)}
              className={`w-full rounded-lg px-3 py-3 text-left text-sm transition ${
                activeSessionId === session.id
                  ? "bg-accent text-accent-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
              }`}
            >
              <span className="block truncate font-medium">
                {session.title}
              </span>

              <span className="mt-1 block text-xs text-muted-foreground">
                {new Date(session.createdAt).toLocaleDateString()}
              </span>
            </button>
          ))
        )}
      </div>

      {/* Sidebar Footer */}
      <div className="shrink-0 border-t border-border px-4 py-3">
        <p className="text-xs text-muted-foreground">
          DevPilot · Code Intelligence
        </p>
      </div>
    </aside>
  );
}
