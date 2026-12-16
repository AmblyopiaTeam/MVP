import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  ArrowLeft,
  CheckCircle2,
  EyeOff,
  Gamepad2,
  Lock,
  Play,
  RefreshCw,
  Trophy,
  X,
} from "lucide-react";
import { Button, Card, ProgressBar } from "../../components/ui";
import { sessionsService } from "../../services/sessions.service";
import {
  hasSavedSessionProgress,
  isSessionStarted,
  sessionProgressKey,
} from "../../lib/storage";
import {
  Async,
  errMsg,
  fmtDur,
  run,
  useCameraMonitor,
  useLoad,
  useNav,
} from "../../hooks";

const SESSION_PATCH_HOURS = 2;

const sessionGames: Array<{
  id: string;
  name: string;
  url: string;
  imageUrl: string;
}> = [
  {
    id: "subway-surfers",
    name: "Subway Surfers",
    url: "https://www.madkidgames.com/full/subway-surfers",
    imageUrl: "https://www.madkidgames.com/games/subway-surfers/thumb_1.jpg",
  },
  {
    id: "delicious-the-first-course",
    name: "Delicious The First Course",
    url: "https://www.madkidgames.com/full/delicious-the-first-course",
    imageUrl: "https://www.madkidgames.com/games/delicious-the-first-course/thumb_1.jpg",
  },
  {
    id: "kitchen-craze-restaurant-game",
    name: "Kitchen Craze Restaurant Game",
    url: "https://www.madkidgames.com/full/kitchen-craze-restaurant-game",
    imageUrl: "https://www.madkidgames.com/games/kitchen-craze-restaurant-game/thumb_1.jpg",
  },
  {
    id: "cooking-love-chef-restaurant",
    name: "Cooking Love Chef Restaurant",
    url: "https://www.madkidgames.com/full/cooking-love-chef-restaurant",
    imageUrl: "https://www.madkidgames.com/games/cooking-love-chef-restaurant/thumb_1.jpg",
  },
  {
    id: "angry-birds-2",
    name: "Angry Birds 2",
    url: "https://www.madkidgames.com/full/angry-birds-2",
    imageUrl: "https://www.madkidgames.com/games/angry-birds-2/thumb_1.jpg",
  },
  {
    id: "cook-soups-3-in-a-bowl",
    name: "Cook Soups 3 in a Bowl",
    url: "https://play.gamepix.com/cook-soups-3-in-a-bowl/embed",
    imageUrl: "/games/cook-soups.png",
  },
  {
    id: "bff-christmas-cookie-challenge",
    name: "BFF Christmas Cookie Challenge",
    url: "https://play.gamepix.com/bff-christmas-cookie-challeng/embed",
    imageUrl: "/games/bff-christmas-cookie-challenge.png",
  },
  {
    id: "fish-world",
    name: "Fish World",
    url: "https://play.gamepix.com/fish-world/embed",
    imageUrl: "/games/fish-world.png",
  },
];

type SessionProgress = {
  started: boolean;
  patchWornMs: number;
};

function gameCardName(name: string) {
  const words = name.trim().split(/\s+/);
  return words.length > 2 ? `${words.slice(0, 2).join(" ")}…` : name;
}

