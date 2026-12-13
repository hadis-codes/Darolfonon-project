import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { createUniqueOrderCode, orderToView, resolveCoupon, shippingById } from "@/lib/orders";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/utils";

type IncomingItem = { id?: string; quantity?: number };

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      customerName?: string;
      phone?: string;
      email?: string;
      province?: string;
      city?: string;
      address?: string;
      postalCode?: string;
      note?: string;
      shippingMethod?: string;
      couponCode?: string;
      items?: IncomingItem[];
    };

    const customerName = body.customerName?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const province = body.province?.trim() ?? "";
    const city = body.city?.trim() ?? "";
    const address = body.address?.trim() ?? "";
    const items = (body.items ?? []).filter((item) => item.id && Number(item.quantity) > 0);

    if (customerName.length < 3) return NextResponse.json({ error: "نام و نام خانوادگی را کامل وارد کن" }, { status: 400 });
    if (!/^0\d{9,10}$/.test(phone.replace(/[^\d]/g, ""))) {
      return NextResponse.json({ error: "شماره موبایل معتبر نیست" }, { status: 400 });
    }
    if (!province || !city) return NextResponse.json({ error: "استان و شهر را انتخاب کن" }, { status: 400 });
    if (address.length < 10) return NextResponse.json({ error: "نشانی را کامل‌تر وارد کن" }, { status: 400 });
    if (!items.length) return NextResponse.json({ error: "سبد خرید خالی است" }, { status: 400 });

    const products = await prisma.product.findMany({ where: { id: { in: [...new Set(items.map((item) => item.id!))] } } });
    if (!products.length) return NextResponse.json({ error: "محصولات سبد خرید پیدا نشد" }, { status: 400 });

    const orderItems = [];
    let subtotal = 0;
    for (const item of items) {
      const product = products.find((candidate) => candidate.id === item.id);
      if (!product) return NextResponse.json({ error: "یکی از محصولات سبد دیگر موجود نیست" }, { status: 400 });
      const quantity = Math.min(20, Math.max(1, Math.round(Number(item.quantity) || 1)));
      if (product.stock < quantity) {
        return NextResponse.json({ error: `موجودی «${product.name}» کافی نیست` }, { status: 400 });
      }
      subtotal += product.price * quantity;
      orderItems.push({
        productId: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        cost: product.costPrice,
        quantity,
        tone: product.tone,
        pattern: product.pattern,
      });
    }

    const shipping = shippingById(body.shippingMethod ?? "post");
    const shippingCost = shipping.id === "pickup" || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : shipping.cost;

    let discount = 0;
    let couponCode: string | null = null;
    if (body.couponCode?.trim()) {
      const coupon = await resolveCoupon(body.couponCode, subtotal);
      if (coupon.error || !coupon.data) {
        return NextResponse.json({ error: coupon.error ?? "کد تخفیف معتبر نیست" }, { status: 400 });
      }
      discount = coupon.data.discount;
      couponCode = coupon.data.code;
    }

    const code = await createUniqueOrderCode();
    const order = await prisma.order.create({
      data: {
        code,
        customerName,
        phone: phone.replace(/[^\d]/g, ""),
        email: body.email?.trim() || null,
        province,
        city,
        address,
        postalCode: body.postalCode?.trim() || null,
        note: body.note?.trim() || null,
        shippingMethod: shipping.id,
        shippingCost,
        subtotal,
        discount,
        total: Math.max(0, subtotal + shippingCost - discount),
        couponCode,
        paymentStatus: "unpaid",
        status: "pending",
        items: { create: orderItems },
      },
      include: { items: true },
    });

    return NextResponse.json({ order: orderToView(order) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "ثبت سفارش انجام نشد؛ دوباره تلاش کن" }, { status: 500 });
  }
}
