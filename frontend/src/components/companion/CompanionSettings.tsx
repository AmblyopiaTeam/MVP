import { useState } from "react";
import { Bot, Camera, Eye, Gamepad2, Heart, Mic, Send, Star, Volume2, X } from "lucide-react";
import { toast } from "sonner";
import { Badge, Button, Card, Mascot, SectionTitle } from "../ui";

export function CompanionSettings() {
  const [memory, setMemory] = useState(true);

  return (
    <div className="grid gap-5 xl:grid-cols-[.7fr_1.3fr]">
      <Card className="bg-gradient-to-b from-violet-100 to-white p-5 text-center">
        <Mascot />
        <h2 className="font-display text-2xl font-semibold">Pip</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Lina’s companion · Active
        </p>
        <Button
          className="mt-5"
          variant="secondary"
          onClick={() => toast.success("Mascot gallery opened")}
        >
          Change mascot
        </Button>
      </Card>

      <div className="space-y-5">
        <Card className="p-5">
          <SectionTitle
            eyebrow="Child experience"
            title="Voice & activity controls"
          />

          <div className="space-y-3">
            {[
              ["Voice interaction", "Allow Lina to talk to Pip", true],
              ["Child-safe chat", "Moderated text conversation", true],
              ["Activity suggestions", "Only approved treatment activities", true],
              ["Quiet hours", "8:00 PM – 7:00 AM", true],
            ].map(([a, b, c]) => (
              <label
                key={String(a)}
                className="flex items-center justify-between rounded-2xl bg-slate-50 p-4"
              >
                <div>
                  <p className="text-xs font-bold">{a}</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {b}
                  </p>
                </div>
                <input type="checkbox" defaultChecked={Boolean(c)} />
              </label>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold">Pip's memory</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Remember approved preferences between sessions.
              </p>
            </div>
            <input
              type="checkbox"
              checked={memory}
              onChange={(e) => setMemory(e.target.checked)}
            />
          </div>

          {memory && (
            <div className="mt-5 space-y-2">
              {[
                "Lina loves space stories",
                "Favorite color: purple",
                "Prefers gentle voice reminders",
              ].map((x) => (
                <div
                  key={x}
                  className="flex items-center justify-between rounded-xl bg-violet-50 p-3 text-xs text-violet-900"
                >
                  {x}
                  <button onClick={() => toast.success("Memory removed")}>
                    <X className="size-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <Button
            className="mt-4"
            variant="danger"
            onClick={() => toast.success("Pip's memory cleared")}
          >
            Clear all memory
          </Button>
        </Card>
      </div>
    </div>
  );
}
