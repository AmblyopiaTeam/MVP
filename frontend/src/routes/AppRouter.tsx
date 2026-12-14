import type { Role } from "../types/auth";
import { NotFoundPage } from "../pages/shared/NotFoundPage";
import { RequireRole } from "./guards/RequireRole";
import { screens } from "./screens";

type AppRouterProps = {
  role: Role;
  screen: string;
  logout: () => void;
  refreshUnread: () => void;
};

export function AppRouter({
  role,
  screen,
  logout,
  refreshUnread,
}: AppRouterProps) {
  const entry = screens[role][screen];
  if (!entry) return <NotFoundPage />;

  return (
    <RequireRole role={role} allowedRoles={entry.allowedRoles}>
      {entry.render({ role, logout, refreshUnread })}
    </RequireRole>
  );
}
