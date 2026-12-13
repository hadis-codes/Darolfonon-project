"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Bookmark,
  Heart,
  NotebookPen,
  Share2,
  ShoppingBag,
  Sparkles,
  Trash,
} from "lucide-react";
import { toast } from "sonner";
import { ProductArt } from "@/components/brand/ProductArt";
import { useStore } from "@/components/providers/StoreProvider";
import type { WishlistItem } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export function WishlistView() {
  const { ready, wishlist, updateWishNote, removeWish, addSnapshot } = useStore();
  const [filter, setFunnel] = useState<"all" | "book" | "stationery" | "art">("all");

  const items = useMemo(
    () => (filter === "all" ? wishlist : wishlist.filter((item) => item.type === filter || (filter === "book" && item.type === "educational"))),
    [wishlist, filter]
  );

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("لینک لیست کپی شد");
    } catch {
      toast.error("کپی لینک ممکن نشد");
    }
  };

  const add = (item: WishlistItem) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- note stays only in the wishlist
    const { note: _note, ...snapshot } = item;
    addSnapshot(snapshot, 1);
    toast.success("به سبد خرید اضافه شد", { description: item.name });
  };

  if (!ready) {
    return (
      <div className="container-page py-16">
        <div className="skeleton h-40 rounded-3xl" />
      </div>
    );
  }

  return (
    <div>
      <section className="relative overflow-hidden border-b border-[var(--line)] bg-[var(--bg-soft)]">
        <div className="pointer-events-none absolute inset-0">
          <div className="hero-grid absolute inset-0 opacity-50" />
          <div className="absolute -left-16 top-0 h-56 w-56 rounded-full bg-[#b44b68]/10 blur-3xl" />
          <div className="absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-[#c4933b]/10 blur-3xl" />
        </div>
        <div className="container-page relative py-8 sm:py-12">
          <span className="badge badge-rose">
            <Heart className="h-3 w-3 fill-current" /> قفسه‌ی دلخواه من
          </span>
          <h1 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            چیزهایی که <span className="text-gradient-gold">نگه داشته‌ام</span>
          </h1>
          <p className="mt-2 max-w-2xl text-[11px] leading-6 text-[var(--muted)] sm:text-xs">
            هر کتاب، دفتر یا رنگ که دوستش داری اینجا می‌ماند. برای هر کدام یک یادداشت بنویس تا بدانی چرا آن را انتخاب کردی.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--surface)] px-3 py-1.5 text-[9px] font-bold text-[var(--ink-soft)]">
              {wishlist.length.toLocaleString("fa-IR")} انتخاب ذخیره‌شده
            </span>
            <button onClick={share} className="flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-[9px] font-bold text-[var(--ink-soft)]">
              <Share2 className="h-3 w-3" /> اشتراک لیست
            </button>
            <Link href="/shop" className="flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-[9px] font-bold text-[var(--jade)]">
              افزودن انتخاب تازه <ArrowLeft className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      <div className="container-page py-6 sm:py-8">
        {wishlist.length === 0 ? (
          <div className="mx-auto flex max-w-lg flex-col items-center rounded-[2rem] border border-dashed border-[var(--line)] bg-[var(--surface-soft)] px-6 py-16 text-center">
            <span className="relative grid h-20 w-20 place-items-center rounded-full bg-[var(--jade-soft)]">
              <Heart className="h-8 w-8 text-[var(--jade)]" />
              <Sparkles className="absolute -right-1 top-1 h-4 w-4 text-[var(--gold)]" />
            </span>
            <h2 className="mt-5 font-display text-2xl">لیستت هنوز خالی است</h2>
            <p className="mt-2 text-[11px] leading-6 text-[var(--muted)]">
              روی قلب کنار هر محصول بزن تا اینجا ذخیره شود. بعداً راحت‌تر تصمیم می‌گیری.
            </p>
            <Link href="/shop" className="btn btn-primary mt-5">
              دیدن محصولات <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <>
            <div className="no-scrollbar mb-5 flex items-center gap-2 overflow-x-auto">
              {[
                { id: "all" as const, label: "همه" },
                { id: "book" as const, label: "کتاب" },
                { id: "stationery" as const, label: "تحریر" },
                { id: "art" as const, label: "هنر" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFunnel(tab.id)}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[10px] font-bold transition-colors ${
                    filter === tab.id
                      ? "border-[var(--jade)] bg-[var(--jade-soft)] text-[var(--jade)]"
                      : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-soft)] hover:border-[var(--gold)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <AnimatePresence initial={false}>
                {items.map((item, index) => (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ delay: Math.min(index * 0.04, 0.2) }}
                    className="surface group flex gap-3 overflow-hidden rounded-2xl p-3 transition-all hover:border-[var(--gold)] sm:gap-4"
                  >
                    <Link href={`/product/${item.slug}`} className="h-[150px] w-[112px] shrink-0 overflow-hidden rounded-xl sm:h-[170px] sm:w-[128px]">
                      <ProductArt product={item} />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <Link href={`/product/${item.slug}`} className="line-clamp-2 text-[12.5px] font-extrabold leading-6 hover:text-[var(--jade)]">
                          {item.name}
                        </Link>
                        <button onClick={() => removeWish(item.id)} className="shrink-0 p-1 text-[var(--muted)] transition-colors hover:text-[#b44b68]" aria-label="حذف از علاقه‌مندی">
                          <Trash className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-1 text-[8.5px] text-[var(--muted)]">
                        {item.brand || (item.type === "book" ? "کتاب غیردرسی" : item.type === "educational" ? "کمک‌درسی" : "دارالفنون")}
                      </p>
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-sm font-extrabold">{formatPrice(item.price)}</span>
                        <span className="text-[8px] text-[var(--muted)]">تومان</span>
                      </div>
                      <label className="mt-2 block">
                        <span className="mb-1 flex items-center gap-1 text-[8px] font-bold text-[var(--muted)]">
                          <NotebookPen className="h-2.5 w-2.5" /> یادداشت من
                        </span>
                        <textarea
                          value={item.note}
                          onChange={(event) => updateWishNote(item.id, event.target.value)}
                          rows={2}
                          placeholder="مثلاً: برای هدیه‌ی تولد..."
                          className="field resize-none !rounded-xl !px-2.5 !py-2 !text-[9px] leading-5"
                        />
                      </label>
                      <div className="mt-auto flex items-center gap-2 pt-2">
                        <button onClick={() => add(item)} className="btn btn-primary flex-1 !py-2 !text-[9px]">
                          <ShoppingBag className="h-3 w-3" /> افزودن به سبد
                        </button>
                        <Link href={`/product/${item.slug}`} className="btn btn-outline !px-3 !py-2 !text-[9px]">
                          مشاهده
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-col items-center justify-between gap-3 rounded-2xl bg-[var(--gold-soft)]/60 px-4 py-4 sm:flex-row dark:bg-[var(--gold-soft)]/30">
              <p className="flex items-center gap-2 text-[10px] leading-5 text-[var(--ink-soft)]">
                <Bookmark className="h-4 w-4 text-[var(--gold)]" />
                یادداشت‌هایت فقط روی همین مرورگر ذخیره می‌شوند؛ برای نگه‌داشتن همیشگی، حساب کاربری به‌زودی اضافه می‌شود.
              </p>
              <Link href="/checkout" className="btn btn-outline shrink-0 !py-2 !text-[9px]">
                رفتن به تسویه <ArrowLeft className="h-3 w-3" />
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
