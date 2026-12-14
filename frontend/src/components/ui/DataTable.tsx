import { Badge } from "./Badge";
import { cn } from "../../lib/utils";

export function DataTable({
  headers,
  rows,
  onRow,
}: {
  headers: string[];
  rows: string[][];
  onRow?: (index: number) => void;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[650px] border-collapse text-left">
        <thead>
          <tr className="border-b border-slate-100">
            {headers.map((header) => (
              <th
                key={header}
                className="px-3 py-3 font-mono text-[9px] font-semibold uppercase tracking-wider text-muted-foreground"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr
              key={row.join("-")}
              onClick={() => onRow?.(rowIndex)}
              className={cn(
                "border-b border-slate-50 last:border-0",
                onRow && "cursor-pointer hover:bg-blue-50/50",
              )}
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={`${cell}-${cellIndex}`}
                  className={cn(
                    "px-3 py-3 text-xs",
                    cellIndex === 0 && "font-semibold text-[#0D1625]",
                  )}
                >
                  {cellIndex === row.length - 1 ? (
                    <Badge
                      tone={
                        cell.includes("New") || cell.includes("risk")
                          ? "rose"
                          : cell.includes("Active") ||
                              cell.includes("Complete") ||
                              cell.includes("Operational")
                            ? "green"
                            : "blue"
                      }
                    >
                      {cell}
                    </Badge>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
