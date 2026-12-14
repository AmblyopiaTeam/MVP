import type { Child, Measurement } from "../types/child";
import { api, qs } from "./http";

export const childrenService = {
  list: (filters: {
    q?: string;
    followUp?: string;
  } = {}) => api.get<Child[]>(`/children${qs(filters)}`),
  get: (id: number) => api.get<Child>(`/children/${id}`),
  create: (input: Record<string, unknown>) =>
    api.post<Child>("/children", input),
  update: (id: number, input: Record<string, unknown>) =>
    api.put<Child>(`/children/${id}`, input),
  remove: (id: number) => api.del(`/children/${id}`),
  progress: (id: number) => api.get(`/children/${id}/progress`),
  linkDoctor: (id: number, doctorCode: string) =>
    api.post<Child>(`/children/${id}/link-doctor`, { doctorCode }),
  unlinkDoctor: (id: number) => api.del(`/children/${id}/doctor`),
  createLoginCode: (id: number) =>
    api.post<Child>(`/children/${id}/login-code`),
  measurements: (id: number) =>
    api.get<Measurement[]>(`/children/${id}/measurements`),
  saveMeasurement: (id: number, input: Record<string, unknown>) =>
    api.post<Measurement>(`/children/${id}/measurements`, input),
};
