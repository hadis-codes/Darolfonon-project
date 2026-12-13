"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, Heart, Plus } from "lucide-react";
import { ProductArt } from "@/components/brand/ProductArt";
import { QuickView } from "@/components/product/QuickView";
import { RatingStars } from "@/components/ui/RatingStars";
import { useStore } from "@/components/providers/StoreProvider";
import { categoryByType } from "@/lib/constants";
import type { ProductView } from "@/lib/types";
import { cn, discountPercent, formatPrice } from "@/lib/utils";

function metaLine(product: ProductView) {
  if (product.type === "educational") return [product.grade, product.subject].filter(Boolean).join(" · ");
  if (product.type === "book") return [product.author, product.genre].filter(Boolean).join(" · ");
  return [product.brand, product.purpose].filter(Boolean).join(" · ");
}

export function ProductCard({ product, compact = false }: { product: ProductView; compact?: boolean }) {
  const [quickOpen, setQuickOpen] = useState(false);
  const { addItem, toggleWishlist, isWishlisted } = useStore();
  const off = discountPercent(product.price, product.compareAtPrice);
  const category = categoryByType[product.type];
  const isWished = isWishlisted(product.id);
  const outOfStock = product.stock <= 0;

  return (
    <>
      <article className="group/card surface relative flex h-full flex-col overflow-hidden rounded-[1.35rem] transition-all duration-500 hover:-translate-y-1.5 hover:border-[color-mix(in_srgb,var(--gold)_40%,transparent)] hover:shadow-[0_25px_50px_-30px_rgba(16,53,44,.45)]">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--bg-soft)]">
          <Link href={`/product/${product.slug}`} className="absolute inset-0 z-0 block" aria-label={product.name}>
            <ProductArt product={product} />
          </Link>

          <div className="pointer-events-none absolute inset-x-2.5 top-2.5 z-10 flex items-start justify-between gap-2">
            <div className="flex flex-col items-start gap-1">
              {off > 0 ? (
                <span className="badge bg-[#9f3451] text-white shadow-md">٪{off.toLocaleString("fa-IR")}</span>
              ) : null}
              {product.badge ? <span className="badge max-w-[8rem] truncate bg-[#0d3f32] text-[#f5eedc] shadow-md dark:bg-[#d3ad5a] dark:text-[#10221d]">{product.badge}</span> : null}
              {!product.badge && product.isNew ? <span className="badge badge-gold shadow-sm">تازه رسیده</span> : null}
            </div>
            <div className="pointer-events-auto flex flex-col gap-1.5">
              <button
                onClick={() => toggleWishlist(product)}
                className={cn(
                  "grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-white/80 text-[#365247] shadow-sm backdrop-blur-md transition-all hover:scale-105 dark:bg-[#0d251d]/80 dark:text-[#d7e6dc]",
                  isWished && "!bg-[#fff0f3] !text-[#b23f5f] dark:!bg-[#3b2028] dark:!text-[#f0a2b7]"
                )}
                aria-label={isWished ? "حذف از علاقه‌مندی" : "افزودن به علاقه‌مندی"}
              >
                <Heart className={cn("h-3.5 w-3.5", isWished && "fill-current")} />
              </button>
              <button
                onClick={() => setQuickOpen(true)}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-white/80 text-[#365247] shadow-sm backdrop-blur-md transition-all hover:scale-105 dark:bg-[#0d251d]/80 dark:text-[#d7e6dc]"
                aria-label="نمایش سریع"
              >
                <Eye className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {outOfStock ? (
            <div className="absolute inset-0 z-[5] grid place-items-center bg-[#071711]/45 backdrop-blur-[2px]">
              <span className="rounded-full bg-white/95 px-4 py-2 text-[11px] font-bold text-[#5b3020]">فعلاً ناموجود</span>
            </div>
          ) : null}

          <button
            onClick={() => setQuickOpen(true)}
            className="absolute inset-x-3 bottom-3 z-10 hidden translate-y-3 items-center justify-center gap-1.5 rounded-full border border-white/20 bg-[#0a2e25]/85 py-2 text-[10px] font-bold text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover/card:translate-y-0 group-hover/card:opacity-100 sm:flex"
          >
            <Eye className="h-3 w-3" /> نمایش سریع
          </button>
        </div>

        <div className={cn("flex flex-1 flex-col p-3 sm:p-4", compact && "p-3")}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[9px] font-bold tracking-wide text-[var(--gold)]">{category?.shortTitle ?? "دارالفنون"}</span>
            <span className="line-clamp-1 text-left text-[8.5px] text-[var(--muted)]">{product.field || product.genre || product.brand || ""}</span>
          </div>
          <Link href={`/product/${product.slug}`} className="mt-1.5 block">
            <h3 className="line-clamp-2 min-h-[2.7rem] text-[12.5px] font-extrabold leading-[1.55] text-[var(--ink)] transition-colors hover:text-[var(--jade)] sm:text-[13.5px]">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 line-clamp-1 min-h-[1.1rem] text-[9.5px] text-[var(--muted)]">{metaLine(product)}</p>

          <div className="mt-2 flex items-center justify-between gap-2">
            <RatingStars rating={product.rating} size="xs" />
            <span className="text-[8.5px] text-[var(--muted)]">{product.soldCount.toLocaleString("fa-IR")} فروش</span>
          </div>

          <div className="mt-auto flex items-end justify-between gap-2 pt-3">
            <div className="min-w-0">
              {off > 0 ? (
                <span className="block whitespace-nowrap text-[9px] text-[var(--muted)] line-through">{formatPrice(product.compareAtPrice!)}</span>
              ) : (
                <span className="block text-[8.5px] text-[var(--muted)]">قیمت امروز</span>
              )}
              <span className="flex items-baseline gap-0.5 whitespace-nowrap font-extrabold text-[var(--ink)]">
                <span className="text-[13px] sm:text-[14px]">{formatPrice(product.price)}</span>
                <span className="text-[8px] font-medium text-[var(--muted)]">تومان</span>
              </span>
            </div>
            <button
              onClick={() => addItem(product)}
              disabled={outOfStock}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[var(--jade-deep)] text-[#f8f5e9] shadow-md transition-all hover:scale-105 hover:bg-[var(--gold)] hover:text-[#1a261f] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#d3ad5a] dark:text-[#10221d] dark:hover:bg-[#e6c87f] sm:h-9 sm:w-auto sm:gap-1 sm:rounded-full sm:px-3"
              aria-label="افزودن به سبد خرید"
            >
              <Plus className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
              <span className="hidden text-[9px] font-bold sm:inline">افزودن</span>
            </button>
          </div>
        </div>
      </article>
      <QuickView product={product} open={quickOpen} onClose={() => setQuickOpen(false)} />
    </>
  );
}

export function ProductGrid({ products, compact = false }: { products: ProductView[]; compact?: boolean }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} compact={compact} />
      ))}
    </div>
  );
}
