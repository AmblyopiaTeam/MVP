import { useEffect } from "react";
import { childrenService } from "../../services/children.service";
import { useLoad } from "../../hooks/useLoad";
import { useNav } from "../../hooks/useNav";

export function ChildPicker() {
  const { sel, go, role } = useNav();
  const query = useLoad(() => childrenService.list(), []);
  const children = query.data ?? [];

  useEffect(() => {
    if (children.length && !children.some((child) => child.id === sel.childId)) {
      go("__keep__", { childId: children[0].id });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.data]);

  if (role === "child" || children.length <= 1) return null;

  return (
    <select
      value={sel.childId ?? ""}
      onChange={(event) => go("__keep__", { childId: Number(event.target.value) })}
      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold outline-none"
      aria-label="Choose child"
    >
      {children.map((child) => (
        <option key={child.id} value={child.id}>
          {child.fullName}
        </option>
      ))}
    </select>
  );
}
