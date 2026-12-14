import type { Account } from "../types/admin";
import { api, qs } from "./http";

export const accountsService = {
  list: (filters: { q?: string; role?: string } = {}) =>
    api.get<any>(`/admin/accounts${qs(filters)}`),
  get: (id: number) => api.get<Account>(`/admin/accounts/${id}`),
  setActive: (id: number, isActive: boolean) =>
    api.put<Account>(`/admin/accounts/${id}/active`, { isActive }),
  invite: (input: Record<string, unknown>) =>
    api.post<any>("/admin/invite", input),
  remove: (id: number) => api.del(`/admin/accounts/${id}`),
};
