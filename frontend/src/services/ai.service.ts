import { api, qs } from "./http";

export const aiService = {
  services: () => api.get<any>("/admin/ai-services"),
  service: (id: number) => api.get<any>(`/admin/ai-services/${id}`),
  checkService: (id: number) =>
    api.post<any>(`/admin/ai-services/${id}/check`),
  audit: (filters: { q?: string } = {}) =>
    api.get<any[]>(`/admin/audit${qs(filters)}`),
  ocr: (image: FormData) => api.upload("/ai/ocr", image),
  assistant: (question: string, childId?: number) =>
    api.post("/ai/assistant", { question, childId: childId ?? null }),
  report: (childId: number) => api.get(`/ai/report/${childId}`),
};
