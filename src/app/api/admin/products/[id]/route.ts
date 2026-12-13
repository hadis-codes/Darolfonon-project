import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  if (session.role !== "admin") return NextResponse.json({ error: "این بخش فقط برای مدیر است" }, { status: 403 });

  const { id } = await params;
  try {
    const body = (await request.json()) as {
      price?: number;
      compareAtPrice?: number | null;
      stock?: number;
      isFeatured?: boolean;
      isNew?: boolean;
      isBestSeller?: boolean;
      badge?: string | null;
    };
    const data: Record<string, unknown> = {};
    if (body.price !== undefined) {
      const price = Math.round(Number(body.price));
      if (!Number.isFinite(price) || price < 0) return NextResponse.json({ error: "قیمت معتبر نیست" }, { status: 400 });
      data.price = price;
    }
    if (body.compareAtPrice !== undefined) {
      data.compareAtPrice = body.compareAtPrice === null || Number(body.compareAtPrice) <= 0 ? null : Math.round(Number(body.compareAtPrice));
    }
    if (body.stock !== undefined) {
      const stock = Math.round(Number(body.stock));
      if (!Number.isFinite(stock) || stock < 0) return NextResponse.json({ error: "موجودی معتبر نیست" }, { status: 400 });
      data.stock = stock;
    }
    for (const flag of ["isFeatured", "isNew", "isBestSeller"] as const) {
      if (body[flag] !== undefined) data[flag] = Boolean(body[flag]);
    }
    if (body.badge !== undefined) data.badge = body.badge?.trim() || null;
    if (!Object.keys(data).length) return NextResponse.json({ error: "تغییری ارسال نشد" }, { status: 400 });

    const product = await prisma.product.update({ where: { id }, data });
    await prisma.activityLog.create({
      data: {
        actor: session.name,
        action: "update",
        entity: "product",
        detail: `محصول «${product.name}» به‌روزرسانی شد`,
      },
    });
    return NextResponse.json({ product });
  } catch {
    return NextResponse.json({ error: "به‌روزرسانی محصول انجام نشد" }, { status: 500 });
  }
}
