"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Sprout, Truck, X } from "lucide-react";
import { ProductArt } from "@/components/brand/ProductArt";
import { RatingStars } from "@/components/ui/RatingStars";
import { useStore } from "@/components/providers/StoreProvider";
import type { ProductView } from "@/lib/types";
import { cn, discountPercent, formatPrice, parseTags } from "@/lib/utils";

function detailRows(product: ProductView) {
  if (product.type === "educational") {
    return [
      ["پایه / مقطع", [product.grade, product.field].filter(Boolean).join(" · ")],
      ["درس", product.subject],
      ["نوع منبع", product.resourceType],
      ["ناشر", product.publisher],
      ["تعداد صفحه", product.pages?.toLocaleString("fa-IR")],
    ];
  }
  if (product.type === "book") {
    return [
      ["نویسنده", product.author],
      ["ناشر", product.publisher],
      ["مترجم", product.translator],
      ["ژانر", product.genre],
      ["تعداد صفحه", product.pages?.toLocaleString("fa-IR")],
    ];
  }
  if (product.type === "stationery") {
    return [
      ["برند", product.brand],
      ["کاربرد", product.purpose],
      ["نوع جوهر", product.inkType],
      ["ضخامت نوک", product.tipSize],
      ["گرماژ کاغذ", product.paperWeight],
    ];
  }
  return [
    ["برند", product.brand],
    ["کاربرد", product.purpose],
    ["گرماژ کاغذ", product.paperWeight],
    ["تعداد صفحه", product.pages?.toLocaleString("fa-IR")],
  ];
}

export function QuickView({
  product,
  open,
  onClose,
}: {
  product: ProductView;
  open: boolean;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { addItem, toggleWishlist, isWishlisted } = useStore();
  const off = discountPercent(product.price, product.compareAtPrice);
  const tags = parseTags(product.tags);

  // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional sync with browser-only state
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reset quantity when drawer reopens
    if (open) setQuantity(1);
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button onClick={onClose} className="absolute inset-0 bg-[#06140f]/65 backdrop-blur-sm" aria-label="بستن" />
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="glass-strong relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-[2rem] p-4 shadow-2xl sm:rounded-[2rem] sm:p-6"
          >
            <button
              onClick={onClose}
              className="icon-btn absolute left-3 top-3 z-20 bg-[var(--surface)] shadow-sm"
              aria-label="بستن نمایش سریع"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="grid gap-5 sm:grid-cols-[0.9fr_1.1fr] sm:gap-7">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <ProductArt product={product} detail />
                {off ? (
                  <span className="badge badge-rose absolute right-3 top-3">٪{off.toLocaleString("fa-IR")} تخفیف</span>
                ) : null}
                <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-[#0a2e25]/75 px-2.5 py-1.5 text-[9px] font-bold text-white backdrop-blur">
                  <EyeIcon /> اطلاعات لمسی و واقعی
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge badge-jade">{product.grade || product.genre || product.brand || "دارالفنون"}</span>
                  {product.isBestSeller ? <span className="badge badge-gold">پرفروش</span> : null}
                  {product.isNew ? <span className="badge badge-rose">جدید</span> : null}
                </div>
                <h3 className="mt-3 text-xl font-extrabold leading-8 text-[var(--ink)] sm:text-2xl">{product.name}</h3>
                <p className="mt-1 text-xs text-[var(--muted)]">{product.subtitle}</p>
                <div className="mt-3 flex items-center gap-3">
                  <RatingStars rating={product.rating} size="md" showCount count={product.reviewCount} />
                  <span className="h-3 w-px bg-[var(--line)]" />
                  <span className="text-[11px] text-[var(--muted)]">{product.soldCount.toLocaleString("fa-IR")} خرید</span>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-3.5">
                  {detailRows(product)
                    .filter(([, value]) => value)
                    .slice(0, 6)
                    .map(([label, value]) => (
                      <div key={label} className="flex flex-col gap-0.5">
                        <dt className="text-[9px] text-[var(--muted)]">{label}</dt>
                        <dd className="text-[11px] font-bold text-[var(--ink)]">{value}</dd>
                      </div>
                    ))}
                </dl>

                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    {off ? (
                      <span className="block text-[11px] text-[var(--muted)] line-through">{formatPrice(product.compareAtPrice!)}</span>
                    ) : null}
                    <span className={cn("text-xl font-extrabold", off ? "text-[#a53b58] dark:text-[#eb9cb2]" : "text-[var(--ink)]")}>
                      {formatPrice(product.price)}
                      <span className="mr-1 text-[10px] font-medium text-[var(--muted)]">تومان</span>
                    </span>
                  </div>
                  <div className="flex items-center rounded-full border border-[var(--line)] bg-[var(--surface)]">
                    <button className="grid h-8 w-8 place-items-center text-[var(--ink-soft)]" onClick={() => setQuantity((q) => Math.max(1, q - 1))} aria-label="کاهش تعداد">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center text-xs font-bold">{quantity.toLocaleString("fa-IR")}</span>
                    <button className="grid h-8 w-8 place-items-center text-[var(--ink-soft)]" onClick={() => setQuantity((q) => Math.min(10, q + 1))} aria-label="افزایش تعداد">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={() => {
                      addItem(product, quantity);
                      onClose();
                    }}
                    className="btn btn-primary flex-1"
                  >
                    <ShoppingBag className="h-4 w-4" /> افزودن به سبد
                  </button>
                  <button
                    onClick={() => toggleWishlist(product)}
                    className={cn("icon-btn h-11 w-11 border border-[var(--line)] bg-[var(--surface)]", isWishlisted(product.id) && "text-[#b44b68]")}
                    aria-label="افزودن به علاقه‌مندی"
                  >
                    <Heart className={cn("h-4 w-4", isWishlisted(product.id) && "fill-current")} />
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-[var(--jade-soft)] px-2 py-1 text-[9px] font-semibold text-[var(--jade)]">
                      <Check className="h-2.5 w-2.5" /> {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[var(--line)] pt-3 text-[9px] text-[var(--muted)]">
                  <span className="flex items-center gap-1"><Truck className="h-3 w-3 text-[var(--gold)]" /> ارسال سریع</span>
                  <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3 text-[var(--gold)]" /> اصالت کالا</span>
                  <span className="flex items-center gap-1"><Sprout className="h-3 w-3 text-[var(--gold)]" /> بسته‌بندی سبز</span>
                </div>
                <Link href={`/product/${product.slug}`} className="mt-3 inline-flex items-center gap-1 self-start text-[11px] font-bold text-[var(--jade)]">
                  مشاهده صفحه کامل محصول <ArrowLeft className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
