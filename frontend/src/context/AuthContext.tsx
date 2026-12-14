import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import type { Me } from "../types/auth";

export type AuthContextValue = {
  me: Me | null;
  booting: boolean;
  enter: (user: Me, page?: string) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({
  value,
  children,
}: {
  value: AuthContextValue;
  children: ReactNode;
}) {
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}

