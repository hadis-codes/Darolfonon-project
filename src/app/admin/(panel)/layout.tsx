import { AdminShell } from "@/components/admin/AdminShell";
import { requireSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const session = await requireSession();
  return <AdminShell session={session}>{children}</AdminShell>;
}
