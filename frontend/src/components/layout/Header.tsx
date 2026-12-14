import { Bell, Menu } from "lucide-react";
import { Avatar, initials } from "../ui";
import { roleMeta } from "../../lib/nav-config";
import type { Role } from "../../types/auth";
import { useUnread } from "../../context/UnreadContext";

export function Header({
  role,
  screen,
  onMenu,
  onRole,
}: {
  role: Role;
  screen: string;
  onMenu: () => void;
  onRole: (role: Role) => void;
}) {
  const { unread } = useUnread();
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200/70 bg-background/90 px-4 backdrop-blur-xl md:px-7">
      <div className="flex items-center gap-3">
        <button
          className="grid size-10 place-items-center rounded-xl border bg-white md:hidden"
          onClick={onMenu}
        >
          <Menu className="size-5" />
        </button>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[.14em] text-muted-foreground">
            {roleMeta[role].label} space
          </p>
          <h1 className="font-display text-xl font-semibold leading-tight tracking-tight text-[#0D1625]">
            {screen}
          </h1>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {(role === "parent" || role === "child") && (
          <button
            onClick={() => onRole(role === "parent" ? "child" : "parent")}
            className="hidden rounded-xl border border-border bg-white px-3 py-2 text-xs font-semibold text-[#0D1625] outline-none sm:block"
          >
            {role === "parent" ? "Switch to child view" : "Back to parent"}
          </button>
        )}
        <button
          className="relative grid size-10 place-items-center rounded-xl border border-border bg-white text-slate-500 hover:text-blue-600"
          aria-label="Notifications"
        >
          <Bell className="size-4" />
          {unread > 0 && (
            <span className="absolute right-2 top-2 size-2 rounded-full bg-rose-500 ring-2 ring-white" />
          )}
        </button>
        <Avatar text={initials(roleMeta[role].name)} className="hidden sm:grid" />
      </div>
    </header>
  );
}
