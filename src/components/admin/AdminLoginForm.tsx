"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/brand/Logo";

const demos = [
  { role: "مدیر فروشگاه", email: "admin@darolfonon.ir", password: "admin1234", tone: "jade" },
  { role: "حسابدار", email: "accountant@darolfonon.ir", password: "hesab1234", tone: "gold" },
];

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.includes("@")) return toast.error("ایمیل معتبر وارد کن");
    if (password.length < 4) return toast.error("رمز عبور را وارد کن");
    setLoading(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = (await response.json()) as { user?: { name: string; role: "admin" | "accountant" }; error?: string };
      if (!response.ok || !data.user) throw new Error(data.error ?? "ورود انجام نشد");
      toast.success(`خوش آمدی ${data.user.name}`);
      router.replace(data.user.role === "admin" ? "/admin" : "/admin/accounting");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "ورود انجام نشد");
    } finally {
      setLoading(false);
    }
  };

  const fill = (demo: (typeof demos)[number]) => {
    setEmail(demo.email);
    setPassword(demo.password);
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#062b22] via-[#0d4638] to-[#1b634f] p-10 text-[#f4f0e2] lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute inset-0">
          <div className="hero-grid absolute inset-0 opacity-20" />
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-white/10" />
          <Sparkles className="absolute left-[14%] top-[20%] h-28 w-28 text-[#dfbd70] opacity-[0.08]" strokeWidth={1} />
        </div>
        <div className="relative">
          <Logo light />
          <p className="mt-2 text-[9px] tracking-[0.25em] text-[#dfbd70]">دارالفنون · پنل مدیریت</p>
        </div>

        <div className="relative max-w-md">
          <p className="text-[10px] font-bold tracking-widest text-[#dfbd70]">اتاق فرمان فروشگاه</p>
          <h1 className="mt-3 font-display text-[3.2rem] leading-[1.15]">
            هر انتخاب،
            <br />
            یک <span className="text-[#dfbd70]">ردّ تازه</span>
          </h1>
          <p className="mt-4 text-[11px] leading-7 text-white/55">
            سفارش‌ها، موجودی، نظرات و حساب‌ها را از یک‌جا مدیریت کن. دسترسی هر نقش، جداگانه تعریف شده است تا اطلاعات
            حساس فروشگاه در جای درست بماند.
          </p>
          <div className="mt-6 grid gap-2 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "دسترسی نقش‌محور" },
              { icon: Lock, title: "کوکی امن JWT" },
              { icon: Sparkles, title: "گزارش زنده" },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-center">
                <item.icon className="mx-auto h-4 w-4 text-[#dfbd70]" />
                <p className="mt-1.5 text-[8px] text-white/55">{item.title}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-[8px] text-white/30">© ۱۴۰۵ دارالفنون · نسخه‌ی آزمایشی پنل</p>
      </div>

      <div className="flex items-center justify-center px-4 py-10 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          <div className="mb-5 flex items-center justify-between lg:hidden">
            <Logo />
            <Link href="/" className="flex items-center gap-1 text-[9px] font-semibold text-[var(--muted)]">
              بازگشت به فروشگاه <ArrowLeft className="h-3 w-3" />
            </Link>
          </div>

          <span className="badge badge-jade"><UserRound className="h-3 w-3" /> ورود همکاران</span>
          <h2 className="mt-3 font-display text-3xl">به اتاق فرمان خوش آمدی</h2>
          <p className="mt-1.5 text-[10px] leading-6 text-[var(--muted)]">ایمیل و رمز عبور حساب مدیریتی را وارد کن.</p>

          <form onSubmit={submit} className="mt-5 space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:p-5">
            <label className="block">
              <span className="mb-1.5 block text-[9px] font-semibold">ایمیل</span>
              <span className="relative block">
                <Mail className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  type="email"
                  className="field !pr-10"
                  placeholder="you@darolfonon.ir"
                  autoComplete="username"
                  dir="ltr"
                />
              </span>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[9px] font-semibold">رمز عبور</span>
              <span className="relative block">
                <KeyRound className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
                <input
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  type={show ? "text" : "password"}
                  className="field !pr-10 !pl-10"
                  placeholder="••••••••"
                  autoComplete="current-password"
                  dir="ltr"
                />
                <button type="button" onClick={() => setShow((v) => !v)} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" aria-label="نمایش رمز">
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
            </label>
            <button disabled={loading} className="btn btn-primary w-full disabled:opacity-60">
              {loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Lock className="h-4 w-4" />}
              ورود به پنل
            </button>
          </form>

          <div className="mt-4 rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface-soft)] p-3.5">
            <p className="flex items-center gap-1.5 text-[9px] font-bold text-[var(--ink-soft)]"><Sparkles className="h-3 w-3 text-[var(--gold)]" /> حساب‌های نمونه برای تست</p>
            <div className="mt-2 space-y-1.5">
              {demos.map((demo) => (
                <button key={demo.email} onClick={() => fill(demo)} className="flex w-full items-center justify-between gap-2 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-2 text-right transition-colors hover:border-[var(--gold)]">
                  <span>
                    <span className="block text-[9px] font-bold">{demo.role}</span>
                    <span className="mt-0.5 block text-[8px] text-[var(--muted)]" dir="ltr">{demo.email}</span>
                  </span>
                  <span className="rounded-full bg-[var(--jade-soft)] px-2 py-1 text-[7.5px] font-bold text-[var(--jade)]">پر کردن</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-[8.5px] text-[var(--muted)]">
            <Link href="/" className="flex items-center gap-1 hover:text-[var(--jade)]"><ArrowLeft className="h-3 w-3" /> بازگشت به فروشگاه</Link>
            <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3 text-[var(--gold)]" /> ورود رمزنگاری‌شده</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
