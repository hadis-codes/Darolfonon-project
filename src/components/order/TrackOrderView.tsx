"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CircleDollarSign,
  Clock3,
  Copy,
  LoaderCircle,
  MapPin,
  Package,
  Search,
  Truck,
  CircleX,
} from "lucide-react";
import { toast } from "sonner";
import type { OrderView } from "@/lib/types";
import { cn, formatDate, formatPrice, orderStatusMap, paymentStatusMap, shippingMethods } from "@/lib/utils";

const steps = [
  { key: "pending", label: "ثبت سفارش" },
  { key: "paid", label: "پرداخت" },
  { key: "processing", label: "آماده‌سازی" },
  { key: "shipped", label: "ارسال" },
  { key: "delivered", label: "تحویل" },
];

export function TrackOrderView() {
  const searchParams = useSearchParams();
  const [code, setCode] = useState(searchParams.get("code") ?? "");
  const [order, setOrder] = useState<OrderView | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const lookup = useCallback(async (value: string) => {
    const trimmed = value.trim().toUpperCase();
    if (!trimmed) {
      setError("کد سفارش را وارد کن");
      setOrder(null);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/orders/${encodeURIComponent(trimmed)}`, { cache: "no-store" });
      const data = (await response.json()) as { order?: OrderView; error?: string };
      if (!response.ok || !data.order) throw new Error(data.error ?? "سفارشی با این کد پیدا نشد");
      setOrder(data.order);
    } catch (err) {
      setOrder(null);
      setError(err instanceof Error ? err.message : "سفارشی با این کد پیدا نشد");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const initial = searchParams.get("code");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional sync with browser-only state
    if (initial) lookup(initial);
  }, [searchParams, lookup]);

  const status = order ? orderStatusMap[order.status] ?? orderStatusMap.pending : null;
  const currentStep = order ? (order.status === "canceled" ? -1 : status?.step ?? 0) : 0;
  const shipping = order ? shippingMethods.find((method) => method.id === order.shippingMethod) : null;

  const copyCode = async () => {
    if (!order) return;
    try {
      await navigator.clipboard.writeText(order.code);
      toast.success("کد سفارش کپی شد");
    } catch {
      toast.error("کپی ممکن نشد");
    }
  };

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0a2e25] via-[#0d4638] to-[#1b634f] text-[#f4f0e2]">
        <div className="pointer-events-none absolute inset-0">
          <div className="hero-grid absolute inset-0 opacity-20" />
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-[#c4933b]/10 blur-3xl" />
          <div className="absolute -right-16 bottom-0 h-72 w-72 rounded-full border border-white/10" />
        </div>
        <div className="container-page relative py-10 sm:py-14">
          <span className="badge border border-white/15 bg-white/10 text-[#efd99f]"><Truck className="h-3 w-3" /> پیگیری سفارش</span>
          <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">سفارشت کجاست؟</h1>
          <p className="mt-2 max-w-xl text-[11px] leading-6 text-white/60">
            کد سفارش را وارد کن تا آخرین وضعیت پرداخت، آماده‌سازی و ارسال را ببینی. کد در رسید سفارش یا پیام تأیید ثبت شده است.
          </p>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              lookup(code);
            }}
            className="mt-5 flex w-full max-w-xl items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] p-1.5 backdrop-blur-md"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-[#dfbd70]">
              <Search className="h-4 w-4" />
            </span>
            <input
              value={code}
              onChange={(event) => setCode(event.target.value)}
              placeholder="مثلاً DF-1454"
              className="min-w-0 flex-1 bg-transparent px-1 text-[11px] font-medium text-white outline-none placeholder:text-white/40"
              dir="ltr"
              aria-label="کد سفارش"
            />
            <button disabled={loading} className="btn btn-gold shrink-0 !px-4 !py-2 !text-[10px] disabled:opacity-60">
              {loading ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> : "پیگیری"}
            </button>
          </form>
          <p className="mt-2 text-[8px] text-white/40">کد نمونه برای تست: DF-1454 یا DF-1451</p>
        </div>
      </section>

      <div className="container-page py-6 sm:py-8">
        {error ? (
          <div className="mx-auto flex max-w-lg flex-col items-center rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface-soft)] px-5 py-12 text-center">
            <CircleX className="h-9 w-9 text-[#b44b68]" />
            <p className="mt-3 text-sm font-bold">{error}</p>
            <p className="mt-1 text-[10px] text-[var(--muted)]">کد را بررسی کن یا با پشتیبانی دارالفنون تماس بگیر.</p>
            <Link href="/about#contact" className="btn btn-outline mt-4 !py-2 !text-[9px]">تماس با پشتیبانی</Link>
          </div>
        ) : null}

        {!order && !error && !loading ? (
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { icon: Search, title: "کد سفارش را پیدا کن", text: "کد در رسید سفارش و پیام تأیید ثبت شده است." },
              { icon: Clock3, title: "وضعیت لحظه‌ای", text: "از پرداخت تا تحویل، وضعیت به‌روز نمایش داده می‌شود." },
              { icon: MapPin, title: "اطلاعات ارسال", text: "مقصد و روش ارسال سفارش را ببین و مطمئن شو." },
            ].map((item) => (
              <div key={item.title} className="surface rounded-2xl p-4">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--jade-soft)] text-[var(--jade)]"><item.icon className="h-4 w-4" /></span>
                <p className="mt-3 text-[11px] font-extrabold">{item.title}</p>
                <p className="mt-1 text-[9px] leading-5 text-[var(--muted)]">{item.text}</p>
              </div>
            ))}
          </div>
        ) : null}

        {order && status ? (
          <div className="grid items-start gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="surface overflow-hidden rounded-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-3">
                <div>
                  <p className="text-[8.5px] text-[var(--muted)]">سفارش</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[12px] font-extrabold" dir="ltr">{order.code}
                    <button onClick={copyCode} aria-label="کپی کد" className="text-[var(--muted)] hover:text-[var(--jade)]"><Copy className="h-3 w-3" /></button>
                  </p>
                </div>
                <span className={cn("rounded-full px-2.5 py-1 text-[9px] font-bold", order.status === "canceled" ? "bg-[#fbe9ed] text-[#a53b58] dark:bg-[#351b23] dark:text-[#eb9cb2]" : "bg-[var(--jade-soft)] text-[var(--jade)]")}>
                  {status.label}
                </span>
              </div>

              <div className="px-4 py-5">
                <div className="relative flex items-start justify-between">
                  <div className="absolute inset-x-[7%] top-4 h-0.5 bg-[var(--line)]" />
                  <div className="absolute right-[7%] top-4 h-0.5 bg-[var(--jade)]" style={{ width: `${currentStep < 0 ? 0 : (currentStep / (steps.length - 1)) * 86}%` }} />
                  {steps.map((step, index) => {
                    const done = currentStep >= index && order.status !== "canceled";
                    const active = currentStep === index && order.status !== "canceled";
                    return (
                      <div key={step.key} className="relative z-10 flex w-1/5 flex-col items-center text-center">
                        <span className={cn("grid h-8 w-8 place-items-center rounded-full border-2 text-[9px] font-bold", done ? "border-[var(--jade)] bg-[var(--jade)] text-white" : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]", active && "ring-4 ring-[var(--jade-soft)]")}>
                          {done ? <Check className="h-3.5 w-3.5" /> : (index + 1).toLocaleString("fa-IR")}
                        </span>
                        <span className={cn("mt-1.5 text-[8px] font-semibold", done ? "text-[var(--jade)]" : "text-[var(--muted)]")}>{step.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-3 border-t border-[var(--line)] px-4 py-4 sm:grid-cols-2">
                <Row icon={MapPin} label="مقصد" value={`${order.province} / ${order.city}`} />
                <Row icon={Truck} label="روش ارسال" value={shipping?.title ?? "پست پیشتاز"} />
                <Row icon={Package} label="تعداد اقلام" value={`${order.items.reduce((sum, item) => sum + item.quantity, 0).toLocaleString("fa-IR")} عدد`} />
                <Row icon={CircleDollarSign} label="مبلغ سفارش" value={`${formatPrice(order.total)} تومان`} />
                <Row icon={Clock3} label="تاریخ ثبت" value={formatDate(order.createdAt, true)} />
                <Row icon={Check} label="وضعیت پرداخت" value={paymentStatusMap[order.paymentStatus] ?? order.paymentStatus} />
              </div>

              <div className="flex flex-col gap-2 border-t border-[var(--line)] bg-[var(--surface-soft)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[8.5px] text-[var(--muted)]">برای دیدن اقلام و رسید کامل، صفحه‌ی سفارش را باز کن.</p>
                <Link href={`/order/${order.code}`} className="btn btn-primary !py-2 !text-[9px]">
                  دیدن رسید سفارش <ArrowLeft className="h-3 w-3" />
                </Link>
              </div>
            </div>

            <aside className="space-y-3">
              <div className="surface rounded-2xl p-4">
                <p className="text-[10px] font-extrabold">اقلام این سفارش</p>
                <div className="mt-2.5 space-y-2">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-2 rounded-lg bg-[var(--surface-soft)] px-2.5 py-2">
                      <span className="line-clamp-1 text-[9px] font-semibold">{item.name}</span>
                      <span className="shrink-0 text-[8px] text-[var(--muted)]">× {item.quantity.toLocaleString("fa-IR")}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl bg-[#0d3f32] p-4 text-[#f4efdf]">
                <p className="text-[9px] font-bold text-[#dfbd70]">سؤالی داری؟</p>
                <p className="mt-1.5 text-[8.5px] leading-5 text-white/55">تیم پشتیبانی دارالفنون، شنبه تا پنجشنبه از ۹ تا ۲۰ پاسخ می‌دهد.</p>
                <a href="tel:+982166401234" className="mt-2 inline-flex items-center gap-1 text-[9px] font-bold text-[#dfbd70]">۰۲۱-۶۶۴۰۱۲۳۴ <ArrowLeft className="h-3 w-3" /></a>
              </div>
            </aside>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Row({ icon: Icon, label, value }: { icon: typeof MapPin; label: string; value: string }) {
  return (
    <div className="flex items-start gap-2">
      <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--gold)]" />
      <div>
        <p className="text-[8px] text-[var(--muted)]">{label}</p>
        <p className="mt-0.5 text-[9.5px] font-semibold text-[var(--ink-soft)]">{value}</p>
      </div>
    </div>
  );
}
