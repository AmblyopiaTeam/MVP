import type { ComponentType } from "react";
import { Badge } from "./Badge";
import { Card } from "./Card";
import { cn } from "../../lib/utils";

export function Stat({
  label,
  value,
  trend,
  icon: Icon,
  tone = "blue",
}: {
  label: string;
  value: string;
  trend?: string;
  icon: ComponentType<{ className?: string }>;
  tone?: "blue" | "green" | "violet" | "amber";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    violet: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
  };
  return (
    <Card className="p-4">
      <div className="mb-5 flex items-start justify-between">
        <span
          className={cn(
            "grid size-9 place-items-center rounded-xl",
            colors[tone],
          )}
        >
          <Icon className="size-4" />
        </span>
        {trend && (
          <Badge tone={trend.startsWith("+") ? "green" : "amber"}>
            {trend}
          </Badge>
        )}
      </div>
      <p className="font-display text-[28px] font-semibold leading-none text-[#0D1625]">
        {value}
      </p>
      <p className="mt-2 text-xs text-muted-foreground">{label}</p>
    </Card>
  );
}
