import { useState } from "react";
import { Button, Card, SectionTitle, cn } from "../ui";
import { childrenService } from "../../services/children.service";
import { gamesService } from "../../services/games.service";
import { plansService } from "../../services/plans.service";
import { Field, inputCls, run, useLoad, useNav } from "../../hooks";

export function PlanForm({ initial, onDone }: { initial?: any; onDone: () => void }) {
  const { sel } = useNav();
  const kids = useLoad(() => childrenService.list(), []);
  const games = useLoad(() => gamesService.list(), []);
  const today = new Date().toISOString().slice(0, 10);
  const [f, setF] = useState({ childId: initial?.childId ?? sel.childId ?? 0, startDate: initial?.startDate?.slice(0, 10) ?? today, endDate: initial?.endDate?.slice(0, 10) ?? new Date(Date.now() + 56 * 864e5).toISOString().slice(0, 10),
    dailyMinutes: initial?.dailyMinutes ?? 25, usesPatch: initial?.usesPatch ?? true, usesGlasses: initial?.usesGlasses ?? true, patchHours: initial?.patchHours ?? 2 });
  const [picked, setPicked] = useState<Record<number, number>>(Object.fromEntries((initial?.games ?? []).map((g: any) => [g.id, g.minutes])));
  const items = (games.data?.items ?? []).filter((g: any) => g.type === "Therapy");
  const childId = f.childId || kids.data?.[0]?.id;
  return (
    <Card className="p-5"><SectionTitle eyebrow="Doctor" title={initial ? `Edit ${initial.planNumber}` : "New treatment plan"} />
      <form className="space-y-4" onSubmit={async (e) => { e.preventDefault();
        const body = { ...f, childId, games: Object.entries(picked).map(([gameId, minutes]) => ({ gameId: Number(gameId), minutes })) };
        if (await run(initial ? plansService.update(initial.id, body) : plansService.create(body), "Plan saved")) onDone(); }}>
        <div className="grid gap-3 md:grid-cols-4">
          <Field label="Child"><select value={childId ?? ""} disabled={!!initial} onChange={(e) => setF({ ...f, childId: Number(e.target.value) })} className={inputCls}>{(kids.data ?? []).map((k) => <option key={k.id} value={k.id}>{k.fullName}</option>)}</select></Field>
          <Field label="Start"><input type="date" value={f.startDate} onChange={(e) => setF({ ...f, startDate: e.target.value })} className={inputCls} /></Field>
          <Field label="End"><input type="date" value={f.endDate} onChange={(e) => setF({ ...f, endDate: e.target.value })} className={inputCls} /></Field>
          <Field label="Daily minutes"><input type="number" min={5} max={120} value={f.dailyMinutes} onChange={(e) => setF({ ...f, dailyMinutes: Number(e.target.value) })} className={inputCls} /></Field></div>
        <div className="flex flex-wrap items-center gap-5 text-sm"><label className="flex items-center gap-2"><input type="checkbox" checked={f.usesPatch} onChange={(e) => setF({ ...f, usesPatch: e.target.checked })} /> Patch</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={f.usesGlasses} onChange={(e) => setF({ ...f, usesGlasses: e.target.checked })} /> Glasses</label>
          {f.usesPatch && <label className="flex items-center gap-2">Patch hours/day <input type="number" step="0.5" min={0.5} max={8} value={f.patchHours} onChange={(e) => setF({ ...f, patchHours: Number(e.target.value) })} className="w-20 rounded-lg border px-2 py-1" /></label>}</div>
        <div><p className="mb-2 text-xs font-semibold text-slate-600">Exercises (choose at least one)</p><div className="grid gap-2 md:grid-cols-2">{items.map((g: any) => (
          <label key={g.id} className={cn("flex items-center justify-between rounded-xl border p-3 text-sm", picked[g.id] ? "border-blue-400 bg-blue-50" : "border-slate-200")}>
            <span className="flex items-center gap-2"><input type="checkbox" checked={!!picked[g.id]} onChange={(e) => { const n = { ...picked }; if (e.target.checked) n[g.id] = 10; else delete n[g.id]; setPicked(n); }} /> <span><b>{g.name}</b><br /><span className="text-xs text-muted-foreground">{g.category}</span></span></span>
            {picked[g.id] && <span className="flex items-center gap-1 text-xs"><input type="number" min={1} max={60} value={picked[g.id]} onChange={(e) => setPicked({ ...picked, [g.id]: Number(e.target.value) })} className="w-14 rounded-lg border px-2 py-1" />min</span>}</label>))}</div></div>
        <p className="text-[11px] text-muted-foreground">Exercise settings are suggestions to be reviewed by the treating ophthalmologist.</p>
        <Button size="lg">Save plan</Button></form></Card>);
}
