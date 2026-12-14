import { cn } from "../../lib/utils";

export function Avatar({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-2xl bg-blue-100 text-xs font-bold text-blue-700",
        className,
      )}
    >
      {text}
    </span>
  );
}
