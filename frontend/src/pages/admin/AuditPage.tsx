import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, Camera, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { aiService } from "../../services/ai.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function AuditScreen() {
  const q = useLoad(() => aiService.audit(), []);
  return <Card className="p-5"><SectionTitle eyebrow="Responsible AI & admin" title="Audit log" /><Async q={q}>{(l) => <DataTable headers={["When", "Who", "Action"]} rows={l.map((x) => [fmtDate(x.createdAt, true), x.actor, x.action])} />}</Async></Card>;
}
