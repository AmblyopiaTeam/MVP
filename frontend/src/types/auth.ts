export type Role = "admin" | "doctor" | "parent" | "child";

export type Sel = {
  childId?: number;
  planId?: number;
  sessionId?: number;
  accountId?: number;
  gameId?: number;
  serviceId?: number;
  ticketId?: number;
};

export type Me = {
  id: number;
  fullName: string;
  email: string;
  role: string;
  phone?: string | null;
  doctorCode?: string | null;
};

export type AuthResponse = {
  token: string;
  user: Me;
};
