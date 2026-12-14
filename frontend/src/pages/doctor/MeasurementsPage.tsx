import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { childrenService } from "../../services/children.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";
import { MeasurementForm } from "../../components/data/MeasurementForm";

export function MeasurementsScreen() {
  const { sel } = useNav();
  const q = useLoad(() => (sel.childId ? childrenService.measurements(sel.childId) : Promise.resolve([])), [sel.childId]);
  return (<div className="space-y-5"><div className="flex justify-end"><ChildPicker /></div>
    {sel.childId && <Card className="p-5"><SectionTitle title="Add a measurement" /><MeasurementForm childId={sel.childId} onDone={q.reload} /></Card>}
    <Card className="p-5"><SectionTitle eyebrow="History" title="Vision measurements" /><Async q={q}>{(m) => <DataTable headers={["Date", "Left eye", "Right eye", "Notes"]} rows={m.map((x) => [fmtDate(x.date), x.leftEye, x.rightEye, x.notes ?? "—"])} />}</Async></Card></div>);
}
