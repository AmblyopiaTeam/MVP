import { Sparkles } from "lucide-react";
import { Badge } from "./Badge";

export function SimulatedBadge() {
  return (
    <Badge tone="violet">
      <Sparkles className="size-3" />
      Simulated AI
    </Badge>
  );
}
