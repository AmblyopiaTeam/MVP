import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Activity, AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Clock3, Eye, Gamepad2, Heart, Lock, MessageSquare, Plus, Search, ShieldCheck, Sparkles, Stethoscope, TrendingUp, Trophy, Users, Play, Star, CircleHelp } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, Mascot, ProgressBar, SectionTitle, Stat, cn, initials } from "../../components/ui";
import { sessionsService } from "../../services/sessions.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useLoad, useNav } from "../../hooks";

export function SessionDetail() {
  const { sel, go } = useNav();
  const q = useLoad(() => (sel.sessionId ? sessionsService.get(sel.sessionId) : Promise.reject(new Error("Choose a session."))), [sel.sessionId]);
  return <Async q={q}>{(s) => (
    <Card className="mx-auto max-w-4xl p-6"><Badge tone={toneFor(s.status)}>{s.status}</Badge><h2 className="mt-3 font-display text-2xl font-semibold">{fmtDate(s.date)} {s.gameName ? `· ${s.gameName}` : ""}</h2>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">{[["Duration", fmtDur(s.durationSeconds)], ["Game score", `${s.score}/100`], ["Attention", `${Math.round(s.attentionAvg)}%`], ["Face lost", `${s.faceLostCount}×`], ["Patch", s.patchConfirmed ? "Confirmed" : "Not confirmed"], ["Started", fmtDate(s.startedAt, true)], ["Ended", fmtDate(s.endedAt, true)], ["Type", s.isExtra ? "Extra session" : "Planned"]].map(([a, b]) => <div key={a} className="rounded-2xl bg-slate-50 p-4"><p className="text-[10px] text-muted-foreground">{a}</p><p className="mt-1 text-sm font-bold">{b}</p></div>)}</div>
      <p className="mt-5 text-xs text-muted-foreground">Attention is an indicator computed in the browser to support the doctor. It is not a diagnosis, and no video is stored.</p>
      <Button className="mt-5" variant="secondary" onClick={() => go("sessions")}><ArrowLeft className="size-4" /> Back</Button></Card>)}</Async>;
}
