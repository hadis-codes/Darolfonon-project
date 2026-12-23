import Link from "next/link";
import { Star, ShoppingBag } from "lucide-react";
import type { ProductView } from "@/lib/types";
import { cn, discountPercent, formatNumber, formatPriceWithUnit, getToneStyles } from "@/lib/utils";
import { getPrimaryMeta } from "@/lib/product-specs";

interface ProductCardProps {
  product: ProductView;
  priority?: boolean;
}

export function ProductCard({ product }: ProductCardProps) {
  const discount = discountPercent(product.price, product.compareAtPrice);
  const primaryMeta = getPrimaryMeta(product);
  const tone = getToneStyles(product.tone);
  const isBookish = product.type === "book" || product.type === "educational";

  return (
    <div className="group relative flex flex-col h-full bg-white dark:bg-[#1a2320] border border-[#ebe5dc] dark:border-[#273530] rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-[#0c4a3e]/5 hover:border-[#0c4a3e]/30 dark:hover:border-emerald-700/40 transition-all duration-300">
      
      {/* هدر بالایی کارت: نسبت تصویر استاندارد + بج‌های شناور بدون تداخل */}
      <div className={cn("relative w-full overflow-hidden select-none", isBookish ? "aspect-[3/4]" : "aspect-square", tone.bg)}>
        
        {/* شناور راست: وضعیت تخفیف یا موجودی */}
        <div className="absolute top-2.5 right-2.5 z-10 flex flex-col gap-1.5 items-start pointer-events-none">
          {discount > 0 && (
            <span className="inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold rounded-md bg-rose-600 text-white shadow-sm">
              {formatNumber(discount)}٪ تخفیف
            </span>
          )}
          {product.isBestSeller && discount === 0 && (
            <span className="inline-flex items-center justify-center px-2 py-0.5 text-xs font-semibold rounded-md bg-[#0c4a3e] text-white shadow-sm">
              پرفروش
            </span>
          )}
        </div>

        {/* شناور چپ: رتبه کیفی */}
        {product.rating > 0 && (
          <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white/90 dark:bg-black/60 backdrop-blur-sm text-[11px] font-medium text-amber-700 dark:text-amber-400 border border-black/5 pointer-events-none">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span>{formatNumber(product.rating.toFixed(1))}</span>
          </div>
        )}

        {/* فریم و نمایش تصویر / گرافیک جایگزین آماده عکس واقعی */}
        <Link href={`/product/${product.slug}`} className="absolute inset-0 flex items-center justify-center p-6 focus:outline-none">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-500 ease-out"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-center p-4 rounded-xl border border-dashed border-black/10 dark:border-white/10 group-hover:scale-102 transition-transform duration-300">
              <span className="text-3xl mb-2 opacity-80">{product.pattern === "grid" ? "📐" : isBookish ? "📖" : "🎨"}</span>
              <span className="text-xs font-medium text-stone-500 dark:text-stone-400 line-clamp-1">
                {product.publisher || product.brand || "دارالفنون"}
              </span>
            </div>
          )}
        </Link>
      </div>

      {/* بخش توضیحات و متادیتا - با ارتفاع منظم و یکنواخت */}
      <div className="flex flex-col flex-1 p-4">
        
        {/* متای فرعی (نویسنده / ناشر / برند) با یک خط ثابت */}
        <div className="h-4 mb-1.5">
          {primaryMeta ? (
            <p className="text-[11px] font-medium text-stone-500 dark:text-stone-400 truncate">
              {primaryMeta}
            </p>
          ) : (
            <p className="text-[11px] text-transparent select-none">-</p>
          )}
        </div>

        {/* عنوان کالا با محدودیت دقیق دو خطی و تراز ثابت */}
        <Link href={`/product/${product.slug}`} className="group-hover:text-[#0c4a3e] dark:group-hover:text-emerald-400 transition-colors">
          <h3 className="text-sm font-bold text-stone-900 dark:text-stone-100 line-clamp-2 leading-snug min-h-[2.5rem]">
            {product.name}
          </h3>
        </Link>

        {/* فوتر کارت: قیمت شفاف و اکشن خرید در پایین‌ترین تراز ممکن */}
        <div className="mt-auto pt-3 border-t border-[#f0ece5] dark:border-[#26322d] flex items-end justify-between gap-2">
          
          {/* قیمت و تخفیف */}
          <div className="flex flex-col">
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-[11px] text-stone-400 line-through decoration-rose-500/60 leading-none mb-1">
                {formatPriceWithUnit(product.compareAtPrice)}
              </span>
            )}
            <span className="text-sm font-extrabold text-[#0c4a3e] dark:text-emerald-400 leading-tight">
              {formatPriceWithUnit(product.price)}
            </span>
          </div>

          {/* دکمه دسترسی سریع */}
          <Link
            href={`/product/${product.slug}`}
            className="w-8 h-8 rounded-xl bg-[#f4efe8] hover:bg-[#0c4a3e] text-stone-700 hover:text-white dark:bg-[#25312b] dark:text-stone-300 dark:hover:bg-emerald-600 dark:hover:text-white flex items-center justify-center transition-all duration-200"
            title="مشاهده و خرید"
          >
            <ShoppingBag className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}