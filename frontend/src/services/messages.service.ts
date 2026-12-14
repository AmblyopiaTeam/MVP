import { api, qs } from "./http";

export type Conversation = {
  childId: number;
  childName: string;
  parentName?: string;
  lastMessage?: string;
  unread: number;
};

export type Message = {
  id: number;
  text: string;
  sentAt: string;
  mine: boolean;
};

export const messagesService = {
  list: (filters: { q?: string; filter?: string } = {}) =>
    api.get<Conversation[]>(`/messages/conversations${qs(filters)}`),
  thread: (childId: number) => api.get<Message[]>(`/messages/${childId}`),
  markRead: (childId: number) => api.post(`/messages/${childId}/read`),
  send: (childId: number, text: string) =>
    api.post<Message>("/messages", { childId, text }),
};
