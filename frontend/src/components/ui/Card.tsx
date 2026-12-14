import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

export function Card({
  children,
  className,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "rounded-[22px] border border-white/75 bg-card shadow-[0_1px_2px_rgba(10,31,68,.04),0_16px_40px_rgba(34,68,120,.06)]",
        onClick &&
          "cursor-pointer transition hover:-translate-y-0.5 hover:shadow-[0_20px_45px_rgba(34,68,120,.11)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
