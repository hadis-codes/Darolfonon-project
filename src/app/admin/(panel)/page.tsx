import Link from "next/link";
import {
  TriangleExclamationPoint,
  ArrowLeft,
  BadgeDollarSign,
  Boxes,
  CalendarDays,
  CircleDollarSign,
  Clock3,
  MessageSquareQuote,
  Package,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { requireSession } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { cn, formatDate, formatNumber, formatPrice, orderStatusMap, paymentStatusMap } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  await requireSession(["admin"]);

  const [orders, products, reviews, logs, users] = await Promise.all([
    prisma.order.findMany({ include: { items: true }, orderBy: { createdAt: "desc" } }),
    prisma.product.findMany({ orderBy: { soldCount: "desc" } }),
    prisma.review.findMany({ orderBy: { createdAt: "desc" }, take: 4, include: { replies: true } }),
    prisma.activityLog.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
    prisma.user.count(),
  ]);

  const paidOrders = orders.filter((order) => order.paymentStatus === "paid");
  const revenue = paidOrders.reduce((sum, order) => sum + order.total, 0);
  const cost = paidOrders.reduce((sum, order) => sum + order.items.reduce((itemSum, item) => itemSum + item.cost * item.quantity, 0), 0);
  const profit = revenue - cost;
  const averageOrder = paidOrders.length ? Math.round(revenue / paidOrders.length) : 0;
  const openOrders = orders.filter((order) => ["pending", "processing", "shipped"].includes(order.status)).length;
  const lowStock = products.filter((product) => product.stock <= 5);
  const stockValue = products.reduce((sum, product) => sum + product.price * product.stock, 0);

  const now = new Date();
  const months = Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
    const next = new Date(now.getFullYear(), now.getMonth() - (5 - index) + 1, 1);
    const monthOrders = paidOrders.filter((order) => order.createdAt >= date && order.createdAt < next);
    return {
      label: new Intl.DateTimeFormat("fa-IR", { month: "short" }).format(date),
      value: monthOrders.reduce((sum, order) => sum + order.total, 0),
      count: monthOrders.length,
    };
  });
  const maxMonth = Math.max(1, ...months.map((month) => month.value));

  const stats = [
    { icon: CircleDollarSign, label: "درآمد پرداخت‌شده", value: `${formatPrice(revenue)} تومان`, hint: `${formatNumber(paidOrders.length)} سفارش موفق`, tone: "jade" },
    { icon: TrendingUp, label: "سود تخمینی", value: `${formatPrice(profit)} تومان`, hint: "پس از کسر بهای تمام‌شده", tone: "gold" },
    { icon: Package, label: "سفارش‌های باز", value: formatNumber(openOrders), hint: `${formatNumber(orders.length)} سفارش ثبت‌شده`, tone: "navy" },
    { icon: ShoppingBag, label: "میانگین سبد", value: `${formatPrice(averageOrder)} تومان`, hint: "بر پایه سفارش‌های پرداخت‌شده", tone: "rose" },
  ];

  return (
    <div className="space-y-4">
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#082f25] via-[#0d4638] to-[#1b634f] px-4 py-5 text-[#f4f0e2] sm:px-6 sm:py-6">
        <div className="pointer-events-none absolute inset-0">
          <div className="hero-grid absolute inset-0 opacity-20" />
          <div className="absolute -left-16 -top-20 h-56 w-56 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 right-[18%] h-64 w-64 rounded-full border border-white/10" />
        </div>
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[8.5px] font-bold text-[#dfbd70]"><Sparkles className="h-3 w-3" /> نمای زنده‌ی فروشگاه</span>
            <h2 className="mt-2 font-display text-2xl leading-tight sm:text-3xl">امروز چه خبر است؟</h2>
            <p className="mt-1.5 text-[9.5px] leading-5 text-white/55">
              {formatNumber(openOrders)} سفارش در جریان · {formatNumber(lowStock.length)} محصول با موجودی کم · {formatNumber(reviews.length)} نظر تازه
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/orders" className="btn btn-gold !py-2 !text-[9px]">مدیریت سفارش‌ها <ArrowLeft className="h-3 w-3" /></Link>
            <Link href="/admin/products" className="rounded-full border border-white/15 px-3.5 py-2 text-[9px] font-bold text-white/75 transition-colors hover:border-[#dfbd70]/60 hover:text-white">موجودی‌ها</Link>
          </div>
        </div>
      </section>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="surface rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <span className={cn("grid h-9 w-9 place-items-center rounded-xl", stat.tone === "jade" && "bg-[var(--jade-soft)] text-[var(--jade)]", stat.tone === "gold" && "bg-[var(--gold-soft)] text-[var(--gold)]", stat.tone === "navy" && "bg-[#e6edf4] text-[#315d82] dark:bg-[#142331] dark:text-[#8fb7d4]", stat.tone === "rose" && "bg-[#fbe9ed] text-[#a53b58] dark:bg-[#351b23] dark:text-[#eb9cb2]")}>
                <stat.icon className="h-4 w-4" />
              </span>
              <span className="text-[7.5px] font-bold text-[var(--muted)]">{stat.hint}</span>
            </div>
            <p className="mt-3 text-[8.5px] text-[var(--muted)]">{stat.label}</p>
            <p className="mt-1 text-[15px] font-extrabold leading-6 text-[var(--ink)]">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-3 xl:grid-cols-[1.35fr_0.65fr]">
        <section className="surface rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-[11px] font-extrabold">روند درآمد شش ماه اخیر</h3>
              <p className="mt-0.5 text-[8px] text-[var(--muted)]">فقط سفارش‌های پرداخت‌شده</p>
            </div>
            <span className="rounded-full bg-[var(--jade-soft)] px-2.5 py-1 text-[8px] font-bold text-[var(--jade)]">{formatNumber(paidOrders.length)} سفارش</span>
          </div>
          <div className="mt-5 flex h-44 items-end justify-between gap-2 sm:gap-4">
            {months.map((month) => (
              <div key={month.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                <span className="text-[7px] font-bold text-[var(--muted)]">{month.value ? formatPrice(month.value) : "—"}</span>
                <div className="flex w-full flex-1 items-end">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-[#0d3f32] to-[#3a9175] transition-all dark:from-[#a9762f] dark:to-[#dfbd70]"
                    style={{ height: `${Math.max(6, (month.value / maxMonth) * 100)}%` }}
                  />
                </div>
                <span className="text-[8px] font-semibold text-[var(--ink-soft)]">{month.label}</span>
                <span className="text-[7px] text-[var(--muted)]">{formatNumber(month.count)}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="surface rounded-2xl p-4">
          <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold"><Boxes className="h-3.5 w-3.5 text-[var(--gold)]" /> وضعیت انبار</h3>
          <div className="mt-3 space-y-3">
            <div>
              <div className="flex items-center justify-between text-[9px]"><span className="text-[var(--muted)]">ارزش موجودی</span><span className="font-bold">{formatPrice(stockValue)} تومان</span></div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--bg-soft)]"><div className="h-full w-[72%] rounded-full bg-[var(--jade)]" /></div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-[var(--surface-soft)] p-2.5"><p className="text-[8px] text-[var(--muted)]">تعداد محصول</p><p className="mt-1 text-sm font-extrabold">{formatNumber(products.length)}</p></div>
              <div className="rounded-xl bg-[var(--surface-soft)] p-2.5"><p className="text-[8px] text-[var(--muted)]">موجودی کم</p><p className="mt-1 text-sm font-extrabold text-[#a53b58] dark:text-[#eb9cb2]">{formatNumber(lowStock.length)}</p></div>
              <div className="rounded-xl bg-[var(--surface-soft)] p-2.5"><p className="text-[8px] text-[var(--muted)]">همکاران</p><p className="mt-1 text-sm font-extrabold">{formatNumber(users)}</p></div>
              <div className="rounded-xl bg-[var(--surface-soft)] p-2.5"><p className="text-[8px] text-[var(--muted)]">نظرات</p><p className="mt-1 text-sm font-extrabold">{formatNumber(reviews.length)}</p></div>
            </div>
          </div>
          <Link href="/admin/products" className="mt-3 flex items-center justify-center gap-1 rounded-lg bg-[var(--jade-soft)] py-2 text-[8.5px] font-bold text-[var(--jade)]">مدیریت موجودی <ArrowLeft className="h-3 w-3" /></Link>
        </section>
      </div>

      <div className="grid gap-3 xl:grid-cols-[1.35fr_0.65fr]">
        <section className="surface overflow-hidden rounded-2xl">
          <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
            <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold"><Clock3 className="h-3.5 w-3.5 text-[var(--gold)]" /> آخرین سفارش‌ها</h3>
            <Link href="/admin/orders" className="flex items-center gap-1 text-[8px] font-bold text-[var(--jade)]">همه سفارش‌ها <ArrowLeft className="h-3 w-3" /></Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-right text-[9px]">
              <thead className="bg-[var(--surface-soft)] text-[8px] text-[var(--muted)]">
                <tr>
                  <th className="px-3 py-2 font-semibold">کد</th>
                  <th className="px-3 py-2 font-semibold">مشتری</th>
                  <th className="px-3 py-2 font-semibold">مبلغ</th>
                  <th className="px-3 py-2 font-semibold">پرداخت</th>
                  <th className="px-3 py-2 font-semibold">وضعیت</th>
                  <th className="px-3 py-2 font-semibold">تاریخ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {orders.slice(0, 6).map((order) => {
                  const status = orderStatusMap[order.status] ?? orderStatusMap.pending;
                  return (
                    <tr key={order.id} className="hover:bg-[var(--surface-soft)]">
                      <td className="px-3 py-2.5 font-bold" dir="ltr">{order.code}</td>
                      <td className="px-3 py-2.5">{order.customerName}</td>
                      <td className="px-3 py-2.5 font-semibold">{formatPrice(order.total)}</td>
                      <td className="px-3 py-2.5 text-[8px] text-[var(--muted)]">{paymentStatusMap[order.paymentStatus] ?? order.paymentStatus}</td>
                      <td className="px-3 py-2.5">
                        <span className={cn("rounded-full px-2 py-0.5 text-[7.5px] font-bold", order.status === "canceled" ? "bg-[#fbe9ed] text-[#a53b58] dark:bg-[#351b23] dark:text-[#eb9cb2]" : order.status === "delivered" ? "bg-[var(--jade-soft)] text-[var(--jade)]" : "bg-[var(--gold-soft)] text-[#7b5a20] dark:text-[#e8c97d]")}>
                          {status.label}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-[8px] text-[var(--muted)]">{formatDate(order.createdAt)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <div className="space-y-3">
          <section className="surface rounded-2xl p-4">
            <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold"><BadgeDollarSign className="h-3.5 w-3.5 text-[var(--gold)]" /> پرفروش‌ترین‌ها</h3>
            <div className="mt-3 space-y-2.5">
              {products.slice(0, 5).map((product, index) => (
                <div key={product.id} className="flex items-center gap-2">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--gold-soft)] font-display text-[9px] text-[#7b5a20] dark:text-[#e8c97d]">{(index + 1).toLocaleString("fa-IR")}</span>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-[8.5px] font-semibold">{product.name}</p>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-[var(--bg-soft)]">
                      <div className="h-full rounded-full bg-[var(--jade)]" style={{ width: `${Math.max(8, (product.soldCount / (products[0]?.soldCount || 1)) * 100)}%` }} />
                    </div>
                  </div>
                  <span className="shrink-0 text-[7.5px] text-[var(--muted)]">{formatNumber(product.soldCount)}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="surface rounded-2xl p-4">
            <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold"><TriangleExclamationPoint className="h-3.5 w-3.5 text-[#b44b68]" /> نیاز به توجه</h3>
            <div className="mt-2.5 space-y-1.5">
              {lowStock.slice(0, 4).map((product) => (
                <Link key={product.id} href="/admin/products" className="flex items-center justify-between rounded-lg bg-[var(--surface-soft)] px-2.5 py-1.5">
                  <span className="line-clamp-1 text-[8.5px] font-semibold">{product.name}</span>
                  <span className="shrink-0 text-[8px] font-bold text-[#a53b58] dark:text-[#eb9cb2]">{product.stock.toLocaleString("fa-IR")} عدد</span>
                </Link>
              ))}
              {lowStock.length === 0 ? <p className="text-[8.5px] text-[var(--muted)]">همه‌ی موجودی‌ها در محدوده‌ی سالم هستند.</p> : null}
            </div>
          </section>
        </div>
      </div>

      <div className="grid gap-3 xl:grid-cols-2">
        <section className="surface rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold"><MessageSquareQuote className="h-3.5 w-3.5 text-[var(--gold)]" /> نظرات تازه</h3>
            <Link href="/admin/reviews" className="text-[8px] font-bold text-[var(--jade)]">مدیریت</Link>
          </div>
          <div className="mt-2.5 space-y-2">
            {reviews.map((review) => (
              <div key={review.id} className="rounded-xl border border-[var(--line)] p-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[9px] font-bold">{review.authorName}</p>
                  <span className={cn("rounded-full px-1.5 py-0.5 text-[7px] font-bold", review.isApproved ? "bg-[var(--jade-soft)] text-[var(--jade)]" : "bg-[var(--gold-soft)] text-[#7b5a20] dark:text-[#e8c97d]")}>{review.isApproved ? "تأییدشده" : "در انتظار"}</span>
                </div>
                <p className="mt-1 line-clamp-1 text-[8px] text-[var(--muted)]">{review.bookTitle ?? "نظر محصول"}</p>
                <p className="mt-1 line-clamp-2 text-[8.5px] leading-4 text-[var(--ink-soft)]">{review.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="surface rounded-2xl p-4">
          <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold"><CalendarDays className="h-3.5 w-3.5 text-[var(--gold)]" /> فعالیت‌های اخیر</h3>
          <div className="mt-2.5 space-y-2">
            {logs.map((log) => (
              <div key={log.id} className="flex items-start gap-2 border-b border-[var(--line)] pb-2 last:border-0">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--gold)]" />
                <div>
                  <p className="text-[8.5px] leading-4 text-[var(--ink-soft)]">{log.detail ?? `${log.action} ${log.entity}`}</p>
                  <p className="mt-0.5 text-[7px] text-[var(--muted)]">{log.actor} · {formatDate(log.createdAt, true)}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { href: "/admin/orders", icon: Package, title: "سفارش‌ها", text: "وضعیت ارسال و پرداخت" },
          { href: "/admin/accounting", icon: CircleDollarSign, title: "حسابداری", text: "صورت مالی و سود" },
          { href: "/admin/customers", icon: Users, title: "مشتریان", text: "سابقه‌ی خرید" },
          { href: "/admin/reviews", icon: MessageSquareQuote, title: "نظرات", text: "پاسخ و تأیید" },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="surface flex items-center gap-2.5 rounded-xl p-3 transition-colors hover:border-[var(--gold)]">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--bg-soft)] text-[var(--jade)]"><item.icon className="h-4 w-4" /></span>
            <span>
              <span className="block text-[9.5px] font-bold">{item.title}</span>
              <span className="mt-0.5 block text-[7.5px] text-[var(--muted)]">{item.text}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
