"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  LoaderCircle,
  MapPin,
  Package,
  Phone,
  Search,
  SlidersHorizontal,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import type { OrderView } from "@/lib/types";
import { cn, formatDate, formatNumber, formatPrice, orderStatusMap, paymentStatusMap } from "@/lib/utils";

const statusOptions = [
  { value: "pending", label: "در انتظار پرداخت" },
  { value: "paid", label: "پرداخت‌شده" },
  { value: "processing", label: "در حال آماده‌سازی" },
  { value: "shipped", label: "ارسال‌شده" },
  { value: "delivered", label: "تحویل‌شده" },
  { value: "canceled", label: "لغو‌شده" },
];

const paymentOptions = [
  { value: "unpaid", label: "پرداخت‌نشده" },
  { value: "paid", label: "پرداخت موفق" },
  { value: "failed", label: "ناموفق" },
  { value: "refunded", label: "بازگشت وجه" },
];

export function AdminOrders({ initialOrders }: { initialOrders: OrderView[] }) {
  const [orders, setOrders] = useState(initialOrders);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [openId, setOpenId] = useState<string | null>(initialOrders[0]?.id ?? null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const term = query.trim();
    return orders.filter((order) => {
      if (status !== "all" && order.status !== status) return false;
      if (!term) return true;
      return [order.code, order.customerName, order.phone, order.city].join(" ").includes(term);
    });
  }, [orders, query, status]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: orders.length };
    for (const order of orders) map[order.status] = (map[order.status] ?? 0) + 1;
    return map;
  }, [orders]);

  const update = async (order: OrderView, data: { status?: string; paymentStatus?: string }) => {
    setBusyId(order.id);
    try {
      const response = await fetch(`/api/admin/orders/${order.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const payload = (await response.json()) as { order?: { status: string; paymentStatus: string }; error?: string };
      if (!response.ok || !payload.order) throw new Error(payload.error ?? "به‌روزرسانی انجام نشد");
      setOrders((prev) => prev.map((item) => (item.id === order.id ? { ...item, status: payload.order!.status, paymentStatus: payload.order!.paymentStatus } : item)));
      toast.success("سفارش به‌روزرسانی شد", { description: order.code });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "به‌روزرسانی انجام نشد");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-3">
      <div className="surface rounded-2xl p-3">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} className="field !py-2.5 !pr-9 !text-[10px]" placeholder="جستجو با کد سفارش، نام، موبایل یا شهر..." />
          </div>
          <div className="relative">
            <SlidersHorizontal className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
            <select value={status} onChange={(event) => setStatus(event.target.value)} className="field !py-2.5 !pr-9 !text-[10px] sm:!w-48">
              <option value="all">همه وضعیت‌ها</option>
              {statusOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </div>
        </div>
        <div className="no-scrollbar mt-2.5 flex gap-1.5 overflow-x-auto">
          {[{ value: "all", label: "همه" }, ...statusOptions].map((item) => (
            <button
              key={item.value}
              onClick={() => setStatus(item.value)}
              className={cn(
                "shrink-0 rounded-full border px-2.5 py-1 text-[8px] font-bold transition-colors",
                status === item.value ? "border-[var(--jade)] bg-[var(--jade-soft)] text-[var(--jade)]" : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-soft)]"
              )}
            >
              {item.label} <span className="opacity-60">({(counts[item.value] ?? 0).toLocaleString("fa-IR")})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="surface overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-2.5">
          <p className="flex items-center gap-1.5 text-[10px] font-extrabold"><Package className="h-3.5 w-3.5 text-[var(--gold)]" /> سفارش‌ها</p>
          <span className="text-[8px] text-[var(--muted)]">{formatNumber(filtered.length)} از {formatNumber(orders.length)} سفارش</span>
        </div>

        <div className="divide-y divide-[var(--line)]">
          {filtered.map((order) => {
            const statusInfo = orderStatusMap[order.status] ?? orderStatusMap.pending;
            const open = openId === order.id;
            return (
              <div key={order.id}>
                <button onClick={() => setOpenId(open ? null : order.id)} className="flex w-full items-center gap-2.5 px-3 py-3 text-right transition-colors hover:bg-[var(--surface-soft)] sm:px-4">
                  <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[8px] font-extrabold", order.status === "canceled" ? "bg-[#fbe9ed] text-[#a53b58] dark:bg-[#351b23] dark:text-[#eb9cb2]" : order.status === "delivered" ? "bg-[var(--jade-soft)] text-[var(--jade)]" : "bg-[var(--gold-soft)] text-[#7b5a20] dark:text-[#e8c97d]")}>
                    <Package className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="text-[9.5px] font-extrabold" dir="ltr">{order.code}</span>
                      <span className="text-[9px] font-semibold">{order.customerName}</span>
                      <span className="rounded-full bg-[var(--bg-soft)] px-1.5 py-0.5 text-[7px] text-[var(--muted)]">{statusInfo.label}</span>
                    </div>
                    <p className="mt-1 text-[8px] text-[var(--muted)]">{formatDate(order.createdAt, true)} · {order.items.length.toLocaleString("fa-IR")} قلم · {order.city}</p>
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-extrabold">{formatPrice(order.total)}</p>
                    <p className="mt-0.5 text-[7px] text-[var(--muted)]">{paymentStatusMap[order.paymentStatus]}</p>
                  </div>
                  <ChevronDown className={cn("h-3.5 w-3.5 shrink-0 text-[var(--muted)] transition-transform", open && "rotate-180")} />
                </button>

                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="grid gap-3 border-t border-[var(--line)] bg-[var(--surface-soft)] p-3 sm:grid-cols-[1.2fr_0.8fr] sm:p-4">
                        <div>
                          <div className="flex items-center justify-between">
                            <p className="text-[9px] font-bold">اقلام سفارش</p>
                            <Link href={`/order/${order.code}`} className="flex items-center gap-1 text-[8px] font-bold text-[var(--jade)]">رسید کامل <ExternalLink className="h-2.5 w-2.5" /></Link>
                          </div>
                          <div className="mt-2 space-y-1">
                            {order.items.map((item) => (
                              <div key={item.id} className="flex items-center justify-between gap-2 rounded-lg bg-[var(--surface)] px-2 py-1.5">
                                <span className="line-clamp-1 text-[8.5px] font-semibold">{item.name}</span>
                                <span className="shrink-0 text-[8px] text-[var(--muted)]">{item.quantity.toLocaleString("fa-IR")} × {formatPrice(item.price)}</span>
                              </div>
                            ))}
                          </div>
                          <div className="mt-2 flex items-center justify-between rounded-lg bg-[var(--surface)] px-2 py-1.5 text-[8.5px] font-bold">
                            <span>جمع کل</span><span>{formatPrice(order.total)} تومان</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="rounded-lg bg-[var(--surface)] p-2.5 text-[8.5px] leading-5 text-[var(--ink-soft)]">
                            <p className="flex items-center gap-1.5"><Phone className="h-3 w-3 text-[var(--gold)]" /> <span dir="ltr">{order.phone}</span></p>
                            <p className="mt-1 flex items-start gap-1.5"><MapPin className="mt-0.5 h-3 w-3 shrink-0 text-[var(--gold)]" /> {order.province}، {order.city}، {order.address}</p>
                            <p className="mt-1 flex items-center gap-1.5"><Truck className="h-3 w-3 text-[var(--gold)]" /> {order.shippingMethod === "pickup" ? "تحویل حضوری" : order.shippingMethod === "courier" ? "پیک موتوری" : "پست پیشتاز"}</p>
                          </div>
                          <label className="block">
                            <span className="mb-1 block text-[8px] font-semibold text-[var(--muted)]">وضعیت سفارش</span>
                            <select value={order.status} disabled={busyId === order.id} onChange={(event) => update(order, { status: event.target.value })} className="field !py-2 !text-[9px]">
                              {statusOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                            </select>
                          </label>
                          <label className="block">
                            <span className="mb-1 block text-[8px] font-semibold text-[var(--muted)]">وضعیت پرداخت</span>
                            <select value={order.paymentStatus} disabled={busyId === order.id} onChange={(event) => update(order, { paymentStatus: event.target.value })} className="field !py-2 !text-[9px]">
                              {paymentOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                            </select>
                          </label>
                          {busyId === order.id ? <p className="flex items-center gap-1 text-[8px] text-[var(--muted)]"><LoaderCircle className="h-3 w-3 animate-spin" /> در حال ذخیره...</p> : null}
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="px-4 py-12 text-center text-[10px] text-[var(--muted)]">سفارشی با این فیلتر پیدا نشد.</div>
        ) : null}
      </div>
    </div>
  );
}
