import { api } from "./http";

export const dashboardsService = {
  child: () => api.get<any>("/dashboard"),
  doctor: () => api.get<any>("/dashboard"),
  parent: () => api.get<any>("/dashboard"),
  admin: () => api.get<any>("/dashboard"),
};
