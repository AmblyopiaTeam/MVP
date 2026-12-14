import type { Child } from "./child";

export type DashboardSummary = {
  total?: number;
  completed: number;
  incomplete?: number;
  missed: number;
  remaining: number;
};

export type ChildDashboard = {
  children: Child[];
};

export type DoctorDashboard = {
  stats?: Record<string, number>;
  children?: Child[];
};

export type ParentDashboard = {
  children: Child[];
};

export type AdminDashboard = {
  stats?: Record<string, number>;
};
