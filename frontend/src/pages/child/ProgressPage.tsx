import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { childrenService } from "../../services/children.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function ChildProgress() {
  const { sel } = useNav();
  const q = useLoad(() => sel.childId ? childrenService.progress(sel.childId) : Promise.reject(new Error("Choose a child first.")), [sel.childId]);
  return <Async q={q}>{(d) => (<div className="-m-4 min-h-[calc(100vh-76px)] bg-gradient-to-b from-blue-50 to-amber-50 p-4 md:-m-7 md:p-7"><Card className="p-6"><SectionTitle eyebrow="Your journey" title="How many quests you finished each week" />
    <div className="grid grid-cols-8 items-end gap-3">{d.weeks.map((w: any) => <div key={w.week} className="text-center"><div className="mx-auto w-8 rounded-t-xl bg-gradient-to-t from-blue-500 to-cyan-300" style={{ height: `${Math.max(8, w.sessions * 14)}px` }} /><p className="mt-1 text-[10px]">{w.week}</p><b className="text-xs">{w.sessions}</b></div>)}</div></Card></div>)}</Async>;
}
