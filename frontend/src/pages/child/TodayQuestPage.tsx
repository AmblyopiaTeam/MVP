import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Activity, ArrowLeft, Bell, CheckCircle2, EyeOff, Lock, RefreshCw, Eye, FileText, Gamepad2, Pause, Plus, Search, Send, ShieldCheck, Sparkles, Trophy, Upload, Users, X, Play, Star, CircleHelp, AlertCircle } from "lucide-react";
import { Avatar, Badge, Button, Card, DataTable, EmptyState, Mascot, ProgressBar, SectionTitle, SimulatedBadge, Stat, cn, initials, roleMeta } from "../../components/ui";
import { sessionsService } from "../../services/sessions.service";
import { Async, ChildPicker, Field, Tabs, errMsg, fmtDate, fmtDur, inputCls, run, statusLabel, toneFor, useCameraMonitor, useLoad, useNav } from "../../hooks";

export function TodayQuestPage() {
  const { go, sel } = useNav();

  const q = useLoad(
    () => sessionsService.today(sel.childId),
    [sel.childId],
  );

  const [phase, setPhase] = useState<"ready" | "playing" | "done">("ready");
  const [starting, setStarting] = useState(false);
  const [cameraStarted, setCameraStarted] = useState(false);

  const [round, setRound] = useState(0);
  const [hits, setHits] = useState(0);
  const [fast, setFast] = useState(0);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const shown = useRef(0);
  const startedAt = useRef(0);
  const [result, setResult] = useState<any>(null);

  const ROUNDS = 8;
  // The camera starts from the child's Start action and stops when the quest is over.
  const sess = (q.data as any)?.session;
  const questOpen = !!sess && sess.status !== "Completed" && phase !== "done";
  const mon = useCameraMonitor(cameraStarted && questOpen);
  const monRef = useRef(mon);
  monRef.current = mon;

  const verified = mon.mode === "full"; // camera can really see the patch
  const faceOk = mon.mode === "none" ? true : mon.facePresent;

  // The game is LOCKED while the camera cannot confirm the child is playing with the patch on.
  const lockReason: null | "camera" | "face" | "patch" =
    phase !== "playing" ? null
    : mon.error || mon.mode === "loading" ? "camera"
    : !faceOk ? "face"
    : verified && !mon.patchOn ? "patch"
    : null;
  const locked = lockReason !== null;

  // Time spent locked (excluded from the quest duration) and time with the patch off (sent as patchConfirmed).
  const lockStart = useRef<number | null>(null);
  const lockedMs = useRef(0);
  const patchStart = useRef<number | null>(null);
  const patchMs = useRef(0);

  useEffect(() => {
    const now = Date.now();
    if (locked) {
      if (lockStart.current === null) lockStart.current = now;
    } else if (lockStart.current !== null) {
      lockedMs.current += now - lockStart.current;
      lockStart.current = null;
      shown.current = now; // don't count the lock against the child's reaction time
    }
    if (lockReason === "patch") {
      if (patchStart.current === null) patchStart.current = now;
    } else if (patchStart.current !== null) {
      patchMs.current += now - patchStart.current;
      patchStart.current = null;
    }
  }, [locked, lockReason]);

  const next = () => {
    shown.current = Date.now();
    setPos({ x: 8 + Math.random() * 78, y: 12 + Math.random() * 62 });
  };

  const finish = async (completed: boolean, h = hits, f = fast) => {
    const s = (q.data as any).session;
    if (!s?.id) return;

    const now = Date.now();
    const wall = now - startedAt.current;
    const lockedTotal = lockedMs.current + (lockStart.current !== null ? now - lockStart.current : 0);
    const patchOffTotal = patchMs.current + (patchStart.current !== null ? now - patchStart.current : 0);
    const m = monRef.current;

    const r = await run(
      sessionsService.submit(s.id, {
        durationSeconds: Math.max(0, Math.round((wall - lockedTotal) / 1000)),
        score: Math.round((100 * h) / ROUNDS),
        attentionAvg: m.mode === "full" || m.mode === "face" ? m.attention : Math.round((100 * f) / ROUNDS),
        faceLostCount: m.lost,
        patchConfirmed: m.mode === "full" ? patchOffTotal <= wall * 0.2 : true,
        completed,
      }),
    );

    if (r) {
      setResult(r);
      setPhase("done");
    }
  };

  // Each round has 4 seconds; the clock STOPS while the game is locked.
  useEffect(() => {
    if (phase !== "playing" || locked) return;
    const timer = setTimeout(() => advance(false), 4000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, round, locked]);

  const advance = (hit: boolean) => {
    if (locked) return; // no scoring while locked

    const h = hits + (hit ? 1 : 0);
    const f = fast + (hit && Date.now() - shown.current < 3000 ? 1 : 0);

    setHits(h);
    setFast(f);

    if (round + 1 >= ROUNDS) {
      finish(true, h, f);
      return;
    }
    setRound(round + 1);
    next();
  };

  const startQuest = async (sessionId: number) => {
    setStarting(true);
    setCameraStarted(true);
    try {
      await sessionsService.start(sessionId, true);
    } catch (error) {
      toast.error(errMsg(error));
      setCameraStarted(false);
      setStarting(false);
      return;
    }

    setStarting(false);

    startedAt.current = Date.now();
    lockStart.current = null; lockedMs.current = 0; patchStart.current = null; patchMs.current = 0;
    setRound(0); setHits(0); setFast(0);
    next();
    setPhase("playing");
  };

  return (
    <Async q={q}>
      {(d) => {
        const s = d.session;

        return (
          <div className="-m-4 min-h-[calc(100vh-76px)] bg-gradient-to-b from-blue-50 to-amber-50 p-4 md:-m-7 md:p-7">
            <Card className="mx-auto max-w-4xl overflow-hidden border-0">
              <div className="relative min-h-[560px] overflow-hidden bg-[radial-gradient(circle_at_50%_15%,#82B4C6,#226D8C_45%,#0E2C3D_80%)] p-6 text-white">

                {/* Header */}
                <div className="relative flex items-center justify-between">
                  <Button
                    variant="ghost"
                    className="text-white hover:bg-white/10"
                    onClick={() => go("home")}
                  >
                    <ArrowLeft className="size-4" />
                    Leave quest
                  </Button>

                  <p className="text-sm font-bold">Today's quest</p>
                </div>

                {cameraStarted && questOpen && (
                  <div className="absolute left-4 top-16 z-10">
                    <video
                      ref={mon.videoRef}
                      muted
                      playsInline
                      aria-label="Camera preview"
                      className="size-24 rounded-xl bg-black/40 object-cover -scale-x-100"
                    />
                    {mon.error && (
                      <div className="mt-2 max-w-48 rounded-lg bg-slate-950/80 p-2 text-xs text-rose-200">
                        <p>{mon.error}</p>
                        <button
                          onClick={mon.restart}
                          className="mt-2 inline-flex items-center gap-1 font-bold hover:text-white"
                        >
                          <RefreshCw className="size-3" /> Try again
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* No quest */}
                {!s && (
                  <div className="relative mt-20 text-center">
                    <h2 className="font-display text-4xl font-semibold">No quest today</h2>
                    <p className="mt-3 text-blue-100">Come back tomorrow!</p>
                  </div>
                )}

                {/* Already completed */}
                {s?.status === "Completed" && phase !== "done" && (
                  <div className="relative mt-20 text-center">
                    <Trophy className="mx-auto size-16 text-amber-300" />
                    <h2 className="mt-4 font-display text-4xl font-semibold">Already done today!</h2>
                  </div>
                )}

                {/* Ready screen */}
                {s && s.status !== "Completed" && phase === "ready" && (
                  <div className="relative mx-auto mt-8 max-w-xl text-center">
                    <h2 className="font-display text-5xl font-semibold">Focus Forest</h2>

                    <p className="mt-3 text-blue-100">
                      Find the glowing firefly and tap it as fast as you can!
                    </p>

                    <div className="mt-6 space-y-3 rounded-2xl bg-white/10 p-4 text-left text-sm">
                      <p className="font-bold">Put your patch on before starting.</p>
                    </div>

                    <Button
                      size="lg"
                      className="mt-6"
                      disabled={starting}
                      onClick={() => startQuest(s.id)}
                    >
                      <Play className="size-4" />
                      {starting ? "Starting…" : "Start quest"}
                    </Button>
                  </div>
                )}

                {/* Playing */}
                {phase === "playing" && (
                  <div className="relative mt-6 h-[400px]">
                    {/* LOCK overlay */}
                    {locked && (
                      <div className="absolute inset-0 z-20 grid place-items-center rounded-2xl bg-slate-950/90 p-6 text-center backdrop-blur-sm">
                        <div>
                          {lockReason === "patch" ? (
                            <EyeOff className="mx-auto size-14 text-rose-300" />
                          ) : (
                            <Lock className="mx-auto size-14 text-amber-300" />
                          )}

                          <h3 className="mt-3 text-2xl font-bold">
                            {lockReason === "patch"
                              ? "Your patch is off!"
                              : lockReason === "face"
                                ? "Come back to the screen 👀"
                                : "Camera problem"}
                          </h3>

                          <p className="mt-2 text-sm text-blue-100">
                            {lockReason === "patch"
                              ? "The game is locked. Put your patch back on and it opens again by itself."
                              : lockReason === "face"
                                ? "The game is waiting for you."
                                : mon.error || "Getting the camera ready…"}
                          </p>

                          {lockReason === "camera" && mon.error && (
                            <Button className="mt-4" variant="secondary" onClick={mon.restart}>
                              <RefreshCw className="size-4" />
                              Try again
                            </Button>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Firefly */}
                    <button
                      onClick={() => advance(true)}
                      disabled={locked}
                      aria-label="Firefly"
                      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                      className="absolute size-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300 shadow-[0_0_45px_16px_rgba(255,200,61,.75)] transition-all duration-300 hover:scale-110 disabled:pointer-events-none"
                    />
                  </div>
                )}

                {/* Result */}
                {phase === "done" && result && (
                  <div className="relative mx-auto mt-14 max-w-xl text-center">
                    <Trophy className="mx-auto size-16 text-amber-300" />

                    <h2 className="mt-4 font-display text-5xl font-semibold">
                      {result.status === "Completed" ? "Quest complete!" : "Good try!"}
                    </h2>

                    <p className="mt-3 text-blue-100">
                      You earned <b>{result.pointsEarned}</b> stars. Total: {result.totalPoints} ⭐
                    </p>

                    <Button className="mt-6" variant="secondary" onClick={() => go("home")}>
                      Back home
                    </Button>
                  </div>
                )}
              </div>
            </Card>
          </div>
        );
      }}
    </Async>
  );
}
