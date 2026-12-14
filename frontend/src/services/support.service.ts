import type { Ticket } from "../types/admin";
import { api, qs } from "./http";

export const supportService = {
  list: (filters: { status?: string; q?: string } = {}) =>
    api.get<any>(`/support${qs(filters)}`),
  get: (id: number) => api.get<any>(`/support/${id}`),
  create: (input: Record<string, unknown>) =>
    api.post<any>("/support", input),
  reply: (id: number, message: string) =>
    api.post<Ticket>(`/support/${id}/messages`, { message }),
  setStatus: (id: number, status: string) =>
    api.put<any>(`/support/${id}/status`, { status }),
};
