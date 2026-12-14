export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function fmtDate(date?: string | null, withTime = false) {
  if (!date) return "—";
  const parsed = new Date(date);
  return withTime
    ? parsed.toLocaleString([], {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : parsed.toLocaleDateString([], {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
}

export const fmtDur = (seconds: number) =>
  seconds
    ? `${Math.floor(seconds / 60)}m ${String(seconds % 60).padStart(2, "0")}s`
    : "—";

export const errMsg = (error: unknown) =>
  error instanceof Error ? error.message : "Something went wrong";

export function initials(name: string) {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "P"
  );
}

export const toneFor = (
  status: string,
): "green" | "amber" | "rose" | "blue" | "slate" =>
  [
    "Completed",
    "Complete",
    "OnTrack",
    "Operational",
    "Resolved",
    "Active",
    "Ongoing",
  ].includes(status)
    ? "green"
    : [
          "Incomplete",
          "NeedsReview",
          "Degraded",
          "UnderReview",
          "Paused",
          "Medium",
        ].includes(status)
      ? "amber"
      : ["Missed", "AtRisk", "Down", "High"].includes(status)
        ? "rose"
        : status === "Scheduled" || status === "New"
          ? "blue"
          : "slate";

export const statusLabel = (status: string) =>
  ({
    OnTrack: "On track",
    NeedsReview: "Needs review",
    AtRisk: "At risk",
    UnderReview: "Under review",
  })[status] ?? status;

export const inputCls =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100";
