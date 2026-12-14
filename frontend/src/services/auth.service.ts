import type { AuthResponse, Me } from "../types/auth";
import { api } from "./http";

export const authService = {
  login: (email: string, password: string) =>
    api.post<AuthResponse>("/auth/login", { email, password }),
  register: (input: Record<string, unknown>) =>
    api.post<AuthResponse>("/auth/register", input),
  me: () => api.get<Me>("/auth/me"),
  childLogin: (code: string) =>
    api.post<AuthResponse>("/auth/child-login", { code }),
  sendCode: (email: string, purpose: "register" | "reset") =>
    api.post<{ devCode?: string }>("/auth/send-code", { email, purpose }),
  resetPassword: (input: {
    email: string;
    code: string;
    newPassword: string;
  }) => api.post<void>("/auth/reset-password", input),
  updateProfile: (input: { fullName: string; phone: string | null }) =>
    api.put<Me>("/auth/me", input),
  changePassword: (input: { oldPassword: string; newPassword: string }) =>
    api.post<void>("/auth/change-password", input),
};
