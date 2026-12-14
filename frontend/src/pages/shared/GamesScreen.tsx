import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { gamesService } from "../../services/games.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

const grads = ["from-emerald-300 to-teal-600", "from-amber-300 to-orange-600", "from-cyan-300 to-blue-600", "from-orange-300 to-amber-600"];
export function GamesScreen({ admin = false }: { admin?: boolean }) {
  const { go } = useNav();
  const [query, setQuery] = useState(""); const [adding, setAdding] = useState(false);
  const q = useLoad(() => gamesService.list({ q: query }), [query]);
  const [f, setF] = useState({ name: "", type: "Therapy", category: "", url: "", description: "" });
  return (<div className="space-y-5">
    <Async q={q}>{(d) => (<>
      {admin && <div className="grid grid-cols-3 gap-3"><Stat label="Total games" value={String(d.stats.total)} icon={Gamepad2} /><Stat label="Active" value={String(d.stats.active)} icon={CheckCircle2} tone="green" /><Stat label="Disabled" value={String(d.stats.disabled)} icon={Pause} tone="amber" /></div>}
      <div className="flex justify-between gap-3"><div className="relative max-w-md flex-1"><Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search games…" className="w-full rounded-xl border bg-white py-3 pl-10 text-sm outline-none" /></div>
        {admin && <Button onClick={() => setAdding(!adding)}><Plus className="size-4" /> Add game</Button>}</div>
      {adding && <Card className="p-5"><form className="grid gap-3 md:grid-cols-5" onSubmit={async (e) => { e.preventDefault(); if (await run(gamesService.create({ ...f, isActive: true }), "Game added")) { setAdding(false); q.reload(); } }}>
        <Field label="Name"><input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={inputCls} /></Field><Field label="Type"><select value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })} className={inputCls}><option>Therapy</option><option>Test</option></select></Field>
        <Field label="Category"><input value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })} className={inputCls} /></Field><Field label="Game link"><input value={f.url} onChange={(e) => setF({ ...f, url: e.target.value })} className={inputCls} /></Field>
        <div className="flex items-end"><Button className="w-full">Save</Button></div><div className="md:col-span-5"><Field label="Description"><input value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} className={inputCls} /></Field></div></form></Card>}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{d.items.map((g: any, i: number) => (
        <Card key={g.id} className={cn("overflow-hidden", !g.isActive && "opacity-60")} onClick={() => (admin ? go("game-detail", { gameId: g.id }) : toast.message(`${g.name} starts from today's quest`))}>
          <div className={cn("relative grid h-36 place-items-center bg-gradient-to-br text-white", grads[i % 4])}><Gamepad2 className="size-12" /></div>
          <div className="p-4"><div className="flex items-center justify-between"><p className="font-bold">{g.name}</p>{admin && <Badge tone={g.isActive ? "green" : "slate"}>{g.isActive ? "Active" : "Disabled"}</Badge>}</div><p className="text-xs text-muted-foreground">{g.category ?? g.type}</p>{admin && <p className="mt-2 text-xs">{g.plays} plays</p>}</div></Card>))}</div></>)}</Async></div>);
}
