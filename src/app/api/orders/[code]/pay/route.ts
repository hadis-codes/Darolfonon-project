import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getOrderByCode, orderToView } from "@/lib/orders";

function mockRef() {
  return `MOCK-${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 5).toUpperCase()}`;
}

export async function POST(request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  try {
    const body = (await request.json()) as { result?: "success" | "cancel" };
    const order = await getOrderByCode(code);
    if (!order) return NextResponse.json({ error: "سفارش پیدا نشد" }, { status: 404 });

    if (order.paymentStatus === "paid") {
      return NextResponse.json({ order: orderToView(order), alreadyPaid: true });
    }

    if (body.result === "cancel") {
      const updated = await prisma.order.update({
        where: { id: order.id },
        data: { paymentStatus: "failed", status: "canceled" },
        include: { items: true },
      });
      return NextResponse.json({ order: orderToView(updated), canceled: true });
    }

    const updated = await prisma.$transaction(async (tx) => {
      for (const item of order.items) {
        if (!item.productId) continue;
        const product = await tx.product.findUnique({ where: { id: item.productId } });
        if (!product) continue;
        const quantity = Math.min(item.quantity, product.stock);
        await tx.product.update({
          where: { id: product.id },
          data: {
            stock: { decrement: quantity },
            soldCount: { increment: quantity },
          },
        });
      }
      return tx.order.update({
        where: { id: order.id },
        data: {
          paymentStatus: "paid",
          status: "processing",
          paymentRef: mockRef(),
        },
        include: { items: true },
      });
    });

    return NextResponse.json({ order: orderToView(updated) });
  } catch {
    return NextResponse.json({ error: "پرداخت انجام نشد؛ دوباره تلاش کن" }, { status: 500 });
  }
}
