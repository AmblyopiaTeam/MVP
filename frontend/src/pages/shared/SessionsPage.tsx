import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Activity, AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Clock3, Eye, Gamepad2, Heart, Lock, MessageSquare, Plus, Search, ShieldCheck, Sparkles, Stethoscope, TrendingUp, Trophy, Users, Play, Star, CircleHelp } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, Mascot, ProgressBar, SectionTitle, Stat, cn, initials } from "../../components/ui";
import { sessionsService } from "../../services/sessions.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useLoad, useNav } from "../../hooks";

export function SessionsScreen() {
  const { go, sel, role } = useNav();
  const [status, setStatus] = useState("");
  const q = useLoad(() => sessionsService.list({ childId: sel.childId, status }), [sel.childId, status]);
  return (<div className="space-y-5">
    {role === "parent" && <div className="flex justify-end"><ChildPicker /></div>}
    <Async q={q}>{(d) => (<>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><Stat label="Total" value={String(d.summary.total)} icon={Activity} /><Stat label="Completed" value={String(d.summary.completed)} icon={CheckCircle2} tone="green" /><Stat label="Incomplete" value={String(d.summary.incomplete)} icon={Clock3} tone="amber" /><Stat label="Missed" value={String(d.summary.missed)} icon={AlertCircle} tone="violet" /></div>
      <Card className="p-5"><SectionTitle eyebrow="History" title="Session history" action={role === "parent" && sel.childId ? <Button onClick={async () => { if (await run(sessionsService.addExtra(sel.childId!), "Additional session added for today")) q.reload(); }}><Plus className="size-4" /> Additional session</Button> : undefined} />
        <div className="mb-4"><Tabs value={status} onChange={setStatus} options={[["", "All"], ["Completed", "Completed"], ["Incomplete", "Incomplete"], ["Missed", "Missed"]]} /></div>
        <DataTable headers={["Date", ...(role === "doctor" ? ["Child"] : []), "Duration", "Score", "Attention", "Patch", "Status"]}
          rows={d.items.map((s: any) => [fmtDate(s.date) + (s.isExtra ? " (extra)" : ""), ...(role === "doctor" ? [s.childName] : []), fmtDur(s.durationSeconds), s.status === "Completed" || s.status === "Incomplete" ? `${s.score}` : "—", s.durationSeconds ? `${Math.round(s.attentionAvg)}%` : "—", s.durationSeconds ? (s.patchConfirmed ? "Confirmed" : "Not confirmed") : "—", s.status])}
          onRow={(i) => go("session-detail", { sessionId: d.items[i].id, childId: d.items[i].childId })} /></Card></>)}</Async></div>);
}
