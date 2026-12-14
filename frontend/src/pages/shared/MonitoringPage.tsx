import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function MonitoringScreen({ role }: { role: "doctor" | "parent" }) {
  const [on, setOn] = useState(false);
  const m = useCameraMonitor(on);
  return (<div className="grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
    <Card className="p-5"><SectionTitle eyebrow="Camera check" title="Is the child ready?" action={<Badge tone="green"><ShieldCheck className="size-3" /> Video stays on this device</Badge>} />
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-slate-900">{on ? <video ref={m.videoRef} muted playsInline className="size-full -scale-x-100 object-cover" /> : <div className="grid size-full place-items-center text-sm text-slate-400"><Camera className="mb-2 size-8" />Camera is off</div>}</div>
      <label className="mt-4 flex items-start gap-3 text-sm"><input type="checkbox" className="mt-1" checked={on} onChange={(e) => setOn(e.target.checked)} /> <span>I (the parent) agree to use the camera for this check. Only scores are kept, never the video.</span></label>
      {m.error && <p className="mt-3 text-sm text-rose-600">{m.error}</p>}</Card>
    <Card className="p-5"><SectionTitle title="Live indicators" /><div className="space-y-3">
      <div className="flex justify-between rounded-xl bg-slate-50 p-3 text-sm"><span>Face visible</span><Badge tone={!on ? "slate" : m.facePresent ? "green" : "rose"}>{!on ? "—" : m.facePresent ? "Yes" : "No"}</Badge></div>
      <div className="flex justify-between rounded-xl bg-slate-50 p-3 text-sm"><span>Patch on</span><Badge tone={!on || m.mode !== "full" ? "slate" : m.patchOn ? "green" : "rose"}>{!on || m.mode !== "full" ? "—" : m.patchOn ? "Yes" : "No"}</Badge></div>
      <div className="rounded-xl bg-slate-50 p-3 text-sm"><div className="mb-2 flex justify-between"><span>Attention indicator</span><b>{on ? `${m.attention}%` : "—"}</b></div><ProgressBar value={on ? m.attention : 0} /></div>
      <div className="flex justify-between rounded-xl bg-slate-50 p-3 text-sm"><span>Times the face was lost</span><b>{m.lost}</b></div></div>
      {on && m.mode === "loading" && !m.error && <p className="mt-4 rounded-xl bg-blue-50 p-3 text-xs text-blue-800">Getting the detection model ready…</p>}
      {on && (m.mode === "face" || m.mode === "none") && <p className="mt-4 rounded-xl bg-amber-50 p-3 text-xs text-amber-800">Automatic patch detection could not load (check the internet connection). The camera preview works; the parent confirms the patch manually.</p>}
      <p className="mt-4 text-[11px] text-muted-foreground">An attention indicator supports the doctor; it is not a diagnosis. Accuracy depends on light and device.{role === "doctor" ? "" : ""}</p></Card></div>);
}
