import type { FormEvent } from "react";
import { ArrowLeft, Heart, Stethoscope } from "lucide-react";
import { Button, cn } from "../../components/ui";
import { inputCls } from "../../hooks";
import type { AuthChange, AuthFormValues, AuthRole } from "./types";

type RegisterPageProps = {
  form: AuthFormValues;
  busy: boolean;
  codeSent: boolean;
  consent: boolean;
  onChange: AuthChange;
  onConsentChange: (consent: boolean) => void;
  onSendCode: () => void;
  onBack: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

const roles: [AuthRole, typeof Stethoscope][] = [
  ["Doctor", Stethoscope],
  ["Parent", Heart],
];

export function RegisterPage({
  form,
  busy,
  codeSent,
  consent,
  onChange,
  onConsentChange,
  onSendCode,
  onBack,
  onSubmit,
}: RegisterPageProps) {
  return (
    <form onSubmit={onSubmit}>
      <button
        type="button"
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-xs font-semibold text-blue-600"
      >
        <ArrowLeft className="size-4" /> Back to sign in
      </button>

      <h2 className="font-display text-4xl font-semibold tracking-tight text-[#0D1625]">
        Create your account
      </h2>

      <p className="mt-2 text-sm text-muted-foreground">
        Create an account as a doctor or parent.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        {roles.map(([role, Icon]) => (
          <button
            type="button"
            key={role}
            onClick={() => onChange("role", role)}
            className={cn(
              "rounded-xl border p-4 text-left",
              form.role === role
                ? "border-2 border-blue-500 bg-blue-50"
                : "border-slate-200 bg-white",
            )}
          >
            <Icon className="mb-3 size-5 text-blue-600" />
            <span className="text-sm font-bold">{role}</span>
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-3">
        <input
          required
          placeholder="Full name"
          value={form.fullName}
          onChange={(event) => onChange("fullName", event.target.value)}
          className={inputCls}
        />

        <input
          required
          type="email"
          placeholder="Email address"
          value={form.email}
          onChange={(event) => onChange("email", event.target.value)}
          className={inputCls}
        />

        <input
          required
          type="password"
          placeholder="Password (8+ characters)"
          value={form.password}
          onChange={(event) => onChange("password", event.target.value)}
          className={inputCls}
        />

        <input
          required
          type="password"
          placeholder="Confirm password"
          value={form.confirm}
          onChange={(event) => onChange("confirm", event.target.value)}
          className={inputCls}
        />

        <div className="flex gap-2">
          <input
            required
            placeholder="Verification code"
            value={form.code}
            onChange={(event) => onChange("code", event.target.value)}
            className={inputCls}
          />

          <Button
            type="button"
            variant="secondary"
            onClick={onSendCode}
            disabled={busy || !form.email}
          >
            {codeSent ? "Resend" : "Send code"}
          </Button>
        </div>

        <label className="flex items-start gap-2 text-[11px] leading-5 text-muted-foreground">
          <input
            checked={consent}
            onChange={(event) => onConsentChange(event.target.checked)}
            type="checkbox"
            className="mt-1"
          />
          I understand that AI features are decision support only.
        </label>

        <button
          disabled={busy || !consent || !form.code}
          className="w-full rounded-xl bg-primary px-5 py-3.5 text-sm text-primary-foreground disabled:opacity-50"
        >
          Create account
        </button>
      </div>
    </form>
  );
}
