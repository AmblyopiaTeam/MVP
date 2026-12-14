import type { ReactNode } from "react";

type RequireAuthProps = {
  user: unknown | null;
  fallback: ReactNode;
  children: ReactNode;
};

export function RequireAuth({ user, fallback, children }: RequireAuthProps) {
  return user ? <>{children}</> : <>{fallback}</>;
}
