import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CircleCheckBig,
  ChevronLeft,
  CircleDollarSign,
  Clock3,
  Copy,
  CreditCard,
  MapPin,
  Package,
  Phone,
  Receipt,
  Sparkles,
  Truck,
  CircleX,
} from "lucide-react";
import { ProductArt } from "@/components/brand/ProductArt";
import { prisma } from "@/lib/db";
import { getOrderByCode, orderToView } from "@/lib/orders";
import { cn, formatDate, formatPrice, orderStatusMap, paymentStatusMap, shippingMethods } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const { code } = await params;
  return { title: `رسید سفارش ${code}`, robots: { index: false, follow: false } };
}

const steps = [
  { key: "pending", label: "ثبت سفارش" },
  { key: "paid", label: "پرداخت" },
  { key: "processing", label: "آماده‌سازی" },
  { key: "shipped", label: "ارسال" },
  { key: "delivered", label: "تحویل" },
];

export default async function OrderPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const order = await getOrderByCode(code);
  if (!order) notFound();
  const view = orderToView(order);
  const productIds = order.items.map((item) => item.productId).filter(Boolean) as string[];
  const products = productIds.length
    ? await prisma.product.findMany({ where: { id: { in: productIds } }, select: { id: true, type: true } })
    : [];
  const typeById = new Map(products.map((product) => [product.id, product.type]));
  const status = orderStatusMap[order.status] ?? orderStatusMap.pending;
  const shipping = shippingMethods.find((method) => method.id === order.shippingMethod);
  const isPaid = order.paymentStatus === "paid";
  const isCanceled = order.status === "canceled";
  const currentStep = isCanceled ? -1 : status.step;

  return (
    <div className="pb-12">
      <section className={cn("relative overflow-hidden text-white", isPaid ? "bg-gradient-to-br from-[#082f25] via-[#0d4638] to-[#1b634f]" : isCanceled ? "bg-gradient-to-br from-[#3b1620] via-[#5e2231] to-[#8b3a4f]" : "bg-gradient-to-br from-[#3a2f18] via-[#5b4721] to-[#80652f]")}>
        <div className="pointer-events-none absolute inset-0">
          <div className="hero-grid absolute inset-0 opacity-20" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-28 left-[10%] h-80 w-80 rounded-full border border-white/10" />
        </div>
        <div className="container-page relative py-8 sm:py-12">
          <nav className="flex items-center gap-1.5 text-[8.5px] text-white/45">
            <Link href="/" className="hover:text-white">خانه</Link>
            <ChevronLeft className="h-3 w-3" />
            <Link href="/track" className="hover:text-white">پیگیری سفارش</Link>
            <ChevronLeft className="h-3 w-3" />
            <span className="text-white/80" dir="ltr">{order.code}</span>
          </nav>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 backdrop-blur">
                {isPaid ? <CircleCheckBig className="h-6 w-6 text-[#dfbd70]" /> : isCanceled ? <CircleX className="h-6 w-6 text-[#f0a2b7]" /> : <Clock3 className="h-6 w-6 text-[#f3d69a]" />}
              </span>
              <div>
                <h1 className="font-display text-2xl leading-tight sm:text-3xl">
                  {isPaid ? "سفارشت با موفقیت ثبت شد" : isCanceled ? "این سفارش لغو شده است" : "سفارش در انتظار پرداخت است"}
                </h1>
                <p className="mt-1.5 text-[10px] leading-5 text-white/60">
                  {isPaid
                    ? "رسید سفارش برایت ثبت شد. وضعیت را می‌توانی از همین صفحه یا صفحه‌ی پیگیری دنبال کنی."
                    : isCanceled
                    ? "پرداخت این سفارش لغو شده. اگر مایل بودی، می‌توانی سفارش تازه‌ای ثبت کنی."
                    : "برای تکمیل خرید، مبلغ سفارش را از درگاه آزمایشی پرداخت کن."}
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <span className="rounded-full bg-white/10 px-3 py-1.5 text-[9px] font-bold" dir="ltr">{order.code}</span>
              <span className="rounded-full bg-white/10 px-3 py-1.5 text-[9px]">{formatDate(order.createdAt, true)}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page -mt-4 relative">
        <div className="surface overflow-hidden rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] px-4 py-3">
            <span className={cn("flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-bold", isPaid ? "bg-[var(--jade-soft)] text-[var(--jade)]" : isCanceled ? "bg-[#fbe9ed] text-[#a53b58] dark:bg-[#351b23] dark:text-[#eb9cb2]" : "bg-[var(--gold-soft)] text-[#7b5a20] dark:text-[#e8c97d]")}>
              <span className="h-1.5 w-1.5 rounded-full bg-current" /> {status.label}
            </span>
            <span className="text-[9px] text-[var(--muted)]">
              وضعیت پرداخت: <b className="text-[var(--ink-soft)]">{paymentStatusMap[order.paymentStatus] ?? order.paymentStatus}</b>
            </span>
          </div>

          <div className="px-4 py-5">
            <div className="relative flex items-start justify-between">
              <div className="absolute inset-x-[7%] top-4 h-0.5 bg-[var(--line)]" />
              <div
                className="absolute right-[7%] top-4 h-0.5 bg-[var(--jade)] transition-all"
                style={{ width: `${currentStep < 0 ? 0 : (currentStep / (steps.length - 1)) * 86}%` }}
              />
              {steps.map((step, index) => {
                const done = currentStep >= index && !isCanceled;
                const active = currentStep === index && !isCanceled;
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
            {isCanceled ? (
              <p className="mt-4 rounded-lg bg-[#fbe9ed] px-3 py-2 text-[9px] text-[#a53b58] dark:bg-[#351b23] dark:text-[#eb9cb2]">
                این سفارش در وضعیت لغو‌شده است. در صورت کسر مبلغ، تا ۷۲ ساعت کاری بازگشت داده می‌شود.
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-4 grid items-start gap-4 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="space-y-4">
            <section className="surface overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
                <h2 className="flex items-center gap-1.5 text-[11px] font-extrabold"><Package className="h-4 w-4 text-[var(--gold)]" /> اقلام سفارش</h2>
                <span className="text-[8.5px] text-[var(--muted)]">{order.items.length.toLocaleString("fa-IR")} قلم</span>
              </div>
              <div className="divide-y divide-[var(--line)]">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 px-4 py-3">
                    <Link href={`/product/${item.slug}`} className="h-16 w-12 shrink-0 overflow-hidden rounded-md">
                      <ProductArt product={{ ...item, type: typeById.get(item.productId ?? "") ?? "book" }} />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link href={`/product/${item.slug}`} className="line-clamp-2 text-[10px] font-bold leading-5 hover:text-[var(--jade)]">{item.name}</Link>
                      <p className="mt-1 text-[8px] text-[var(--muted)]">{item.quantity.toLocaleString("fa-IR")} عدد × {formatPrice(item.price)} تومان</p>
                    </div>
                    <span className="shrink-0 text-[10px] font-extrabold">{formatPrice(item.price * item.quantity)} <span className="text-[7px] font-normal text-[var(--muted)]">تومان</span></span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 border-t border-[var(--line)] bg-[var(--surface-soft)] px-4 py-3 text-[9.5px]">
                <div className="flex items-center justify-between text-[var(--muted)]"><span>جمع کالاها</span><span className="font-semibold text-[var(--ink-soft)]">{formatPrice(order.subtotal)} تومان</span></div>
                <div className="flex items-center justify-between text-[var(--muted)]"><span>هزینه ارسال ({shipping?.title ?? "پست"})</span><span className="font-semibold text-[var(--ink-soft)]">{order.shippingCost === 0 ? "رایگان" : `${formatPrice(order.shippingCost)} تومان`}</span></div>
                {order.discount > 0 ? <div className="flex items-center justify-between text-[var(--muted)]"><span>تخفیف {order.couponCode}</span><span className="font-semibold text-[#a53b58] dark:text-[#eb9cb2]">− {formatPrice(order.discount)} تومان</span></div> : null}
                <div className="flex items-center justify-between border-t border-dashed border-[var(--line)] pt-2.5"><span className="text-[11px] font-bold">مبلغ کل</span><span className="text-sm font-extrabold">{formatPrice(order.total)} <span className="text-[8px] font-medium text-[var(--muted)]">تومان</span></span></div>
              </div>
            </section>

            <section className="surface rounded-2xl p-4">
              <h2 className="flex items-center gap-1.5 border-b border-[var(--line)] pb-3 text-[11px] font-extrabold"><MapPin className="h-4 w-4 text-[var(--gold)]" /> اطلاعات ارسال</h2>
              <dl className="mt-3 grid gap-2.5 text-[9.5px] sm:grid-cols-2">
                <Info label="گیرنده" value={order.customerName} />
                <Info label="موبایل" value={order.phone} ltr />
                <Info label="استان / شهر" value={`${order.province} / ${order.city}`} />
                <Info label="کد پستی" value={order.postalCode || "—"} ltr />
                <div className="sm:col-span-2"><Info label="نشانی" value={order.address} /></div>
                {order.note ? <div className="sm:col-span-2"><Info label="یادداشت سفارش" value={order.note} /></div> : null}
              </dl>
            </section>
          </div>

          <aside className="space-y-3">
            <section className="surface rounded-2xl p-4">
              <h2 className="flex items-center gap-1.5 text-[11px] font-extrabold"><Receipt className="h-4 w-4 text-[var(--gold)]" /> اطلاعات پرداخت</h2>
              <dl className="mt-3 space-y-2.5 text-[9.5px]">
                <Info label="شماره سفارش" value={order.code} ltr />
                <Info label="روش پرداخت" value="درگاه آزمایشی دارالفنون" />
                <Info label="شماره پیگیری" value={order.paymentRef || "در انتظار پرداخت"} ltr />
                <Info label="تاریخ ثبت" value={formatDate(order.createdAt, true)} />
              </dl>
              {!isPaid && !isCanceled ? (
                <Link href={`/payment/mock?code=${order.code}`} className="btn btn-primary mt-4 w-full !py-2.5 !text-[10px]">
                  <CreditCard className="h-4 w-4" /> پرداخت سفارش
                </Link>
              ) : null}
              {isCanceled ? (
                <Link href="/checkout" className="btn btn-primary mt-4 w-full !py-2.5 !text-[10px]">
                  ثبت سفارش تازه
                </Link>
              ) : null}
            </section>

            <section className="rounded-2xl bg-[#0d3f32] p-4 text-[#f4efdf]">
              <p className="flex items-center gap-1.5 text-[9px] font-bold text-[#dfbd70]"><Sparkles className="h-3.5 w-3.5" /> پشتیبانی دارالفنون</p>
              <p className="mt-2 text-[9px] leading-5 text-white/60">اگر سؤالی درباره‌ی سفارش داری، با شماره سفارش تماس بگیر یا از صفحه‌ی پیگیری وضعیت را ببین.</p>
              <div className="mt-3 space-y-2 text-[9px]">
                <a href="tel:+982166401234" className="flex items-center gap-2 text-white/80 hover:text-[#dfbd70]"><Phone className="h-3.5 w-3.5 text-[#dfbd70]" /> ۰۲۱-۶۶۴۰۱۲۳۴</a>
                <Link href="/track" className="flex items-center gap-2 text-white/80 hover:text-[#dfbd70]"><Truck className="h-3.5 w-3.5 text-[#dfbd70]" /> پیگیری وضعیت سفارش</Link>
              </div>
            </section>

            <section className="surface rounded-2xl p-4">
              <p className="flex items-center gap-1.5 text-[9px] font-bold text-[var(--jade)]"><CircleDollarSign className="h-3.5 w-3.5" /> خیالت راحت باشد</p>
              <p className="mt-1.5 text-[8.5px] leading-5 text-[var(--muted)]">بازگشت کالا تا ۷ روز، بسته‌بندی ایمن و پشتیبانی تلفنی در ساعات کاری فروشگاه.</p>
              <Link href="/about#returns" className="mt-2 inline-flex items-center gap-1 text-[8.5px] font-bold text-[var(--jade)]">شرایط بازگشت <ArrowLeft className="h-3 w-3" /></Link>
            </section>
          </aside>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-3 sm:flex-row">
          <p className="flex items-center gap-1.5 text-[9px] text-[var(--muted)]"><Copy className="h-3.5 w-3.5 text-[var(--gold)]" /> کد سفارش را برای پیگیری نگه دار: <b className="text-[var(--ink-soft)]" dir="ltr">{view.code}</b></p>
          <div className="flex gap-2">
            <Link href="/shop" className="btn btn-outline !py-2 !text-[9px]">ادامه خرید</Link>
            <Link href="/track" className="btn btn-primary !py-2 !text-[9px]">پیگیری سفارش‌ها</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function Info({ label, value, ltr }: { label: string; value: string; ltr?: boolean }) {
  return (
    <div>
      <dt className="text-[8px] text-[var(--muted)]">{label}</dt>
      <dd className={cn("mt-0.5 font-semibold text-[var(--ink-soft)]", ltr && "text-right")} dir={ltr ? "ltr" : undefined}>{value}</dd>
    </div>
  );
}
