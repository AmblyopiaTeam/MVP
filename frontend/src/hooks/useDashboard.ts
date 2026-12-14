import type { Role } from "../types/auth";
import { dashboardsService } from "../services/dashboards.service";
import { useLoad } from "./useLoad";

export function useDashboard(role: Role) {
  const load = (): Promise<unknown> => {
    switch (role) {
      case "admin":
        return dashboardsService.admin();
      case "doctor":
        return dashboardsService.doctor();
      case "parent":
        return dashboardsService.parent();
      case "child":
        return dashboardsService.child();
    }
  };
  return useLoad(load, [role]);
}