export function TodayQuestPage() {
  const { go, sel } = useNav();
  const q = useLoad(async () => {
    const today = await sessionsService.today(sel.childId);
    return { ...today, childId: sel.childId };
  }, [sel.childId]);

  const [phase, setPhase] = useState<"ready" | "session" | "done">("ready");
  const [activeGameId, setActiveGameId] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [cameraStarted, setCameraStarted] = useState(false);
  const [progressState, setProgressState] = useState<{
    key: string;
    value: SessionProgress;
  } | null>(null);
  const [storageError, setStorageError] = useState(false);
  const [result, setResult] = useState<any>(null);
  const completionStarted = useRef(false);

  const data = q.data?.childId === sel.childId ? q.data : null;
  const session = data?.session;
  const key =
    session && sel.childId ? sessionProgressKey(sel.childId, session.id) : null;
  const progress =
    key && progressState?.key === key ? progressState.value : null;
  const progressRef = useRef(progress);
  progressRef.current = progress;

  useEffect(() => {
    if (!key || !session) return;

    let restored: SessionProgress | null = null;
    setStorageError(false);
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<SessionProgress>;
        if (
          typeof parsed.started === "boolean" &&
          Number.isFinite(parsed.patchWornMs) &&
          Number(parsed.patchWornMs) >= 0
        ) {
          restored = {
            started: parsed.started,
            patchWornMs: Number(parsed.patchWornMs),
          };
        } else {
          setStorageError(true);
        }
      }
    } catch {
      setStorageError(true);
    }

    const initial = restored ?? {
      started: isSessionStarted(session),
      patchWornMs: 0,
    };
    if (isSessionStarted(session)) initial.started = true;
    setProgressState({ key, value: initial });

    if (session.status !== "Completed" && initial.started) {
      setCameraStarted(true);
      setPhase("session");
    }
  }, [key, session?.id, session?.status, session?.startedAt]);

  const mon = useCameraMonitor(
    cameraStarted && session?.status !== "Completed" && phase !== "done",
  );
  const monRef = useRef(mon);
  monRef.current = mon;

  const targetMs = SESSION_PATCH_HOURS * 60 * 60 * 1000;
  const patchVerified =
    mon.mode === "full" && mon.facePresent && mon.patchOn;
  const lockReason: null | "camera" | "face" | "patch" =
    !activeGameId
      ? null
      : mon.error || mon.mode === "loading"
        ? "camera"
        : !mon.facePresent
          ? "face"
          : mon.mode === "full" && !mon.patchOn
            ? "patch"
            : null;
  const selectedGame = sessionGames.find((game) => game.id === activeGameId);

  const persistProgress = (progressKey: string, value: SessionProgress) => {
    progressRef.current = value;
    setProgressState({ key: progressKey, value });
    try {
      localStorage.setItem(progressKey, JSON.stringify(value));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  };

  useEffect(() => {
    if (phase !== "session" || !patchVerified || !key) return;

    const timer = window.setInterval(() => {
      const current = progressRef.current;
      if (!current?.started || current.patchWornMs >= targetMs) return;
      persistProgress(key, {
        ...current,
        patchWornMs: Math.min(targetMs, current.patchWornMs + 1000),
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [phase, patchVerified, key]);

  const finishSession = async () => {
    if (!session?.id || !progress || progress.patchWornMs < targetMs) return;
    if (completionStarted.current) return;

    completionStarted.current = true;
    setFinishing(true);
    const monitor = monRef.current;
    const response = await run(
      sessionsService.submit(session.id, {
        durationSeconds: Math.floor(progress.patchWornMs / 1000),
        score: 0,
        attentionAvg: monitor.attention,
        faceLostCount: monitor.lost,
        patchConfirmed: true,
        completed: true,
      }),
    );

    if (response) {
      setResult(response);
      setActiveGameId(null);
      setPhase("done");
      if (key) {
        try {
          localStorage.removeItem(key);
        } catch {
          setStorageError(true);
        }
      }
    } else {
      completionStarted.current = false;
    }
    setFinishing(false);
  };

  useEffect(() => {
    if (phase === "session" && progress?.patchWornMs >= targetMs) {
      void finishSession();
    }
  }, [phase, progress?.patchWornMs]);

  const startSession = async () => {
    if (!session?.id || !key || starting) return;
    setStarting(true);
    setCameraStarted(true);
    setPhase("session");
    persistProgress(key, { started: true, patchWornMs: 0 });
    try {
      await sessionsService.start(session.id, true);
    } catch (error) {
      toast.error(errMsg(error));
      persistProgress(key, { started: false, patchWornMs: 0 });
      setCameraStarted(false);
      setPhase("ready");
    } finally {
      setStarting(false);
    }
  };

  return (
    <Async q={q}>
      {(loaded) => {
        if (loaded.childId !== sel.childId) {
          return <Card className="p-8 text-center text-sm">Loading session…</Card>;
        }

        const currentSession = loaded.session;
        const currentKey =
          currentSession && sel.childId
            ? sessionProgressKey(sel.childId, currentSession.id)
            : null;
        const currentProgress =
          currentKey && progressState?.key === currentKey
            ? progressState.value
            : null;
        const wornSeconds = Math.floor(
          (currentProgress?.patchWornMs ?? 0) / 1000,
        );
        const targetSeconds = targetMs / 1000;
        const progressPercent = Math.min(
          100,
          ((currentProgress?.patchWornMs ?? 0) / targetMs) * 100,
        );

        return (
          <div className="-m-4 min-h-[calc(100vh-76px)] bg-gradient-to-b from-blue-50 to-amber-50 p-4 md:-m-7 md:p-7">
            <Card className="mx-auto max-w-4xl overflow-hidden border-0">
              <div className="relative min-h-[560px] overflow-hidden bg-[radial-gradient(circle_at_50%_15%,#82B4C6,#226D8C_45%,#0E2C3D_80%)] p-6 text-white">
                <div className="relative flex items-center justify-between">
                  <Button
                    variant="ghost"
                    className="text-white hover:bg-white/10"
                    onClick={() => go("home")}
                  >
                    <ArrowLeft className="size-4" />
                    {phase === "session" ? "Exit session" : "Back home"}
                  </Button>
                  <p className="text-sm font-bold">Today's session</p>
                </div>

                {!currentSession && (
                  <div className="relative mt-20 text-center">
                    <h2 className="font-display text-4xl font-semibold">
                      No session today
                    </h2>
                    <p className="mt-3 text-blue-100">Come back tomorrow!</p>
                  </div>
                )}

                {currentSession?.status === "Completed" && phase !== "done" && (
                  <div className="relative mt-20 text-center">
                    <Trophy className="mx-auto size-16 text-amber-300" />
                    <h2 className="mt-4 font-display text-4xl font-semibold">
                      Session complete!
                    </h2>
                  </div>
                )}

                {currentSession &&
                  currentSession.status !== "Completed" &&
                  phase === "ready" &&
                  currentProgress && (
                    <div className="relative mx-auto mt-16 max-w-xl text-center">
                      <h2 className="font-display text-4xl font-semibold">
                        Start today's session
                      </h2>
                      <p className="mt-3 text-blue-100">
                        The camera will count only the time it can confirm your patch is on.
                      </p>
                      <p className="mt-5 text-sm text-blue-100">
                        Today's patch goal: <b>{SESSION_PATCH_HOURS} hours</b>
                      </p>
                      <Button
                        size="lg"
                        className="mt-6"
                        disabled={starting}
                        onClick={startSession}
                      >
                        <Play className="size-4" />
                        {starting
                          ? "Starting…"
                          : isSessionStarted(currentSession) ||
                              hasSavedSessionProgress(
                                currentSession.childId,
                                currentSession.id,
                              )
                            ? "Continue session"
                            : "Start session"}
                      </Button>
                    </div>
                  )}

                {currentSession &&
                  currentSession.status !== "Completed" &&
                  phase === "session" &&
                  currentProgress && (
                    <div className="relative mx-auto mt-8 max-w-3xl">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
                        {cameraStarted && (
                          <div className="flex w-32 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-1">
                            <video
                              ref={mon.videoRef}
                              muted
                              playsInline
                              aria-label="Camera preview"
                              className="h-full min-h-[88px] w-full rounded-lg bg-black/40 object-cover -scale-x-100"
                            />
                            {mon.error && (
                              <div className="p-2 text-xs text-rose-200">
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

                        <div className="min-w-0 flex-1 rounded-2xl bg-white/10 p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-bold">Patch time today</p>
                            <p className="text-sm">
                              {wornSeconds ? fmtDur(wornSeconds) : "0m 00s"} /{" "}
                              {fmtDur(targetSeconds)}
                            </p>
                          </div>
                          <div className="mt-3">
                            <ProgressBar value={progressPercent} />
                          </div>
                          <div className="mt-3 flex items-center gap-2 text-sm">
                            {patchVerified ? (
                              <>
                                <CheckCircle2 className="size-4 text-emerald-300" />
                                <span>The patch is detected. Time is counting.</span>
                              </>
                            ) : mon.mode === "full" && mon.facePresent ? (
                              <>
                                <EyeOff className="size-4 text-amber-300" />
                                <span>Patch not detected; time is paused.</span>
                              </>
                            ) : mon.mode === "none" ? (
                              <>
                                <Lock className="size-4 text-amber-300" />
                                <span>Patch detection is unavailable; time is paused.</span>
                              </>
                            ) : (
                              <>
                                <Lock className="size-4 text-amber-300" />
                                <span>Waiting for the camera to confirm the patch.</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {storageError && (
                        <p className="mt-3 rounded-xl bg-rose-100/15 p-3 text-sm text-rose-100">
                          Session progress could not be saved on this device. Keep this page open until the session is complete.
                        </p>
                      )}

                      {activeGameId && selectedGame ? (
                        <div className="relative mt-5">
                          <div className="mb-2 flex items-center justify-between">
                            <p className="font-bold">{selectedGame.name}</p>
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => setActiveGameId(null)}
                            >
                              <X className="size-4" />
                              Close game
                            </Button>
                          </div>

                          {lockReason && (
                            <div className="absolute inset-x-0 bottom-0 top-10 z-20 grid place-items-center rounded-2xl bg-slate-950/90 p-6 text-center backdrop-blur-sm">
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
                                  <Button
                                    className="mt-4"
                                    variant="secondary"
                                    onClick={mon.restart}
                                  >
                                    <RefreshCw className="size-4" />
                                    Try again
                                  </Button>
                                )}
                              </div>
                            </div>
                          )}

                          <iframe
                            src={selectedGame.url}
                            title={selectedGame.name}
                            width="100%"
                            height="540"
                            allowFullScreen
                            scrolling="no"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="w-full rounded-2xl bg-black"
                          />
                        </div>
                      ) : (
                        <>
                          <h2 className="mt-6 text-center font-display text-3xl font-semibold">
                            Choose a game
                          </h2>
                          <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                            {sessionGames.map((game) => (
                              <button
                                key={game.id}
                                type="button"
                                title={game.name}
                                aria-label={`Play ${game.name}`}
                                onClick={() => setActiveGameId(game.id)}
                                className="overflow-hidden rounded-2xl border border-white/20 bg-white/10 text-left transition hover:-translate-y-0.5 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-amber-300"
                              >
                                <span className="relative block aspect-square w-full overflow-hidden bg-white/5">
                                  <img
                                    src={game.imageUrl}
                                    alt=""
                                    loading="lazy"
                                    className="size-full object-cover"
                                  />
                                </span>
                                <span className="flex min-w-0 items-center gap-2 p-3 font-bold">
                                  <Gamepad2 className="size-5 shrink-0 text-amber-300" />
                                  <span className="truncate whitespace-nowrap">
                                    {gameCardName(game.name)}
                                  </span>
                                </span>
                              </button>
                            ))}
                          </div>
                        </>
                      )}

                      {currentProgress.patchWornMs >= targetMs && (
                        <div className="mt-5 text-center">
                          <p className="text-sm text-emerald-100">
                            Patch goal reached. Saving your completed session…
                          </p>
                          {!finishing && (
                            <Button className="mt-3" onClick={finishSession}>
                              Retry saving session
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                {phase === "done" && result && (
                  <div className="relative mx-auto mt-14 max-w-xl text-center">
                    <Trophy className="mx-auto size-16 text-amber-300" />
                    <h2 className="mt-4 font-display text-5xl font-semibold">
                      Session complete!
                    </h2>
                    <p className="mt-3 text-blue-100">
                      You earned <b>{result.pointsEarned}</b> stars. Total: {result.totalPoints} ⭐
                    </p>
                    <Button
                      className="mt-6"
                      variant="secondary"
                      onClick={() => go("home")}
                    >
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
