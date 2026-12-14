import { useState } from "react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { Activity, AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Clock3, Eye, Gamepad2, Heart, Lock, MessageSquare, Plus, Search, ShieldCheck, Sparkles, Stethoscope, TrendingUp, Trophy, Users, Play, Star, CircleHelp } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, Mascot, ProgressBar, SectionTitle, Stat, cn, initials } from "../../components/ui";
import { plansService } from "../../services/plans.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useLoad, useNav } from "../../hooks";
import { PlanForm } from "../../components/data/PlanForm";

export function PlansScreen({ single = false }: { single?: boolean }) {
  const { go, sel, role } = useNav();
  const [creating, setCreating] = useState(false);
  const q = useLoad(() => plansService.list({ childId: single ? sel.childId : undefined }), [single, sel.childId]);
  return (<div className="space-y-5">
    {creating && <PlanForm onDone={() => { setCreating(false); q.reload(); }} />}
    <Card className="p-5"><SectionTitle eyebrow="Treatment management" title="Treatment plans" action={role === "doctor" ? <Button onClick={() => setCreating(!creating)}><Plus className="size-4" /> New plan</Button> : undefined} />
      <Async q={q}>{(plans) => plans.length === 0 ? <p className="py-10 text-center text-sm text-muted-foreground">No plans yet.</p> :
        <DataTable headers={["Plan", "Child", "Period", "Method", "Adherence", "Status"]} rows={plans.map((p) => [p.planNumber, p.childName, `${fmtDate(p.startDate)} – ${fmtDate(p.endDate)}`, p.methods, `${p.adherence}%`, p.status])} onRow={(i) => go("plan-detail", { planId: plans[i].id, childId: plans[i].childId })} />}</Async></Card></div>);
}
