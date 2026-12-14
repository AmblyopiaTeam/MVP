import { useState } from "react";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { authService } from "../../services/auth.service";
import { errMsg } from "../../hooks";
import { ForgotPasswordPage } from "./ForgotPasswordPage";
import { AuthLayout } from "./AuthLayout";
import { LoginPage } from "./LoginPage";
import { RegisterPage } from "./RegisterPage";
import type { AuthChange, AuthFormValues, AuthMode, DemoRole } from "./types";

type AuthPageProps = {
  onAuth: (token: string, user: any) => void;
};

const initialForm: AuthFormValues = {
  email: "",
  password: "",
  confirm: "",
  fullName: "",
  code: "",
  role: "Parent",
  newPassword: "",
};

export function AuthScreen({ onAuth }: AuthPageProps) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [busy, setBusy] = useState(false);
  const [showDemoChoices, setShowDemoChoices] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [codeSent, setCodeSent] = useState(false);
  const [consent, setConsent] = useState(true);

  const onChange: AuthChange = (field, value) =>
    setForm((current) => ({ ...current, [field]: value }));

  const wrap = async (action: () => Promise<void>) => {
    setBusy(true);
    try {
      await action();
    } catch (error) {
      toast.error(errMsg(error));
    } finally {
      setBusy(false);
    }
  };

  const sendCode = (purpose: "register" | "reset") =>
    wrap(async () => {
      const response = await authService.sendCode(form.email, purpose);

      setCodeSent(true);
      toast.success(
        response.devCode
          ? `Verification code sent (development code: ${response.devCode})`
          : "Verification code sent to your email",
      );
    });

  const backToLogin = () => {
    setMode("login");
    setCodeSent(false);
    setShowDemoChoices(false);
  };

  const loginDemo = (role: DemoRole) =>
    wrap(async () => {
      const accounts = {
        Doctor: "doctor@patchy.health",
        Parent: "parent@patchy.health",
        Admin: "admin@patchy.health",
      };
      const response = await authService.login(
        accounts[role],
        "Patchy@123",
      );

      onAuth(response.token, response.user);
    });

  const register = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.password !== form.confirm) {
      toast.error("Passwords do not match");
      return;
    }

    void wrap(async () => {
      const response = await authService.register({
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        role: form.role,
        code: form.code,
      });
      onAuth(response.token, response.user);
    });
  };

  const resetPassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (form.newPassword !== form.confirm) {
      toast.error("Passwords do not match");
      return;
    }

    void wrap(async () => {
      await authService.resetPassword({
        email: form.email,
        code: form.code,
        newPassword: form.newPassword,
      });
      toast.success("Password updated. Please sign in.");
      backToLogin();
    });
  };

  return (
    <AuthLayout>
      {mode === "login" && (
        <LoginPage
          email={form.email}
          password={form.password}
          busy={busy}
          showDemoChoices={showDemoChoices}
          onChange={onChange}
          onToggleDemo={() => setShowDemoChoices((shown) => !shown)}
          onLoginDemo={loginDemo}
          onForgotPassword={() => setMode("reset")}
          onCreateAccount={() => setMode("create")}
        />
      )}

      {mode === "create" && (
        <RegisterPage
          form={form}
          busy={busy}
          codeSent={codeSent}
          consent={consent}
          onChange={onChange}
          onConsentChange={setConsent}
          onSendCode={() => sendCode("register")}
          onBack={backToLogin}
          onSubmit={register}
        />
      )}

      {mode === "reset" && (
        <ForgotPasswordPage
          form={form}
          busy={busy}
          codeSent={codeSent}
          onChange={onChange}
          onSendCode={() => sendCode("reset")}
          onBack={backToLogin}
          onSubmit={resetPassword}
        />
      )}
    </AuthLayout>
  );
}
