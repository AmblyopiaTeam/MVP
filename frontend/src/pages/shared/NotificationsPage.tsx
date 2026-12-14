import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { notificationsService } from "../../services/notifications.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function NotificationsScreen({ onChanged }: { onChanged: () => void }) {
  const q = useLoad(() => notificationsService.list(), []);
  return <Card className="mx-auto max-w-4xl p-5"><SectionTitle eyebrow="Recent activity" title="Notifications" action={<Button size="sm" variant="ghost" onClick={async () => { await run(notificationsService.markAllRead()); q.reload(); onChanged(); }}>Mark all read</Button>} />
    <Async q={q}>{(l) => l.length === 0 ? <p className="py-10 text-center text-sm text-muted-foreground">Nothing new.</p> : <div className="divide-y divide-slate-50">{l.map((n) => (
      <button key={n.id} onClick={async () => { if (!n.isRead) { await notificationsService.markRead(n.id); q.reload(); onChanged(); } }} className={cn("flex w-full items-start gap-3 py-4 text-left", !n.isRead && "bg-blue-50/40")}>
        <span className="mt-0.5 grid size-9 place-items-center rounded-xl bg-blue-50 text-blue-600"><Bell className="size-4" /></span><div className="flex-1"><p className="text-sm font-bold">{n.title}</p><p className="text-xs text-muted-foreground">{n.body}</p></div><span className="text-[10px] text-muted-foreground">{fmtDate(n.createdAt, true)}</span></button>))}</div>}</Async></Card>;
}
