import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });
  if (session.role !== "admin") return NextResponse.json({ error: "این بخش فقط برای مدیر است" }, { status: 403 });

  const { id } = await params;
  try {
    const body = (await request.json()) as { body?: string };
    const text = body.body?.trim() ?? "";
    if (text.length < 4) return NextResponse.json({ error: "پاسخ را کامل‌تر بنویس" }, { status: 400 });
    const reply = await prisma.reviewReply.create({
      data: { reviewId: id, authorName: "دارالفنون", role: "seller", body: text },
    });
    return NextResponse.json({ reply }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "ثبت پاسخ انجام نشد" }, { status: 500 });
  }
}
