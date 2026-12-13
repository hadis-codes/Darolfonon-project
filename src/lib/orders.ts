import "server-only";
import type { Order, OrderItem } from "@prisma/client";
import { prisma } from "@/lib/db";
import { shippingMethods } from "@/lib/utils";
import type { CouponResult, OrderView } from "@/lib/types";

export function orderToView(order: Order & { items: OrderItem[] }): OrderView {
  return {
    ...order,
    createdAt: order.createdAt.toISOString(),
    updatedAt: order.updatedAt.toISOString(),
    items: order.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      name: item.name,
      slug: item.slug,
      price: item.price,
      cost: item.cost,
      quantity: item.quantity,
      tone: item.tone,
      pattern: item.pattern,
    })),
  };
}

export async function getOrderByCode(code: string) {
  return prisma.order.findUnique({
    where: { code: code.trim().toUpperCase() },
    include: { items: true },
  });
}

export function shippingById(id: string) {
  return shippingMethods.find((method) => method.id === id) ?? shippingMethods[0];
}

export async function resolveCoupon(code: string, subtotal: number): Promise<{ data?: CouponResult; error?: string }> {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return { error: "کد تخفیف را وارد کن" };
  const coupon = await prisma.coupon.findUnique({ where: { code: normalized } });
  if (!coupon || !coupon.isActive) return { error: "این کد تخفیف معتبر نیست" };
  if (coupon.minSubtotal && subtotal < coupon.minSubtotal) {
    return { error: `این کد برای خریدهای بالای ${coupon.minSubtotal.toLocaleString("fa-IR")} تومان فعال است` };
  }
  let discount = Math.round((subtotal * coupon.percent) / 100);
  if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
  return {
    data: {
      code: coupon.code,
      percent: coupon.percent,
      discount,
      maxDiscount: coupon.maxDiscount,
      minSubtotal: coupon.minSubtotal,
    },
  };
}

export async function createUniqueOrderCode() {
  for (let attempt = 0; attempt < 8; attempt++) {
    const stamp = Date.now().toString(36).slice(-5).toUpperCase();
    const random = Math.random().toString(36).slice(2, 5).toUpperCase();
    const code = `DF-${stamp}${random}`;
    const exists = await prisma.order.findUnique({ where: { code } });
    if (!exists) return code;
  }
  return `DF-${Date.now().toString(36).toUpperCase()}`;
}
