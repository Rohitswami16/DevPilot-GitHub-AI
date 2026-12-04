import { AlertCircle } from "lucide-react";

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";

type IndexErrorAlertProps = {
  error: string | null;
};

export function IndexErrorAlert({
  error,
}: IndexErrorAlertProps) {
  if (!error) return null;

  return (
    <Alert variant="destructive">
      <AlertCircle className="size-4" />

      <AlertTitle>Indexing failed</AlertTitle>

      <AlertDescription>
        {error}
      </AlertDescription>
    </Alert>
  );
}