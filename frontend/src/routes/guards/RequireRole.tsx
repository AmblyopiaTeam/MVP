import type { ReactNode } from "react";
import type { Role } from "../../types/auth";
import { NotFoundPage } from "../../pages/shared/NotFoundPage";

type RequireRoleProps = {
  role: Role;
  allowedRoles: Role[];
  children: ReactNode;
};

export function RequireRole({
  role,
  allowedRoles,
  children,
}: RequireRoleProps) {
  return allowedRoles.includes(role) ? <>{children}</> : <NotFoundPage />;
}
