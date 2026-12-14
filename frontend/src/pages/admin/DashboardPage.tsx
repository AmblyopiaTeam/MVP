import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Activity, AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Clock3, Eye, Gamepad2, Heart, Lock, MessageSquare, Plus, Search, ShieldCheck, Sparkles, Stethoscope, TrendingUp, Trophy, Users, Play, Star, CircleHelp } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, Mascot, ProgressBar, SectionTitle, Stat, cn, initials } from "../../components/ui";
import { dashboardsService } from "../../services/dashboards.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useLoad, useNav } from "../../hooks";

export function AdminDashboard() {
  const { go } = useNav();
  const q = useLoad(() => dashboardsService.admin(), []);
  return <Async q={q}>{(d) => (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Accounts" value={String(d.accounts.total)} icon={Users} /><Stat label="Active accounts" value={String(d.accounts.active)} icon={CheckCircle2} tone="green" />
        <Stat label="Open support requests" value={String(d.openTickets)} icon={CircleHelp} tone="amber" /><Stat label="Active games" value={String(d.games)} icon={Gamepad2} tone="violet" /></div>
      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="p-5"><SectionTitle eyebrow="Health" title="AI services" action={<Button size="sm" variant="ghost" onClick={() => go("ai-services")}>Open</Button>} />
          <div className="space-y-2">{d.aiServices.map((s: any) => <button key={s.id} onClick={() => go("service-detail", { serviceId: s.id })} className="flex w-full items-center justify-between rounded-xl border border-slate-100 p-3 text-sm hover:bg-blue-50/50"><span>{s.name}</span><Badge tone={toneFor(s.status)}>{s.status}</Badge></button>)}</div></Card>
        <Card className="p-5"><SectionTitle eyebrow="Support" title="Latest requests" action={<Button size="sm" variant="ghost" onClick={() => go("support")}>Open</Button>} />
          <div className="space-y-2">{d.latestTickets.map((t: any) => <button key={t.id} onClick={() => go("support-detail", { ticketId: t.id })} className="flex w-full items-center justify-between rounded-xl border border-slate-100 p-3 text-left text-sm hover:bg-blue-50/50"><span><b>{t.number}</b> · {t.title}</span><Badge tone={toneFor(t.status)}>{statusLabel(t.status)}</Badge></button>)}</div></Card>
      </div>
      <Card className="p-5"><SectionTitle title="Recent admin activity" /><ul className="space-y-2 text-sm">{d.activity.map((a: any, i: number) => <li key={i} className="flex justify-between border-b border-slate-50 pb-2"><span>{a.action}</span><span className="text-xs text-muted-foreground">{fmtDate(a.createdAt, true)}</span></li>)}</ul></Card>
    </div>)}</Async>;
}
