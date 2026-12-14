import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { childrenService } from "../../services/children.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

const dec = (v: string) => { const m = /^(\d+)\s*\/\s*(\d+)$/.exec(v); return m ? Math.round((Number(m[1]) / Number(m[2])) * 100) / 100 : null; };
export function ProgressScreen({ role }: { role: "doctor" | "parent" }) {
  const { sel } = useNav();
  const q = useLoad(() => (sel.childId ? childrenService.progress(sel.childId) : Promise.reject(new Error("Choose a child."))), [sel.childId]);
  return (<div className="space-y-5"><div className="flex justify-end"><ChildPicker /></div>
    <Async q={q}>{(d) => (<div className="grid gap-5 xl:grid-cols-2">
      <Card className="p-5"><SectionTitle eyebrow="Last 8 weeks" title="Adherence and attention" />
        <div className="h-72"><ResponsiveContainer><LineChart data={d.weeks}><CartesianGrid strokeDasharray="3 3" stroke="#E4E4E6" /><XAxis dataKey="week" fontSize={11} /><YAxis domain={[0, 100]} fontSize={11} /><Tooltip />
          <Line type="monotone" dataKey="adherence" name="Adherence %" stroke="#4090B1" strokeWidth={3} dot={{ r: 3 }} /><Line type="monotone" dataKey="attention" name="Attention %" stroke="#F5922B" strokeWidth={3} dot={{ r: 3 }} /></LineChart></ResponsiveContainer></div></Card>
      <Card className="p-5"><SectionTitle eyebrow="Measured by the doctor" title="Visual acuity (decimal, higher is better)" />
        <div className="h-72"><ResponsiveContainer><LineChart data={d.measurements.map((m: any) => ({ date: fmtDate(m.date), left: dec(m.leftEye), right: dec(m.rightEye) }))}><CartesianGrid strokeDasharray="3 3" stroke="#E4E4E6" /><XAxis dataKey="date" fontSize={11} /><YAxis domain={[0, 1]} fontSize={11} /><Tooltip />
          <Line dataKey="left" name="Left eye" stroke="#226D8C" strokeWidth={3} /><Line dataKey="right" name="Right eye" stroke="#3BA776" strokeWidth={3} /></LineChart></ResponsiveContainer></div>
        <p className="mt-2 text-[11px] text-muted-foreground">Acuity is a clinic measurement. The app does not claim clinical results.</p></Card></div>)}</Async>
    <span className="hidden">{role}</span></div>);
}
