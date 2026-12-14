import { ProgressScreen } from "../shared/ProgressScreen";
import { ReportsScreen } from "../shared/ReportsPage";

export function ProgressReportsPage() {
  return (
    <>
      <ProgressScreen role="parent" />
      <div className="mt-5">
        <ReportsScreen role="parent" />
      </div>
    </>
  );
}
