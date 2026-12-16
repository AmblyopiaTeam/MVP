import { useState } from "react";
import { Button, Card } from "../ui";
import { childrenService } from "../../services/children.service";
import { Field, inputCls, run } from "../../hooks";

type EditChildProps = {
  c: any;
  id: number;
  role: "doctor" | "parent";
  onDone: () => void;
};

export function EditChild({ c, id, role, onDone }: EditChildProps) {
  const [f, setF] = useState(c);
  const set = (key: string) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setF({ ...f, [key]: event.target.value });

  return (
    <Card className="p-5">
      <form
        className="grid gap-3 md:grid-cols-4"
        onSubmit={async (event) => {
          event.preventDefault();
          if (
            await run(
              childrenService.update(id, {
                ...f,
                degree: f.degree || null,
                cause: f.cause || null,
                treatmentStart: f.treatmentStart || null,
                treatmentEnd: f.treatmentEnd || null,
              }),
              "Saved",
            )
          ) {
            onDone();
          }
        }}
      >
        <Field label="Name">
          <input value={f.fullName} onChange={set("fullName")} className={inputCls} />
        </Field>
        <Field label="Birth date">
          <input
            type="date"
            value={f.birthDate}
            onChange={set("birthDate")}
            className={inputCls}
          />
        </Field>
        <Field label="Lazy eye">
          <select value={f.lazyEye} onChange={set("lazyEye")} className={inputCls}>
            <option>Left</option>
            <option>Right</option>
          </select>
        </Field>
        <Field label="Degree">
          <select value={f.degree} onChange={set("degree")} className={inputCls}>
            <option value="">—</option>
            <option>Mild</option>
            <option>Moderate</option>
            <option>Severe</option>
          </select>
        </Field>
        <Field label="Cause">
          <input value={f.cause} onChange={set("cause")} className={inputCls} />
        </Field>
        {role === "doctor" && (
          <>
            <Field label="Status">
              <select value={f.status} onChange={set("status")} className={inputCls}>
                <option>Ongoing</option>
                <option>Paused</option>
                <option>Completed</option>
              </select>
            </Field>
            <Field label="Treatment start">
              <input
                type="date"
                value={f.treatmentStart}
                onChange={set("treatmentStart")}
                className={inputCls}
              />
            </Field>
            <Field label="Treatment end">
              <input
                type="date"
                value={f.treatmentEnd}
                onChange={set("treatmentEnd")}
                className={inputCls}
              />
            </Field>
          </>
        )}
        <div className="flex items-end">
          <Button type="submit" className="w-full">Save changes</Button>
        </div>
      </form>
    </Card>
  );
}
