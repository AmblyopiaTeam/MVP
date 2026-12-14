import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { sessionsService } from "../../services/sessions.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function QuestHistoryPage() {
  const { sel } = useNav();
  const q = useLoad(() => sel.childId ? sessionsService.list({ childId: sel.childId }) : Promise.reject(new Error("Choose a child first.")), [sel.childId]);
  return <Async q={q}>{(d) => (<div className="-m-4 min-h-[calc(100vh-76px)] bg-amber-50/50 p-4 md:-m-7 md:p-7"><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{d.items.slice(0, 18).map((s: any) => (
    <Card key={s.id} className="p-5"><p className="text-xs text-muted-foreground">{fmtDate(s.date)}</p><p className="mt-1 font-bold">{s.gameName ?? "Quest"}</p><div className="mt-3 flex justify-between"><span className="text-sm">{s.status === "Completed" ? `${s.score} points` : "—"}</span><Badge tone={toneFor(s.status)}>{s.status === "Completed" ? "Complete" : s.status}</Badge></div></Card>))}</div></div>)}</Async>;
}
