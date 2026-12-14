import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button, Card, Mascot, SectionTitle } from "../ui";
import { childrenService } from "../../services/children.service";
import { Field, inputCls, run } from "../../hooks";

export function AddChildCard({ onDone, intro }: { onDone: () => void; intro?: boolean }) {
  const [f, setF] = useState({ fullName: "", birthDate: "", lazyEye: "Left", degree: "Moderate", cause: "", doctorCode: "" });
  const [created, setCreated] = useState<any>(null);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  if (created) return <Card className="mx-auto max-w-xl p-7 text-center"><CheckCircle2 className="mx-auto size-10 text-emerald-500" /><h3 className="mt-3 font-display text-2xl font-semibold">{created.fullName} was added</h3>
    <p className="mt-2 text-sm text-muted-foreground">Your child's personal code (to sign in on the child screen):</p><p className="mt-2 font-mono text-4xl font-bold tracking-[.3em]">{created.loginCode}</p><Button className="mt-6" onClick={onDone}>Continue</Button></Card>;
  return (
    <Card className="mx-auto max-w-xl p-7">
      {intro && <><Mascot /><h2 className="text-center font-display text-3xl font-semibold">Let's add your child</h2><p className="mb-5 mt-1 text-center text-sm text-muted-foreground">You can link a doctor now or later with the doctor's code.</p></>}
      {!intro && <SectionTitle title="Add a child" />}
      <form className="space-y-3" onSubmit={async (e) => { e.preventDefault(); const r = await run(childrenService.create({ ...f, doctorCode: f.doctorCode || null })); if (r) setCreated({ ...r }); }}>
        <Field label="Child's full name"><input required value={f.fullName} onChange={set("fullName")} className={inputCls} /></Field>
        <div className="grid grid-cols-2 gap-3"><Field label="Date of birth"><input required type="date" value={f.birthDate} onChange={set("birthDate")} className={inputCls} /></Field>
          <Field label="Lazy eye"><select value={f.lazyEye} onChange={set("lazyEye")} className={inputCls}><option>Left</option><option>Right</option></select></Field></div>
        <div className="grid grid-cols-2 gap-3"><Field label="Degree"><select value={f.degree} onChange={set("degree")} className={inputCls}><option>Mild</option><option>Moderate</option><option>Severe</option></select></Field>
          <Field label="Cause (optional)"><input value={f.cause} onChange={set("cause")} className={inputCls} placeholder="e.g. Strabismus" /></Field></div>
        <Field label="Doctor code (optional)"><input value={f.doctorCode} onChange={set("doctorCode")} className={inputCls} placeholder="e.g. DR2048" /></Field>
        <Button size="lg" className="w-full">Add child</Button>
      </form>
    </Card>);
}
