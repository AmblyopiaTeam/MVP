import type { ComponentType } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "./Button";
import { Card } from "./Card";

export function EmptyState({
  icon: Icon,
  title,
  copy,
  action,
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  copy: string;
  action: string;
}) {
  return (
    <Card className="grid min-h-[360px] place-items-center p-8 text-center">
      <div>
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-blue-50 text-blue-600">
          <Icon className="size-6" />
        </span>
        <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
          {copy}
        </p>
        <Button
          className="mt-5"
          onClick={() => toast.success(`${action} started`)}
        >
          <Plus className="size-4" />
          {action}
        </Button>
      </div>
    </Card>
  );
}
