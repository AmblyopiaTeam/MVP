import { ArrowRight, Heart, ShieldCheck, Stethoscope } from "lucide-react";
import { cn } from "../../components/ui";
import { Field, inputCls } from "../../hooks";
import type { AuthChange, DemoRole } from "./types";

type LoginPageProps = {
  email: string;
  password: string;
  busy: boolean;
  showDemoChoices: boolean;
  onChange: AuthChange;
  onToggleDemo: () => void;
  onLoginDemo: (role: DemoRole) => void;
  onForgotPassword: () => void;
  onCreateAccount: () => void;
};

export function LoginPage({
  email,
  password,
  busy,
  showDemoChoices,
  onChange,
  onToggleDemo,
  onLoginDemo,
  onForgotPassword,
  onCreateAccount,
}: LoginPageProps) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[.2em] text-blue-600">
        Welcome back
      </p>

      <h2 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#0D1625]">
        Continue your care journey
      </h2>

      <div className="mt-8 space-y-4">
        <Field label="Email address">
          <input
            type="email"
            value={email}
            onChange={(event) => onChange("email", event.target.value)}
            className={inputCls}
            autoComplete="email"
          />
        </Field>

        <Field label="Password">
          <input
            type="password"
            value={password}
            onChange={(event) => onChange("password", event.target.value)}
            className={inputCls}
            autoComplete="current-password"
          />
        </Field>

        <div className="text-right text-xs">
          <button
            type="button"
            onClick={onForgotPassword}
            className="font-semibold text-blue-600"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={onToggleDemo}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm text-primary-foreground transition hover:bg-blue-700 disabled:opacity-50"
        >
          Sign in securely
          <ArrowRight className="size-4" />
        </button>

        {showDemoChoices && (
          <div className="mt-5 grid grid-cols-3 gap-3">
            {(
              [
                ["Parent", Heart],
                ["Doctor", Stethoscope],
                ["Admin", ShieldCheck],
              ] as const
            ).map(([role, Icon]) => (
              <button
                type="button"
                key={role}
                disabled={busy}
                onClick={() => onLoginDemo(role)}
                className={cn(
                  "rounded-xl border p-4 text-left",
                  "border-slate-200 bg-white",
                  "transition hover:border-blue-400 hover:bg-blue-50",
                  "disabled:opacity-50",
                )}
              >
                <Icon className="mb-3 size-5 text-blue-600" />
                <span className="text-sm font-bold">{role}</span>
              </button>
            ))}
          </div>
        )}

        <p className="text-center text-xs text-muted-foreground">
          New to PATCHY?{" "}
          <button
            type="button"
            className="font-semibold text-blue-600"
            onClick={onCreateAccount}
          >
            Create an account
          </button>
        </p>

        <p className="rounded-xl bg-white p-3 text-[10px] leading-5 text-slate-500 ring-1 ring-slate-200">
          Demo password: <b>Patchy@123</b>
        </p>
      </div>
    </div>
  );
}
