import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const review = await prisma.review.update({
      where: { id },
      data: { likes: { increment: 1 } },
      select: { id: true, likes: true },
    });
    return NextResponse.json(review);
  } catch {
    return NextResponse.json({ error: "نظر پیدا نشد" }, { status: 404 });
  }
}
