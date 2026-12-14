import { createContext, useContext } from "react";
import type { ReactNode } from "react";

export type UnreadContextValue = {
  unread: number;
  refreshUnread: () => void;
};

export const UnreadContext = createContext<UnreadContextValue | null>(null);

export function UnreadProvider({
  value,
  children,
}: {
  value: UnreadContextValue;
  children: ReactNode;
}) {
  return (
    <UnreadContext.Provider value={value}>{children}</UnreadContext.Provider>
  );
}

export function useUnread() {
  const context = useContext(UnreadContext);
  if (!context) throw new Error("useUnread must be used within UnreadProvider");
  return context;
}
