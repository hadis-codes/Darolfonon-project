import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { setSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = body.email?.trim().toLowerCase() ?? "";
    const password = body.password ?? "";
    if (!email || !password) {
      return NextResponse.json({ error: "ایمیل و رمز عبور را وارد کن" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.isActive || !(await bcrypt.compare(password, user.passwordHash))) {
      return NextResponse.json({ error: "ایمیل یا رمز عبور اشتباه است" }, { status: 401 });
    }

    const sessionUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role === "admin" ? ("admin" as const) : ("accountant" as const),
    };
    await setSessionCookie(sessionUser);
    await prisma.activityLog.create({
      data: { actor: user.name, action: "login", entity: "auth", detail: "ورود به پنل مدیریت" },
    });
    return NextResponse.json({ user: sessionUser });
  } catch {
    return NextResponse.json({ error: "ورود انجام نشد" }, { status: 500 });
  }
}
