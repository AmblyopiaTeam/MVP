import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Activity, AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Clock3, Eye, Gamepad2, Heart, Lock, MessageSquare, Plus, Search, ShieldCheck, Sparkles, Stethoscope, TrendingUp, Trophy, Users, Play, Star, CircleHelp } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, Mascot, ProgressBar, SectionTitle, Stat, cn, initials } from "../../components/ui";
import { plansService } from "../../services/plans.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useLoad, useNav } from "../../hooks";
import { PlanForm } from "../../components/data/PlanForm";

export function PlanDetail({ role }: { role: "doctor" | "parent" }) {
  const { sel, go } = useNav();
  const [editing, setEditing] = useState(false); const [note, setNote] = useState("");
  const q = useLoad(async () => { let id = sel.planId; if (!id || role === "parent") { const l = await plansService.list({ childId: sel.childId }); id = (role === "parent" ? l.find((p) => p.status !== "Complete") ?? l[0] : l.find((p) => p.id === id))?.id ?? id; } return id ? plansService.get(id) : Promise.reject(new Error("No treatment plan yet.")); }, [sel.planId, sel.childId]);
  return <Async q={q}>{(p) => (
    <div className="space-y-5">
      {role === "parent" && <div className="flex justify-end"><ChildPicker /></div>}
      {editing && <PlanForm initial={p} onDone={() => { setEditing(false); q.reload(); }} />}
      <Card className="p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><Badge tone={toneFor(p.status)}>{p.status}</Badge><h2 className="mt-3 font-display text-2xl font-semibold">{p.planNumber} · {p.childName}</h2>
        <p className="text-sm text-muted-foreground">{fmtDate(p.startDate)} – {fmtDate(p.endDate)} · {p.methods}</p></div>
        {role === "doctor" && p.status !== "Complete" && <Button variant="secondary" onClick={() => setEditing(!editing)}>Edit plan</Button>}</div>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">{[["Daily session", `${p.dailyMinutes} min`], ["Patch", p.usesPatch ? `${p.patchHours} h/day` : "Not used"], ["Glasses", p.usesGlasses ? "Yes" : "No"], ["Adherence", `${p.adherence}%`]].map(([a, b]) => <div key={a} className="rounded-2xl bg-slate-50 p-4"><p className="text-[10px] text-muted-foreground">{a}</p><p className="mt-1 text-sm font-bold">{b}</p></div>)}</div></Card>
      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="p-5"><SectionTitle title="Daily protocol" /><div className="space-y-2">{p.games.map((g: any) => <div key={g.id} className="flex justify-between rounded-xl border border-slate-100 p-3 text-sm"><span><b>{g.name}</b> <span className="text-xs text-muted-foreground">{g.category}</span></span><span>{g.minutes} min</span></div>)}</div></Card>
        <Card className="p-5"><SectionTitle title="Progress" /><div className="grid grid-cols-3 gap-2 text-center text-xs"><div className="rounded-xl bg-emerald-50 p-3"><b className="block text-lg">{p.summary.completed}</b>done</div><div className="rounded-xl bg-rose-50 p-3"><b className="block text-lg">{p.summary.missed}</b>missed</div><div className="rounded-xl bg-blue-50 p-3"><b className="block text-lg">{p.summary.remaining}</b>left</div></div>
          <Button className="mt-4" variant="secondary" size="sm" onClick={() => go("sessions", { childId: p.childId })}>View sessions</Button>
          {role === "doctor" && p.status !== "Complete" && <div className="mt-5 border-t pt-4"><Field label="Result after finishing the plan"><input value={note} onChange={(e) => setNote(e.target.value)} className={inputCls} placeholder="e.g. Acuity improved to 20/40" /></Field>
            <Button className="mt-3" onClick={async () => { if (await run(plansService.complete(p.id, note), "Plan completed")) q.reload(); }}>Complete plan</Button></div>}
          {p.resultNote && <p className="mt-4 rounded-xl bg-blue-50 p-3 text-sm"><b>Result:</b> {p.resultNote}</p>}</Card></div>
    </div>)}</Async>;
}
