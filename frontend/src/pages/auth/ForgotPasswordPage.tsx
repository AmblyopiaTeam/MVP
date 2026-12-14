import type { FormEvent } from "react";
import { ArrowLeft, Lock } from "lucide-react";
import { Button } from "../../components/ui";
import { inputCls } from "../../hooks";
import type { AuthChange, AuthFormValues } from "./types";

type ForgotPasswordPageProps = {
  form: AuthFormValues;
  busy: boolean;
  codeSent: boolean;
  onChange: AuthChange;
  onSendCode: () => void;
  onBack: () => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function ForgotPasswordPage({
  form,
  busy,
  codeSent,
  onChange,
  onSendCode,
  onBack,
  onSubmit,
}: ForgotPasswordPageProps) {
  return (
    <form onSubmit={onSubmit}>
      <button
        type="button"
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-xs font-semibold text-blue-600"
      >
        <ArrowLeft className="size-4" /> Back
      </button>

      <span className="grid size-12 place-items-center rounded-2xl bg-blue-50 text-blue-600">
        <Lock className="size-5" />
      </span>

      <h2 className="mt-5 font-display text-4xl font-semibold text-[#0D1625]">
        Reset password
      </h2>

      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        We will send a six-digit verification code to your email.
      </p>

      <div className="mt-6 space-y-3">
        <div className="flex gap-2">
          <input
            required
            type="email"
            placeholder="Email address"
            value={form.email}
            onChange={(event) => onChange("email", event.target.value)}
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

        {codeSent && (
          <>
            <input
              required
              placeholder="Verification code"
              value={form.code}
              onChange={(event) => onChange("code", event.target.value)}
              className={inputCls}
            />

            <input
              required
              type="password"
              placeholder="New password (8+ characters)"
              value={form.newPassword}
              onChange={(event) => onChange("newPassword", event.target.value)}
              className={inputCls}
            />

            <input
              required
              type="password"
              placeholder="Confirm new password"
              value={form.confirm}
              onChange={(event) => onChange("confirm", event.target.value)}
              className={inputCls}
            />

            <button
              disabled={busy}
              className="w-full rounded-xl bg-primary px-5 py-3.5 text-sm text-primary-foreground disabled:opacity-50"
            >
              Reset password
            </button>
          </>
        )}
      </div>
    </form>
  );
}
