import { useState } from "react";
import { Bot, Camera, Eye, Gamepad2, Heart, Mic, Send, Star, Volume2, X } from "lucide-react";
import { toast } from "sonner";
import { Badge, Button, Card, Mascot, SectionTitle } from "../ui";

export function ChildHelp() {
  return (
    <div className="-m-4 min-h-[calc(100vh-76px)] bg-gradient-to-b from-rose-50 to-blue-50 p-4 md:-m-7 md:p-7">
      <Card className="mx-auto max-w-4xl p-7 text-center">
        <Heart className="mx-auto size-12 fill-rose-100 text-rose-500" />
        <h2 className="mt-4 font-display text-3xl font-semibold">
          Need some help?
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          You can always pause and ask a grown-up.
        </p>

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {([
            ["Call my parent", Heart],
            ["My patch feels funny", Eye],
            ["The camera is not working", Camera],
            ["Ask Pip for help", Bot],
          ] as const).map(([a, I]) => {
            const Icon = I as React.ComponentType<{
              className?: string;
            }>;

            return (
              <button
                key={String(a)}
                onClick={() => toast.success(`${a}: help request sent`)}
                className="rounded-2xl border border-slate-100 p-5 text-left text-sm font-bold hover:bg-blue-50"
              >
                <Icon className="mb-3 size-5 text-blue-600" />
                {a}
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
