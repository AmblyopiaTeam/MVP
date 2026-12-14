import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function SettingsScreen({ onLogout }: { onLogout: () => void }) {
  const { role, go } = useNav();
  return (<div className="mx-auto max-w-3xl space-y-5"><Card className="p-5"><SectionTitle eyebrow={`${roleMeta[role].label} preferences`} title="Settings" />
    <div className="divide-y divide-slate-100 text-sm">{[["Profile and password", "profile"], ["Notifications", "notifications"], ["Help & support", "support"]].filter(([, id]) => !(role === "child" && id !== "support")).map(([label, id]) => <button key={id} onClick={() => go(id)} className="flex w-full justify-between py-4 text-left hover:text-blue-600"><span>{label}</span><span className="text-muted-foreground">Open →</span></button>)}</div>
    <Button className="mt-5" variant="danger" onClick={onLogout}>Sign out</Button></Card></div>);
}
