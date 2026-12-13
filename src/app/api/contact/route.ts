import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { name?: string; email?: string; subject?: string; message?: string };
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";
    if (name.length < 2) return NextResponse.json({ error: "نامت را بنویس" }, { status: 400 });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "ایمیل معتبر وارد کن" }, { status: 400 });
    if (message.length < 10) return NextResponse.json({ error: "پیامت را کامل‌تر بنویس" }, { status: 400 });

    await prisma.activityLog.create({
      data: {
        actor: name,
        action: "contact",
        entity: "message",
        detail: `${body.subject?.trim() || "پیام از صفحه تماس"} · ${email} · ${message.slice(0, 240)}`,
      },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "ارسال پیام انجام نشد" }, { status: 500 });
  }
}
