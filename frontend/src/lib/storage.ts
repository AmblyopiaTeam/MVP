const TOKEN_KEY = "patchy_token";
const PARENT_TOKEN_KEY = "patchy_parent_token";

export const session = {
  get token() {
    return localStorage.getItem(TOKEN_KEY);
  },
  set(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
  },
  clear() {
    localStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(PARENT_TOKEN_KEY);
  },
  get parentToken() {
    return sessionStorage.getItem(PARENT_TOKEN_KEY);
  },
  setParentToken(token: string | null) {
    if (token) sessionStorage.setItem(PARENT_TOKEN_KEY, token);
    else sessionStorage.removeItem(PARENT_TOKEN_KEY);
  },
};

export function sessionProgressKey(childId: number, sessionId: number) {
  return `patchy_session_progress_${childId}_${sessionId}`;
}

export function hasSavedSessionProgress(childId: number, sessionId: number) {
  try {
    const saved = localStorage.getItem(sessionProgressKey(childId, sessionId));
    if (!saved) return false;
    return (JSON.parse(saved) as { started?: boolean }).started === true;
  } catch {
    return false;
  }
}

export function isSessionStarted(session: {
  status?: string;
  startedAt?: string | null;
} | null | undefined) {
  const status = String(session?.status ?? "").toLowerCase();
  return (
    Boolean(session?.startedAt) ||
    ["started", "active", "ongoing", "in progress", "inprogress"].includes(status)
  );
}
