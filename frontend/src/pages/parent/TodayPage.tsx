import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Activity, AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Clock3, Eye, Gamepad2, Heart, Lock, MessageSquare, Plus, Search, ShieldCheck, Sparkles, Stethoscope, TrendingUp, Trophy, Users, Play, Star, CircleHelp } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, Mascot, ProgressBar, SectionTitle, Stat, cn, initials } from "../../components/ui";
import { dashboardsService } from "../../services/dashboards.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useLoad, useNav } from "../../hooks";
import { AddChildCard } from "../../components/data/AddChildCard";
import { WeekStrip } from "../../components/data/WeekStrip";
import { hasSavedSessionProgress, isSessionStarted } from "../../lib/storage";

export function TodayPage() {
  const { go, sel, me, switchToChild } = useNav();
  const q = useLoad(() => dashboardsService.parent(), []);
  return <Async q={q}>{(d) => {
    if (d.children.length === 0) return <AddChildCard onDone={() => { q.reload(); }} intro />;
    const c = d.children.find((x: any) => x.id === sel.childId) ?? d.children[0];
    const done = c.summary.completed, total = c.summary.completed + c.summary.missed + c.summary.remaining;
    const continueSession = c.today ? isSessionStarted(c.today) || hasSavedSessionProgress(c.id, c.today.id) : false;
    return (
      <div className="space-y-5">
        <Card className="flex flex-wrap items-center justify-between gap-4 border-0 bg-gradient-to-br from-[#4090B1] to-[#15455A] p-6 text-white">
          <div><p className="font-mono text-[10px] uppercase tracking-[.2em] text-blue-100">Hello, {me.fullName}</p><h2 className="mt-1 font-display text-3xl font-semibold">{c.fullName}'s care journey</h2></div>
          <ChildPicker />
        </Card>
        <div className="grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
          <Card className="p-6"><SectionTitle eyebrow="Today" title="Today's session" action={<Badge tone={c.today ? toneFor(c.today.status) : "slate"}>{c.today ? c.today.status : "No session today"}</Badge>} />
            {c.today && c.today.status !== "Completed" ? <><p className="text-sm text-muted-foreground">Make sure the patch or glasses are on, then start the quest together.</p>
              <Button className="mt-5" size="lg" onClick={() => switchToChild(c.id)}><Play className="size-4" /> {continueSession ? "Continue today's session" : "Start today's session"}</Button></> :
              <p className="text-sm text-muted-foreground">{c.today ? "Today's session is done. Great job! ⭐" : "There is nothing planned for today."}</p>}
            <div className="mt-6"><p className="mb-3 text-xs font-bold">Last 7 days</p><WeekStrip week={c.week} /></div></Card>
          <Card className="p-6"><SectionTitle title="Plan adherence" /><p className="font-display text-5xl font-semibold">{c.adherence}%</p>
            <div className="mt-3"><ProgressBar value={c.adherence} /></div>
            <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs"><div className="rounded-xl bg-emerald-50 p-3"><b className="block text-lg">{done}</b>done</div><div className="rounded-xl bg-rose-50 p-3"><b className="block text-lg">{c.summary.missed}</b>missed</div><div className="rounded-xl bg-blue-50 p-3"><b className="block text-lg">{c.summary.remaining}</b>left</div></div>
            <p className="mt-3 text-[11px] text-muted-foreground">{done} of {total} planned sessions completed.</p>
            <div className="mt-5 flex flex-wrap gap-2"><Button variant="secondary" size="sm" onClick={() => go("sessions")}>Sessions</Button><Button variant="secondary" size="sm" onClick={() => go("progress")}>Progress</Button><Button variant="secondary" size="sm" onClick={() => go("messages")}>Message doctor</Button></div></Card>
        </div>
      </div>);
  }}</Async>;
}
