import Link from "next/link";
import { ArrowLeft, BadgePercent, Sparkles } from "lucide-react";
import { ProductGrid } from "@/components/product/ProductCard";
import { Countdown } from "@/components/ui/Countdown";
import { Reveal } from "@/components/ui/Reveal";
import type { ProductView } from "@/lib/types";

export function DealsSection({ products }: { products: ProductView[] }) {
  if (!products.length) return null;
  return (
    <section className="container-page">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-[color-mix(in_srgb,var(--gold)_22%,transparent)] bg-[linear-gradient(145deg,var(--gold-soft),var(--bg-soft)_68%)] p-4 dark:bg-[linear-gradient(145deg,#231f12,#0b2018_68%)] sm:rounded-[2.5rem] sm:p-7">
          <div className="pointer-events-none absolute inset-0">
            <BadgePercent className="absolute -left-10 -top-12 h-60 w-60 text-[var(--gold)] opacity-[0.06]" strokeWidth={1} />
            <Sparkles className="absolute left-[30%] top-6 h-4 w-4 text-[var(--gold)] opacity-40" />
            <div className="absolute -bottom-24 right-[8%] h-48 w-48 rounded-full border border-[var(--gold)]/10" />
          </div>
          <div className="relative mb-5 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow mb-2">داغ‌ترین تخفیف‌های امروز</span>
              <h2 className="section-title flex items-center gap-2">
                پیشنهادهای خوش‌قیمت
                <span className="badge badge-rose align-middle text-[9px]">تا ۳۵٪</span>
              </h2>
              <p className="mt-2 text-[11px] leading-6 text-[var(--muted)]">تایمر هر ۲۴ ساعت از نو شروع می‌شود؛ انتخاب خوب را به فردا نسپار.</p>
            </div>
            <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
              <Countdown />
              <Link href="/shop?sort=price-asc&onSale=1" className="hidden items-center gap-1 text-[9.5px] font-bold text-[var(--muted)] hover:text-[var(--jade)] sm:flex">
                همه تخفیف‌ها <ArrowLeft className="h-3 w-3" />
              </Link>
            </div>
          </div>
          <div className="relative">
            <ProductGrid products={products.slice(0, 4)} />
          </div>
          <Link href="/shop?sort=price-asc&onSale=1" className="mt-4 flex items-center justify-center gap-1 text-[10px] font-bold text-[var(--jade)] sm:hidden">
            دیدن همه تخفیف‌ها <ArrowLeft className="h-3 w-3" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
