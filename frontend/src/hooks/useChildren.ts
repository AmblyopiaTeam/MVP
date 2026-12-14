import { childrenService } from "../services/children.service";
import { useLoad } from "./useLoad";

export function useChildren(filters: { q?: string; followUp?: string } = {}) {
  return useLoad(
    () => childrenService.list(filters),
    [filters.q, filters.followUp],
  );
}
