
"use client";

import { useEffect, useRef } from "react";

import type { ChatMessage } from "@/lib/api";
import { ChatMarkdown } from "@/components/chat/chat-markdown";
import { CitationChips } from "@/components/chat/citation-chips";

interface ChatMessagesProps {
  messages: ChatMessage[];
  loading?: boolean;
  sending?: boolean;
}

export function ChatMessages({
  messages,
  loading = false,
  sending = false,
}: ChatMessagesProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, sending]);

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Loading messages...
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-8 sm:px-6">
      <div className="mx-auto w-full max-w-4xl space-y-8">

        {messages.length === 0 && (
          <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border bg-card shadow-sm">
              <span className="text-2xl font-bold text-primary">
                D
              </span>
            </div>

            <h2 className="text-2xl font-semibold tracking-tight">
              Ask DevPilot about your code
            </h2>

            <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
              Understand your repository, explore its architecture,
              debug code, and get answers grounded in your source files.
            </p>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex w-full ${
              message.role === "USER"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`min-w-0 ${
                message.role === "USER"
                  ? "max-w-[85%] sm:max-w-[75%]"
                  : "w-full max-w-full"
              }`}
            >
              {message.role === "USER" ? (
                <div className="rounded-2xl rounded-br-md bg-primary px-5 py-3.5 text-primary-foreground shadow-sm">
                  <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider opacity-70">
                    You
                  </div>

                  <p className="whitespace-pre-wrap text-sm leading-7">
                    {message.content}
                  </p>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm">
                  <div className="flex items-center gap-2 border-b border-border/60 px-5 py-3.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                      D
                    </div>

                    <span className="text-sm font-semibold tracking-tight">
                      DevPilot
                    </span>

                    <span className="ml-auto text-xs text-muted-foreground">
                      AI Assistant
                    </span>
                  </div>

                  <div className="min-w-0 px-5 py-5 sm:px-6 sm:py-6">
                    <ChatMarkdown content={message.content} />
                  </div>

                  {message.citations?.length > 0 && (
                    <div className="border-t border-border/60 bg-muted/20 px-5 py-4 sm:px-6">
                      <CitationChips citations={message.citations} />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {sending && (
          <div className="flex justify-start">
            <div className="flex items-center gap-3 rounded-xl border bg-card px-4 py-3.5 shadow-sm">
              <div className="flex gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" />
              </div>

              <span className="text-sm text-muted-foreground">
                DevPilot is thinking...
              </span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
