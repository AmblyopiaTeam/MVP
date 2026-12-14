import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { aiService } from "../../services/ai.service";
import { childrenService } from "../../services/children.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function OCRScreen() {
  const { sel } = useNav(); const [r, setR] = useState<any>(null); const [busy, setBusy] = useState(false);
  return (<Card className="mx-auto max-w-3xl p-6"><SectionTitle eyebrow="Prescription" title="Read a prescription photo" action={<ChildPicker />} /><div className="mb-4"><SimulatedBadge /></div>
    <label className="grid cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-slate-200 p-10 text-center hover:border-blue-300"><Upload className="mb-2 size-7 text-blue-500" /><span className="text-sm font-semibold">{busy ? "Reading…" : "Choose a prescription photo"}</span>
      <input type="file" accept="image/*" className="hidden" onChange={async (e) => { const file = e.target.files?.[0]; if (!file) return; setBusy(true); const fd = new FormData(); fd.append("image", file); setR(await run(aiService.ocr(fd))); setBusy(false); }} /></label>
    {r && <div className="mt-5"><div className="grid grid-cols-2 gap-3 md:grid-cols-5">{[["Left eye", r.leftEye], ["Right eye", r.rightEye], ["Sphere", r.sphere], ["Cylinder", r.cylinder], ["Axis", r.axis]].map(([a, b]) => <div key={a} className="rounded-xl bg-slate-50 p-3"><p className="text-[10px] text-muted-foreground">{a}</p><p className="font-bold">{b}</p></div>)}</div>
      <p className="mt-3 text-xs text-muted-foreground">Confidence {(r.confidence * 100).toFixed(0)}%. {r.disclaimer}</p>
      {sel.childId && <Button className="mt-4" onClick={async () => { await run(childrenService.saveMeasurement(sel.childId!, { leftEye: r.leftEye, rightEye: r.rightEye, notes: "From prescription scan (confirmed by user)" }), "Saved as a measurement"); }}>Confirm and save as measurement</Button>}</div>}</Card>);
}
