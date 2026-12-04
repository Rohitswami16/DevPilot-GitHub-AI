import { Badge } from "@/components/ui/badge";
import type { IndexStatus } from "@/lib/api";

type RepoStatusProps = {
  status: IndexStatus;
};

export function RepoStatus({ status }: RepoStatusProps) {
  switch (status) {
    case "PENDING":
      return (
        <Badge
          variant="outline"
          className="border-yellow-500/20 bg-yellow-500/10 text-yellow-600"
        >
          Pending
        </Badge>
      );

    default:
      return (
        <Badge variant="outline">
          {status}
        </Badge>
      );
  }
}