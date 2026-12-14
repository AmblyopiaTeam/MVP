import { LayoutGrid } from "lucide-react";
import { EmptyState } from "../../components/ui";

export function NotFoundPage() {
  return (
    <EmptyState
      icon={LayoutGrid}
      title="Nothing here yet"
      copy="This area is not available for your account."
      action="Go home"
    />
  );
}
