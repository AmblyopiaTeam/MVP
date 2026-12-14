import { cn } from "../ui";

export const WeekStrip = ({ week }: { week: { day: string; status: string }[] }) => (
  <div className="grid grid-cols-7 gap-2">{week.map((d) => (
    <div key={d.day} className="text-center">
      <div className={cn("mx-auto grid size-9 place-items-center rounded-xl text-[10px] font-bold",
        d.status === "Completed" ? "bg-emerald-100 text-emerald-700" : d.status === "Missed" ? "bg-rose-100 text-rose-700" : d.status === "Incomplete" ? "bg-amber-100 text-amber-700" : d.status === "Scheduled" ? "bg-blue-50 text-blue-600" : "bg-slate-100 text-slate-400")}>
        {d.status === "Completed" ? "✓" : d.status === "Missed" ? "✕" : d.status === "Incomplete" ? "!" : "·"}</div>
      <p className="mt-1 text-[9px] text-muted-foreground">{new Date(d.day).toLocaleDateString([], { weekday: "short" })}</p>
    </div>))}</div>
);
