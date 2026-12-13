"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeDollarSign,
  Calculator,
  CircleDollarSign,
  Download,
  Receipt,
  Search,
  Tag,
  TrendingUp,
  Truck,
} from "lucide-react";
import type { OrderView } from "@/lib/types";
import { cn, formatDate, formatNumber, formatPrice, paymentStatusMap } from "@/lib/utils";

type MonthlyRow = { key: string; label: string; count: number; revenue: number; discount: number; shipping: number; cost: number; profit: number };

export function AccountingView({ orders }: { orders: OrderView[] }) {
  const [query, setQuery] = useState("");
  const [range, setRange] = useState<"all" | "paid">("paid");

  const paidOrders = useMemo(() => orders.filter((order) => order.paymentStatus === "paid"), [orders]);

  const totals = useMemo(() => {
    const revenue = paidOrders.reduce((sum, order) => sum + order.total, 0);
    const cost = paidOrders.reduce((sum, order) => sum + order.items.reduce((s, item) => s + item.cost * item.quantity, 0), 0);
    const discount = paidOrders.reduce((sum, order) => sum + order.discount, 0);
    const shipping = paidOrders.reduce((sum, order) => sum + order.shippingCost, 0);
    return {
      revenue,
      cost,
      discount,
      shipping,
      profit: revenue - cost,
      count: paidOrders.length,
      average: paidOrders.length ? Math.round(revenue / paidOrders.length) : 0,
      margin: revenue ? Math.round(((revenue - cost) / revenue) * 1000) / 10 : 0,
    };
  }, [paidOrders]);

  const monthly = useMemo<MonthlyRow[]>(() => {
    const now = new Date();
    return Array.from({ length: 6 }, (_, index) => {
      const start = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
      const end = new Date(now.getFullYear(), now.getMonth() - (5 - index) + 1, 1);
      const selection = paidOrders.filter((order) => {
        const date = new Date(order.createdAt);
        return date >= start && date < end;
      });
      const revenue = selection.reduce((sum, order) => sum + order.total, 0);
      const cost = selection.reduce((sum, order) => sum + order.items.reduce((s, item) => s + item.cost * item.quantity, 0), 0);
      return {
        key: `${start.getFullYear()}-${start.getMonth()}`,
        label: new Intl.DateTimeFormat("fa-IR", { month: "long", year: "numeric" }).format(start),
        count: selection.length,
        revenue,
        discount: selection.reduce((sum, order) => sum + order.discount, 0),
        shipping: selection.reduce((sum, order) => sum + order.shippingCost, 0),
        cost,
        profit: revenue - cost,
      };
    });
  }, [paidOrders]);

  const coupons = useMemo(() => {
    const map = new Map<string, { code: string; count: number; discount: number }>();
    for (const order of paidOrders) {
      if (!order.couponCode) continue;
      const current = map.get(order.couponCode) ?? { code: order.couponCode, count: 0, discount: 0 };
      current.count += 1;
      current.discount += order.discount;
      map.set(order.couponCode, current);
    }
    return [...map.values()].sort((a, b) => b.discount - a.discount);
  }, [paidOrders]);

  const topProducts = useMemo(() => {
    const map = new Map<string, { name: string; slug: string; quantity: number; revenue: number; profit: number }>();
    for (const order of paidOrders) {
      for (const item of order.items) {
        const current = map.get(item.slug) ?? { name: item.name, slug: item.slug, quantity: 0, revenue: 0, profit: 0 };
        current.quantity += item.quantity;
        current.revenue += item.price * item.quantity;
        current.profit += (item.price - item.cost) * item.quantity;
        map.set(item.slug, current);
      }
    }
    return [...map.values()].sort((a, b) => b.profit - a.profit).slice(0, 5);
  }, [paidOrders]);

  const rows = useMemo(() => {
    const pool = range === "paid" ? paidOrders : orders;
    const term = query.trim();
    if (!term) return pool;
    return pool.filter((order) => [order.code, order.customerName, order.phone, order.couponCode ?? ""].join(" ").includes(term));
  }, [orders, paidOrders, range, query]);

  const exportCsv = () => {
    const header = ["کد سفارش", "تاریخ", "مشتری", "موبایل", "وضعیت پرداخت", "جمع کالا", "ارسال", "تخفیف", "کد تخفیف", "مبلغ نهایی", "بهای تمام‌شده", "سود"];
    const body = rows.map((order) => {
      const cost = order.items.reduce((sum, item) => sum + item.cost * item.quantity, 0);
      return [
        order.code,
        formatDate(order.createdAt),
        order.customerName,
        order.phone,
        paymentStatusMap[order.paymentStatus] ?? order.paymentStatus,
        order.subtotal,
        order.shippingCost,
        order.discount,
        order.couponCode ?? "",
        order.total,
        cost,
        order.total - cost,
      ];
    });
    const csv = [header, ...body].map((line) => line.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `darolfonon-accounting-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const stats = [
    { icon: CircleDollarSign, label: "درآمد خالص", value: `${formatPrice(totals.revenue)} تومان`, hint: `${formatNumber(totals.count)} سفارش پرداخت‌شده`, tone: "jade" },
    { icon: TrendingUp, label: "سود تخمینی", value: `${formatPrice(totals.profit)} تومان`, hint: `حاشیه سود ${totals.margin.toLocaleString("fa-IR")}٪`, tone: "gold" },
    { icon: Tag, label: "تخفیف اعمال‌شده", value: `${formatPrice(totals.discount)} تومان`, hint: `${formatNumber(coupons.length)} کد تخفیف`, tone: "rose" },
    { icon: Truck, label: "هزینه ارسال", value: `${formatPrice(totals.shipping)} تومان`, hint: "دریافتی از مشتری", tone: "navy" },
  ];

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="surface rounded-2xl p-4">
            <span className={cn("grid h-9 w-9 place-items-center rounded-xl", stat.tone === "jade" && "bg-[var(--jade-soft)] text-[var(--jade)]", stat.tone === "gold" && "bg-[var(--gold-soft)] text-[var(--gold)]", stat.tone === "rose" && "bg-[#fbe9ed] text-[#a53b58] dark:bg-[#351b23] dark:text-[#eb9cb2]", stat.tone === "navy" && "bg-[#e6edf4] text-[#315d82] dark:bg-[#142331] dark:text-[#8fb7d4]")}>
              <stat.icon className="h-4 w-4" />
            </span>
            <p className="mt-3 text-[8.5px] text-[var(--muted)]">{stat.label}</p>
            <p className="mt-1 text-[14px] font-extrabold">{stat.value}</p>
            <p className="mt-1 text-[7.5px] text-[var(--muted)]">{stat.hint}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-3 xl:grid-cols-[1.3fr_0.7fr]">
        <section className="surface overflow-hidden rounded-2xl">
          <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-3">
            <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold"><Calculator className="h-3.5 w-3.5 text-[var(--gold)]" /> صورت مالی شش ماه</h3>
            <span className="text-[8px] text-[var(--muted)]">تومان</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-right text-[9px]">
              <thead className="bg-[var(--surface-soft)] text-[8px] text-[var(--muted)]">
                <tr>
                  <th className="px-3 py-2 font-semibold">ماه</th>
                  <th className="px-3 py-2 font-semibold">سفارش</th>
                  <th className="px-3 py-2 font-semibold">فروش</th>
                  <th className="px-3 py-2 font-semibold">تخفیف</th>
                  <th className="px-3 py-2 font-semibold">بهای تمام‌شده</th>
                  <th className="px-3 py-2 font-semibold">سود</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {monthly.map((row) => (
                  <tr key={row.key} className="hover:bg-[var(--surface-soft)]">
                    <td className="px-3 py-2.5 font-semibold">{row.label}</td>
                    <td className="px-3 py-2.5">{formatNumber(row.count)}</td>
                    <td className="px-3 py-2.5">{formatPrice(row.revenue)}</td>
                    <td className="px-3 py-2.5 text-[#a53b58] dark:text-[#eb9cb2]">{formatPrice(row.discount)}</td>
                    <td className="px-3 py-2.5 text-[var(--muted)]">{formatPrice(row.cost)}</td>
                    <td className="px-3 py-2.5 font-bold text-[var(--jade)]">{formatPrice(row.profit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="surface rounded-2xl p-4">
          <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold"><BadgeDollarSign className="h-3.5 w-3.5 text-[var(--gold)]" /> پرسودترین محصولات</h3>
          <div className="mt-3 space-y-2.5">
            {topProducts.map((product, index) => (
              <div key={product.slug} className="flex items-center gap-2">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--gold-soft)] font-display text-[9px] text-[#7b5a20] dark:text-[#e8c97d]">{(index + 1).toLocaleString("fa-IR")}</span>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-[8.5px] font-semibold">{product.name}</p>
                  <p className="mt-0.5 text-[7px] text-[var(--muted)]">{formatNumber(product.quantity)} فروش · سود {formatPrice(product.profit)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-[var(--line)] pt-3">
            <h4 className="text-[9px] font-bold">کدهای تخفیف</h4>
            <div className="mt-2 space-y-1.5">
              {coupons.length ? coupons.map((coupon) => (
                <div key={coupon.code} className="flex items-center justify-between rounded-lg bg-[var(--surface-soft)] px-2.5 py-1.5 text-[8px]">
                  <span className="font-bold" dir="ltr">{coupon.code}</span>
                  <span className="text-[var(--muted)]">{formatNumber(coupon.count)} بار · {formatPrice(coupon.discount)}</span>
                </div>
              )) : <p className="text-[8px] text-[var(--muted)]">هنوز کدی استفاده نشده.</p>}
            </div>
          </div>
        </section>
      </div>

      <section className="surface overflow-hidden rounded-2xl">
        <div className="flex flex-col gap-2 border-b border-[var(--line)] px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-4">
          <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold"><Receipt className="h-3.5 w-3.5 text-[var(--gold)]" /> ریز تراکنش‌ها</h3>
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="relative">
              <Search className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-[var(--muted)]" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} className="field !py-1.5 !pr-7 !text-[8.5px] sm:!w-48" placeholder="کد سفارش یا مشتری..." />
            </div>
            <select value={range} onChange={(event) => setRange(event.target.value as "all" | "paid")} className="field !w-auto !py-1.5 !text-[8.5px]">
              <option value="paid">فقط پرداخت‌شده</option>
              <option value="all">همه سفارش‌ها</option>
            </select>
            <button onClick={exportCsv} className="flex items-center gap-1 rounded-full bg-[var(--jade)] px-3 py-1.5 text-[8.5px] font-bold text-white">
              <Download className="h-3 w-3" /> خروجی CSV
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-right text-[9px]">
            <thead className="bg-[var(--surface-soft)] text-[8px] text-[var(--muted)]">
              <tr>
                <th className="px-3 py-2 font-semibold">کد</th>
                <th className="px-3 py-2 font-semibold">تاریخ</th>
                <th className="px-3 py-2 font-semibold">مشتری</th>
                <th className="px-3 py-2 font-semibold">پرداخت</th>
                <th className="px-3 py-2 font-semibold">جمع کالا</th>
                <th className="px-3 py-2 font-semibold">تخفیف</th>
                <th className="px-3 py-2 font-semibold">مبلغ نهایی</th>
                <th className="px-3 py-2 font-semibold">سود</th>
                <th className="px-3 py-2 font-semibold" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {rows.map((order) => {
                const cost = order.items.reduce((sum, item) => sum + item.cost * item.quantity, 0);
                return (
                  <tr key={order.id} className="hover:bg-[var(--surface-soft)]">
                    <td className="px-3 py-2 font-bold" dir="ltr">{order.code}</td>
                    <td className="px-3 py-2 text-[8px] text-[var(--muted)]">{formatDate(order.createdAt)}</td>
                    <td className="px-3 py-2">{order.customerName}</td>
                    <td className="px-3 py-2 text-[8px]">{paymentStatusMap[order.paymentStatus] ?? order.paymentStatus}</td>
                    <td className="px-3 py-2">{formatPrice(order.subtotal)}</td>
                    <td className="px-3 py-2 text-[#a53b58] dark:text-[#eb9cb2]">{order.discount ? formatPrice(order.discount) : "—"}</td>
                    <td className="px-3 py-2 font-bold">{formatPrice(order.total)}</td>
                    <td className={cn("px-3 py-2 font-semibold", order.paymentStatus === "paid" ? "text-[var(--jade)]" : "text-[var(--muted)]")}>{order.paymentStatus === "paid" ? formatPrice(order.total - cost) : "—"}</td>
                    <td className="px-3 py-2">
                      <Link href={`/order/${order.code}`} className="flex items-center gap-1 text-[8px] font-bold text-[var(--jade)]">رسید <ArrowLeft className="h-2.5 w-2.5" /></Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {rows.length === 0 ? <div className="px-4 py-10 text-center text-[10px] text-[var(--muted)]">تراکنشی با این فیلتر پیدا نشد.</div> : null}
      </section>

      <div className="grid gap-2 sm:grid-cols-3">
        <div className="surface rounded-xl p-3"><p className="text-[8px] text-[var(--muted)]">میانگین هر سفارش</p><p className="mt-1 text-[12px] font-extrabold">{formatPrice(totals.average)} تومان</p></div>
        <div className="surface rounded-xl p-3"><p className="text-[8px] text-[var(--muted)]">بهای تمام‌شده کالاها</p><p className="mt-1 text-[12px] font-extrabold">{formatPrice(totals.cost)} تومان</p></div>
        <div className="surface rounded-xl p-3"><p className="text-[8px] text-[var(--muted)]">حاشیه سود</p><p className="mt-1 text-[12px] font-extrabold text-[var(--jade)]">{totals.margin.toLocaleString("fa-IR")}٪</p></div>
      </div>
    </div>
  );
}
