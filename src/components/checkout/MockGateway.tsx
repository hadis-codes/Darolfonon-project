"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CircleCheckBig,
  CreditCard,
  FingerprintPattern,
  LoaderCircle,
  Lock,
  Receipt,
  ShieldCheck,
  ShoppingBag,
  Timer,
  CircleX,
} from "lucide-react";
import { toast } from "sonner";
import { useStore } from "@/components/providers/StoreProvider";
import type { OrderView } from "@/lib/types";
import { cn, formatPrice } from "@/lib/utils";

export function MockGateway() {
  const searchParams = useSearchParams();
  const code = searchParams.get("code") ?? "";
  const router = useRouter();
  const { clearCart } = useStore();
  const [order, setOrder] = useState<OrderView | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<"success" | "cancel" | null>(null);
  const [outcome, setOutcome] = useState<"success" | "cancel" | null>(null);

  useEffect(() => {
    if (!code) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional sync with browser-only state
      setLoading(false);
      setError("کد سفارش پیدا نشد");
      return;
    }
    let active = true;
    (async () => {
      try {
        const response = await fetch(`/api/orders/${encodeURIComponent(code)}`, { cache: "no-store" });
        const data = (await response.json()) as { order?: OrderView; error?: string };
        if (!active) return;
        if (!response.ok || !data.order) throw new Error(data.error ?? "سفارش پیدا نشد");
        setOrder(data.order);
        if (data.order.paymentStatus === "paid") setOutcome("success");
        if (data.order.status === "canceled") setOutcome("cancel");
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : "سفارش پیدا نشد");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [code]);

  const pay = useCallback(
    async (result: "success" | "cancel") => {
      if (!order) return;
      setBusy(result);
      try {
        const response = await fetch(`/api/orders/${order.code}/pay`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ result }),
        });
        const data = (await response.json()) as { order?: OrderView; error?: string };
        if (!response.ok || !data.order) throw new Error(data.error ?? "پرداخت انجام نشد");
        if (result === "success") {
          clearCart();
          toast.success("پرداخت با موفقیت انجام شد", { description: `شماره پیگیری: ${data.order.paymentRef}` });
          router.replace(`/order/${data.order.code}?paid=1`);
        } else {
          toast("پرداخت لغو شد", { description: "می‌توانی از صفحه‌ی سفارش دوباره تلاش کنی." });
          setOutcome("cancel");
          setOrder(data.order);
        }
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "پرداخت انجام نشد");
      } finally {
        setBusy(null);
      }
    },
    [order, clearCart, router]
  );

  if (loading) {
    return (
      <div className="container-page grid min-h-[60vh] place-items-center py-16">
        <div className="flex flex-col items-center gap-3 text-[var(--muted)]">
          <LoaderCircle className="h-6 w-6 animate-spin text-[var(--gold)]" />
          <p className="text-[11px]">در حال اتصال به درگاه پرداخت...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <CircleX className="h-10 w-10 text-[#b44b68]" />
        <h1 className="mt-4 font-display text-3xl">سفارش پیدا نشد</h1>
        <p className="mt-2 text-[11px] text-[var(--muted)]">{error ?? "لینک پرداخت معتبر نیست."}</p>
        <Link href="/shop" className="btn btn-primary mt-5">بازگشت به فروشگاه</Link>
      </div>
    );
  }

  if (outcome) {
    const success = outcome === "success";
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
        <span className={cn("grid h-20 w-20 place-items-center rounded-full", success ? "bg-[var(--jade-soft)] text-[var(--jade)]" : "bg-[#fbe9ed] text-[#b44b68] dark:bg-[#351b23]")}>
          {success ? <CircleCheckBig className="h-9 w-9" /> : <CircleX className="h-9 w-9" />}
        </span>
        <h1 className="mt-5 font-display text-3xl">{success ? "پرداخت قبلاً انجام شده" : "پرداخت این سفارش لغو شده"}</h1>
        <p className="mt-2 max-w-sm text-[11px] leading-6 text-[var(--muted)]">
          {success ? "این سفارش پرداخت‌شده است و در حال آماده‌سازی است." : "برای تکمیل خرید، از صفحه‌ی سفارش دوباره تلاش کن."}
        </p>
        <div className="mt-5 flex gap-2">
          <Link href={`/order/${order.code}`} className="btn btn-primary">
            <Receipt className="h-4 w-4" /> دیدن رسید سفارش
          </Link>
          <Link href="/shop" className="btn btn-outline">ادامه خرید</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-8 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <div className="grid overflow-hidden rounded-[1.8rem] border border-[var(--line)] bg-[var(--surface)] shadow-[0_30px_80px_-40px_rgba(10,50,40,.5)] md:grid-cols-[0.85fr_1.15fr]">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#0a352a] via-[#0d4638] to-[#1b634f] p-6 text-[#f4f0e2]">
            <div className="pointer-events-none absolute inset-0">
              <div className="hero-grid absolute inset-0 opacity-20" />
              <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full border border-white/10" />
              <div className="absolute -bottom-20 right-0 h-56 w-56 rounded-full border border-white/10" />
            </div>
            <div className="relative">
              <span className="flex items-center gap-2 text-[10px] font-bold tracking-widest text-[#dfbd70]">
                <Lock className="h-3.5 w-3.5" /> درگاه پرداخت امن
              </span>
              <h1 className="mt-3 font-display text-3xl leading-tight">دارالفنون</h1>
              <p className="mt-2 text-[10px] leading-5 text-white/55">
                پرداخت این سفارش در محیط آزمایشی انجام می‌شود؛ هیچ مبلغی از حساب واقعی تو کم نمی‌شود.
              </p>

              <div className="mt-8 rounded-2xl border border-white/12 bg-white/[0.06] p-4 backdrop-blur">
                <p className="text-[8.5px] text-white/50">مبلغ قابل پرداخت</p>
                <p className="mt-1 font-display text-3xl text-[#f6e7bd]">
                  {formatPrice(order.total)}
                  <span className="mr-1 text-xs">تومان</span>
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-[8.5px] text-white/55">
                  <span>سفارش {order.code}</span>
                  <span>{order.items.length.toLocaleString("fa-IR")} قلم</span>
                </div>
              </div>

              <ul className="mt-5 space-y-2.5 text-[9px] text-white/55">
                <li className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-[#dfbd70]" /> اتصال رمزنگاری‌شده آزمایشی</li>
                <li className="flex items-center gap-2"><Timer className="h-3.5 w-3.5 text-[#dfbd70]" /> این صفحه تا ۱۵ دقیقه معتبر است</li>
                <li className="flex items-center gap-2"><ShoppingBag className="h-3.5 w-3.5 text-[#dfbd70]" /> پشتیبانی سفارش: ۰۲۱-۶۶۴۰۱۲۳۴</li>
              </ul>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[9px] font-bold text-[var(--gold)]">پذیرنده</p>
                <p className="mt-0.5 text-[13px] font-extrabold">فروشگاه دارالفنون</p>
              </div>
              <span className="rounded-full bg-[var(--gold-soft)] px-2.5 py-1 text-[7.5px] font-bold text-[#7b5a20] dark:text-[#e8c97d]">محیط آزمایشی</span>
            </div>

            <div className="mt-4 space-y-2 rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-4 text-[9.5px]">
              <div className="flex items-center justify-between"><span className="text-[var(--muted)]">شماره سفارش</span><span className="font-bold" dir="ltr">{order.code}</span></div>
              <div className="flex items-center justify-between"><span className="text-[var(--muted)]">گیرنده</span><span className="font-bold">{order.customerName}</span></div>
              <div className="flex items-center justify-between"><span className="text-[var(--muted)]">جمع کالاها</span><span>{formatPrice(order.subtotal)} تومان</span></div>
              <div className="flex items-center justify-between"><span className="text-[var(--muted)]">ارسال</span><span>{order.shippingCost === 0 ? "رایگان" : `${formatPrice(order.shippingCost)} تومان`}</span></div>
              {order.discount > 0 ? <div className="flex items-center justify-between text-[#a53b58] dark:text-[#eb9cb2]"><span>تخفیف {order.couponCode}</span><span>− {formatPrice(order.discount)} تومان</span></div> : null}
              <div className="flex items-center justify-between border-t border-dashed border-[var(--line)] pt-2.5 text-[11px] font-extrabold"><span>مبلغ نهایی</span><span>{formatPrice(order.total)} تومان</span></div>
            </div>

            <div className="mt-4 rounded-2xl border border-[var(--line)] p-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[10px] font-bold"><CreditCard className="h-4 w-4 text-[var(--gold)]" /> کارت آزمایشی</span>
                <span className="text-[8px] text-[var(--muted)]">۶۰۳۷ **** **** ۱۴۰۵</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-[8.5px]">
                <span className="rounded-lg bg-[var(--bg-soft)] px-2.5 py-2 text-[var(--muted)]">CVV2: ۱۴۰۵</span>
                <span className="rounded-lg bg-[var(--bg-soft)] px-2.5 py-2 text-[var(--muted)]">انقضا: ۱۲/۰۸</span>
              </div>
              <p className="mt-3 flex items-start gap-1.5 text-[8px] leading-4 text-[var(--muted)]">
                <FingerprintPattern className="mt-0.5 h-3 w-3 shrink-0 text-[var(--gold)]" />
                برای شبیه‌سازی نتیجه، یکی از دکمه‌های زیر را انتخاب کن. در حالت واقعی، رمز پویا و تأیید بانک انجام می‌شد.
              </p>
            </div>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button onClick={() => pay("success")} disabled={busy !== null} className="btn btn-primary flex-1 !py-3 disabled:opacity-60">
                {busy === "success" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                پرداخت موفق
              </button>
              <button onClick={() => pay("cancel")} disabled={busy !== null} className="btn btn-outline flex-1 !py-3 !border-[#d58a9e] !text-[#a53b58] disabled:opacity-60 dark:!text-[#eb9cb2]">
                {busy === "cancel" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <CircleX className="h-4 w-4" />}
                انصراف از پرداخت
              </button>
            </div>

            <Link href="/checkout" className="mt-3 flex items-center justify-center gap-1 text-[9px] font-semibold text-[var(--muted)] hover:text-[var(--jade)]">
              بازگشت به سبد و ویرایش سفارش <ArrowLeft className="h-3 w-3" />
            </Link>
          </div>
        </div>

        <p className="mt-3 text-center text-[8px] text-[var(--muted)]">
          این درگاه شبیه‌سازی‌شده است و برای نمایش کامل جریان خرید طراحی شده. هیچ تراکنش بانکی واقعی انجام نمی‌شود.
        </p>
      </div>
    </div>
  );
}
