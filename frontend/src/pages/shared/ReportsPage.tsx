import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { aiService } from "../../services/ai.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function ReportsScreen({ role }: { role: "doctor" | "parent" }) {
  const { sel } = useNav(); const [r, setR] = useState<any>(null); const [busy, setBusy] = useState(false);
  return (<Card className="mx-auto max-w-3xl p-6"><SectionTitle eyebrow={role === "doctor" ? "Doctor" : "Parent"} title="Progress report" action={<ChildPicker />} />
    <div className="mb-4 flex items-center gap-2"><SimulatedBadge /><span className="text-xs text-muted-foreground">Built from the child's real session data.</span></div>
    <Button disabled={busy || !sel.childId} onClick={async () => { setBusy(true); setR(await run(aiService.report(sel.childId!))); setBusy(false); }}><FileText className="size-4" /> Generate report</Button>
    {r && <div className="mt-5 space-y-3"><div className="grid grid-cols-3 gap-2 text-center text-xs"><div className="rounded-xl bg-blue-50 p-3"><b className="block text-lg">{r.adherence}%</b>adherence</div><div className="rounded-xl bg-amber-50 p-3"><b className="block text-lg">{r.attentionAvg}%</b>attention</div><div className={cn("rounded-xl p-3", r.risk === "Low" ? "bg-emerald-50" : r.risk === "Medium" ? "bg-amber-50" : "bg-rose-50")}><b className="block text-lg">{r.risk}</b>risk</div></div>
      <p className="rounded-2xl bg-slate-50 p-4 text-sm leading-6">{r.summary}</p><p className="text-[11px] text-muted-foreground">{r.disclaimer}</p></div>}</Card>);
}
