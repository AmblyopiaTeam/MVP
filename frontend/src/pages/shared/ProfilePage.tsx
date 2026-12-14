import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { authService } from "../../services/auth.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function ProfileScreen() {
  const { me, refreshMe, role } = useNav();
  const [f, setF] = useState({ fullName: me.fullName, phone: me.phone ?? "" }); const [pw, setPw] = useState({ oldPassword: "", newPassword: "" });
  return (<div className="mx-auto max-w-3xl space-y-5"><Card className="p-6"><div className="flex items-center gap-4"><Avatar text={initials(me.fullName)} className="size-16 text-lg" /><div><h2 className="font-display text-2xl font-semibold">{me.fullName}</h2><p className="text-sm text-muted-foreground">{me.email || roleMeta[role].label}</p>{me.doctorCode && <p className="mt-1 font-mono text-xs">Doctor code: {me.doctorCode}</p>}</div></div>
    {role !== "child" && <form className="mt-6 grid gap-3 md:grid-cols-3" onSubmit={async (e) => { e.preventDefault(); if (await run(authService.updateProfile({ fullName: f.fullName, phone: f.phone || null }), "Profile updated")) refreshMe(); }}>
      <Field label="Full name"><input required value={f.fullName} onChange={(e) => setF({ ...f, fullName: e.target.value })} className={inputCls} /></Field><Field label="Phone"><input value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} className={inputCls} /></Field><div className="flex items-end"><Button className="w-full">Save profile</Button></div></form>}</Card>
    {role !== "child" && <Card className="p-6"><SectionTitle title="Change password" /><form className="grid gap-3 md:grid-cols-3" onSubmit={async (e) => { e.preventDefault(); if (await run(authService.changePassword(pw).then(() => true), "Password changed")) setPw({ oldPassword: "", newPassword: "" }); }}>
      <Field label="Current password"><input required type="password" value={pw.oldPassword} onChange={(e) => setPw({ ...pw, oldPassword: e.target.value })} className={inputCls} /></Field><Field label="New password (8+)"><input required type="password" minLength={8} value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} className={inputCls} /></Field><div className="flex items-end"><Button className="w-full">Change password</Button></div></form></Card>}</div>);
}
