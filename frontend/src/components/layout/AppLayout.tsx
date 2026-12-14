import type { ReactNode } from "react";

type WorkspaceLayoutProps = {
  sidebar: ReactNode;
  header: ReactNode;
  children: ReactNode;
};

export function AppLayout({
  sidebar,
  header,
  children,
}: WorkspaceLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-background font-sans">
      {sidebar}
      <div className="min-w-0 flex-1 overflow-y-auto">
        {header}
        <main className="mx-auto max-w-[1500px] p-4 md:p-7">{children}</main>
      </div>
    </div>
  );
}
