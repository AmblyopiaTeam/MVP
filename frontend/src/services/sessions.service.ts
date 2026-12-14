import type { Session } from "../types/session";
import { api, qs } from "./http";

export const sessionsService = {
  list: (filters: { childId?: number; status?: string } = {}) =>
    api.get<any>(`/sessions${qs(filters)}`),
  get: (id: number) => api.get<Session>(`/sessions/${id}`),
  today: (childId?: number) =>
    api.get<{ session: Session | null }>(
      `/sessions/today${qs({ childId })}`,
    ),
  start: (id: number, patchConfirmed: boolean) =>
    api.post<Session>(`/sessions/${id}/start`, { patchConfirmed }),
  addExtra: (childId: number) =>
    api.post<Session>("/sessions/extra", { childId }),
  submit: (
    id: number,
    result: {
      durationSeconds: number;
      score: number;
      attentionAvg: number;
      faceLostCount: number;
      patchConfirmed: boolean;
      completed: boolean;
    },
  ) => api.post<Session>(`/sessions/${id}/complete`, result),
};
