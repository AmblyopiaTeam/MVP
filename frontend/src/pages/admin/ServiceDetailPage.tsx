import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { aiService } from "../../services/ai.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function ServiceDetail() {
  const { sel, go } = useNav(); const [busy, setBusy] = useState(false);
  const q = useLoad(() => (sel.serviceId ? aiService.service(sel.serviceId) : Promise.reject(new Error("Choose an AI service."))), [sel.serviceId]);
  return <Async q={q}>{(s) => (<div className="space-y-5"><Card className="p-5"><div className="flex flex-col justify-between gap-4 md:flex-row md:items-center"><div><Badge tone={toneFor(s.status)}>{s.status}</Badge><h2 className="mt-2 font-display text-2xl font-semibold">{s.name}</h2><p className="text-sm text-muted-foreground">{s.description}</p></div>
    <div className="flex gap-2"><Button disabled={busy} onClick={async () => { setBusy(true); const r = await run(aiService.checkService(s.id)); setBusy(false); if (r) { toast[r.success ? "success" : "error"](r.success ? `Healthy (${r.responseMs} ms, simulated probe)` : `Check failed: ${r.error}`); q.reload(); } }}>Check now</Button><Button variant="ghost" onClick={() => go("ai-services")}>Back</Button></div></div></Card>
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><Stat label="Successful" value={String(s.stats.ok)} icon={CheckCircle2} tone="green" /><Stat label="Failed" value={String(s.stats.failed)} icon={AlertCircle} tone="amber" /><Stat label="Success rate" value={`${s.stats.successRate}%`} icon={Activity} /><Stat label="Avg response" value={`${s.stats.avgMs} ms`} icon={Sparkles} tone="violet" /></div>
    <Card className="p-5"><SectionTitle title="Recent errors" />{s.errors.length === 0 ? <p className="text-sm text-muted-foreground">No recent errors.</p> : <ul className="space-y-2 text-sm">{s.errors.map((e: any, i: number) => <li key={i} className="flex justify-between"><span>{e.error ?? "Failed check"}</span><span className="text-xs text-muted-foreground">{fmtDate(e.checkedAt, true)}</span></li>)}</ul>}</Card></div>)}</Async>;
}
