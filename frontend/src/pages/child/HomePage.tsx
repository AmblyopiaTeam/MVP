import { Gamepad2, Play, Sparkles, Star, TrendingUp, Trophy } from "lucide-react";
import { Badge, Button, Card, Mascot, SectionTitle } from "../../components/ui";
import { dashboardsService } from "../../services/dashboards.service";
import { hasSavedSessionProgress, isSessionStarted } from "../../lib/storage";
import { Async, useLoad, useNav } from "../../hooks";
import { WeekStrip } from "../../components/data/WeekStrip";

export function HomePage() {
  const { go, sel } = useNav();
  const q = useLoad(() => dashboardsService.child(), []);
  return <Async q={q}>{(d) => { const c = d.children[0]; if (!c) return null; const continueSession = c.today ? isSessionStarted(c.today) || hasSavedSessionProgress(c.id, c.today.id) : false; return (
    <div className="-m-4 min-h-[calc(100vh-76px)] space-y-5 bg-gradient-to-b from-blue-50 to-amber-50 p-4 md:-m-7 md:p-7">
      <Card className="flex flex-col items-center gap-4 border-0 bg-gradient-to-br from-[#4090B1] to-[#226D8C] p-7 text-center text-white md:flex-row md:text-left">
        <div className="shrink-0"><Mascot /></div>
        <div className="flex-1"><h2 className="font-display text-3xl font-semibold">Hi {c.fullName.split(" ")[0]}! 👋</h2><p className="mt-1 text-sm text-blue-50">You have <b>{c.points}</b> stars. Ready for today's quest?</p></div>
        {c.today && c.today.status !== "Completed" ? <Button size="lg" variant="secondary" onClick={() => go("session", { childId: c.id })}><Play className="size-4" /> {continueSession ? "Continue quest" : "Start quest"}</Button> : <Badge tone="green"><Trophy className="size-3" /> {c.today ? "Quest complete!" : "No quest today"}</Badge>}
      </Card>
      <Card className="p-5"><SectionTitle title="Your week" /><WeekStrip week={c.week} /></Card>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{[["games", "Game galaxy", Gamepad2], ["rewards", "My stars", Star], ["progress", "My journey", TrendingUp], ["companion", "Talk to Pip", Sparkles]].map(([id, label, Icon]: any) => (
        <Card key={id} className="p-5 text-center" onClick={() => go(id)}><Icon className="mx-auto mb-2 size-7 text-blue-600" /><p className="text-sm font-bold">{label}</p></Card>))}</div>
      <span className="hidden">{sel.childId}</span>
    </div>); }}</Async>;
}
