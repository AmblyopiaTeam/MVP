import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { accountsService } from "../../services/accounts.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function AccountsScreen() {
  const { go } = useNav();
  const [query, setQuery] = useState(""); const [role, setRole] = useState(""); const [inv, setInv] = useState(false); const [f, setF] = useState({ fullName: "", email: "", permissions: "accounts,games,ai,support" });
  const q = useLoad(() => accountsService.list({ q: query, role }), [query, role]);
  return (<div className="space-y-5"><Async q={q}>{(d) => (<>
    <div className="grid grid-cols-3 gap-3"><Stat label="Total accounts" value={String(d.stats.total)} icon={Users} /><Stat label="Active" value={String(d.stats.active)} icon={CheckCircle2} tone="green" /><Stat label="Disabled" value={String(d.stats.disabled)} icon={Pause} tone="amber" /></div>
    <Card className="p-5"><div className="mb-4 flex flex-col justify-between gap-3 md:flex-row"><div className="relative max-w-md flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search accounts…" className="w-full rounded-xl border bg-white py-3 pl-10 text-sm outline-none" /></div>
      <div className="flex flex-wrap gap-2"><Tabs value={role} onChange={setRole} options={[["", "All"], ["Doctor", "Doctors"], ["Parent", "Parents"], ["Admin", "Admins"]]} /><Button onClick={() => setInv(!inv)}><Plus className="size-4" /> Add admin</Button></div></div>
      {inv && <form className="mb-4 grid gap-3 rounded-2xl bg-slate-50 p-4 md:grid-cols-4" onSubmit={async (e) => { e.preventDefault(); const r = await run(accountsService.invite(f)); if (r) { toast.success(r.devTempPassword ? `Invitation created. Temporary password: ${r.devTempPassword}` : "Invitation sent"); setInv(false); q.reload(); } }}>
        <Field label="Name"><input required value={f.fullName} onChange={(e) => setF({ ...f, fullName: e.target.value })} className={inputCls} /></Field><Field label="Email"><input required type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={inputCls} /></Field>
        <Field label="Permissions"><input value={f.permissions} onChange={(e) => setF({ ...f, permissions: e.target.value })} className={inputCls} /></Field><div className="flex items-end"><Button className="w-full">Send invitation</Button></div></form>}
      <DataTable headers={["Name", "Email", "Type", "Status", "Created"]} rows={d.items.map((u: any) => [u.fullName, u.email, u.role, u.isActive ? "Active" : "Disabled", fmtDate(u.createdAt)])} onRow={(i) => go("account-detail", { accountId: d.items[i].id })} /></Card></>)}</Async></div>);
}
