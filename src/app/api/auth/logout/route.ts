import { NextResponse } from "next/server";
import { clearSessionCookie, getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function POST() {
  const session = await getSession();
  if (session) {
    await prisma.activityLog.create({
      data: { actor: session.name, action: "logout", entity: "auth", detail: "خروج از پنل مدیریت" },
    });
  }
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}
