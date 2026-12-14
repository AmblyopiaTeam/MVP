import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import type { Me, Role, Sel } from "../types/auth";

export type NavContextValue = {
  sel: Sel;
  go: (id: string, selection?: Sel) => void;
  me: Me;
  role: Role;
  switchToChild: (childId?: number, target?: string) => void;
  refreshMe: () => void;
  logout: () => void;
};

export const NavContext = createContext<NavContextValue | null>(null);

export function NavProvider({
  value,
  children,
}: {
  value: NavContextValue;
  children: ReactNode;
}) {
  return <NavContext.Provider value={value}>{children}</NavContext.Provider>;
}

export function useNavContext() {
  const context = useContext(NavContext);
  if (!context) throw new Error("useNav must be used within NavProvider");
  return context;
}
