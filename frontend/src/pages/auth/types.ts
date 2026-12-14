export type AuthMode = "login" | "create" | "reset";
export type AuthRole = "Doctor" | "Parent";
export type DemoRole = AuthRole | "Admin";

export type AuthFormValues = {
  email: string;
  password: string;
  confirm: string;
  fullName: string;
  code: string;
  role: AuthRole;
  newPassword: string;
};

export type AuthField = keyof AuthFormValues;
export type AuthChange = <Field extends AuthField>(
  field: Field,
  value: AuthFormValues[Field],
) => void;
