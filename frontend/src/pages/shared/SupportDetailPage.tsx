import { SupportScreen } from "./SupportPage";

export function SupportDetailPage({ admin = false }: { admin?: boolean }) {
  return <SupportScreen admin={admin} detail />;
}
