import { api } from "./http";

export type NotificationItem = {
  id: number;
  isRead: boolean;
  title?: string;
  body?: string;
  message?: string;
  createdAt?: string;
};

export const notificationsService = {
  list: () => api.get<NotificationItem[]>("/notifications"),
  markRead: (id: number) => api.post(`/notifications/${id}/read`),
  markAllRead: () => api.post("/notifications/read-all"),
};
