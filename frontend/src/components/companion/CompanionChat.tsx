import { Card } from "../ui";

export function CompanionChat({ children }: { children?: React.ReactNode }) {
  return <Card className="mx-auto flex min-h-[400px] max-w-3xl flex-col p-5">{children}</Card>;
}
