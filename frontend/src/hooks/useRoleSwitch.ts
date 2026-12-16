import { useCallback, useRef } from "react";
import { toast } from "sonner";
import { authService } from "../services/auth.service";
import { childrenService } from "../services/children.service";
import { session } from "../lib/storage";
import type { Me } from "../types/auth";

export function useRoleSwitch({
  childId,
  enter,
  onLogout,
}: {
  childId?: number;
  enter: (user: Me, page?: string) => Promise<void>;
  onLogout: () => void;
}) {
  const parentToken = useRef<string | null>(session.parentToken);

  const logout = useCallback(() => {
    parentToken.current = null;
    session.setParentToken(null);
    onLogout();
  }, [onLogout]);

  const switchToChild = useCallback(
    async (requestedChildId?: number, target = "session") => {
      try {
        const id = requestedChildId ?? childId;
        if (!id) {
          toast.error("Add a child first.");
          return;
        }

        const child = await childrenService.get(id);
        if (!child.loginCode) {
          toast.error("This child does not have a login code.");
          return;
        }

        const response = await authService.childLogin(child.loginCode);
        const previousToken = session.token;
        parentToken.current = previousToken;
        if (previousToken) session.setParentToken(previousToken);
        session.set(response.token);
        await enter(response.user, target);
      } catch (error) {
        if (parentToken.current) {
          session.set(parentToken.current);
          parentToken.current = null;
          session.setParentToken(null);
        }
        toast.error(error instanceof Error ? error.message : "Could not switch");
      }
    },
    [childId, enter],
  );

  const backToParent = useCallback(async () => {
    if (!parentToken.current) {
      logout();
      return;
    }

    const childToken = session.token;
    session.set(parentToken.current);
    try {
      const user = await authService.me();
      parentToken.current = null;
      session.setParentToken(null);
      await enter(user);
    } catch (error) {
      if (childToken) session.set(childToken);
      toast.error(error instanceof Error ? error.message : "Could not return to parent account");
    }
  }, [enter, logout]);

  return { switchToChild, backToParent, logout };
}
