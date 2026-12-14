import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { rewardsService } from "../../services/rewards.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function RewardsScreen() {
  const { sel } = useNav();
  const q = useLoad(() => sel.childId ? rewardsService.get(sel.childId) : Promise.reject(new Error("Choose a child first.")), [sel.childId]);
  return <Async q={q}>{(d) => (
    <div className="-m-4 min-h-[calc(100vh-76px)] space-y-5 bg-gradient-to-b from-amber-50 to-blue-50 p-4 md:-m-7 md:p-7">
      <Card className="border-0 bg-gradient-to-br from-[#FFC83D] to-[#F5922B] p-7 text-[#4D2607]"><Badge tone="amber"><Trophy className="size-3" /> Level {d.level}</Badge><p className="mt-3 font-display text-6xl font-semibold">{d.points} ⭐</p><p className="mt-1 text-sm">{d.streak}-day streak. Keep it going!</p></Card>
      <SectionTitle eyebrow="Choose a reward" title="Pip's treasure shelf" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{d.shop.map((s: any) => (
        <button key={s.name} disabled={d.points < s.cost} onClick={async () => { if (sel.childId && await run(rewardsService.redeem(sel.childId, s.name), `${s.name} unlocked!`)) q.reload(); }} className="rounded-3xl bg-white p-5 text-center shadow-sm ring-1 ring-slate-100 transition hover:-translate-y-1 disabled:opacity-45"><p className="text-lg font-bold">{s.name}</p><p className="mt-1 text-sm text-amber-600">{s.cost} ⭐</p></button>))}</div>
      <Card className="p-5"><SectionTitle title="Achievement badges" /><div className="flex flex-wrap gap-4">{d.badges.map((b: any) => <div key={b.name} className={cn("grid size-24 place-items-center rounded-full p-2 text-center text-[10px] font-bold", b.earned ? "bg-gradient-to-br from-amber-300 to-orange-400 text-amber-950" : "bg-slate-100 text-slate-400")}>{b.name}</div>)}</div></Card>
      <Card className="p-5"><SectionTitle title="Recent stars" /><ul className="space-y-2 text-sm">{d.events.map((e: any) => <li key={e.id} className="flex justify-between"><span>{e.reason}</span><b className={e.points > 0 ? "text-emerald-600" : "text-rose-600"}>{e.points > 0 ? "+" : ""}{e.points}</b></li>)}</ul></Card>
    </div>)}</Async>;
}
