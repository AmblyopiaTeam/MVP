export type Account = {
  id: number;
  fullName: string;
  email: string;
  role: string;
  phone?: string | null;
  isActive: boolean;
  createdAt?: string;
  children?: number;
};

export type Game = {
  id: number;
  name: string;
  category?: string;
  type?: string;
  description?: string;
  isActive: boolean;
  usage?: {
    plays: number;
    unfinished: number;
    avgScore: number;
  };
};

export type AIService = {
  id: number;
  name: string;
  status: string;
  successRate?: number;
  avgMs?: number;
};

export type Ticket = {
  id: number;
  subject: string;
  status: string;
  createdAt?: string;
  updatedAt?: string;
};
