import { useState } from "react";
import { Button } from "../ui";
import { childrenService } from "../../services/children.service";
import { Field, inputCls, run } from "../../hooks";

export function MeasurementForm({ childId, onDone, initial }: { childId: number; onDone: () => void; initial?: { leftEye?: string; rightEye?: string } }) {
  const [f, setF] = useState({ leftEye: initial?.leftEye ?? "20/", rightEye: initial?.rightEye ?? "20/", date: new Date().toISOString().slice(0, 10), notes: "" });
  return (
    <form className="grid gap-3 sm:grid-cols-5" onSubmit={async (e) => { e.preventDefault(); if (await run(childrenService.saveMeasurement(childId, f), "Measurement saved")) onDone(); }}>
      <Field label="Left eye"><input required value={f.leftEye} onChange={(e) => setF({ ...f, leftEye: e.target.value })} className={inputCls} /></Field>
      <Field label="Right eye"><input required value={f.rightEye} onChange={(e) => setF({ ...f, rightEye: e.target.value })} className={inputCls} /></Field>
      <Field label="Date"><input type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} className={inputCls} /></Field>
      <Field label="Notes"><input value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} className={inputCls} /></Field>
      <div className="flex items-end"><Button className="w-full">Save</Button></div>
    </form>);
}
