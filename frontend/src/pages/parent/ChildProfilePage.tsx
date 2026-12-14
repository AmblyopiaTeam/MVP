import { useState } from "react";
import { Button } from "../../components/ui";
import { useNav } from "../../hooks";
import { AddChildCard } from "../../components/data/AddChildCard";
import { ChildDetail } from "../shared/ChildDetailPage";

export function ChildProfilePage() {
  const [adding, setAdding] = useState(false);
  const { go } = useNav();

  return (
    <div className="space-y-5">
      <ChildDetail role="parent" />
      <div className="flex justify-center">
        <Button variant="secondary" onClick={() => setAdding(!adding)}>
          {adding ? "Close" : "Add another child"}
        </Button>
      </div>

      {adding && (
        <AddChildCard
          onDone={() => {
            setAdding(false);
            go("home");
          }}
        />
      )}
    </div>
  );
}
