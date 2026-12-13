import { AdminOrders } from "@/components/admin/AdminOrders";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { orderToView } from "@/lib/orders";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  await requireSession(["admin"]);
  const orders = await prisma.order.findMany({ include: { items: true }, orderBy: { createdAt: "desc" } });
  return <AdminOrders initialOrders={orders.map(orderToView)} />;
}
