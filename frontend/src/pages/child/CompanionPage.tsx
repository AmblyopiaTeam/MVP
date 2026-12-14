import { useState } from "react";
import { Bot, Camera, Eye, Gamepad2, Heart, Mic, Send, Star, Volume2, X } from "lucide-react";
import { toast } from "sonner";
import { Badge, Button, Card, Mascot, SectionTitle } from "../../components/ui";

export function CompanionScreen() {
  const [messages, setMessages] = useState([
    "Hi Lina! I remembered that you love space stories. Want one after your quest?",
  ]);
  const [listening, setListening] = useState(false);

  return (
    <div className="-m-4 min-h-[calc(100vh-76px)] bg-[radial-gradient(circle_at_20%_10%,#d7f5ff,transparent_30%),radial-gradient(circle_at_80%_30%,#eadcff,transparent_35%),#faf8ff] p-4 md:-m-7 md:p-7">
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[.8fr_1.2fr]">
        <Card className="relative overflow-hidden border-0 bg-gradient-to-b from-violet-500 to-violet-800 p-6 text-center text-white">
          <div className="absolute -right-12 -top-12 size-40 rounded-full bg-white/10" />
          <Badge tone="violet">
            <span className="size-1.5 rounded-full bg-emerald-400" /> Pip is here
          </Badge>
          <div className="mt-4">
            <Mascot />
          </div>
          <h2 className="font-display text-3xl font-semibold">Pip</h2>
          <p className="mt-1 text-xs text-violet-200">
            Your brave little vision buddy
          </p>
          <div className="mt-5 flex justify-center gap-2">
            <Button
              className="bg-white text-violet-700"
              onClick={() => setListening(!listening)}
            >
              {listening ? (
                <Volume2 className="size-4 animate-pulse" />
              ) : (
                <Mic className="size-4" />
              )}
              {listening ? "Listening…" : "Talk to Pip"}
            </Button>
          </div>
        </Card>

        <div className="space-y-5">
          <Card className="flex min-h-[380px] flex-col p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-semibold">Pip chat</h3>
              <Badge tone="green">Child-safe</Badge>
            </div>

            <div className="mt-5 flex-1 space-y-3">
              {messages.map((m, i) => (
                <div key={i} className="flex gap-3">
                  <Mascot small />
                  <div className="h-fit max-w-lg rounded-2xl rounded-bl-md bg-violet-50 p-4 text-sm leading-6 text-violet-900">
                    {m}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                placeholder="Tell Pip something…"
                className="flex-1 rounded-xl border px-4 text-sm outline-none focus:border-violet-400"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setMessages([
                      ...messages,
                      "That sounds fun! I’ll remember it for our next adventure.",
                    ]);
                    (e.target as HTMLInputElement).value = "";
                  }
                }}
              />
              <Button
                onClick={() =>
                  setMessages([
                    ...messages,
                    "You are doing an amazing job, Lina!",
                  ])
                }
              >
                <Send className="size-4" />
              </Button>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {([
              ["Space story", "4 min", Star],
              ["Eye break", "2 min", Eye],
              ["Memory match", "6 min", Gamepad2],
            ] as const).map(([a, b, I]) => {
              const Icon = I as React.ComponentType<{
                className?: string;
              }>;

              return (
                <button
                  key={String(a)}
                  onClick={() => toast.success(`${a} started`)}
                  className="rounded-2xl border border-white bg-white/80 p-4 text-left shadow-lg shadow-violet-100/40"
                >
                  <Icon className="size-5 text-violet-600" />
                  <p className="mt-4 text-xs font-bold">{a}</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {b}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
