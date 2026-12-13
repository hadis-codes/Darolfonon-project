"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Minus, Plus, ShoppingBag, Sparkles, Trash, Truck, X } from "lucide-react";
import { ProductArt } from "@/components/brand/ProductArt";
import { useStore } from "@/components/providers/StoreProvider";
import { FREE_SHIPPING_THRESHOLD, cn, formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, count, subtotal, setQuantity, removeItem } = useStore();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  useEffect(() => {
    if (!cartOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCartOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [cartOpen, setCartOpen]);

  return (
    <AnimatePresence>
      {cartOpen ? (
        <motion.div className="fixed inset-0 z-[130]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button
            className="absolute inset-0 bg-[#04100c]/60 backdrop-blur-[3px]"
            onClick={() => setCartOpen(false)}
            aria-label="بستن سبد خرید"
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="glass-strong absolute inset-y-0 left-0 flex w-full max-w-[420px] flex-col border-r border-[var(--glass-border)] shadow-2xl"
            aria-label="سبد خرید"
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] px-4 py-4 sm:px-5">
              <div className="flex items-center gap-2.5">
                <span className="relative grid h-9 w-9 place-items-center rounded-full bg-[var(--jade-soft)] text-[var(--jade)]">
                  <ShoppingBag className="h-4 w-4" />
                  {count > 0 ? (
                    <span className="absolute -left-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-[var(--gold)] px-1 text-[8px] font-extrabold text-[#10221d]">
                      {count.toLocaleString("fa-IR")}
                    </span>
                  ) : null}
                </span>
                <div>
                  <h2 className="text-sm font-extrabold">سبد خرید تو</h2>
                  <p className="text-[9px] text-[var(--muted)]">{count > 0 ? `${count.toLocaleString("fa-IR")} قلم انتخاب‌شده` : "هنوز خالی است"}</p>
                </div>
              </div>
              <button onClick={() => setCartOpen(false)} className="icon-btn" aria-label="بستن">
                <X className="h-4 w-4" />
              </button>
            </div>

            {cart.length > 0 ? (
              <>
                <div className="border-b border-[var(--line)] px-4 py-3 sm:px-5">
                  <div className="mb-2 flex items-center justify-between gap-2 text-[9.5px]">
                    <span className="flex items-center gap-1.5 font-semibold text-[var(--ink-soft)]">
                      <Truck className="h-3.5 w-3.5 text-[var(--gold)]" />
                      {remaining > 0 ? (
                        <>تا ارسال رایگان <b className="text-[var(--jade)]">{formatPrice(remaining)} تومان</b> باقی مانده</>
                      ) : (
                        <>ارسال این سفارش <b className="text-[var(--jade)]">رایگان</b> است</>
                      )}
                    </span>
                    <span className="font-bold text-[var(--gold)]">{Math.round(progress).toLocaleString("fa-IR")}٪</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[var(--bg-soft)]">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-l from-[var(--gold)] to-[var(--jade)]"
                      animate={{ width: `${progress}%` }}
                      transition={{ type: "spring", stiffness: 120, damping: 20 }}
                    />
                  </div>
                </div>

                <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 sm:px-5">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -60, height: 0, marginBottom: 0 }}
                        className="flex gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-2.5"
                      >
                        <Link href={`/product/${item.slug}`} onClick={() => setCartOpen(false)} className="h-[74px] w-14 shrink-0 overflow-hidden rounded-lg">
                          <ProductArt product={item} />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/product/${item.slug}`}
                              onClick={() => setCartOpen(false)}
                              className="line-clamp-2 text-[11px] font-extrabold leading-5 hover:text-[var(--jade)]"
                            >
                              {item.name}
                            </Link>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="shrink-0 text-[var(--muted)] transition-colors hover:text-[#b23f5f]"
                              aria-label="حذف از سبد"
                            >
                              <Trash className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-[8.5px] text-[var(--muted)]">{item.brand || "دارالفنون"}</p>
                          <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                            <div className="flex items-center rounded-full border border-[var(--line)] bg-[var(--surface)]">
                              <button
                                onClick={() => setQuantity(item.id, item.quantity - 1)}
                                className="grid h-6 w-6 place-items-center text-[var(--ink-soft)]"
                                aria-label="کاهش تعداد"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-5 text-center text-[10px] font-extrabold">{item.quantity.toLocaleString("fa-IR")}</span>
                              <button
                                onClick={() => setQuantity(item.id, item.quantity + 1)}
                                className="grid h-6 w-6 place-items-center text-[var(--ink-soft)]"
                                aria-label="افزایش تعداد"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-[11px] font-extrabold">{formatPrice(item.price * item.quantity)} <span className="text-[8px] font-medium text-[var(--muted)]">تومان</span></span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  <div className="flex items-center gap-2 rounded-xl bg-[var(--gold-soft)] px-3 py-2.5 text-[9px] font-semibold text-[#6f4f1d] dark:text-[#e8c97d]">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    با کد <b className="tracking-wider">BOOK20</b> در مرحله پرداخت ۲۰٪ تخفیف بگیر.
                  </div>
                </div>

                <div className="border-t border-[var(--line)] bg-[var(--surface-soft)] p-4 sm:p-5">
                  <div className="mb-1 flex items-center justify-between text-[10px] text-[var(--muted)]">
                    <span>جمع کالاها</span>
                    <span>{formatPrice(subtotal)} تومان</span>
                  </div>
                  <div className="mb-3 flex items-center justify-between text-[10px] text-[var(--muted)]">
                    <span>هزینه ارسال</span>
                    <span>{remaining > 0 ? "در مرحله بعد" : "رایگان"}</span>
                  </div>
                  <div className="mb-3 flex items-center justify-between border-t border-dashed border-[var(--line)] pt-3">
                    <span className="text-xs font-bold">مبلغ قابل پرداخت</span>
                    <span className={cn("text-base font-extrabold", remaining === 0 && "text-[var(--jade)]")}>
                      {formatPrice(subtotal)} <span className="text-[9px] font-medium text-[var(--muted)]">تومان</span>
                    </span>
                  </div>
                  <Link href="/checkout" onClick={() => setCartOpen(false)} className="btn btn-primary w-full">
                    ادامه و تسویه حساب <ArrowLeft className="h-4 w-4" />
                  </Link>
                  <button onClick={() => setCartOpen(false)} className="mt-2 w-full py-1.5 text-[10px] font-semibold text-[var(--muted)] hover:text-[var(--jade)]">
                    ادامه خرید
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="relative mb-5 h-28 w-28">
                  <div className="absolute inset-0 rounded-full border border-dashed border-[var(--line)]" />
                  <div className="absolute inset-4 grid place-items-center rounded-full bg-[var(--jade-soft)]">
                    <ShoppingBag className="h-9 w-9 text-[var(--jade)]" />
                  </div>
                  <span className="absolute right-1 top-2 h-3 w-3 rounded-full bg-[var(--gold)]" />
                  <span className="absolute bottom-4 left-0 h-2 w-2 rounded-full bg-[var(--jade)]" />
                </div>
                <h3 className="font-display text-2xl">سبدت منتظر یک انتخاب خوب است</h3>
                <p className="mt-2 text-[11px] leading-6 text-[var(--muted)]">از کتاب‌های تازه، دفترهای دلچسب یا رنگ‌های تازه شروع کن.</p>
                <Link href="/shop/books" onClick={() => setCartOpen(false)} className="btn btn-primary mt-5">
                  رفتن به فروشگاه <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            )}
          </motion.aside>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
