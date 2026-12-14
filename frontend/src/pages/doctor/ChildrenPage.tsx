import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Activity, AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Clock3, Eye, Gamepad2, Heart, Lock, MessageSquare, Plus, Search, ShieldCheck, Sparkles, Stethoscope, TrendingUp, Trophy, Users, Play, Star, CircleHelp } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, Mascot, ProgressBar, SectionTitle, Stat, cn, initials } from "../../components/ui";
import { childrenService } from "../../services/children.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useLoad, useNav } from "../../hooks";

export function ChildrenScreen() {
  const { go } = useNav();
  const [query, setQuery] = useState(""); const [filter, setFilter] = useState("");
  const q = useLoad(() => childrenService.list({ q: query, followUp: filter }), [query, filter]);
  const kids = q.data ?? [];
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Children" value={String(kids.length)} icon={Users} /><Stat label="On track" value={String(kids.filter((k) => k.followUp === "OnTrack").length)} icon={TrendingUp} tone="green" />
        <Stat label="Need review" value={String(kids.filter((k) => k.followUp === "NeedsReview").length)} icon={Clock3} tone="amber" /><Stat label="At risk" value={String(kids.filter((k) => k.followUp === "AtRisk").length)} icon={AlertCircle} tone="violet" /></div>
      <Card className="p-5">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row"><div className="relative w-full max-w-md"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search children…" className="w-full rounded-xl border bg-white py-3 pl-10 text-sm outline-none focus:border-blue-400" /></div>
          <Tabs value={filter} onChange={setFilter} options={[["", "All"], ["OnTrack", "On track"], ["NeedsReview", "Needs review"], ["AtRisk", "At risk"]]} /></div>
        <Async q={q}>{(list) => list.length === 0 ? <p className="py-14 text-center text-sm text-muted-foreground">No children found. Parents link their child to you with your doctor code.</p> :
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{list.map((c) => (
            <Card key={c.id} onClick={() => go("child-detail", { childId: c.id })} className="border border-slate-100 p-4 shadow-none">
              <div className="flex items-start justify-between"><div className="flex items-center gap-3"><Avatar text={initials(c.fullName)} /><div><p className="text-sm font-bold">{c.fullName}</p><p className="text-xs text-muted-foreground">{c.age} yrs · {c.lazyEye} eye</p></div></div><Badge tone={toneFor(c.followUp)}>{statusLabel(c.followUp)}</Badge></div>
              <div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-xl bg-slate-50 p-3"><p className="text-[9px] text-muted-foreground">Latest acuity</p><p className="mt-1 font-display text-lg font-semibold">{c.latestAcuity ?? "—"}</p></div><div className="rounded-xl bg-slate-50 p-3"><p className="text-[9px] text-muted-foreground">Parent</p><p className="mt-1 truncate text-sm font-semibold">{c.parentName}</p></div></div>
              <div className="mt-4"><div className="mb-2 flex justify-between text-[10px]"><span className="text-muted-foreground">Plan adherence</span><span className="font-bold">{c.adherence}%</span></div><ProgressBar value={c.adherence} /></div>
            </Card>))}</div>}</Async>
      </Card>
    </div>);
}
