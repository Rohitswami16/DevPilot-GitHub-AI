
"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import {
  api,
  type ChatMessage,
  type ChatSession,
  type IndexStatusResponse,
  type Repository,
} from "@/lib/api";

import { streamChatMessage } from "@/lib/stream-chat";
import { ChatSidebar } from "@/components/chat/chat-sidebar";
import { ChatComposer } from "@/components/chat/chat-composer";
import { ChatMessages } from "@/components/chat/chat-messages";
import { IndexingState } from "@/components/chat/indexing-state";

interface ChatViewProps {
  repoid: string;
}

export function ChatView({ repoid }: ChatViewProps) {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSession, setActiveSession] =
    useState<ChatSession | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [indexStatus, setIndexStatus] =
    useState<IndexStatusResponse | null>(null);

  const [repo, setRepo] = useState<Repository | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);

  // 1. Load repository indexing status
  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function loadIndexStatus() {
      try {
        const status = await api.indexStatus(repoid);

        if (cancelled) return;

        setIndexStatus(status);

        if (
          status.indexStatus === "PENDING" ||
          status.indexStatus === "INDEXING"
        ) {
          timer = setTimeout(loadIndexStatus, 3000);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load indexing status"
          );
        }
      }
    }

    void loadIndexStatus();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [repoid]);

  // 2. Load repository details
  useEffect(() => {
    let cancelled = false;

    async function loadRepository() {
      try {
        const repositories = await api.listRepos();

        if (cancelled) return;

        const currentRepo = repositories.find(
          (item) => item.id === repoid
        );

        if (!currentRepo) {
          setError("Repository not found.");
          return;
        }

        setRepo(currentRepo);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load repository"
          );
        }
      }
    }

    void loadRepository();

    return () => {
      cancelled = true;
    };
  }, [repoid]);

  // 3. Load existing chat sessions
  useEffect(() => {
    let cancelled = false;

    async function loadSessions() {
      try {
        setLoading(true);
        setError(null);

        const data = await api.listSessions(repoid);

        if (cancelled) return;

        setSessions(data);
        setActiveSession(data[0] ?? null);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load chat sessions"
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadSessions();

    return () => {
      cancelled = true;
    };
  }, [repoid]);

  // 4. Load messages when the active session changes
  useEffect(() => {
    if (!activeSession) {
      setMessages([]);
      return;
    }

    let cancelled = false;

    async function loadMessages() {
      try {
        setLoadingMessages(true);
        setError(null);

        const data = await api.getMessages(activeSession!.id);

        if (!cancelled) {
          setMessages(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load messages"
          );
        }
      } finally {
        if (!cancelled) setLoadingMessages(false);
      }
    }

    void loadMessages();

    return () => {
      cancelled = true;
    };
  }, [activeSession]);

  // 5. Create a new chat session
  const createNewSession = useCallback(async () => {
    try {
      setError(null);

      const session = await api.createSession(repoid);

      setSessions((previous) => [session, ...previous]);
      setActiveSession(session);
      setMessages([]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to create chat session"
      );
    }
  }, [repoid]);

  // 6. Send message and receive streamed AI response
  async function sendMessage(content: string) {
    if (!activeSession || sending) return;

    setSending(true);
    setError(null);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      await streamChatMessage(
        activeSession.id,
        content,
        {
          signal: controller.signal,

          onUserMessage: (message) => {
            setMessages((previous) => [...previous, message]);
          },

          onToken: (token) => {
            setMessages((previous) => {
              const last = previous[previous.length - 1];

              if (last?.id.startsWith("stream-")) {
                return [
                  ...previous.slice(0, -1),
                  {
                    ...last,
                    content: last.content + token,
                  },
                ];
              }

              return [
                ...previous,
                {
                  id: `stream-${Date.now()}`,
                  role: "ASSISTANT",
                  content: token,
                  citations: [],
                  createdAt: new Date().toISOString(),
                },
              ];
            });
          },

          onAssistantMessage: (message) => {
            setMessages((previous) => {
              const withoutStream = previous.filter(
                (item) => !item.id.startsWith("stream-")
              );

              return [...withoutStream, message];
            });
          },

          onError: (err) => {
            setError(err.message);
          },
        }
      );
    } catch (err) {
      if (!controller.signal.aborted) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to send message"
        );
      }
    } finally {
      setSending(false);
      abortRef.current = null;
    }
  }

  // 7. Stop an active stream when the component unmounts
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  return (
    <div className="flex h-[calc(100dvh-4rem)] min-h-0 w-full overflow-hidden rounded-xl border border-border bg-background">

      {/* Sidebar */}
      {indexStatus?.indexStatus === "READY" && (
        <ChatSidebar
          sessions={sessions}
          activeSessionId={activeSession?.id ?? null}
          loading={loading}
          onSelectSession={setActiveSession}
          onNewChat={createNewSession}
        />
      )}

      {/* Main Chat Area */}
      <main className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden">

        {/* Error Message */}
        {error && (
          <div className="shrink-0 border-b border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {!indexStatus ? (
          <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
            Checking repository status...
          </div>
        ) : indexStatus.indexStatus !== "READY" ? (
          <div className="flex flex-1 items-center justify-center overflow-y-auto p-6">
            <div className="w-full max-w-xl">
              {repo && (
                <IndexingState
                  repo={repo}
                  status={indexStatus}
                />
              )}
            </div>
          </div>
        ) : loading ? (
          <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
            Loading conversations...
          </div>
        ) : !activeSession ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 overflow-y-auto p-6 text-center">
            <h2 className="text-xl font-semibold">
              Welcome to DevPilot
            </h2>

            <p className="text-sm text-muted-foreground">
              Ask questions about your repository and understand your codebase.
            </p>

            <button
              onClick={createNewSession}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Start a new conversation
            </button>
          </div>
        ) : (
          <>
            {/* Scrollable Messages */}
            <ChatMessages
              messages={messages}
              loading={loadingMessages}
              sending={sending}
            />

            {/* Fixed Composer */}
            <div className="shrink-0">
              <ChatComposer
                onSend={sendMessage}
                disabled={sending}
              />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
