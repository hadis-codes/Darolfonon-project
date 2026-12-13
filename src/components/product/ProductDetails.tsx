"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  BadgeCheck,
  Check,
  Heart,
  Minus,
  PackageCheck,
  Plus,
  RotateCcw,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { ProductReviews } from "@/components/product/ProductReviews";
import type { ProductView, ReviewView } from "@/lib/types";
import { getProductSpecs } from "@/lib/product-specs";
import { cn, discountPercent, formatPrice, parseTags } from "@/lib/utils";

export function ProductPurchase({ product }: { product: ProductView }) {
  const [quantity, setQuantity] = useState(1);
  const { addItem, toggleWishlist, isWishlisted } = useStore();
  const off = discountPercent(product.price, product.compareAtPrice);
  const isWished = isWishlisted(product.id);
  const stock = product.stock;

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("لینک محصول کپی شد");
    } catch {
      toast.error("کپی لینک ممکن نشد");
    }
  };

  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="badge badge-jade">{product.grade || product.genre || product.brand || "دارالفنون"}</span>
        {product.isBestSeller ? <span className="badge badge-gold">پرفروش</span> : null}
        {product.isNew ? <span className="badge badge-rose">تازه رسیده</span> : null}
        {off > 0 ? <span className="badge bg-[#9f3451] text-white">٪{off.toLocaleString("fa-IR")} تخفیف</span> : null}
      </div>

      <h1 className="mt-3 text-balance text-[1.6rem] font-extrabold leading-[1.5] text-[var(--ink)] sm:text-[2rem]">{product.name}</h1>
      {product.subtitle ? <p className="mt-1.5 text-[11px] leading-6 text-[var(--muted)]">{product.subtitle}</p> : null}

      <div className="mt-3 flex flex-wrap items-center gap-3 border-b border-[var(--line)] pb-4">
        <span className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className={cn("h-3.5 w-3.5", i < Math.round(product.rating) ? "fill-[var(--gold)] text-[var(--gold)]" : "text-[var(--line)]")} />
          ))}
          <span className="mr-1 text-[11px] font-extrabold">{product.rating.toLocaleString("fa-IR", { minimumFractionDigits: 1 })}</span>
        </span>
        <span className="h-3 w-px bg-[var(--line)]" />
        <span className="text-[9.5px] text-[var(--muted)]">{product.reviewCount.toLocaleString("fa-IR")} امتیاز ثبت‌شده</span>
        <span className="h-3 w-px bg-[var(--line)]" />
        <span className="text-[9.5px] text-[var(--muted)]">{product.soldCount.toLocaleString("fa-IR")} فروش موفق</span>
        <button onClick={share} className="mr-auto flex items-center gap-1 text-[9px] text-[var(--muted)] transition-colors hover:text-[var(--jade)]">
          <Share2 className="h-3.5 w-3.5" /> اشتراک‌گذاری
        </button>
      </div>

      <div className="mt-4 rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-4">
        <div className="flex items-end justify-between gap-3">
          <div>
            {off > 0 ? (
              <div className="mb-1 flex items-center gap-2">
                <span className="text-[11px] text-[var(--muted)] line-through">{formatPrice(product.compareAtPrice!)} تومان</span>
                <span className="rounded-full bg-[#fbe9ed] px-2 py-0.5 text-[8px] font-bold text-[#a53b58] dark:bg-[#351b23] dark:text-[#eb9cb2]">
                  {formatPrice(product.compareAtPrice! - product.price)} تومان صرفه‌جویی
                </span>
              </div>
            ) : null}
            <div className="flex items-baseline gap-1.5">
              <span className="text-[1.8rem] font-extrabold leading-none text-[var(--ink)]">{formatPrice(product.price)}</span>
              <span className="text-[10px] text-[var(--muted)]">تومان</span>
            </div>
          </div>
          <span className={cn("flex items-center gap-1 rounded-full px-2.5 py-1 text-[8.5px] font-bold", stock > 0 ? "bg-[var(--jade-soft)] text-[var(--jade)]" : "bg-[#fbe9ed] text-[#a53b58] dark:bg-[#351b23] dark:text-[#eb9cb2]")}>
            <span className={cn("h-1.5 w-1.5 rounded-full", stock > 0 ? "bg-current" : "bg-current")} />
            {stock > 0 ? `موجود در انبار (${stock.toLocaleString("fa-IR")} عدد)` : "فعلاً ناموجود"}
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <div className="flex h-11 items-center justify-between rounded-full border border-[var(--line)] bg-[var(--surface)] px-2 sm:w-32">
            <button onClick={() => setQuantity((q) => Math.min(stock || 10, q + 1))} className="grid h-7 w-7 place-items-center rounded-full text-[var(--ink-soft)] hover:bg-[var(--bg-soft)]" aria-label="افزایش تعداد">
              <Plus className="h-3.5 w-3.5" />
            </button>
            <span className="text-xs font-extrabold">{quantity.toLocaleString("fa-IR")}</span>
            <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="grid h-7 w-7 place-items-center rounded-full text-[var(--ink-soft)] hover:bg-[var(--bg-soft)]" aria-label="کاهش تعداد">
              <Minus className="h-3.5 w-3.5" />
            </button>
          </div>
          <button
            onClick={() => addItem(product, quantity)}
            disabled={stock <= 0}
            className="btn btn-primary h-11 flex-1 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingBag className="h-4 w-4" /> افزودن به سبد خرید
          </button>
          <button
            onClick={() => toggleWishlist(product)}
            className={cn("btn btn-outline h-11 gap-2 !px-4", isWished && "!border-[#d58a9e] !text-[#b44b68]")}
            aria-label="علاقه‌مندی"
          >
            <Heart className={cn("h-4 w-4", isWished && "fill-current")} />
            <span className="hidden sm:inline">{isWished ? "در علاقه‌مندی" : "ذخیره"}</span>
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[8.5px] text-[var(--muted)]">
          <span className="flex items-center gap-1"><Truck className="h-3 w-3 text-[var(--gold)]" /> ارسال ۲ تا ۴ روز کاری</span>
          <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3 text-[var(--gold)]" /> ضمانت اصالت</span>
          <span className="flex items-center gap-1"><RotateCcw className="h-3 w-3 text-[var(--gold)]" /> بازگشت تا ۷ روز</span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { icon: BadgeCheck, title: "انتخاب مستقیم", text: "از ناشر یا برند" },
          { icon: PackageCheck, title: "بسته‌بندی ایمن", text: "سالم به دستت می‌رسد" },
          { icon: Sparkles, title: "مشاوره رایگان", text: "برای انتخاب بهتر" },
        ].map((item) => (
          <div key={item.title} className="flex items-center gap-1.5 rounded-xl border border-[var(--line)] p-2.5">
            <item.icon className="h-4 w-4 shrink-0 text-[var(--gold)]" />
            <div className="min-w-0">
              <p className="truncate text-[8px] font-bold text-[var(--ink)]">{item.title}</p>
              <p className="mt-0.5 truncate text-[7px] text-[var(--muted)]">{item.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[var(--glass-strong)] px-4 py-2.5 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-lg items-center gap-3">
          <div className="flex-1">
            {off > 0 ? <span className="block text-[8px] text-[var(--muted)] line-through">{formatPrice(product.compareAtPrice!)}</span> : null}
            <span className="text-sm font-extrabold">{formatPrice(product.price)} <span className="text-[8px] font-medium text-[var(--muted)]">تومان</span></span>
          </div>
          <button onClick={() => addItem(product, quantity)} disabled={stock <= 0} className="btn btn-primary !py-2.5">
            <ShoppingBag className="h-3.5 w-3.5" /> افزودن به سبد
          </button>
        </div>
      </div>
    </div>
  );
}

export function ProductTabs({ product, reviews }: { product: ProductView; reviews: ReviewView[] }) {
  const [tab, setTab] = useState<"description" | "specs" | "reviews">("description");
  const specs = getProductSpecs(product);
  const tags = parseTags(product.tags);

  const tabs = [
    { id: "description" as const, label: "داستان این انتخاب" },
    { id: "specs" as const, label: "مشخصات دقیق" },
    { id: "reviews" as const, label: `نظرات (${reviews.length.toLocaleString("fa-IR")})` },
  ];

  return (
    <div className="surface overflow-hidden rounded-2xl">
      <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-[var(--line)] px-3 pt-3">
        {tabs.map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={cn(
              "relative shrink-0 rounded-t-xl px-4 py-2.5 text-[10.5px] font-bold transition-colors",
              tab === item.id ? "bg-[var(--surface-soft)] text-[var(--jade)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
            )}
          >
            {item.label}
            {tab === item.id ? <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[var(--gold)]" /> : null}
          </button>
        ))}
      </div>

      <div className="p-4 sm:p-6">
        {tab === "description" ? (
          <div className="grid gap-5 lg:grid-cols-[1fr_260px]">
            <div>
              <div className="flex items-start gap-2">
                <span className="mt-1 h-5 w-1 shrink-0 rounded-full bg-[var(--gold)]" />
                <h3 className="text-sm font-extrabold">چرا این انتخاب؟</h3>
              </div>
              <p className="mt-3 whitespace-pre-line text-pretty text-[11px] leading-7 text-[var(--ink-soft)]">
                {product.description || "این محصول با دقت از میان انتخاب‌های دارالفنون برگزیده شده است."}
              </p>
              {tags.length ? (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-1 rounded-full bg-[var(--jade-soft)] px-2.5 py-1 text-[8.5px] font-semibold text-[var(--jade)]">
                      <Check className="h-2.5 w-2.5" /> {tag}
                    </span>
                  ))}
                </div>
              ) : null}
              <blockquote className="mt-5 rounded-xl border-r-2 border-[var(--gold)] bg-[var(--gold-soft)]/50 px-4 py-3 text-[10px] leading-6 text-[var(--ink-soft)]">
                «برای انتخاب این محصول، بین چند گزینه مقایسه کردیم؛ کیفیت، دوام و تجربه‌ی استفاده روزمره، معیار ما بود.»
                <span className="mt-1 block text-[8px] font-bold text-[var(--gold)]">— تیم دارالفنون</span>
              </blockquote>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-4">
              <h4 className="flex items-center gap-1.5 text-[10px] font-extrabold">
                <Sparkles className="h-3.5 w-3.5 text-[var(--gold)]" /> خلاصه‌ی سریع
              </h4>
              <div className="mt-3 space-y-2.5">
                {specs.slice(0, 5).map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between gap-2 text-[9px]">
                    <span className="text-[var(--muted)]">{spec.label}</span>
                    <span className="font-bold text-[var(--ink)]">{spec.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 border-t border-dashed border-[var(--line)] pt-3 text-[8px] leading-5 text-[var(--muted)]">
                اطلاعات ثبت‌شده توسط فروشنده و قابل بررسی قبل از خرید است.
              </div>
            </div>
          </div>
        ) : null}

        {tab === "specs" ? (
          <div>
            <h3 className="mb-3 text-sm font-extrabold">مشخصات کامل</h3>
            <div className="overflow-hidden rounded-xl border border-[var(--line)]">
              <table className="w-full text-right text-[10px]">
                <tbody>
                  {specs.map((spec, index) => (
                    <tr key={spec.label} className={index % 2 === 0 ? "bg-[var(--surface-soft)]" : ""}>
                      <th className="w-1/3 px-4 py-2.5 font-semibold text-[var(--muted)]">{spec.label}</th>
                      <td className="px-4 py-2.5 font-bold text-[var(--ink)]">{spec.value}</td>
                    </tr>
                  ))}
                  <tr className={specs.length % 2 === 0 ? "bg-[var(--surface-soft)]" : ""}>
                    <th className="px-4 py-2.5 font-semibold text-[var(--muted)]">کد محصول</th>
                    <td className="px-4 py-2.5 font-bold text-[var(--ink)]" dir="ltr">{product.id.slice(-8).toUpperCase()}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {tab === "reviews" ? <ProductReviews product={product} initialReviews={reviews} /> : null}
      </div>
    </div>
  );
}
