
"use client";

import type { Citation } from "@/lib/api";

interface CitationChipsProps {
  citations: Citation[];
}

export function CitationChips({ citations }: CitationChipsProps) {
  if (!citations || citations.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-muted-foreground">
        Sources
      </p>

      <div className="flex flex-wrap gap-2">
        {citations.map((citation, index) => (
          <div
            key={`${citation.filePath}-${index}`}
            title={citation.filePath}
            className="inline-flex max-w-full items-center gap-2 rounded-md border bg-muted/50 px-3 py-1.5 text-xs"
          >
            <span className="truncate font-mono">
              {citation.filePath}
            </span>

            {citation.startLine != null && (
              <span className="shrink-0 text-muted-foreground">
                L{citation.startLine}
                {citation.endLine != null &&
                citation.endLine !== citation.startLine
                  ? `–${citation.endLine}`
                  : ""}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
