import { AccountingView } from "@/components/admin/AccountingView";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { orderToView } from "@/lib/orders";

export const dynamic = "force-dynamic";

export default async function AdminAccountingPage() {
  await requireSession(["admin", "accountant"]);
  const orders = await prisma.order.findMany({ include: { items: true }, orderBy: { createdAt: "desc" } });
  return <AccountingView orders={orders.map(orderToView)} />;
}
