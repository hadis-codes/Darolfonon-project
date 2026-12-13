import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  if (session.role !== "admin") return NextResponse.json({ error: "این بخش فقط برای مدیر است" }, { status: 403 });

  const { id } = await params;
  try {
    const body = (await request.json()) as { isApproved?: boolean; isFeatured?: boolean };
    const data: { isApproved?: boolean; isFeatured?: boolean } = {};
    if (body.isApproved !== undefined) data.isApproved = Boolean(body.isApproved);
    if (body.isFeatured !== undefined) data.isFeatured = Boolean(body.isFeatured);
    if (!Object.keys(data).length) return NextResponse.json({ error: "تغییری ارسال نشد" }, { status: 400 });

    const review = await prisma.review.update({
      where: { id },
      data,
      include: { replies: { orderBy: { createdAt: "asc" } } },
    });
    return NextResponse.json({ review });
  } catch {
    return NextResponse.json({ error: "به‌روزرسانی نظر انجام نشد" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  if (session.role !== "admin") return NextResponse.json({ error: "این بخش فقط برای مدیر است" }, { status: 403 });
  const { id } = await params;
  try {
    await prisma.review.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "حذف نظر انجام نشد" }, { status: 500 });
  }
}
