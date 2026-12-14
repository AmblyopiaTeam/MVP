import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { messagesService } from "../../services/messages.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function MessagesScreen({ role }: { role: "doctor" | "parent" }) {
  const { sel, go } = useNav();
  const [filter, setFilter] = useState(""); const [query, setQuery] = useState(""); const [text, setText] = useState("");
  const conv = useLoad(() => messagesService.list({ q: query, filter }), [query, filter]);
  const active = sel.childId ?? conv.data?.[0]?.childId;
  const thread = useLoad(async () => { if (!active) return []; const t = await messagesService.thread(active); messagesService.markRead(active).catch(() => {}); return t; }, [active]);
  useEffect(() => { const t = setInterval(() => { thread.reload(); conv.reload(); }, 10000); return () => clearInterval(t); /* eslint-disable-next-line */ }, [active]);
  const cur = conv.data?.find((c) => c.childId === active);
  const send = async () => { if (!text.trim() || !active) return; if (await run(messagesService.send(active, text))) { setText(""); thread.reload(); conv.reload(); } };
  return (<Card className="grid min-h-[640px] overflow-hidden lg:grid-cols-[320px_1fr]">
    <div className="border-r border-slate-100"><div className="space-y-3 p-4"><div className="relative"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search conversations" className="w-full rounded-xl border bg-white py-2.5 pl-10 text-sm outline-none" /></div>
      <Tabs value={filter} onChange={setFilter} options={[["", "All"], ["unread", "Unread"], ["read", "Read"]]} /></div>
      {(conv.data ?? []).map((c) => <button key={c.childId} onClick={() => go("__keep__", { childId: c.childId })} className={cn("flex w-full items-center gap-3 border-t border-slate-50 p-4 text-left hover:bg-blue-50/50", c.childId === active && "bg-blue-50")}>
        <Avatar text={initials(c.childName)} /><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{c.childName} · {role === "doctor" ? c.parentName : "Doctor"}</p><p className="truncate text-xs text-muted-foreground">{c.lastMessage ?? "No messages yet"}</p></div>
        {c.unread > 0 && <span className="rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">{c.unread}</span>}</button>)}
      {conv.data?.length === 0 && <p className="p-6 text-center text-sm text-muted-foreground">No conversations.</p>}</div>
    <div className="flex flex-col"><div className="border-b p-4"><p className="text-sm font-bold">{cur ? `${cur.childName} · ${role === "doctor" ? cur.parentName : "your doctor"}` : "Select a conversation"}</p></div>
      <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50/40 p-5">{(thread.data ?? []).map((m) => <div key={m.id} className={cn("flex", m.mine ? "justify-end" : "justify-start")}><div className={cn("max-w-[75%] rounded-2xl p-3 text-sm", m.mine ? "bg-blue-600 text-white" : "bg-white ring-1 ring-slate-200")}>{m.text}<p className={cn("mt-1 text-[9px]", m.mine ? "text-blue-100" : "text-muted-foreground")}>{fmtDate(m.sentAt, true)}</p></div></div>)}</div>
      <div className="flex gap-2 border-t p-4"><input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Write a message…" className={inputCls} disabled={!active} /><Button onClick={send} disabled={!active}><Send className="size-4" /></Button></div></div></Card>);
}
