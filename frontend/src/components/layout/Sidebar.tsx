import { LogOut, X } from "lucide-react";
import { Avatar, cn, initials } from "../ui";
import { navigation, roleMeta } from "../../lib/nav-config";
import type { Role } from "../../types/auth";
import { useUnread } from "../../context/UnreadContext";

export function Sidebar({
  role,
  active,
  open,
  navigate,
  close,
  logout,
}: {
  role: Role;
  active: string;
  open: boolean;
  navigate: (id: string) => void;
  close: () => void;
  logout: () => void;
}) {
  const { unread } = useUnread();
  return (
    <>
      {open && (
        <button
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={close}
          aria-label="Close menu"
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[220px] flex-col overflow-hidden bg-[#0B1728] text-white transition-transform duration-200 md:static md:z-0 md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-white/[0.07] px-4">
          <button
            onClick={() => navigate("home")}
            className="flex items-center gap-2.5"
          >
            <img
              src="logo.png"
              alt="PATCHY logo"
              className="h-10 w-10 object-contain"
            />
            <div className="text-left">
              <span className="block text-[17px] font-semibold tracking-wide">
                PATCHY
              </span>
              <span className="block text-[9px] tracking-wider text-slate-400">
                VISION CARE
              </span>
            </div>
          </button>
          <button
            className="md:hidden"
            onClick={close}
            aria-label="Close menu"
          >
            <X className="size-4 text-slate-400" />
          </button>
        </div>
        <div className="shrink-0 px-3 pt-4">
          <button
            onClick={() => {
              navigate("profile");
              close();
            }}
            className="flex w-full items-center gap-2.5 rounded-lg bg-white/[0.04] px-2.5 py-2 text-left hover:bg-white/[0.08]"
          >
            <Avatar
              text={initials(roleMeta[role].name)}
              className="size-8 bg-white/10 text-white"
            />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium text-white">
                {roleMeta[role].name}
              </p>
              <p className="truncate text-[10px] text-slate-400">
                {roleMeta[role].caption}
              </p>
            </div>
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-2.5 py-4 [scrollbar-width:thin] [scrollbar-color:#334155_transparent]">
          <p className="mb-2 px-2 text-[9px] font-medium uppercase tracking-[0.16em] text-slate-500">
            Workspace
          </p>
          <nav className="space-y-0.5">
            {navigation[role].map((item) => {
              const Icon = item.icon;
              const selected =
                active === item.id ||
                (active.includes("detail") &&
                  [
                    "children",
                    "plans",
                    "sessions",
                    "accounts",
                    "games",
                    "ai-services",
                    "support",
                  ].includes(item.id));
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    navigate(item.id);
                    close();
                  }}
                  className={cn(
                    "group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[11px] transition-colors",
                    selected
                      ? "bg-blue-600/90 text-white"
                      : "text-slate-400 hover:bg-white/[0.05] hover:text-white",
                  )}
                >
                  <Icon
                    className={cn(
                      "size-[15px] shrink-0",
                      selected
                        ? "text-white"
                        : "text-slate-500 group-hover:text-blue-300",
                    )}
                  />
                  <span className="min-w-0 flex-1 truncate">{item.label}</span>
                  {item.id === "notifications" && unread > 0 && (
                    <span className="rounded-full bg-rose-500 px-1.5 py-0.5 text-[9px] text-white">
                      {unread}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="shrink-0 border-t border-white/[0.07] p-2.5">
          <button
            onClick={logout}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-[11px] text-slate-400 transition-colors hover:bg-white/[0.05] hover:text-white"
          >
            <LogOut className="size-[15px]" />
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
}
