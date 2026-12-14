import { cn } from "../../lib/utils";

export function Tabs<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (value: T) => void;
  options: [T, string][];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(([option, label]) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={cn(
            "rounded-full px-3.5 py-1.5 text-xs font-bold transition",
            value === option
              ? "bg-blue-600 text-white"
              : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-blue-50",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
