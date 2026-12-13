"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, MapPin, Phone, Search, Users } from "lucide-react";
import { cn, formatDate, formatNumber, formatPrice } from "@/lib/utils";

export type CustomerRow = {
  name: string;
  phone: string;
  email: string | null;
  province: string;
  city: string;
  orderCount: number;
  paidCount: number;
  totalSpent: number;
  lastOrderAt: string;
  lastCode: string;
  lastStatus: string;
};

export function AdminCustomers({ customers }: { customers: CustomerRow[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"recent" | "spent" | "orders">("recent");

  const filtered = useMemo(() => {
    const term = query.trim();
    const pool = term
      ? customers.filter((customer) => [customer.name, customer.phone, customer.city, customer.email ?? ""].join(" ").includes(term))
      : customers;
    return [...pool].sort((a, b) => {
      if (sort === "spent") return b.totalSpent - a.totalSpent;
      if (sort === "orders") return b.orderCount - a.orderCount;
      return new Date(b.lastOrderAt).getTime() - new Date(a.lastOrderAt).getTime();
    });
  }, [customers, query, sort]);

  const repeat = customers.filter((customer) => customer.orderCount > 1).length;
  const totalSpent = customers.reduce((sum, customer) => sum + customer.totalSpent, 0);

  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-3">
        {[
          { label: "تعداد مشتری", value: formatNumber(customers.length) },
          { label: "مشتری تکراری", value: formatNumber(repeat) },
          { label: "ارزش کل خرید", value: `${formatPrice(totalSpent)} تومان` },
        ].map((item) => (
          <div key={item.label} className="surface rounded-xl p-3">
            <p className="text-[8px] text-[var(--muted)]">{item.label}</p>
            <p className="mt-1 text-[12px] font-extrabold">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="surface rounded-2xl p-3">
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} className="field !py-2.5 !pr-9 !text-[10px]" placeholder="جستجو با نام، موبایل، شهر..." />
          </div>
          <select value={sort} onChange={(event) => setSort(event.target.value as "recent" | "spent" | "orders")} className="field !w-auto !py-2.5 !text-[9px]">
            <option value="recent">آخرین خرید</option>
            <option value="spent">بیشترین خرید</option>
            <option value="orders">بیشترین سفارش</option>
          </select>
        </div>
      </div>

      <div className="surface overflow-hidden rounded-2xl">
        <div className="flex items-center gap-1.5 border-b border-[var(--line)] px-4 py-2.5 text-[10px] font-extrabold">
          <Users className="h-3.5 w-3.5 text-[var(--gold)]" /> فهرست مشتریان
          <span className="mr-auto text-[8px] font-normal text-[var(--muted)]">{formatNumber(filtered.length)} نفر</span>
        </div>
        <div className="divide-y divide-[var(--line)]">
          {filtered.map((customer) => (
            <div key={customer.phone} className="flex flex-col gap-2 px-3 py-3 sm:flex-row sm:items-center sm:px-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#145a47] to-[#0d3f32] text-[9px] font-bold text-[#f5edda]">
                {customer.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[9.5px] font-bold">{customer.name}</p>
                  {customer.orderCount > 1 ? <span className="rounded-full bg-[var(--gold-soft)] px-1.5 py-0.5 text-[7px] font-bold text-[#7b5a20] dark:text-[#e8c97d]">مشتری وفادار</span> : null}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[7.5px] text-[var(--muted)]">
                  <span className="flex items-center gap-1" dir="ltr"><Phone className="h-2.5 w-2.5" /> {customer.phone}</span>
                  <span className="flex items-center gap-1"><MapPin className="h-2.5 w-2.5" /> {customer.province}، {customer.city}</span>
                  <span>آخرین خرید: {formatDate(customer.lastOrderAt)}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-left">
                <div>
                  <p className="text-[7px] text-[var(--muted)]">سفارش</p>
                  <p className="text-[9.5px] font-bold">{customer.orderCount.toLocaleString("fa-IR")} ({customer.paidCount.toLocaleString("fa-IR")} پرداخت)</p>
                </div>
                <div>
                  <p className="text-[7px] text-[var(--muted)]">مجموع خرید</p>
                  <p className={cn("text-[9.5px] font-extrabold", customer.totalSpent > 0 ? "text-[var(--jade)]" : "text-[var(--muted)]")}>{formatPrice(customer.totalSpent)}</p>
                </div>
                <Link href={`/admin/orders`} className="flex items-center gap-1 text-[8px] font-bold text-[var(--jade)]">سفارش‌ها <ArrowLeft className="h-2.5 w-2.5" /></Link>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 ? <div className="px-4 py-10 text-center text-[10px] text-[var(--muted)]">مشتری‌ای با این جستجو پیدا نشد.</div> : null}
      </div>
    </div>
  );
}
