import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { aiService } from "../../services/ai.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function AssistantScreen({ role }: { role: "doctor" | "parent" }) {
  const { sel } = useNav(); const [msgs, setMsgs] = useState<{ from: "me" | "ai"; text: string }[]>([]); const [text, setText] = useState(""); const bottom = useRef<HTMLDivElement>(null);
  useEffect(() => {
    bottom.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [msgs]);
  const send = async () => { const t = text.trim(); if (!t) return; setText(""); setMsgs((m) => [...m, { from: "me", text: t }]); const r = await run(aiService.assistant(t, sel.childId)); if (r) setMsgs((m) => [...m, { from: "ai", text: `${r.answer}\n\n${r.disclaimer}` }]); };
  return (<Card className="mx-auto flex min-h-[560px] max-w-3xl flex-col p-5"><SectionTitle eyebrow={role === "doctor" ? "Clinical assistant" : "Parent guide"} title="Ask a question" action={<ChildPicker />} /><div className="mb-3"><SimulatedBadge /></div>
    <div className="flex-1 space-y-3 overflow-y-auto rounded-2xl bg-slate-50/70 p-4">{msgs.length === 0 && <p className="py-10 text-center text-sm text-muted-foreground">Try: "How do I help my child keep the patch on?"</p>}
      {msgs.map((m, i) => <div key={i} className={cn("flex", m.from === "me" ? "justify-end" : "justify-start")}><p className={cn("max-w-[80%] whitespace-pre-line rounded-2xl p-3 text-sm", m.from === "me" ? "bg-blue-600 text-white" : "bg-white ring-1 ring-slate-200")}>{m.text}</p></div>)}<div ref={bottom} /></div>
    <div className="mt-3 flex gap-2"><input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Type your question…" className={inputCls} /><Button onClick={send}><Send className="size-4" /></Button></div></Card>);
}
