import { AdminCustomers, type CustomerRow } from "@/components/admin/AdminCustomers";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  await requireSession(["admin"]);
  const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" } });

  const map = new Map<string, CustomerRow>();
  for (const order of orders) {
    const current = map.get(order.phone);
    if (current) {
      current.orderCount += 1;
      if (order.paymentStatus === "paid") {
        current.paidCount += 1;
        current.totalSpent += order.total;
      }
      if (new Date(order.createdAt) > new Date(current.lastOrderAt)) {
        current.lastOrderAt = order.createdAt.toISOString();
        current.lastCode = order.code;
        current.lastStatus = order.status;
      }
    } else {
      map.set(order.phone, {
        name: order.customerName,
        phone: order.phone,
        email: order.email,
        province: order.province,
        city: order.city,
        orderCount: 1,
        paidCount: order.paymentStatus === "paid" ? 1 : 0,
        totalSpent: order.paymentStatus === "paid" ? order.total : 0,
        lastOrderAt: order.createdAt.toISOString(),
        lastCode: order.code,
        lastStatus: order.status,
      });
    }
  }

  return <AdminCustomers customers={[...map.values()]} />;
}
