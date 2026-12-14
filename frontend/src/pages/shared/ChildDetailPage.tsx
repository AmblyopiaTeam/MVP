import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Activity, AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Clock3, Eye, Gamepad2, Heart, Lock, MessageSquare, Plus, Search, ShieldCheck, Sparkles, Stethoscope, TrendingUp, Trophy, Users, Play, Star, CircleHelp } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, Mascot, ProgressBar, SectionTitle, Stat, cn, initials } from "../../components/ui";
import { childrenService } from "../../services/children.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useLoad, useNav } from "../../hooks";
import { MeasurementForm } from "../../components/data/MeasurementForm";
import { EditChild } from "../../components/data/EditChild";

export function ChildDetail({ role }: { role: "doctor" | "parent" }) {
  const { sel, go } = useNav();
  const [code, setCode] = useState(""); const [adding, setAdding] = useState(false); const [editing, setEditing] = useState(false);
  const q = useLoad(() => (sel.childId ? childrenService.get(sel.childId) : Promise.reject(new Error("Choose a child first."))), [sel.childId]);
  return <Async q={q}>{(c) => {
    const id = c.id;
    const edit = { fullName: c.fullName, birthDate: c.birthDate?.slice(0, 10), lazyEye: c.lazyEye, degree: c.degree ?? "", cause: c.cause ?? "", status: c.status, treatmentStart: c.treatmentStart?.slice(0, 10) ?? "", treatmentEnd: c.treatmentEnd?.slice(0, 10) ?? "" };
    return (
      <div className="space-y-5">
        {role === "parent" && <div className="flex justify-end"><ChildPicker /></div>}
        <Card className="p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4"><Avatar text={initials(c.fullName)} className="size-16 text-lg" /><div><h2 className="font-display text-3xl font-semibold">{c.fullName}</h2>
              <p className="text-sm text-muted-foreground">{c.age} years · born {fmtDate(c.birthDate)}</p><div className="mt-2 flex gap-2"><Badge tone={toneFor(c.status)}>{c.status}</Badge><Badge tone={toneFor(c.followUp)}>{statusLabel(c.followUp)}</Badge></div></div></div>
            <div className="flex flex-wrap gap-2"><Button variant="secondary" size="sm" onClick={() => setEditing(!editing)}>Edit profile</Button><Button variant="secondary" size="sm" onClick={() => go("plans", { childId: id })}>Plans</Button><Button variant="secondary" size="sm" onClick={() => go("sessions", { childId: id })}>Sessions</Button><Button variant="secondary" size="sm" onClick={() => go("progress", { childId: id })}>Progress</Button></div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">{[["Lazy eye", c.lazyEye], ["Degree", c.degree ?? "—"], ["Cause", c.cause ?? "—"], ["Plan adherence", `${c.adherence}%`], ["Treatment start", fmtDate(c.treatmentStart)], ["Treatment end", fmtDate(c.treatmentEnd)], ["Active plan", c.activePlan?.planNumber ?? "—"], ["Stars", String(c.points)]].map(([a, b]) =>
            <div key={a} className="rounded-2xl bg-slate-50 p-4"><p className="text-[10px] text-muted-foreground">{a}</p><p className="mt-1 text-sm font-bold">{b}</p></div>)}</div>
          <div className="mt-5 grid grid-cols-4 gap-2 text-center text-xs">{[["Completed", c.summary.completed, "bg-emerald-50"], ["Incomplete", c.summary.incomplete, "bg-amber-50"], ["Missed", c.summary.missed, "bg-rose-50"], ["Remaining", c.summary.remaining, "bg-blue-50"]].map(([a, b, cl]: any) => <div key={a} className={cn("rounded-xl p-3", cl)}><b className="block text-lg">{b}</b>{a}</div>)}</div>
        </Card>
        {editing && <EditChild c={edit} id={id} role={role} onDone={() => { setEditing(false); q.reload(); }} />}
        <div className="grid gap-5 xl:grid-cols-[1.3fr_.7fr]">
          <Card className="p-5"><SectionTitle eyebrow="Vision" title="Measurements" action={<Button size="sm" onClick={() => setAdding(!adding)}><Plus className="size-4" /> Add</Button>} />
            {adding && <div className="mb-4 rounded-2xl bg-slate-50 p-4"><MeasurementForm childId={id} onDone={() => { setAdding(false); q.reload(); }} /></div>}
            <DataTable headers={["Date", "Left eye", "Right eye", "Notes"]} rows={c.measurements.map((m: any) => [fmtDate(m.date), m.leftEye, m.rightEye, m.notes ?? "—"])} /></Card>
          <div className="space-y-5">
            <Card className="p-5"><SectionTitle title={role === "doctor" ? "Parent" : "Doctor"} />
              {role === "doctor" ? <><p className="font-bold">{c.parent?.fullName}</p><p className="text-sm text-muted-foreground">{c.parent?.phone ?? "No phone"} · {c.parent?.email}</p><Button className="mt-4" variant="secondary" size="sm" onClick={() => go("messages", { childId: id })}>Message parent</Button></> :
                c.doctor ? <><p className="font-bold">{c.doctor.fullName}</p><p className="font-mono text-xs text-muted-foreground">{c.doctor.doctorCode}</p>
                  <div className="mt-4 flex gap-2"><Button size="sm" variant="secondary" onClick={() => go("messages", { childId: id })}>Message</Button><Button size="sm" variant="danger" onClick={async () => { if (confirm("Unlink this doctor?") && (await run(childrenService.unlinkDoctor(id), "Doctor unlinked"))) q.reload(); }}>Unlink</Button></div></> :
                  <form className="flex gap-2" onSubmit={async (e) => { e.preventDefault(); if (await run(childrenService.linkDoctor(id, code), "Doctor linked")) q.reload(); }}><input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Doctor code" className={inputCls} /><Button>Link</Button></form>}</Card>
            {c.loginCode && <Card className="p-5"><SectionTitle title="Child's sign-in code" /><p className="font-mono text-3xl font-bold tracking-[.3em]">{c.loginCode}</p><p className="mt-2 text-xs text-muted-foreground">The child types this code on the sign-in page.</p>
              <Button className="mt-3" size="sm" variant="secondary" onClick={async () => { if (await run(childrenService.createLoginCode(id), "New code created")) q.reload(); }}>Create a new code</Button></Card>}
            {role === "parent" && <Card className="p-5"><SectionTitle title="Danger zone" /><Button variant="danger" size="sm" onClick={async () => { if (confirm(`Delete ${c.fullName} and all of their data? This cannot be undone.`) && (await run(childrenService.remove(id), "Child deleted"))) go("home"); }}>Delete child</Button></Card>}
          </div>
        </div>
      </div>); }}</Async>;
}
