import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { aiService } from "../../services/ai.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function AiServicesPage() {
  const { go } = useNav();
  const q = useLoad(() => aiService.services(), []);
  return <Async q={q}>{(d) => (<div className="space-y-5"><div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><Stat label="Total requests" value={String(d.stats.total)} icon={Activity} /><Stat label="Need attention" value={String(d.stats.needAttention)} icon={AlertCircle} tone="amber" /><Stat label="Healthy" value={String(d.stats.healthy)} icon={CheckCircle2} tone="green" /><Stat label="Avg response" value={`${d.stats.avgMs} ms`} icon={Sparkles} tone="violet" /></div>
    <Card className="p-5"><SectionTitle eyebrow="Responsible AI" title="Services" /><DataTable headers={["Service", "Success rate", "Avg response", "Status"]} rows={d.items.map((s: any) => [s.name, `${s.successRate}%`, `${s.avgMs} ms`, s.status])} onRow={(i) => go("service-detail", { serviceId: d.items[i].id })} /></Card></div>)}</Async>;
}
