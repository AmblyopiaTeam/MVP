import { Button, Card } from "../ui";

export function ErrorCard({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <Card className="p-8 text-center">
      <p className="text-sm text-rose-600">{message}</p>
      {onRetry && (
        <Button
          className="mt-4"
          variant="secondary"
          onClick={onRetry}
          type="button"
        >
          Try again
        </Button>
      )}
    </Card>
  );
}
