import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "ghost" | "danger" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
};

export function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className,
  disabled,
  type = "button",
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl transition-all duration-200 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-45",
        size === "sm" && "px-3 py-2 text-xs",
        size === "md" && "px-4 py-2.5 text-sm",
        size === "lg" && "px-5 py-3.5 text-sm",
        variant === "primary" &&
          "bg-primary text-primary-foreground shadow-[0_10px_25px_rgba(23,107,255,.22)] hover:-translate-y-0.5 hover:bg-blue-600",
        variant === "secondary" &&
          "border border-border bg-card text-foreground shadow-sm hover:bg-secondary",
        variant === "ghost" &&
          "text-muted-foreground hover:bg-secondary hover:text-foreground",
        variant === "danger" && "bg-rose-50 text-rose-700 hover:bg-rose-100",
        variant === "dark" &&
          "bg-[#0C1A27] text-white shadow-lg hover:bg-[#182538]",
        className,
      )}
    >
      {children}
    </button>
  );
}
