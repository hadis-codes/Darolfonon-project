import { NextResponse } from "next/server";
import { getOrderByCode, orderToView } from "@/lib/orders";

export async function GET(_request: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const order = await getOrderByCode(code);
  if (!order) return NextResponse.json({ error: "سفارشی با این کد پیدا نشد" }, { status: 404 });
  return NextResponse.json({ order: orderToView(order) });
}
