import type { ReactNode } from "react";
import { Eye, ShieldCheck, Sparkles } from "lucide-react";
import { Badge } from "../../components/ui";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#061220] p-4 text-white md:p-7">
      <div className="absolute left-[8%] top-[8%] size-[480px] rounded-full bg-blue-500/20 blur-[130px]" />
      <div className="absolute bottom-[-20%] right-[-8%] size-[620px] rounded-full bg-amber-400/10 blur-[150px]" />

      <div className="relative mx-auto grid min-h-[calc(100vh-56px)] max-w-[1400px] overflow-hidden rounded-[32px] border border-white/10 bg-white/[.04] shadow-2xl lg:grid-cols-[1.15fr_.85fr]">
        <section className="relative hidden overflow-hidden p-12 lg:flex lg:flex-col lg:justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(55,139,255,.24),transparent_32%),linear-gradient(135deg,rgba(18,42,91,.7),rgba(5,16,38,.4))]" />

          <div className="relative flex items-center gap-3">
            <img src="logo.png" alt="PATCHY logo" className="h-13 w-13 object-contain" />
            <div>
              <p className="font-display text-2xl font-semibold">PATCHY</p>
              <p className="font-mono text-[9px] uppercase tracking-[.25em] text-blue-200">
                Intelligent vision care
              </p>
            </div>
          </div>

          <div className="relative max-w-xl">
            <Badge tone="blue">
              <Sparkles className="size-3" /> One connected care journey
            </Badge>

            <h1 className="mt-7 font-display text-6xl font-medium leading-[1.02] tracking-[-.045em]">
              Better routines.
              <br />
              <span className="text-blue-200">Brighter futures.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-blue-100/70">
              A precision platform for amblyopia care—connecting clinicians,
              families, play, and responsible intelligence.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-3">
              {[["91%", "adherence"], ["6 weeks", "clear trends"], ["24/7", "guided care"]].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-white/[.055] p-4 backdrop-blur"
                >
                  <p className="font-display text-2xl font-semibold">{value}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-blue-200/60">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center gap-2 text-[10px] text-blue-200/50">
            <ShieldCheck className="size-4" />
            Human-reviewed clinical intelligence · Privacy-first child experiences
          </div>
        </section>

        <section className="flex items-center bg-[#F4F8FA] p-6 text-foreground sm:p-10 lg:p-14">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-9 flex items-center gap-3 lg:hidden">
              <span className="grid size-11 place-items-center rounded-2xl bg-blue-600 text-white">
                <Eye className="size-5" />
              </span>
              <span className="font-display text-2xl font-semibold text-[#0D1625]">
                PATCHY
              </span>
            </div>
            {children}
          </div>
        </section>
      </div>
    </div>
  );
}
