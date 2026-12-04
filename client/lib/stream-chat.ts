
import {
  getApiBaseUrl,
  ApiError,
  type ChatMessage,
} from "@/lib/api";

export type StreamChatHandlers = {
  onUserMessage?: (message: ChatMessage) => void;
  onToken?: (token: string) => void;
  onAssistantMessage?: (message: ChatMessage) => void;
  onDone?: () => void;
  onError?: (error: Error) => void;
  signal?: AbortSignal;
};

export async function streamChatMessage(
  sessionId: string,
  content: string,
  handlers: StreamChatHandlers = {}
): Promise<void> {
  const res = await fetch(
    `${getApiBaseUrl()}/api/chat/sessions/${sessionId}/messages`,
    {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Accept: "text/event-stream",
      },
      body: JSON.stringify({ content }),
      signal: handlers.signal,
    }
  );

  if (!res.ok) {
    let message = res.statusText;

    try {
      const data = await res.json();
      message = data.message ?? data.error ?? message;
    } catch {
      // Ignore JSON parsing errors
    }

    throw new ApiError(res.status, message);
  }

  if (!res.body) {
    throw new Error("No response body for SSE stream");
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();

  let buffer = "";

  function processEvent(part: string) {
    if (!part.trim()) return;

    const lines = part.split("\n");

    let event = "message";
    const dataLines: string[] = [];

    for (const line of lines) {
      if (line.startsWith("event:")) {
        event = line.slice(6).trim();
      } else if (line.startsWith("data:")) {
        dataLines.push(line.slice(5).trimStart());
      }
    }

    const data = dataLines.join("\n");

    if (!data) return;

    try {
      switch (event) {
        case "token":
          // Backend sends tokens as plain text.
          handlers.onToken?.(data);
          break;

        case "user_message":
          handlers.onUserMessage?.(
            JSON.parse(data) as ChatMessage
          );
          break;

        case "assistant_message":
          handlers.onAssistantMessage?.(
            JSON.parse(data) as ChatMessage
          );
          break;

        case "done":
          handlers.onDone?.();
          break;
      }
    } catch (err) {
      handlers.onError?.(
        err instanceof Error
          ? err
          : new Error("Failed to parse SSE event")
      );
    }
  }

  try {
    while (true) {
      const { done, value } = await reader.read();

      if (done) {
        buffer += decoder.decode();
        break;
      }

      buffer += decoder.decode(value, { stream: true });

      // Normalize Windows and Unix line endings.
      buffer = buffer.replace(/\r\n/g, "\n");

      const parts = buffer.split("\n\n");
      buffer = parts.pop() ?? "";

      for (const part of parts) {
        processEvent(part);
      }
    }

    // Process any final event left in the buffer.
    if (buffer.trim()) {
      processEvent(buffer);
    }
  } catch (err) {
    if (err instanceof Error) {
      handlers.onError?.(err);
    }

    throw err;
  } finally {
    reader.releaseLock();
  }

  handlers.onDone?.();
}
