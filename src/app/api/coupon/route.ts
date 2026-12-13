import { NextResponse } from "next/server";
import { resolveCoupon } from "@/lib/orders";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { code?: string; subtotal?: number };
    const subtotal = Math.max(0, Math.round(Number(body.subtotal) || 0));
    if (!subtotal) return NextResponse.json({ error: "سبد خرید خالی است" }, { status: 400 });
    const result = await resolveCoupon(body.code ?? "", subtotal);
    if (result.error || !result.data) {
      return NextResponse.json({ error: result.error ?? "کد تخفیف معتبر نیست" }, { status: 400 });
    }
    return NextResponse.json(result.data);
  } catch {
    return NextResponse.json({ error: "بررسی کد تخفیف انجام نشد" }, { status: 500 });
  }
}
