import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

const allowedStatuses = ["pending", "paid", "processing", "shipped", "delivered", "canceled"];
const allowedPayments = ["unpaid", "paid", "failed", "refunded"];

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  if (session.role !== "admin") return NextResponse.json({ error: "این بخش فقط برای مدیر است" }, { status: 403 });

  const { id } = await params;
  try {
    const body = (await request.json()) as { status?: string; paymentStatus?: string };
    const data: { status?: string; paymentStatus?: string } = {};
    if (body.status && allowedStatuses.includes(body.status)) data.status = body.status;
    if (body.paymentStatus && allowedPayments.includes(body.paymentStatus)) data.paymentStatus = body.paymentStatus;
    if (!Object.keys(data).length) return NextResponse.json({ error: "تغییری ارسال نشد" }, { status: 400 });

    const order = await prisma.order.update({ where: { id }, data, include: { items: true } });
    await prisma.activityLog.create({
      data: {
        actor: session.name,
        action: "update",
        entity: "order",
        detail: `سفارش ${order.code} به‌روزرسانی شد: ${data.status ?? ""} ${data.paymentStatus ?? ""}`.trim(),
      },
    });
    return NextResponse.json({ order });
  } catch {
    return NextResponse.json({ error: "به‌روزرسانی سفارش انجام نشد" }, { status: 500 });
  }
}
