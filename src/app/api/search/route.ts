import { NextResponse } from "next/server";
import { getSearchProducts } from "@/lib/queries";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() ?? "";
  const limit = Math.min(24, Math.max(1, Number(searchParams.get("limit") ?? 8) || 8));
  if (q.length < 1) return NextResponse.json({ products: [] });
  const products = await getSearchProducts(q, limit);
  return NextResponse.json({ products });
}
