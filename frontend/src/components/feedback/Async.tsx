import type { ReactNode } from "react";
import { Card, Button } from "../ui";
import { Spinner } from "../ui/Spinner";

export type LoadState<T> = {
  data: T | null;
  error: string;
  loading: boolean;
  reload: () => void;
};

export function Async<T>({
  q,
  children,
}: {
  q: LoadState<T>;
  children: (data: T) => ReactNode;
}) {
  if (q.loading && !q.data) {
    return (
      <Card className="grid min-h-[240px] place-items-center p-8">
        <Spinner />
      </Card>
    );
  }
  if (q.error) {
    return (
      <Card className="p-8 text-center">
        <p className="text-sm text-rose-600">{q.error}</p>
        <Button
          className="mt-4"
          variant="secondary"
          onClick={q.reload}
          type="button"
        >
          Try again
        </Button>
      </Card>
    );
  }
  if (!q.data) return null;
  return <>{children(q.data)}</>;
}
