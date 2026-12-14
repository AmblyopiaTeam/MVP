import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { supportService } from "../../services/support.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function SupportScreen({ admin = false, detail = false }: { admin?: boolean; detail?: boolean }) {
  const { go, sel } = useNav();
  const [status, setStatus] = useState(""); const [query, setQuery] = useState(""); const [form, setForm] = useState(false);
  const [f, setF] = useState({ title: "", category: "General", type: "Question", priority: "Medium", description: "", impact: "" });
  const list = useLoad(() => (detail ? Promise.resolve(null) : supportService.list({ status, q: query })), [status, query, detail]);
  const one = useLoad(() => (detail ? (sel.ticketId ? supportService.get(sel.ticketId) : Promise.reject(new Error("Choose a support request."))) : Promise.resolve(null)), [sel.ticketId, detail]);
  if (detail) return <Async q={one}>{(t) => (<Card className="mx-auto max-w-4xl p-6"><div className="flex justify-between"><div><Badge tone={toneFor(t.priority)}>{t.priority} priority</Badge><h2 className="mt-3 font-display text-2xl font-semibold">#{t.number} · {t.title}</h2><p className="text-xs text-muted-foreground">{t.from} ({t.fromRole}) · {fmtDate(t.createdAt, true)} · {t.type} · {t.category}</p></div><Badge tone={toneFor(t.status)}>{statusLabel(t.status)}</Badge></div>
    <p className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm leading-6">{t.description}</p>{t.impact && <p className="mt-3 text-sm"><b>Impact:</b> {t.impact}</p>}
    {admin && <div className="mt-6 flex flex-wrap gap-2">{["New", "UnderReview", "Resolved"].map((s) => <Button key={s} variant={t.status === s ? "primary" : "secondary"} size="sm" onClick={async () => { if (await run(supportService.setStatus(t.id, s), "Status updated")) one.reload(); }}>{statusLabel(s)}</Button>)}</div>}
    <Button className="mt-5" variant="ghost" onClick={() => go("support")}><ArrowLeft className="size-4" /> Back</Button></Card>)}</Async>;
  return (<div className="space-y-5">
    <Async q={list}>{(d: any) => (<>
      {admin && <div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><Stat label="All requests" value={String(d.stats.all)} icon={CircleHelp} /><Stat label="Under review" value={String(d.stats.underReview)} icon={Search} tone="violet" /><Stat label="New" value={String(d.stats.new)} icon={Plus} tone="green" /><Stat label="Urgent" value={String(d.stats.urgent)} icon={AlertCircle} tone="amber" /></div>}
      <Card className="p-5"><SectionTitle eyebrow="Help & support" title={admin ? "Requests" : "Your requests"} action={!admin ? <Button onClick={() => setForm(!form)}><Plus className="size-4" /> New request</Button> : undefined} />
        {form && <form className="mb-5 grid gap-3 rounded-2xl bg-slate-50 p-4 md:grid-cols-4" onSubmit={async (e) => { e.preventDefault(); if (await run(supportService.create(f), "Request sent")) { setForm(false); list.reload(); } }}>
          <Field label="Title"><input required value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} className={inputCls} /></Field><Field label="Type"><select value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })} className={inputCls}><option>Question</option><option>Bug</option><option>Request</option></select></Field>
          <Field label="Priority"><select value={f.priority} onChange={(e) => setF({ ...f, priority: e.target.value })} className={inputCls}><option>Low</option><option>Medium</option><option>High</option></select></Field><Field label="Category"><input value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })} className={inputCls} /></Field>
          <div className="md:col-span-4"><Field label="Description"><textarea required rows={3} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} className={inputCls} /></Field></div><div><Button>Send request</Button></div></form>}
        <div className="mb-4 flex flex-wrap gap-3"><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search…" className="w-60 rounded-xl border bg-white px-3 py-2 text-sm outline-none" /><Tabs value={status} onChange={setStatus} options={[["", "All"], ["New", "New"], ["UnderReview", "Under review"], ["Resolved", "Resolved"]]} /></div>
        <DataTable headers={["#", "Title", ...(admin ? ["From"] : []), "Type", "Priority", "Status", "Date"]} rows={d.items.map((t: any) => [t.number, t.title, ...(admin ? [t.from] : []), t.type, t.priority, statusLabel(t.status), fmtDate(t.createdAt)])} onRow={(i) => go("support-detail", { ticketId: d.items[i].id })} /></Card></>)}</Async></div>);
}
