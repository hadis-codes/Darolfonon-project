"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ChartColumn,
  Bell,
  BookOpenCheck,
  Boxes,
  Calculator,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  Moon,
  Package,
  Search,
  ShieldCheck,
  Sun,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/brand/Logo";
import { useTheme } from "@/components/providers/ThemeProvider";
import type { SessionUser } from "@/lib/types";
import { cn, roleMap } from "@/lib/utils";

const navItems = [
  { href: "/admin", label: "داشبورد", icon: LayoutDashboard, roles: ["admin"] },
  { href: "/admin/orders", label: "سفارش‌ها", icon: Package, roles: ["admin"] },
  { href: "/admin/products", label: "محصولات و موجودی", icon: Boxes, roles: ["admin"] },
  { href: "/admin/accounting", label: "حسابداری و درآمد", icon: Calculator, roles: ["admin", "accountant"] },
  { href: "/admin/customers", label: "مشتریان", icon: Users, roles: ["admin"] },
  { href: "/admin/reviews", label: "نظرات و پاسخ‌ها", icon: MessageSquareQuote, roles: ["admin"] },
];

const titles: Record<string, { title: string; subtitle: string }> = {
  "/admin": { title: "داشبورد", subtitle: "نمای کلی فروشگاه در یک نگاه" },
  "/admin/orders": { title: "سفارش‌ها", subtitle: "مدیریت وضعیت پرداخت و ارسال" },
  "/admin/products": { title: "محصولات و موجودی", subtitle: "قیمت، موجودی و برچسب‌های محصولات" },
  "/admin/accounting": { title: "حسابداری و درآمد", subtitle: "درآمد، سود، تخفیف و صورت‌های مالی" },
  "/admin/customers": { title: "مشتریان", subtitle: "خریداران و سابقه‌ی سفارش" },
  "/admin/reviews": { title: "نظرات و پاسخ‌ها", subtitle: "تأیید، برجسته‌سازی و پاسخ فروشنده" },
};

export function AdminShell({ session, children }: { session: SessionUser; children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const items = navItems.filter((item) => item.roles.includes(session.role));
  const current = titles[pathname] ?? titles["/admin"];
  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  const logout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      toast.success("از پنل خارج شدی");
      router.replace("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
        <Logo light />
        <button onClick={() => setOpen(false)} className="text-white/50 lg:hidden" aria-label="بستن منو">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mx-3 mt-3 flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#dfbd70] text-[11px] font-extrabold text-[#10221d]">
          {session.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[10px] font-bold text-white/90">{session.name}</p>
          <p className="mt-0.5 text-[8px] text-[#dfbd70]">{roleMap[session.role]}</p>
        </div>
        <ShieldCheck className="h-3.5 w-3.5 text-[#dfbd70]" />
      </div>

      <nav className="flex-1 space-y-1 px-2.5 py-4">
        {items.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "group relative flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[10.5px] font-semibold transition-all",
                active ? "bg-[#dfbd70] text-[#10221d] shadow-lg" : "text-white/60 hover:bg-white/[0.06] hover:text-white"
              )}
            >
              <item.icon className={cn("h-4 w-4 shrink-0", active ? "text-[#10221d]" : "text-[#dfbd70]/70")} />
              <span className="flex-1">{item.label}</span>
              {active ? <span className="h-1.5 w-1.5 rounded-full bg-[#10221d]" /> : null}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-2.5">
        <Link href="/" className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[10px] font-semibold text-white/55 transition-colors hover:bg-white/[0.06] hover:text-white">
          <ExternalLink className="h-4 w-4 text-[#dfbd70]/70" /> مشاهده فروشگاه
        </Link>
        <button onClick={logout} disabled={loggingOut} className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-[10px] font-semibold text-white/55 transition-colors hover:bg-[#b44b68]/15 hover:text-[#f0a2b7] disabled:opacity-50">
          <LogOut className="h-4 w-4" /> خروج از حساب
        </button>
      </div>

      <p className="px-4 pb-4 text-[7px] leading-4 text-white/25">دارالفنون · پنل مدیریت · نسخه ۱۴۰۵</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-soft)]">
      <aside className="fixed inset-y-0 right-0 z-40 hidden w-[248px] overflow-y-auto bg-[#082b22] lg:block">{sidebar}</aside>

      <AnimatePresence>
        {open ? (
          <motion.div className="fixed inset-0 z-[130] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="absolute inset-0 bg-[#04100c]/60 backdrop-blur-sm" onClick={() => setOpen(false)} aria-label="بستن" />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="absolute inset-y-0 right-0 w-[84%] max-w-[300px] overflow-y-auto bg-[#082b22]"
            >
              {sidebar}
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="lg:mr-[248px]">
        <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--header)] backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3 px-3 py-3 sm:px-5">
            <div className="flex items-center gap-2">
              <button onClick={() => setOpen(true)} className="icon-btn lg:hidden" aria-label="باز کردن منو"><Menu className="h-5 w-5" /></button>
              <div>
                <h1 className="text-[13px] font-extrabold sm:text-sm">{current.title}</h1>
                <p className="mt-0.5 hidden text-[8.5px] text-[var(--muted)] sm:block">{current.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <div className="hidden h-8 w-44 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-2.5 text-[9px] text-[var(--muted)] md:flex">
                <Search className="h-3.5 w-3.5 text-[var(--gold)]" />
                <span>جستجو در پنل...</span>
              </div>
              <button onClick={toggle} className="icon-btn" aria-label="تغییر تم">
                {theme === "dark" ? <Sun className="h-[17px] w-[17px]" /> : <Moon className="h-[17px] w-[17px]" />}
              </button>
              <Link href="/admin/orders" className="icon-btn relative" aria-label="سفارش‌ها">
                <Bell className="h-[17px] w-[17px]" />
                <span className="absolute -left-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#b44b68]" />
              </Link>
              <Link href="/" className="hidden items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-[9px] font-semibold text-[var(--ink-soft)] sm:flex">
                فروشگاه <ArrowLeft className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </header>

        <main className="p-3 sm:p-5">{children}</main>

        <footer className="flex flex-col items-center justify-between gap-1 border-t border-[var(--line)] px-4 py-3 text-[8px] text-[var(--muted)] sm:flex-row">
          <span className="flex items-center gap-1"><BookOpenCheck className="h-3 w-3 text-[var(--gold)]" /> داشبورد دارالفنون · داده‌ها به‌صورت زنده از دیتابیس محلی خوانده می‌شوند</span>
          <span className="flex items-center gap-1"><ChartColumn className="h-3 w-3" /> آخرین به‌روزرسانی: همین حالا</span>
        </footer>
      </div>
    </div>
  );
}
