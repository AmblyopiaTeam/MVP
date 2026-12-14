import { useCallback, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { Toaster, toast } from "sonner";

import { type Role } from "./types/auth";
import { roleMeta, screens as screenTitles } from "./lib/nav-config";
import { session } from "./lib/storage";
import { authService } from "./services/auth.service";
import { childrenService } from "./services/children.service";
import { notificationsService } from "./services/notifications.service";
import { NavProvider, type NavContextValue } from "./context/NavContext";
import type { Me, Sel } from "./types/auth";
import { AuthScreen } from "./pages/auth/AuthPage";
import { AppLayout as WorkspaceLayout } from "./components/layout/AppLayout";
import { Header, Sidebar } from "./components/layout";
import { AppRouter } from "./routes/AppRouter";
import { RequireAuth } from "./routes/guards/RequireAuth";
import { AuthProvider } from "./context/AuthContext";
import { UnreadProvider } from "./context/UnreadContext";
import { useRoleSwitch } from "./hooks/useRoleSwitch";

const captions: Record<Role, string> = {
  admin: "Platform administrator",
  doctor: "Ophthalmologist",
  parent: "Parent / guardian",
  child: "Young explorer",
};

export default function App() {
  const [me, setMe] = useState<Me | null>(null);
  const [booting, setBooting] = useState(!!session.token);
  const [role, setRole] = useState<Role>("doctor");
  const [screen, setScreen] = useState("home");
  const [sel, setSel] = useState<Sel>({});
  const [menu, setMenu] = useState(false);
  const [unread, setUnread] = useState(0);

  const enter = useCallback(async (user: any, page = "home") => {
    const r = String(user.role).toLowerCase() as Role;

    roleMeta[r].name = user.fullName;
    roleMeta[r].caption = captions[r];

    setMe({
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      phone: user.phone,
      doctorCode: user.doctorCode,
    });

    setRole(r);
    setScreen(page);

    if (r === "child") {
      setSel({ childId: user.id });
    } else if (r === "parent" || r === "doctor") {
      try {
        const kids = await childrenService.list();
        setSel({ childId: kids[0]?.id });
      } catch {
        setSel({});
      }
    } else {
      setSel({});
    }
  }, []);

  const clearAuth = useCallback(() => {
    session.clear();
    setMe(null);
    setSel({});
    setScreen("home");
    setUnread(0);
  }, []);
  const { switchToChild, backToParent, logout } = useRoleSwitch({
    childId: sel.childId,
    enter,
    onLogout: clearAuth,
  });

  useEffect(() => {
    if (!session.token) return;

    authService
      .me()
      .then((u) => enter(u))
      .catch(() => session.clear())
      .finally(() => setBooting(false));
  }, [enter]);

  useEffect(() => {
    const h = () => {
      setMe(null);
      toast.error("Your session ended. Please sign in again.");
    };

    window.addEventListener("patchy-unauthorized", h);

    return () => window.removeEventListener("patchy-unauthorized", h);
  }, []);

  const refreshUnread = useCallback(() => {
    if (!me || role === "child") return;

    notificationsService
      .list()
      .then((l) => setUnread(l.filter((n) => !n.isRead).length))
      .catch(() => {});
  }, [me, role]);

  useEffect(() => {
    refreshUnread();

    const t = setInterval(refreshUnread, 30000);

    return () => clearInterval(t);
  }, [refreshUnread]);


  const go = useCallback((id: string, p?: Sel) => {
    if (p) setSel((s) => ({ ...s, ...p }));

    if (id !== "__keep__") {
      if (id !== screen) {
        window.history.pushState(
          { patchyScreen: id },
          "",
          window.location.pathname
        );
      }

      setScreen(id);
      setMenu(false);
    }
  }, [screen]);


  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const previousScreen = event.state?.patchyScreen;

      if (previousScreen) {
        setScreen(previousScreen);
      } else {
        setScreen("home");
      }

      setMenu(false);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);


  const onRole = (next: Role) => {
    if (next === "child") switchToChild(sel.childId, "home");
    else backToParent();
  };

  if (booting)
    return (
      <div className="grid h-screen place-items-center">
        <Loader2 className="size-8 animate-spin text-blue-500" />
      </div>
    );

  const authenticationPage = (
    <>
      <AuthScreen
        onAuth={(token, user) => {
          session.set(token);
          enter(user);
        }}
      />
      <Toaster richColors position="top-right" />
    </>
  );

  if (!me)
    return (
      <AuthProvider value={{ me, booting, enter, logout }}>
        <RequireAuth user={me} fallback={authenticationPage}>
          {null}
        </RequireAuth>
      </AuthProvider>
    );

  const ctx: NavContextValue = {
    sel,
    go,
    me,
    role,
    switchToChild: (c, t) => switchToChild(c, t),
    refreshMe: () => authService.me().then((u) => enter(u, "profile")),
    logout,
  };

  const title = screenTitles[role][screen] || "PATCHY";

  return (
    <RequireAuth user={me} fallback={authenticationPage}>
      <AuthProvider value={{ me, booting, enter, logout }}>
      <UnreadProvider value={{ unread, refreshUnread }}>
      <NavProvider value={ctx}>
        <WorkspaceLayout
          sidebar={
            <Sidebar
              role={role}
              active={screen}
              open={menu}
              navigate={(id) => go(id)}
              close={() => setMenu(false)}
              logout={logout}
            />
          }
          header={
            <Header
              role={role}
              screen={title}
              onMenu={() => setMenu(true)}
              onRole={onRole}
            />
          }
        >
          <motion.div
            key={`${role}-${screen}-${sel.childId ?? ""}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <AppRouter
              role={role}
              screen={screen}
              logout={logout}
              refreshUnread={refreshUnread}
            />
          </motion.div>
        </WorkspaceLayout>
        <Toaster richColors position="top-right" />
      </NavProvider>
      </UnreadProvider>
      </AuthProvider>
    </RequireAuth>
  );
}