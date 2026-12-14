import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Activity, AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Clock3, Eye, Gamepad2, Heart, Lock, MessageSquare, Plus, Search, ShieldCheck, Sparkles, Stethoscope, TrendingUp, Trophy, Users, Play, Star, CircleHelp } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, Mascot, ProgressBar, SectionTitle, Stat, cn, initials } from "../../components/ui";
import { dashboardsService } from "../../services/dashboards.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useLoad, useNav } from "../../hooks";

export function DoctorDashboard() {
  const { go, me } = useNav();
  const q = useLoad(() => dashboardsService.doctor(), []);
  return <Async q={q}>{(d) => (
    <div className="space-y-5">
      <Card className="border-0 bg-gradient-to-br from-[#226D8C] to-[#0E2C3D] p-7 text-white">
        <p className="font-mono text-[10px] uppercase tracking-[.2em] text-blue-100">Your care team</p>
        <h2 className="mt-2 font-display text-3xl font-semibold">Welcome, {me.fullName}</h2>
        <p className="mt-2 text-sm text-blue-100">Your doctor code: <b className="rounded-lg bg-white/15 px-2 py-1 font-mono">{me.doctorCode}</b> — parents enter it to link their child to you.</p>
      </Card>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        <Stat label="Children under care" value={String(d.totalChildren)} icon={Users} />
        <Stat label="Need follow-up" value={String(d.needFollowUp)} icon={AlertCircle} tone="amber" />
        <Stat label="Unread messages" value={String(d.unreadMessages)} icon={MessageSquare} tone="violet" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.4fr_.6fr]">
        <Card className="p-5"><SectionTitle eyebrow="Needs attention" title="Children to follow up" />
          {d.flagged.length === 0 ? <p className="py-8 text-center text-sm text-muted-foreground">Everyone is on track. 🎉</p> :
            <div className="space-y-2">{d.flagged.map((c: any) => (
              <button key={c.id} onClick={() => go("child-detail", { childId: c.id })} className="flex w-full items-center justify-between rounded-2xl border border-slate-100 p-3 text-left hover:bg-blue-50/50">
                <div className="flex items-center gap-3"><Avatar text={initials(c.fullName)} /><div><p className="text-sm font-bold">{c.fullName}</p><p className="text-xs text-muted-foreground">{c.reason}</p></div></div>
                <Badge tone={toneFor(c.followUp)}>{statusLabel(c.followUp)}</Badge></button>))}</div>}
        </Card>
        <Card className="p-5"><SectionTitle title="Tasks" /><ul className="space-y-2 text-sm">{d.tasks.map((t: string) => <li key={t} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 text-blue-500" />{t}</li>)}</ul>
          <div className="mt-5 grid gap-2"><Button variant="secondary" onClick={() => go("children")}>All children</Button><Button variant="secondary" onClick={() => go("plans")}>Treatment plans</Button><Button variant="secondary" onClick={() => go("messages")}>Messages</Button></div></Card>
      </div>
    </div>)}</Async>;
}
