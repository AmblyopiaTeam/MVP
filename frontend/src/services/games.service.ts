import type { Game } from "../types/admin";
import { api, qs } from "./http";

export const gamesService = {
  list: (filters: { q?: string } = {}) =>
    api.get<any>(`/games${qs(filters)}`),
  get: (id: number) => api.get<Game>(`/games/${id}`),
  create: (input: Partial<Game>) => api.post<Game>("/games", input),
  update: (id: number, input: Partial<Game>) =>
    api.put<Game>(`/games/${id}`, input),
  remove: (id: number) => api.del(`/games/${id}`),
};
