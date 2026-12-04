import { Badge } from "@/components/ui/badge";

type LanguageBadgeProps = {
  language: string | null;
};

const languageColors: Record<string, string> = {
  Java: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  TypeScript: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  JavaScript: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
  Python: "bg-green-500/10 text-green-500 border-green-500/20",
  Go: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
  Rust: "bg-red-500/10 text-red-500 border-red-500/20",
  HTML: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  CSS: "bg-purple-500/10 text-purple-500 border-purple-500/20",
};

export function LanguageBadge({ language }: LanguageBadgeProps) {
  if (!language) return null;

  const colorClass =
    languageColors[language] ??
    "bg-muted text-muted-foreground border-border";

  return (
    <Badge
      variant="outline"
      className={`text-xs font-medium ${colorClass}`}
    >
      {language}
    </Badge>
  );
}