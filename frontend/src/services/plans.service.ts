import type { Plan, PlanInput } from "../types/plan";
import { api, qs } from "./http";

export const plansService = {
  list: (filters: { childId?: number } = {}) =>
    api.get<Plan[]>(`/plans${qs(filters)}`),
  get: (id: number) => api.get<Plan>(`/plans/${id}`),
  create: (input: PlanInput) => api.post<Plan>("/plans", input),
  update: (id: number, input: Partial<PlanInput>) =>
    api.put<Plan>(`/plans/${id}`, input),
  remove: (id: number) => api.del(`/plans/${id}`),
  complete: (id: number, resultNote?: string) =>
    api.post<Plan>(`/plans/${id}/complete`, { resultNote }),
};
